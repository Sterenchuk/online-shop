import { BadRequestException, NotFoundException } from '@nestjs/common';
import { OrderStatus } from '@prisma/client';
import { OrdersRepository } from './orders.repository';
import { OrdersService } from './orders.service';
import { StripeService } from '../stripe/stripe.service';
import { UserService } from '../user/user.service';

describe('OrdersService', () => {
  let service: OrdersService;
  let repo: any;
  let stripe: any;
  let users: any;
  let tx: any;
  const order = { id: 'o1', userId: 'u1', status: OrderStatus.PENDING, totalAmount: 2000, items: [{ productId: 'p1', quantity: 2 }] };

  beforeEach(() => {
    tx = {
      cart: { findUnique: jest.fn() }, shippingAddress: { findUnique: jest.fn() }, paymentMethod: { findUnique: jest.fn() },
      product: { updateMany: jest.fn().mockResolvedValue({ count: 1 }) },
      order: { create: jest.fn().mockResolvedValue({ id: 'o1' }) },
      orderItem: { createMany: jest.fn() }, cartItem: { deleteMany: jest.fn() },
    };
    repo = {
      withTransaction: jest.fn((callback) => callback(tx)), getOrdersByUserId: jest.fn(), getOrderById: jest.fn(),
      getOrderWithItems: jest.fn(), updateStatusIfCurrent: jest.fn(), incrementProductStock: jest.fn(),
      incrementProductSalesCount: jest.fn(), decrementProductSalesCount: jest.fn(), updateStatus: jest.fn(),
      getStatusById: jest.fn(), update: jest.fn(),
    };
    stripe = { createPaymentIntent: jest.fn(), constructEvent: jest.fn() };
    users = { getUserById: jest.fn() };
    service = new OrdersService(repo as OrdersRepository, stripe as StripeService, users as UserService);
  });

  it('checks out a cart, reserves stock, snapshots lines and empties the cart', async () => {
    tx.cart.findUnique.mockResolvedValue({ id: 'c1', items: [{ productId: 'p1', quantity: 2, product: { name: 'Mug', price: 1000 } }] });
    tx.shippingAddress.findUnique.mockResolvedValue({ id: 'a1', userId: 'u1', fullName: 'User', address: 'Street', city: 'Vienna', country: 'AT', postalCode: '1010' });
    await expect(service.checkout('u1', { shippingAddressId: 'a1' } as any)).resolves.toEqual({ id: 'o1' });
    expect(tx.product.updateMany).toHaveBeenCalledWith({ where: { id: 'p1', stock: { gte: 2 } }, data: { stock: { decrement: 2 } } });
    expect(tx.order.create).toHaveBeenCalledWith({ data: expect.objectContaining({ userId: 'u1', totalAmount: 2000, paymentMethodId: null }) });
    expect(tx.orderItem.createMany).toHaveBeenCalledWith({ data: [{ orderId: 'o1', productId: 'p1', productName: 'Mug', unitPrice: 1000, quantity: 2 }] });
    expect(tx.cartItem.deleteMany).toHaveBeenCalledWith({ where: { cartId: 'c1' } });
  });

  it('rejects empty carts, foreign addresses or payment methods, and insufficient stock', async () => {
    tx.cart.findUnique.mockResolvedValue({ id: 'c1', items: [] });
    await expect(service.checkout('u1', { shippingAddressId: 'a1' } as any)).rejects.toBeInstanceOf(BadRequestException);
    tx.cart.findUnique.mockResolvedValue({ id: 'c1', items: [{ productId: 'p1', quantity: 2, product: { name: 'Mug', price: 1 } }] });
    tx.shippingAddress.findUnique.mockResolvedValue({ id: 'a1', userId: 'u2' });
    await expect(service.checkout('u1', { shippingAddressId: 'a1' } as any)).rejects.toBeInstanceOf(NotFoundException);
    tx.shippingAddress.findUnique.mockResolvedValue({ id: 'a1', userId: 'u1' });
    tx.paymentMethod.findUnique.mockResolvedValue({ id: 'm1', userId: 'u2' });
    await expect(service.checkout('u1', { shippingAddressId: 'a1', paymentMethodId: 'm1' } as any)).rejects.toBeInstanceOf(NotFoundException);
    tx.paymentMethod.findUnique.mockResolvedValue({ id: 'm1', userId: 'u1' });
    tx.product.updateMany.mockResolvedValue({ count: 0 });
    await expect(service.checkout('u1', { shippingAddressId: 'a1', paymentMethodId: 'm1' } as any)).rejects.toThrow('Not enough stock for "Mug"');
  });

  it('lists orders and gets details with not-found handling', async () => {
    repo.getOrdersByUserId.mockResolvedValue([order]);
    repo.getOrderById.mockResolvedValueOnce(order).mockResolvedValueOnce(null);
    await expect(service.getUserOrders('u1')).resolves.toEqual([order]);
    await expect(service.getUserOrderDetails('o1')).resolves.toBe(order);
    await expect(service.getUserOrderDetails('missing')).rejects.toBeInstanceOf(NotFoundException);
  });

  it('cancels pending orders and restores each item stock', async () => {
    repo.getOrderWithItems.mockResolvedValue(order);
    repo.updateStatusIfCurrent.mockResolvedValue({ count: 1 });
    await expect(service.cancelOrder('o1')).resolves.toBe(true);
    expect(repo.updateStatusIfCurrent).toHaveBeenCalledWith('o1', OrderStatus.PENDING, OrderStatus.CANCELLED);
    expect(repo.incrementProductStock).toHaveBeenCalledWith('p1', 2);
    repo.updateStatusIfCurrent.mockResolvedValue({ count: 0 });
    await expect(service.cancelOrder('o1')).rejects.toBeInstanceOf(BadRequestException);
    repo.getOrderWithItems.mockResolvedValue(null);
    await expect(service.cancelOrder('missing')).rejects.toBeInstanceOf(NotFoundException);
  });

  it('applies valid status transitions and corresponding sales and stock changes', async () => {
    repo.getOrderWithItems.mockResolvedValue(order);
    repo.updateStatus.mockResolvedValue({ id: 'o1', status: OrderStatus.CONFIRMED });
    await service.updateOrderStatus('o1', OrderStatus.CONFIRMED);
    expect(repo.incrementProductSalesCount).toHaveBeenCalledWith('p1', 2);
    repo.getOrderWithItems.mockResolvedValue({ ...order, status: OrderStatus.CONFIRMED });
    await service.updateOrderStatus('o1', OrderStatus.CANCELLED);
    expect(repo.decrementProductSalesCount).toHaveBeenCalledWith('p1', 2);
    expect(repo.incrementProductStock).toHaveBeenCalledWith('p1', 2);
    repo.getOrderWithItems.mockResolvedValue({ ...order, status: OrderStatus.DELIVERED });
    await expect(service.updateOrderStatus('o1', OrderStatus.CANCELLED)).rejects.toBeInstanceOf(BadRequestException);
    repo.getOrderWithItems.mockResolvedValue(null);
    await expect(service.updateOrderStatus('missing', OrderStatus.CONFIRMED)).rejects.toBeInstanceOf(NotFoundException);
  });

  it('updates shipping only while pending', async () => {
    repo.getStatusById.mockResolvedValue({ status: OrderStatus.PENDING });
    await service.updateShippingInfo('o1', { city: 'Vienna' } as any);
    expect(repo.update).toHaveBeenCalledWith('o1', { city: 'Vienna' });
    repo.getStatusById.mockResolvedValue({ status: OrderStatus.CONFIRMED });
    await expect(service.updateShippingInfo('o1', {} as any)).rejects.toBeInstanceOf(BadRequestException);
    repo.getStatusById.mockResolvedValue(null);
    await expect(service.updateShippingInfo('missing', {} as any)).rejects.toBeInstanceOf(NotFoundException);
  });

  it('creates payment intents for pending orders and stores the Stripe ID', async () => {
    repo.getOrderById.mockResolvedValue(order);
    users.getUserById.mockResolvedValue({ stripeCustomerId: 'cus1' });
    stripe.createPaymentIntent.mockResolvedValue({ id: 'pi1', client_secret: 'secret' });
    await expect(service.createPaymentIntent('o1')).resolves.toEqual({ clientSecret: 'secret', orderId: 'o1' });
    expect(stripe.createPaymentIntent).toHaveBeenCalledWith(2000, 'usd', { orderId: 'o1' }, 'cus1');
    expect(repo.update).toHaveBeenCalledWith('o1', { stripePaymentIntentId: 'pi1' });
    repo.getOrderById.mockResolvedValue(null);
    await expect(service.createPaymentIntent('missing')).rejects.toBeInstanceOf(NotFoundException);
    repo.getOrderById.mockResolvedValue({ ...order, status: OrderStatus.SHIPPED });
    await expect(service.createPaymentIntent('o1')).rejects.toBeInstanceOf(BadRequestException);
  });

  it('handles successful webhooks and rejects invalid signatures', async () => {
    const event = { type: 'payment_intent.succeeded', data: { object: { metadata: { orderId: 'o1' } } } };
    stripe.constructEvent.mockReturnValue(event);
    await service.handleStripeWebhook(Buffer.from('body'), 'sig');
    expect(repo.update).toHaveBeenCalledWith('o1', { status: OrderStatus.CONFIRMED });
    stripe.constructEvent.mockImplementation(() => { throw new Error('bad signature'); });
    await expect(service.handleStripeWebhook(Buffer.from('bad'), 'sig')).rejects.toBeInstanceOf(BadRequestException);
  });
});
