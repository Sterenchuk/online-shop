import { PrismaClient, Role } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import * as argon2 from 'argon2';
import 'dotenv/config';

// Create the adapter
const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

// Pass adapter to PrismaClient
const prisma = new PrismaClient({
  adapter,
  log: ['query', 'info', 'warn', 'error'],
});

function createSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

async function main() {
  console.log('🚀 Starting database seeding...');

  await prisma.$connect();
  console.log('✅ Connected to database');

  // Rest of your seeding code stays the same...
  const mainCategories = [
    { name: 'Clothes' },
    { name: 'Electronics' },
    { name: 'Home' },
    { name: 'Sports' },
    { name: 'Beauty' },
  ];

  const createdMain: Record<string, string> = {};

  for (const cat of mainCategories) {
    const categorySlug = createSlug(cat.name);
    const res = await prisma.category.upsert({
      where: { slug: categorySlug },
      update: {},
      create: {
        name: cat.name,
        slug: categorySlug,
        isValidated: true,
        parentId: null,
      },
    });

    createdMain[cat.name] = res.id;
    console.log(`✅ Created main category: ${cat.name}`);
  }

  const subCategories: Record<string, string[]> = {
    Clothes: ['Shoes', 'Jackets', 'T-Shirts'],
    Electronics: ['Phones', 'Laptops', 'Accessories'],
    Home: ['Furniture', 'Kitchen', 'Decor'],
    Sports: ['Fitness', 'Outdoor', 'Sportswear'],
    Beauty: ['Skincare', 'Makeup', 'Haircare'],
  };

  for (const [parentName, subs] of Object.entries(subCategories)) {
    const parentId = createdMain[parentName];

    for (const sub of subs) {
      const subSlug = createSlug(sub);
      await prisma.category.upsert({
        where: { slug: subSlug },
        update: {},
        create: {
          name: sub,
          slug: subSlug,
          isValidated: true,
          parentId,
        },
      });
      console.log(`  ✅ Created sub-category: ${sub} (under ${parentName})`);
    }
  }

  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
  const adminHashed = await argon2.hash(adminPassword);

  await prisma.user.upsert({
    where: { email: 'admin@admin.com' },
    update: {},
    create: {
      email: 'admin@admin.com',
      name: 'admin',
      password: adminHashed,
      role: Role.ADMIN,
    },
  });
  console.log('✅ Admin user created: admin@admin.com');

  const testPassword = process.env.TEST_USER_PASSWORD || 'test123';
  const testHashed = await argon2.hash(testPassword);

  await prisma.user.upsert({
    where: { email: 'test@test.com' },
    update: {},
    create: {
      email: 'test@test.com',
      name: 'user',
      password: testHashed,
      role: Role.USER,
    },
  });
  console.log('✅ Test user created: test@test.com');

  console.log('✅ Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error('Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
