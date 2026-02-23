import { PrismaClient, User } from '@prisma/client';
import { ADDRESSES_DATA } from './data/addresses.data';

export async function seedAddresses(prisma: PrismaClient, users: User[]) {
  console.log('  → Seeding shipping addresses...');

  let created = 0;

  for (let i = 0; i < users.length; i++) {
    const user = users[i];
    const addrData = ADDRESSES_DATA[i % ADDRESSES_DATA.length];

    const existing = await prisma.shippingAddress.findFirst({
      where: { userId: user.id },
    });

    if (!existing) {
      await prisma.shippingAddress.create({
        data: {
          userId: user.id,
          label: addrData.label,
          fullName: addrData.fullName,
          address: addrData.address,
          city: addrData.city,
          country: addrData.country,
          postalCode: addrData.postalCode,
          phone: addrData.phone,
          isDefault: true,
        },
      });
      created++;
    }
  }

  console.log(`     ✓ ${created} shipping addresses`);
}
