import { PrismaClient } from '@prisma/client';
import { CATEGORIES_DATA } from './data/categories.data';

export async function seedCategories(prisma: PrismaClient) {
  console.log('  → Seeding categories...');

  const categoryMap = new Map<string, string>();

  for (const cat of CATEGORIES_DATA) {
    const parent = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: {
        name: cat.name,
        slug: cat.slug,
        imageUrl: cat.imageUrl,
        isValidated: true,
      },
    });
    categoryMap.set(parent.slug, parent.id);

    if (cat.children) {
      for (const child of cat.children) {
        const sub = await prisma.category.upsert({
          where: { slug: child.slug },
          update: {},
          create: {
            name: child.name,
            slug: child.slug,
            imageUrl: child.imageUrl,
            isValidated: true,
            parentId: parent.id,
          },
        });
        categoryMap.set(sub.slug, sub.id);
      }
    }
  }

  console.log(`     ✓ ${categoryMap.size} categories (7 parent + ${categoryMap.size - 7} sub)`);
  return categoryMap;
}
