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

  const users = await seedUsers(prisma);

  const categoryMap = await seedCategories(prisma);

  const products = await seedProducts(prisma, categoryMap);

  await seedReviews(prisma, users, products);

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
