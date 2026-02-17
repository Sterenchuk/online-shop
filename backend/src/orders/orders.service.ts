import { BadRequestException, Injectable } from '@nestjs/common';
import { OrdersRepository } from './orders.repository';
import { DatabaseService } from 'src/database/database.service';
import { ShippingInfo } from './types/shipping-info.type';
import { OrderStatus } from '@prisma/client';
import { StripeService } from 'src/stripe/stripe.service';

@Injectable()
export class OrdersService {
  constructor(
    private readonly repo: OrdersRepository,
    private stripeService: StripeService,
  ) {}

  async checkout(userId: string, shippingInfo: ShippingInfo) {
    return this.repo.withTransaction(async (tx) => {
      const cart = await tx.cart.findUnique({
        where: { userId },
        include: {
          items: {
            include: { product: true },
          },
        },
      });

      if (!cart || cart.items.length === 0) {
        throw new BadRequestException('Cart is empty');
      }

      for (const item of cart.items) {
        const result = await tx.product.updateMany({
          where: {
            id: item.productId,
            stock: { gte: item.quantity },
          },
          data: {
            stock: { decrement: item.quantity },
          },
        });

        if (result.count === 0) {
          throw new BadRequestException(`Not enough stock for ${item.product.name}`);
        }
      }

      const totalAmount = cart.items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0,
      );

      const order = await tx.order.create({
        data: {
          userId,
          ...shippingInfo,
          totalAmount,
          status: OrderStatus.PENDING,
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
    return this.repo.getOrderById(orderId);
  }

  async cancelOrder(orderId: string) {
    return this.repo.withTransaction(async (tx) => {
      const order = await this.repo.getOrderWithItems(orderId);

      if (!order) {
        throw new BadRequestException('Order not found');
      }

      const updated = await this.repo.updateStatusIfCurrent(
        orderId,
        OrderStatus.PENDING,
        OrderStatus.CANCELLED,
      );

      if (updated.count === 0) {
        throw new BadRequestException('Order cannot be cancelled');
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

      if (!order) {
        throw new BadRequestException('Order not found');
      }

      if (!this.isValidTransition(order.status, newStatus)) {
        throw new BadRequestException('Invalid status transition');
      }

      // Increment salesCount when order is confirmed
      if (newStatus === OrderStatus.CONFIRMED && order.status === OrderStatus.PENDING) {
        for (const item of order.items) {
          await this.repo.incrementProductSalesCount(item.productId, item.quantity);
        }
      }

      // Decrement salesCount if confirmed order is cancelled
      if (newStatus === OrderStatus.CANCELLED && order.status === OrderStatus.CONFIRMED) {
        for (const item of order.items) {
          await this.repo.decrementProductSalesCount(item.productId, item.quantity);
        }
      }

      return this.repo.updateStatus(orderId, newStatus);
    });
  }

  async updateShippingInfo(orderId: string, shippingInfo: Partial<ShippingInfo>) {
    const order = await this.repo.getStatusById(orderId);

    if (!order) {
      throw new BadRequestException('Order not found');
    }

    if (order.status !== OrderStatus.PENDING) {
      throw new BadRequestException('Cannot modify shipping info after order confirmation');
    }

    return this.repo.update(orderId, shippingInfo);
  }

  async createPaymentIntent(orderId: string) {
    const order = await this.repo.getOrderById(orderId);
    if (!order) throw new BadRequestException('Order not found');

    if (order.status !== OrderStatus.PENDING) throw new BadRequestException('Order is not pending');

    const paymentIntent = await this.stripeService.createPaymentIntent(
      order.totalAmount,
      'usd',
      { orderId: order.id }, // Pass orderId in metadata
    );

    return {
      clientSecret: paymentIntent.client_secret,
      orderId: order.id,
    };
  }

  async handleStripeWebhook(rawBody: any, signature: string) {
    const event = this.stripeService.constructEvent(rawBody, signature);

    if (event.type === 'payment_intent.succeeded') {
      const paymentIntent = event.data.object as any;
      const orderId = paymentIntent.metadata?.orderId;

      if (orderId) {
        await this.updateOrderStatus(orderId, OrderStatus.CONFIRMED);
      }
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
