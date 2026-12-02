import { NotFoundException } from '@nestjs/common';
import { ProductsRepository } from './products.repository';
import { ProductsService } from './products.service';

describe('ProductsService (unit)', () => {
  let service: ProductsService;
  let repo: jest.Mocked<ProductsRepository>;

  beforeEach(() => {
    repo = {
      create: jest.fn(),
      findBySlug: jest.fn().mockResolvedValue(null),
      findById: jest.fn(),
      findByIdWithImages: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      addImages: jest.fn(),
      findImagesByProductId: jest.fn(),
      findImageById: jest.fn(),
      updateImage: jest.fn(),
      deleteImage: jest.fn(),
      clearPrimary: jest.fn(),
      setPrimary: jest.fn(),
    } as unknown as jest.Mocked<ProductsRepository>;
    service = new ProductsService(repo);
  });

  it('creates products with unique slugs and adds supplied images', async () => {
    repo.findBySlug.mockResolvedValueOnce({ id: 'other' } as never);
    repo.create.mockResolvedValue({ id: 'p1' } as never);
    repo.addImages.mockResolvedValue({ count: 1 } as never);
    repo.findByIdWithImages.mockResolvedValue({ id: 'p1', images: [] } as never);

    const result = await service.create({
      name: 'Blue Mug',
      categoryId: 'c1',
      price: 1200,
      stock: 3,
      description: 'A mug',
      images: [{ url: '/mug.png', isPrimary: true }],
    } as never);

    expect(repo.create).toHaveBeenCalledWith('c1', expect.objectContaining({ slug: 'blue-mug-1' }));
    expect(repo.addImages).toHaveBeenCalledWith('p1', [{ url: '/mug.png', isPrimary: true }]);
    expect(result).toEqual({ id: 'p1', images: [] });
  });

  it('throws when a product does not exist', async () => {
    repo.findById.mockResolvedValue(null);
    await expect(service.findById('missing')).rejects.toBeInstanceOf(NotFoundException);
  });

  it('translates product filters and pagination to repository arguments', async () => {
    repo.findMany.mockResolvedValue([]);
    await service.findMany({ name: 'mug', priceMin: 100, priceMax: 500, sortBy: 'price', sortOrder: 'asc', limit: 12, offset: 4 });

    expect(repo.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ name: { contains: 'mug', mode: 'insensitive' }, price: { gte: 100, lte: 500 } }),
      { orderBy: { price: 'asc' }, take: 12, skip: 4 },
    );
  });
});
