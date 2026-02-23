import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { OrdersRepository } from './orders.repository';
import { OrderStatus } from '@prisma/client';
import { StripeService } from 'src/stripe/stripe.service';
import { CheckoutOrderDto } from './dto/checkout-order.dto';
import { UpdateOrderInput } from './types/update-order.type';
import { Stripe } from 'stripe';
import { UserService } from 'src/user/user.service';

@Injectable()
export class OrdersService {
  constructor(
    private readonly repo: OrdersRepository,
    private stripeService: StripeService,
    private userService: UserService,
  ) {}

  async checkout(userId: string, dto: CheckoutOrderDto) {
    return this.repo.withTransaction(async (tx) => {
      const cart = await tx.cart.findUnique({
        where: { userId },
        include: {
          items: { include: { product: true } },
        },
      });

      if (!cart || cart.items.length === 0) {
        throw new BadRequestException('Cart is empty');
      }

      const shippingAddress = await tx.shippingAddress.findUnique({
        where: { id: dto.shippingAddressId },
      });

      if (!shippingAddress || shippingAddress.userId !== userId) {
        throw new NotFoundException('Shipping address not found');
      }

      let paymentMethodId: string | null = null;
      if (dto.paymentMethodId) {
        const paymentMethod = await tx.paymentMethod.findUnique({
          where: { id: dto.paymentMethodId },
        });
        if (!paymentMethod || paymentMethod.userId !== userId) {
          throw new NotFoundException('Payment method not found');
        }
        paymentMethodId = paymentMethod.id;
      }

      for (const item of cart.items) {
        const result = await tx.product.updateMany({
          where: {
            id: item.productId,
            stock: { gte: item.quantity },
          },
          data: { stock: { decrement: item.quantity } },
        });

        if (result.count === 0) {
          throw new BadRequestException(`Not enough stock for "${item.product.name}"`);
        }
      }

      const totalAmount = cart.items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0,
      );

      const order = await tx.order.create({
        data: {
          userId,
          totalAmount,
          status: OrderStatus.PENDING,
          shippingAddressId: shippingAddress.id,
          paymentMethodId,
          fullName: shippingAddress.fullName,
          address: shippingAddress.address,
          city: shippingAddress.city,
          country: shippingAddress.country,
          postalCode: shippingAddress.postalCode,
          phone: shippingAddress.phone ?? null,
        },
      });

      await tx.orderItem.createMany({
        data: cart.items.map((item) => ({
          orderId: order.id,
          productId: item.productId,
          productName: item.product.name,
          unitPrice: item.product.price,
          quantity: item.quantity,
        })),
      });

      await tx.cartItem.deleteMany({ where: { cartId: cart.id } });

      return order;
    });
  }

  async getUserOrders(userId: string) {
    return this.repo.getOrdersByUserId(userId);
  }

  async getUserOrderDetails(orderId: string) {
    const order = await this.repo.getOrderById(orderId);
    if (!order) throw new NotFoundException('Order not found');
    return order;
  }

  async cancelOrder(orderId: string) {
    return this.repo.withTransaction(async (tx) => {
      const order = await this.repo.getOrderWithItems(orderId);

      if (!order) throw new NotFoundException('Order not found');

      const updated = await this.repo.updateStatusIfCurrent(
        orderId,
        OrderStatus.PENDING,
        OrderStatus.CANCELLED,
      );

      if (updated.count === 0) {
        throw new BadRequestException('Only pending orders can be cancelled');
      }

      for (const item of order.items) {
        await this.repo.incrementProductStock(item.productId, item.quantity);
      }

      return true;
    });
  }

  async updateOrderStatus(orderId: string, newStatus: OrderStatus) {
    return this.repo.withTransaction(async (tx) => {
      const order = await this.repo.getOrderWithItems(orderId);

      if (!order) throw new NotFoundException('Order not found');

      if (!this.isValidTransition(order.status, newStatus)) {
        throw new BadRequestException(`Cannot transition from ${order.status} to ${newStatus}`);
      }

      if (newStatus === OrderStatus.CONFIRMED && order.status === OrderStatus.PENDING) {
        for (const item of order.items) {
          await this.repo.incrementProductSalesCount(item.productId, item.quantity);
        }
      }

      if (newStatus === OrderStatus.CANCELLED && order.status === OrderStatus.CONFIRMED) {
        for (const item of order.items) {
          await this.repo.decrementProductSalesCount(item.productId, item.quantity);
          await this.repo.incrementProductStock(item.productId, item.quantity);
        }
      }

      return this.repo.updateStatus(orderId, newStatus);
    });
  }

  async updateShippingInfo(orderId: string, dto: UpdateOrderInput) {
    const order = await this.repo.getStatusById(orderId);

    if (!order) throw new NotFoundException('Order not found');

    if (order.status !== OrderStatus.PENDING) {
      throw new BadRequestException('Cannot modify shipping info after order confirmation');
    }

    return this.repo.update(orderId, dto);
  }

  async createPaymentIntent(orderId: string) {
    const order = await this.repo.getOrderById(orderId);
    if (!order) throw new NotFoundException('Order not found');

    if (order.status !== OrderStatus.PENDING) {
      throw new BadRequestException('Order is not pending');
    }

    const user = await this.userService.getUserById(order.userId);
    const stripeCustomerId = user?.stripeCustomerId ?? undefined;

    const paymentIntent = await this.stripeService.createPaymentIntent(
      order.totalAmount,
      'usd',
      { orderId: order.id },
      stripeCustomerId,
    );

    await this.repo.update(orderId, {
      stripePaymentIntentId: paymentIntent.id,
    } as any);

    return {
      clientSecret: paymentIntent.client_secret,
      orderId: order.id,
    };
  }

  async handleStripeWebhook(rawBody: Buffer, sig: string): Promise<void> {
    let event: Stripe.Event;
    try {
      event = this.stripeService.constructEvent(rawBody, sig);
    } catch (err) {
      throw new BadRequestException(`Webhook signature verification failed: ${err.message}`);
    }

    switch (event.type) {
      case 'payment_intent.succeeded': {
        const intent = event.data.object as Stripe.PaymentIntent;
        const orderId = intent.metadata?.orderId;
        if (!orderId) break;
        await this.repo.update(orderId, { status: OrderStatus.CONFIRMED });
        break;
      }
      case 'payment_intent.payment_failed': {
        const intent = event.data.object as Stripe.PaymentIntent;
        const orderId = intent.metadata?.orderId;
        if (!orderId) break;
        console.error(`Payment failed for order ${orderId}:`, intent.last_payment_error?.message);
        break;
      }
      default:
        break;
    }
  }

  private isValidTransition(current: OrderStatus, next: OrderStatus): boolean {
    const transitions: Record<OrderStatus, OrderStatus[]> = {
      PENDING: [OrderStatus.CONFIRMED, OrderStatus.CANCELLED],
      CONFIRMED: [OrderStatus.SHIPPED, OrderStatus.CANCELLED],
      SHIPPED: [OrderStatus.DELIVERED],
      DELIVERED: [],
      CANCELLED: [],
    };
    return transitions[current].includes(next);
  }
}
