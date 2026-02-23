import { PrismaClient } from '@prisma/client';
import { PRODUCTS_DATA } from './data/products.data';

export async function seedProducts(prisma: PrismaClient, categoryMap: Map<string, string>) {
  console.log('  → Seeding products...');

  const products: any[] = [];

  for (const p of PRODUCTS_DATA) {
    const categoryId = categoryMap.get(p.categorySlug);
    if (!categoryId) {
      console.warn(`     ⚠ Category slug "${p.categorySlug}" not found — skipping "${p.name}"`);
      continue;
    }

    const product = await prisma.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
        name: p.name,
        slug: p.slug,
        price: p.price,
        stock: p.stock,
        description: p.description,
        categoryId,
        isFeatured: Math.random() > 0.7,
        salesCount: Math.floor(Math.random() * 500),
        images: {
          create: p.images,
        },
      },
    });

    products.push(product);
  }

  console.log(`     ✓ ${products.length} products`);
  return products;
}
