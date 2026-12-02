import { DatabaseService } from '../src/database/database.service';
import { ProductsRepository } from '../src/products/products.repository';

const databaseUrl = process.env.TEST_DATABASE_URL;
const databaseSuite = databaseUrl ? describe : describe.skip;

databaseSuite('PostgreSQL integration (Prisma ↔ PostgreSQL)', () => {
  let db: DatabaseService;
  let repository: ProductsRepository;
  let categoryId: string;
  let productId: string;
  let imageIds: string[];

  beforeAll(async () => {
    process.env.DATABASE_URL = databaseUrl;
    db = new DatabaseService();
    repository = new ProductsRepository(db);
    await db.$connect();

    const suffix = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const category = await db.category.create({
      data: { name: `Integration ${suffix}`, slug: `integration-${suffix}` },
    });
    categoryId = category.id;

    const product = await db.product.create({
      data: {
        name: 'Database test product',
        slug: `database-test-${suffix}`,
        price: 1700,
        stock: 2,
        description: 'Created by the PostgreSQL integration test',
        category: { connect: { id: categoryId } },
        images: {
          create: [
            { url: `/integration-${suffix}-one.png`, position: 0, isPrimary: true },
            { url: `/integration-${suffix}-two.png`, position: 1, isPrimary: false },
          ],
        },
      },
      include: { images: true },
    });
    productId = product.id;
    imageIds = product.images.map(({ id }) => id);
  });

  afterAll(async () => {
    if (productId) await db.product.delete({ where: { id: productId } });
    if (categoryId) await db.category.delete({ where: { id: categoryId } });
    if (db) await db.$disconnect();
  });

  it('reads persisted products and images through the repository query', async () => {
    const products = await repository.findMany(
      { id: productId, categoryId },
      { orderBy: { createdAt: 'desc' }, take: 10, skip: 0 },
    );

    expect(products).toHaveLength(1);
    expect(products[0].price).toBe(1700);
    expect(products[0].images).toHaveLength(1);
    expect(products[0].images[0].isPrimary).toBe(true);
  });

  it('persists primary image changes atomically through the repository', async () => {
    await repository.setPrimary(productId, imageIds[1]);
    const images = await repository.findImagesByProductId(productId);

    expect(images.filter((image) => image.isPrimary).map((image) => image.id)).toEqual([imageIds[1]]);
  });
});
