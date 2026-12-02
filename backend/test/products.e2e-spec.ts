import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { DatabaseService } from '../src/database/database.service';
import { JwtAuthGuard } from '../src/auth/guards/jwt-auth.guard';
import { ProductsModule } from '../src/products/products.module';

describe('Products HTTP integration (controller → service → repository → database)', () => {
  let app: INestApplication;
  const product = {
    id: 'product-1',
    name: 'Blue Mug',
    description: 'Ceramic mug',
    price: 1200,
    stock: 4,
    salesCount: 9,
    averageRating: 4.5,
    reviewCount: 3,
    categoryId: 'category-1',
    images: [],
  };
  const database = {
    product: { findMany: jest.fn() },
  };

  beforeAll(async () => {
    database.product.findMany.mockResolvedValue([product]);

    const module = await Test.createTestingModule({ imports: [ProductsModule] })
      .overrideProvider(DatabaseService)
      .useValue(database)
      .overrideGuard(JwtAuthGuard)
      .useValue({ canActivate: () => true })
      .compile();

    app = module.createNestApplication();
    app.setGlobalPrefix('shop');
    app.useGlobalPipes(new ValidationPipe({ transform: true, whitelist: true, forbidNonWhitelisted: true }));
    await app.init();
  });

  afterAll(async () => app.close());

  beforeEach(() => database.product.findMany.mockClear());

  it('filters and paginates products over HTTP, then returns database results', async () => {
    await request(app.getHttpServer())
      .get('/shop/products')
      .query({ name: 'Mug', priceMin: '100', limit: '5', sortBy: 'createdAt', sortOrder: 'asc' })
      .expect(200)
      .expect({ success: true, data: [product] });

    expect(database.product.findMany).toHaveBeenCalledWith({
      where: {
        name: { contains: 'Mug', mode: 'insensitive' },
        price: { gte: 100 },
      },
      orderBy: { createdAt: 'asc' },
      take: 5,
      skip: 0,
      include: { images: { where: { isPrimary: true } } },
    });
  });

  it('rejects invalid query parameters before reaching the database', async () => {
    await request(app.getHttpServer())
      .get('/shop/products')
      .query({ priceMin: '0' })
      .expect(400);

    expect(database.product.findMany).not.toHaveBeenCalled();
  });
});
