import { Test, TestingModule } from '@nestjs/testing';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { CreateProductImageDto } from 'src/products/dto/create-product-image.dto';
import type { IResponse } from 'src/common/interfaces/general.response';

describe('ProductsController (unit)', () => {
  let controller: ProductsController;
  let service: ProductsService;

  const sampleProduct: CreateProductDto = {
    name: 'Test Product',
    price: 1000,
    stock: 10,
    isFeatured: true,
    description: 'Test product description',
    categoryId: '550e8400-e29b-41d4-a716-446655440000',
    images: [
      { url: 'http://image1.png', position: 0, isPrimary: true },
      { url: 'http://image2.png', position: 1 },
    ],
  };

  const createdProduct = {
    id: 'product-123',
    ...sampleProduct,
    salesCount: 100,
    averageRating: 4.5,
    reviewCount: 20,
    images: sampleProduct.images.map((img, idx) => ({ ...img, id: `image-${idx}` })),
  };

  const bestSellerProducts = [
    { ...createdProduct, id: 'product-1', salesCount: 500 },
    { ...createdProduct, id: 'product-2', salesCount: 300 },
    { ...createdProduct, id: 'product-3', salesCount: 200 },
  ];

  const topRatedProducts = [
    { ...createdProduct, id: 'product-1', averageRating: 4.9, reviewCount: 50 },
    { ...createdProduct, id: 'product-2', averageRating: 4.7, reviewCount: 30 },
    { ...createdProduct, id: 'product-3', averageRating: 4.5, reviewCount: 20 },
  ];

  const featuredProducts = [
    { ...createdProduct, id: 'product-1', isFeatured: true },
    { ...createdProduct, id: 'product-2', isFeatured: true },
  ];

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductsController],
      providers: [
        {
          provide: ProductsService,
          useValue: {
            create: jest.fn().mockResolvedValue(createdProduct),
            update: jest.fn().mockResolvedValue({
              ...createdProduct,
              name: 'Updated Product Name',
              images: [
                { id: 'image-0', url: 'http://image1-updated.png', position: 0, isPrimary: true },
              ],
            }),
            findById: jest.fn().mockResolvedValue(createdProduct),
            findByIdWithImages: jest.fn().mockResolvedValue(createdProduct),
            findMany: jest.fn().mockResolvedValue([createdProduct]),
            getBestSellers: jest.fn().mockResolvedValue(bestSellerProducts),
            getTopRated: jest.fn().mockResolvedValue(topRatedProducts),
            getFeatured: jest.fn().mockResolvedValue(featuredProducts),
            addImages: jest
              .fn()
              .mockResolvedValue([{ id: 'image-2', url: 'http://image3.png', position: 2 }]),
            deleteImage: jest.fn().mockResolvedValue(null),
            delete: jest.fn().mockResolvedValue(null),
          },
        },
      ],
    }).compile();

    controller = module.get<ProductsController>(ProductsController);
    service = module.get<ProductsService>(ProductsService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create a product', async () => {
    const result: IResponse<any> = await controller.create(sampleProduct);
    expect(result.success).toBe(true);
    expect(result.data.name).toBe(sampleProduct.name);
    expect(result.data.images).toHaveLength(2);
  });

  it('should update product name and image', async () => {
    const updateDto: UpdateProductDto = {
      name: 'Updated Product Name',
      images: [{ id: 'image-0', url: 'http://image1-updated.png', position: 0, isPrimary: true }],
    };
    const result: IResponse<any> = await controller.update('product-123', updateDto);
    expect(result.success).toBe(true);
    expect(result.data.name).toBe(updateDto.name);
    expect(result.data.images[0].url).toBe('http://image1-updated.png');
  });

  it('should get product by ID with images', async () => {
    const result: IResponse<any> = await controller.getByIdWithImages('product-123');
    expect(result.success).toBe(true);
    expect(result.data.id).toBe('product-123');
    expect(result.data.images.length).toBeGreaterThanOrEqual(2);
  });

  it('should get many products with filters', async () => {
    const filters = { name: 'Test' };
    const result: IResponse<any> = await controller.getMany(filters);
    expect(result.success).toBe(true);
    expect(result.data.length).toBeGreaterThan(0);
  });

  it('should get best selling products', async () => {
    const result: IResponse<any> = await controller.getBestSellers(10);
    expect(result.success).toBe(true);
    expect(result.data).toHaveLength(3);
    expect(result.data[0].salesCount).toBeGreaterThanOrEqual(result.data[1].salesCount);
    expect(service.getBestSellers).toHaveBeenCalledWith(10, undefined);
  });

  it('should get best selling products by category', async () => {
    const categoryId = '550e8400-e29b-41d4-a716-446655440000';
    const result: IResponse<any> = await controller.getBestSellers(5, categoryId);
    expect(result.success).toBe(true);
    expect(result.data).toHaveLength(3);
    expect(service.getBestSellers).toHaveBeenCalledWith(5, categoryId);
  });

  it('should get top rated products', async () => {
    const result: IResponse<any> = await controller.getTopRated(10);
    expect(result.success).toBe(true);
    expect(result.data).toHaveLength(3);
    expect(result.data[0].averageRating).toBeGreaterThanOrEqual(result.data[1].averageRating);
    expect(service.getTopRated).toHaveBeenCalledWith(10, undefined, 5);
  });

  it('should get top rated products by category with custom min reviews', async () => {
    const categoryId = '550e8400-e29b-41d4-a716-446655440000';
    const result: IResponse<any> = await controller.getTopRated(5, categoryId, 10);
    expect(result.success).toBe(true);
    expect(result.data).toHaveLength(3);
    expect(service.getTopRated).toHaveBeenCalledWith(5, categoryId, 10);
  });

  it('should get featured products', async () => {
    const result: IResponse<any> = await controller.getFeatured(10);
    expect(result.success).toBe(true);
    expect(result.data).toHaveLength(2);
    expect(result.data.every((p: any) => p.isFeatured)).toBe(true);
    expect(service.getFeatured).toHaveBeenCalledWith(10);
  });

  it('should add a new image to product', async () => {
    const newImages: CreateProductImageDto[] = [{ url: 'http://image3.png', position: 2 }];
    const result: IResponse<any> = await controller.addImages('product-123', newImages);
    expect(result.success).toBe(true);
    expect(result.data).toHaveLength(1);
  });

  it('should delete a product image', async () => {
    const result: IResponse<any> = await controller.deleteImage('image-1');
    expect(result.success).toBe(true);
  });

  it('should delete a product', async () => {
    const result: IResponse<any> = await controller.delete('product-123');
    expect(result.success).toBe(true);
  });
});
