import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import { seedUsers } from './seedUsers';
import { seedCategories } from './seedCategories';
import { seedProducts } from './seedProducts';
import { seedReviews } from './seedReviews';
import { seedAddresses } from './seedAddresses';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('\n🌱 Starting database seed...\n');

  // 1. Users
  const users = await seedUsers(prisma);

  // 2. Categories  (returns slug → id map)
  const categoryMap = await seedCategories(prisma);

  // 3. Products
  const products = await seedProducts(prisma, categoryMap);

  // 4. Reviews  (5 per user across various products)
  await seedReviews(prisma, users, products);

  // 5. Shipping addresses  (1 per user)
  await seedAddresses(prisma, users);

  console.log('\n✅ Seed complete!\n');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
