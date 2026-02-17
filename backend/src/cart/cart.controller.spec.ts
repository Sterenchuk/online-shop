import { Test, TestingModule } from '@nestjs/testing';
import { CartController } from './cart.controller';
import { CartService } from './cart.service';
import { AddItemDto } from './dto/add-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';
import type { IResponse } from 'src/common/interfaces/general.response';

describe('CartController (unit)', () => {
  let controller: CartController;
  let service: CartService;

  const userId = '550e8400-e29b-41d4-a716-446655440000';
  const cartId = 'cart-123';
  const productId = 'product-456';
  const itemId = 'item-789';

  const mockProduct = {
    id: productId,
    name: 'Test Product',
    price: 1000,
    stock: 50,
    description: 'Test description',
    slug: 'test-product',
    isFeatured: false,
    salesCount: 0,
    averageRating: 0,
    reviewCount: 0,
    categoryId: 'category-123',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockCartItem = {
    id: itemId,
    cartId,
    productId,
    quantity: 2,
    product: mockProduct,
  };

  const mockCart = {
    id: cartId,
    userId,
    createdAt: new Date(),
    updatedAt: new Date(),
    items: [mockCartItem],
  };

  const mockEmptyCart = {
    id: cartId,
    userId,
    createdAt: new Date(),
    updatedAt: new Date(),
    items: [],
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CartController],
      providers: [
        {
          provide: CartService,
          useValue: {
            getOrCreateCart: jest.fn().mockResolvedValue(mockCart),
            getCart: jest.fn().mockResolvedValue(mockCart),
            getAllItems: jest.fn().mockResolvedValue([mockCartItem]),
            addItem: jest.fn().mockResolvedValue(mockCartItem),
            updateItem: jest.fn().mockResolvedValue({ ...mockCartItem, quantity: 5 }),
            removeItem: jest.fn().mockResolvedValue(undefined),
            clearCart: jest.fn().mockResolvedValue(undefined),
          },
        },
      ],
    }).compile();

    controller = module.get<CartController>(CartController);
    service = module.get<CartService>(CartService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('createCart', () => {
    it('should create or get existing cart for user', async () => {
      const result: IResponse<any> = await controller.createCart(userId);

      expect(result.success).toBe(true);
      expect(result.data).toEqual(mockCart);
      expect(result.message).toBe('Cart created successfully');
      expect(service.getOrCreateCart).toHaveBeenCalledWith(userId);
    });
  });

  describe('getCart', () => {
    it('should get cart with items for current user', async () => {
      const result: IResponse<any> = await controller.getCart(userId);

      expect(result.success).toBe(true);
      expect(result.data).toEqual(mockCart);
      expect(result.data.items).toHaveLength(1);
      expect(service.getCart).toHaveBeenCalledWith(userId);
    });
  });

  describe('getAllItems', () => {
    it('should get all items in cart', async () => {
      const result: IResponse<any[]> = await controller.getAllItems(userId);

      expect(result.success).toBe(true);
      expect(result.data).toHaveLength(1);
      expect(result.data[0]).toEqual(mockCartItem);
      expect(service.getAllItems).toHaveBeenCalledWith(userId);
    });
  });

  describe('addItem', () => {
    it('should add new item to cart', async () => {
      const addItemDto: AddItemDto = {
        productId,
        quantity: 2,
      };

      const result: IResponse<any> = await controller.addItem(userId, addItemDto);

      expect(result.success).toBe(true);
      expect(result.data).toEqual(mockCartItem);
      expect(result.message).toBe('Item added to cart');
      expect(service.addItem).toHaveBeenCalledWith(userId, productId, 2);
    });

    it('should add item with default quantity of 1', async () => {
      const addItemDto: AddItemDto = {
        productId,
        quantity: 1,
      };

      await controller.addItem(userId, addItemDto);

      expect(service.addItem).toHaveBeenCalledWith(userId, productId, 1);
    });
  });

  describe('updateItem', () => {
    it('should update item quantity', async () => {
      const updateItemDto: UpdateItemDto = {
        quantityChange: 3,
      };

      const result: IResponse<any> = await controller.updateItem(itemId, updateItemDto);

      expect(result.success).toBe(true);
      expect(result.data.quantity).toBe(5);
      expect(result.message).toBe('Cart item updated');
      expect(service.updateItem).toHaveBeenCalledWith(itemId, 3);
    });

    it('should decrease item quantity', async () => {
      const updateItemDto: UpdateItemDto = {
        quantityChange: -1,
      };

      await controller.updateItem(itemId, updateItemDto);

      expect(service.updateItem).toHaveBeenCalledWith(itemId, -1);
    });
  });

  describe('removeItem', () => {
    it('should remove item from cart', async () => {
      const result: IResponse<null> = await controller.removeItem(userId, itemId);

      expect(result.success).toBe(true);
      expect(result.data).toBeNull();
      expect(result.message).toBe('Cart item removed');
      expect(service.removeItem).toHaveBeenCalledWith(itemId);
    });
  });

  describe('clearCart', () => {
    it('should clear all items from cart', async () => {
      const result: IResponse<null> = await controller.clearCart(userId);

      expect(result.success).toBe(true);
      expect(result.data).toBeNull();
      expect(result.message).toBe('Cart cleared');
      expect(service.clearCart).toHaveBeenCalledWith(userId);
    });
  });
});
