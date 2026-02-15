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

  // Create main categories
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

  // Create subcategories
  const subCategories: Record<string, string[]> = {
    Clothes: ['Shoes', 'Jackets', 'T-Shirts'],
    Electronics: ['Phones', 'Laptops', 'Accessories'],
    Home: ['Furniture', 'Kitchen', 'Decor'],
    Sports: ['Fitness', 'Outdoor', 'Sportswear'],
    Beauty: ['Skincare', 'Makeup', 'Haircare'],
  };

  const createdSub: Record<string, string> = {};

  for (const [parentName, subs] of Object.entries(subCategories)) {
    const parentId = createdMain[parentName];

    for (const sub of subs) {
      const subSlug = createSlug(sub);
      const res = await prisma.category.upsert({
        where: { slug: subSlug },
        update: {},
        create: {
          name: sub,
          slug: subSlug,
          isValidated: true,
          parentId,
        },
      });
      createdSub[sub] = res.id;
      console.log(`  ✅ Created sub-category: ${sub} (under ${parentName})`);
    }
  }

  // Create admin user
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
  const adminHashed = await argon2.hash(adminPassword);

  await prisma.user.upsert({
    where: { email: 'adminexample@example.com' },
    update: {},
    create: {
      email: 'adminexample@example.com',
      isEmailVerified: true,
      name: 'admin',
      password: adminHashed,
      role: Role.ADMIN,
    },
  });
  console.log('✅ Admin user created: admin@admin.com');

  // Create test user
  const testPassword = process.env.TEST_USER_PASSWORD || 'test123';
  const testHashed = await argon2.hash(testPassword);

  await prisma.user.upsert({
    where: { email: 'example@example.com' },
    update: {},
    create: {
      email: 'example@example.com',
      isEmailVerified: true,
      name: 'user',
      password: testHashed,
      role: Role.USER,
    },
  });
  console.log('✅ Test user created: example@example.com');

  // Create products for Electronics > Phones
  const phonesProducts = [
    {
      name: 'iPhone 15 Pro',
      price: 99900, // $999.00
      stock: 50,
      isFeatured: true,
      description:
        'The latest iPhone with A17 Pro chip, titanium design, and advanced camera system. Features a 6.1-inch Super Retina XDR display.',
      images: [
        {
          url: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800',
          position: 0,
          isPrimary: true,
        },
        {
          url: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800',
          position: 1,
          isPrimary: false,
        },
      ],
    },
    {
      name: 'Samsung Galaxy S24 Ultra',
      price: 119900, // $1199.00
      stock: 35,
      isFeatured: true,
      description:
        'Premium Android smartphone with S Pen, 200MP camera, and AI-powered features. 6.8-inch Dynamic AMOLED display.',
      images: [
        {
          url: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800',
          position: 0,
          isPrimary: true,
        },
        {
          url: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800',
          position: 1,
          isPrimary: false,
        },
      ],
    },
    {
      name: 'Google Pixel 8 Pro',
      price: 89900, // $899.00
      stock: 42,
      isFeatured: false,
      description:
        'Google flagship phone with Tensor G3 chip, exceptional camera AI, and pure Android experience. 6.7-inch LTPO OLED display.',
      images: [
        {
          url: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800',
          position: 0,
          isPrimary: true,
        },
        {
          url: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800',
          position: 1,
          isPrimary: false,
        },
      ],
    },
    {
      name: 'OnePlus 12',
      price: 79900, // $799.00
      stock: 60,
      isFeatured: false,
      description:
        'Flagship killer with Snapdragon 8 Gen 3, 100W fast charging, and Hasselblad camera. 6.82-inch AMOLED display with 120Hz.',
      images: [
        {
          url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800',
          position: 0,
          isPrimary: true,
        },
        {
          url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800',
          position: 1,
          isPrimary: false,
        },
      ],
    },
    {
      name: 'Xiaomi 14 Pro',
      price: 69900, // $699.00
      stock: 55,
      isFeatured: false,
      description:
        'High-performance smartphone with Leica optics, Snapdragon 8 Gen 3, and premium build. 6.73-inch AMOLED screen.',
      images: [
        {
          url: 'https://images.unsplash.com/photo-1592286927505-b6e1b4cb0b8d?w=800',
          position: 0,
          isPrimary: true,
        },
        {
          url: 'https://images.unsplash.com/photo-1592286927505-b6e1b4cb0b8d?w=800',
          position: 1,
          isPrimary: false,
        },
      ],
    },
  ];

  const phonesCategoryId = createdSub['Phones'];

  for (const product of phonesProducts) {
    const productSlug = createSlug(product.name);
    const { images, ...productData } = product;

    await prisma.product.upsert({
      where: { slug: productSlug },
      update: {},
      create: {
        ...productData,
        slug: productSlug,
        categoryId: phonesCategoryId,
        images: {
          create: images,
        },
      },
    });
    console.log(`  📱 Created product: ${product.name}`);
  }

  // Create products for Clothes > Shoes
  const shoesProducts = [
    {
      name: 'Nike Air Max 90',
      price: 12999, // $129.99
      stock: 100,
      isFeatured: true,
      description:
        'Classic Nike sneakers with iconic Air cushioning and retro design. Perfect for everyday wear with premium leather and mesh upper.',
      images: [
        {
          url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',
          position: 0,
          isPrimary: true,
        },
        {
          url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',
          position: 1,
          isPrimary: false,
        },
      ],
    },
    {
      name: 'Adidas Ultraboost 23',
      price: 18999, // $189.99
      stock: 75,
      isFeatured: true,
      description:
        'Premium running shoes with responsive Boost cushioning and Primeknit upper. Energy-returning comfort for all-day wear.',
      images: [
        {
          url: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800',
          position: 0,
          isPrimary: true,
        },
        {
          url: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800',
          position: 1,
          isPrimary: false,
        },
      ],
    },
    {
      name: 'Converse Chuck Taylor All Star',
      price: 5999, // $59.99
      stock: 150,
      isFeatured: false,
      description:
        'Timeless canvas sneakers with iconic design. Versatile and comfortable for casual everyday style.',
      images: [
        {
          url: 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=800',
          position: 0,
          isPrimary: true,
        },
        {
          url: 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=800',
          position: 1,
          isPrimary: false,
        },
      ],
    },
    {
      name: 'Vans Old Skool',
      price: 6999, // $69.99
      stock: 120,
      isFeatured: false,
      description:
        'Skate shoes with signature side stripe and durable suede/canvas construction. Classic style meets skateboarding heritage.',
      images: [
        {
          url: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800',
          position: 0,
          isPrimary: true,
        },
        {
          url: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800',
          position: 1,
          isPrimary: false,
        },
      ],
    },
    {
      name: 'New Balance 574',
      price: 8999, // $89.99
      stock: 90,
      isFeatured: false,
      description:
        'Retro-inspired sneakers with ENCAP cushioning technology. Comfortable lifestyle shoes with suede and mesh upper.',
      images: [
        {
          url: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=800',
          position: 0,
          isPrimary: true,
        },
        {
          url: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=800',
          position: 1,
          isPrimary: false,
        },
      ],
    },
  ];

  const shoesCategoryId = createdSub['Shoes'];

  for (const product of shoesProducts) {
    const productSlug = createSlug(product.name);
    const { images, ...productData } = product;

    await prisma.product.upsert({
      where: { slug: productSlug },
      update: {},
      create: {
        ...productData,
        slug: productSlug,
        categoryId: shoesCategoryId,
        images: {
          create: images,
        },
      },
    });
    console.log(`  👟 Created product: ${product.name}`);
  }

  // Get created products for reviews
  const iphone = await prisma.product.findUnique({
    where: { slug: createSlug('iPhone 15 Pro') },
  });
  const samsung = await prisma.product.findUnique({
    where: { slug: createSlug('Samsung Galaxy S24 Ultra') },
  });
  const pixel = await prisma.product.findUnique({
    where: { slug: createSlug('Google Pixel 8 Pro') },
  });

  // Get users for reviews
  const testUser = await prisma.user.findUnique({
    where: { email: 'example@example.com' },
  });
  const adminUser = await prisma.user.findUnique({
    where: { email: 'adminexample@example.com' },
  });

  // Create reviews (note: each user can only review a product once due to @@unique([userId, productId]))
  if (iphone && testUser) {
    await prisma.review.upsert({
      where: { userId_productId: { userId: testUser.id, productId: iphone.id } },
      update: {},
      create: {
        title: 'Amazing flagship phone',
        body: 'The iPhone 15 Pro is absolutely incredible. The titanium design feels premium and the camera quality is outstanding. The A17 Pro chip handles everything I throw at it with ease.',
        rating: 5,
        userId: testUser.id,
        productId: iphone.id,
      },
    });
    console.log('  ⭐ Created review for iPhone 15 Pro (test user)');
  }

  if (iphone && adminUser) {
    await prisma.review.upsert({
      where: { userId_productId: { userId: adminUser.id, productId: iphone.id } },
      update: {},
      create: {
        title: 'Great but expensive',
        body: 'Love the phone but the price is quite high. The display is beautiful and iOS is smooth as always. Battery life could be better.',
        rating: 4,
        userId: adminUser.id,
        productId: iphone.id,
      },
    });
    console.log('  ⭐ Created review for iPhone 15 Pro (admin user)');
  }

  if (samsung && testUser) {
    await prisma.review.upsert({
      where: { userId_productId: { userId: testUser.id, productId: samsung.id } },
      update: {},
      create: {
        title: 'Best Android phone',
        body: 'The S24 Ultra is the best Android phone I have ever used. The S Pen is incredibly useful and the 200MP camera takes stunning photos. Screen is gorgeous!',
        rating: 5,
        userId: testUser.id,
        productId: samsung.id,
      },
    });
    console.log('  ⭐ Created review for Samsung Galaxy S24 Ultra (test user)');
  }

  if (samsung && adminUser) {
    await prisma.review.upsert({
      where: { userId_productId: { userId: adminUser.id, productId: samsung.id } },
      update: {},
      create: {
        title: 'Powerful but heavy',
        body: 'Amazing performance and features but the phone is quite heavy to hold for long periods. The camera zoom is unmatched though.',
        rating: 4,
        userId: adminUser.id,
        productId: samsung.id,
      },
    });
    console.log('  ⭐ Created review for Samsung Galaxy S24 Ultra (admin user)');
  }

  if (pixel && testUser) {
    await prisma.review.upsert({
      where: { userId_productId: { userId: testUser.id, productId: pixel.id } },
      update: {},
      create: {
        title: 'Pure Android experience',
        body: 'Love the clean Android experience and the camera AI features are incredible. Google Photos integration is seamless. Best software updates in the industry.',
        rating: 5,
        userId: testUser.id,
        productId: pixel.id,
      },
    });
    console.log('  ⭐ Created review for Google Pixel 8 Pro (test user)');
  }

  if (pixel && adminUser) {
    await prisma.review.upsert({
      where: { userId_productId: { userId: adminUser.id, productId: pixel.id } },
      update: {},
      create: {
        title: 'Good value for money',
        body: 'Great phone at a competitive price point. Camera is excellent as expected from Google. Battery life is decent but not the best.',
        rating: 4,
        userId: adminUser.id,
        productId: pixel.id,
      },
    });
    console.log('  ⭐ Created review for Google Pixel 8 Pro (admin user)');
  }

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
