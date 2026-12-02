import { DatabaseService } from '../database/database.service';
import { ProductsRepository } from './products.repository';

describe('ProductsRepository (database adapter)', () => {
  let repository: ProductsRepository;
  let db: any;

  beforeEach(() => {
    db = {
      product: { create: jest.fn(), findMany: jest.fn(), findFirst: jest.fn() },
      productImage: { createMany: jest.fn(), updateMany: jest.fn(), update: jest.fn() },
      $transaction: jest.fn((operations) => Promise.all(operations)),
    };
    repository = new ProductsRepository(db as DatabaseService);
  });

  it('connects new products to the requested category', async () => {
    db.product.create.mockResolvedValue({ id: 'p1' });
    await repository.create('c1', { name: 'Mug' } as never);
    expect(db.product.create).toHaveBeenCalledWith({
      data: { name: 'Mug', category: { connect: { id: 'c1' } } },
    });
  });

  it('applies defaults and stable ordering when adding product images', async () => {
    await repository.addImages('p1', [{ url: '/one.png' }, { url: '/two.png', position: 8, isPrimary: true }]);
    expect(db.productImage.createMany).toHaveBeenCalledWith({ data: [
      { productId: 'p1', url: '/one.png', position: 0, isPrimary: false },
      { productId: 'p1', url: '/two.png', position: 8, isPrimary: true },
    ] });
  });

  it('clears the old primary image before setting the new one in a transaction', async () => {
    db.productImage.updateMany.mockReturnValue('clear');
    db.productImage.update.mockReturnValue('set');
    await repository.setPrimary('p1', 'image2');
    expect(db.$transaction).toHaveBeenCalledWith(['clear', 'set']);
    expect(db.productImage.updateMany).toHaveBeenCalledWith({ where: { productId: 'p1' }, data: { isPrimary: false } });
    expect(db.productImage.update).toHaveBeenCalledWith({ where: { id: 'image2' }, data: { isPrimary: true } });
  });
});
