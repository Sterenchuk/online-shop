import { PrismaClient } from '@prisma/client';
import { hashPassword } from 'src/common/helpers/passwords/hash-password';
import { USERS_DATA } from './data/users.data';

export async function seedUsers(prisma: PrismaClient) {
  console.log('  → Seeding users...');

  const passwordHash = await hashPassword('Password123!');

  const users = await Promise.all(
    USERS_DATA.map((u) =>
      prisma.user.upsert({
        where: { email: u.email },
        update: {},
        create: {
          name: u.name,
          email: u.email,
          password: passwordHash,
          isEmailVerified: true,
          role: 'USER',
        },
      }),
    ),
  );

  console.log(`     ✓ ${users.length} users`);
  return users;
}
