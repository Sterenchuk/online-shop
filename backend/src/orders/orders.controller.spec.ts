import { Test, TestingModule } from '@nestjs/testing';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { CheckoutOrderDto } from './dto/checkout-order.dto';
import { UpdateShippingDto } from './dto/update-shipping.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import { OrderStatus } from '@prisma/client';
import type { IResponse } from 'src/common/interfaces/general.response';

describe('OrdersController (unit)', () => {
  let controller: OrdersController;
  let service: OrdersService;

  const userId = '550e8400-e29b-41d4-a716-446655440000';
  const orderId = 'order-123';
  const productId = 'product-456';

  const mockProduct = {
    id: productId,
    name: 'Test Product',
    price: 1000,
    stock: 50,
    description: 'Test description',
  };

  const mockOrderItem = {
    id: 'item-123',
    orderId,
    productId,
    productName: mockProduct.name,
    unitPrice: mockProduct.price,
    quantity: 2,
    product: mockProduct,
  };

  const mockOrder = {
    id: orderId,
    userId,
    status: OrderStatus.PENDING,
    totalAmount: 2000,
    fullName: 'John Doe',
    address: '123 Main St',
    city: 'New York',
    country: 'USA',
    postalCode: '10001',
    phone: '+1234567890',
    createdAt: new Date(),
    items: [mockOrderItem],
  };

  const mockPaymentIntent = {
    clientSecret: 'pi_test_secret_123',
    orderId,
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [OrdersController],
      providers: [
        {
          provide: OrdersService,
          useValue: {
            checkout: jest.fn().mockResolvedValue(mockOrder),
            getUserOrders: jest.fn().mockResolvedValue([mockOrder]),
            getUserOrderDetails: jest.fn().mockResolvedValue(mockOrder),
            cancelOrder: jest.fn().mockResolvedValue(true),
            updateOrderStatus: jest.fn().mockResolvedValue({
              ...mockOrder,
              status: OrderStatus.CONFIRMED,
            }),
            updateShippingInfo: jest.fn().mockResolvedValue({
              ...mockOrder,
              address: '456 New St',
            }),
            createPaymentIntent: jest.fn().mockResolvedValue(mockPaymentIntent),
            handleStripeWebhook: jest.fn().mockResolvedValue(undefined),
          },
        },
      ],
    }).compile();

    controller = module.get<OrdersController>(OrdersController);
    service = module.get<OrdersService>(OrdersService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('checkout', () => {
    it('should create an order from cart', async () => {
      const checkoutDto: CheckoutOrderDto = {
        fullName: 'John Doe',
        address: '123 Main St',
        city: 'New York',
        country: 'USA',
        postalCode: '10001',
        phone: '+1234567890',
      };

      const result: IResponse<any> = await controller.checkout(userId, checkoutDto);

      expect(result.success).toBe(true);
      expect(result.data).toEqual(mockOrder);
      expect(result.message).toBe('Order created successfully');
      expect(service.checkout).toHaveBeenCalledWith(userId, checkoutDto);
    });

    it('should create order with optional phone', async () => {
      const checkoutDto: CheckoutOrderDto = {
        fullName: 'John Doe',
        address: '123 Main St',
        city: 'New York',
        country: 'USA',
        postalCode: '10001',
      };

      await controller.checkout(userId, checkoutDto);

      expect(service.checkout).toHaveBeenCalledWith(userId, checkoutDto);
    });
  });

  describe('payOrder', () => {
    it('should create payment intent for an order', async () => {
      const result: IResponse<any> = await controller.payOrder(orderId);

      expect(result.success).toBe(true);
      expect(result.data).toEqual(mockPaymentIntent);
      expect(result.data.clientSecret).toBeDefined();
      expect(result.message).toBe('Payment intent created. Use client_secret to complete payment.');
      expect(service.createPaymentIntent).toHaveBeenCalledWith(orderId);
    });
  });

  describe('stripeWebhook', () => {
    it('should handle stripe webhook successfully', async () => {
      const mockRequest = {
        headers: {
          'stripe-signature': 'whsec_test_signature',
        },
        rawBody: Buffer.from('{"type":"payment_intent.succeeded"}'),
      } as any;

      const result: IResponse<null> = await controller.stripeWebhook(mockRequest);

      expect(result.success).toBe(true);
      expect(result.data).toBeNull();
      expect(service.handleStripeWebhook).toHaveBeenCalledWith(
        mockRequest.rawBody,
        'whsec_test_signature',
      );
    });
  });

  describe('getUserOrders', () => {
    it('should get all orders for current user', async () => {
      const result: IResponse<any> = await controller.getUserOrders(userId);

      expect(result.success).toBe(true);
      expect(result.data).toHaveLength(1);
      expect(result.data[0]).toEqual(mockOrder);
      expect(service.getUserOrders).toHaveBeenCalledWith(userId);
    });
  });

  describe('getUserOrderDetails', () => {
    it('should get order details by id', async () => {
      const result: IResponse<any> = await controller.getUserOrderDetails(orderId);

      expect(result.success).toBe(true);
      expect(result.data).toEqual(mockOrder);
      expect(result.data.items).toHaveLength(1);
      expect(service.getUserOrderDetails).toHaveBeenCalledWith(orderId);
    });
  });

  describe('cancelOrder', () => {
    it('should cancel a pending order', async () => {
      const result: IResponse<any> = await controller.cancelOrder(orderId);

      expect(result.success).toBe(true);
      expect(result.data).toBeNull();
      expect(result.message).toBe('Order cancelled successfully');
      expect(service.cancelOrder).toHaveBeenCalledWith(orderId);
    });
  });

  describe('updateOrderStatus', () => {
    it('should update order status', async () => {
      const updateStatusDto: UpdateOrderStatusDto = {
        newStatus: OrderStatus.CONFIRMED,
      };

      const result: IResponse<any> = await controller.updateOrderStatus(orderId, updateStatusDto);

      expect(result.success).toBe(true);
      expect(result.data.status).toBe(OrderStatus.CONFIRMED);
      expect(result.message).toBe('Order status updated');
      expect(service.updateOrderStatus).toHaveBeenCalledWith(orderId, OrderStatus.CONFIRMED);
    });

    it('should update to SHIPPED status', async () => {
      const updateStatusDto: UpdateOrderStatusDto = {
        newStatus: OrderStatus.SHIPPED,
      };

      jest.spyOn(service, 'updateOrderStatus').mockResolvedValue({
        ...mockOrder,
        status: OrderStatus.SHIPPED,
      });

      const result: IResponse<any> = await controller.updateOrderStatus(orderId, updateStatusDto);

      expect(result.data.status).toBe(OrderStatus.SHIPPED);
      expect(service.updateOrderStatus).toHaveBeenCalledWith(orderId, OrderStatus.SHIPPED);
    });

    it('should update to DELIVERED status', async () => {
      const updateStatusDto: UpdateOrderStatusDto = {
        newStatus: OrderStatus.DELIVERED,
      };

      jest.spyOn(service, 'updateOrderStatus').mockResolvedValue({
        ...mockOrder,
        status: OrderStatus.DELIVERED,
      });

      const result: IResponse<any> = await controller.updateOrderStatus(orderId, updateStatusDto);

      expect(result.data.status).toBe(OrderStatus.DELIVERED);
      expect(service.updateOrderStatus).toHaveBeenCalledWith(orderId, OrderStatus.DELIVERED);
    });
  });

  describe('updateShippingInfo', () => {
    it('should update shipping info for pending order', async () => {
      const updateShippingDto: UpdateShippingDto = {
        address: '456 New St',
        city: 'Los Angeles',
      };

      const result: IResponse<any> = await controller.updateShippingInfo(
        orderId,
        updateShippingDto,
      );

      expect(result.success).toBe(true);
      expect(result.data.address).toBe('456 New St');
      expect(result.message).toBe('Shipping info updated');
      expect(service.updateShippingInfo).toHaveBeenCalledWith(orderId, updateShippingDto);
    });

    it('should update only specific fields', async () => {
      const updateShippingDto: UpdateShippingDto = {
        phone: '+0987654321',
      };

      await controller.updateShippingInfo(orderId, updateShippingDto);

      expect(service.updateShippingInfo).toHaveBeenCalledWith(orderId, updateShippingDto);
    });

    it('should update full shipping info', async () => {
      const updateShippingDto: UpdateShippingDto = {
        fullName: 'Jane Doe',
        address: '789 Different Ave',
        city: 'Chicago',
        country: 'USA',
        postalCode: '60601',
        phone: '+1122334455',
      };

      await controller.updateShippingInfo(orderId, updateShippingDto);

      expect(service.updateShippingInfo).toHaveBeenCalledWith(orderId, updateShippingDto);
    });
  });
});
