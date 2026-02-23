import { PrismaClient, User, Product } from '@prisma/client';
import { pickReview } from './data/reviews.data';

const REVIEWS_PER_USER = 5;

export async function seedReviews(prisma: PrismaClient, users: User[], products: Product[]) {
  console.log('  → Seeding reviews...');

  let created = 0;

  for (let ui = 0; ui < users.length; ui++) {
    const user = users[ui];

    const step = Math.floor(products.length / REVIEWS_PER_USER);
    const productPicks = Array.from(
      { length: REVIEWS_PER_USER },
      (_, i) => products[(ui * 3 + i * step) % products.length],
    );

    const seen = new Set<string>();
    const uniquePicks = productPicks.filter((p) => {
      if (seen.has(p.id)) return false;
      seen.add(p.id);
      return true;
    });

    for (let pi = 0; pi < uniquePicks.length; pi++) {
      const product = uniquePicks[pi];
      const review = pickReview(ui, pi);

      await prisma.review.upsert({
        where: { userId_productId: { userId: user.id, productId: product.id } },
        update: {},
        create: {
          userId: user.id,
          productId: product.id,
          rating: review.rating,
          title: review.title,
          body: review.body,
        },
      });
      created++;
    }
  }

  const productIds = [
    ...new Set(
      (await prisma.review.findMany({ select: { productId: true } })).map((r) => r.productId),
    ),
  ];

  for (const productId of productIds) {
    const agg = await prisma.review.aggregate({
      where: { productId },
      _avg: { rating: true },
      _count: true,
    });

    await prisma.product.update({
      where: { id: productId },
      data: {
        averageRating: agg._avg.rating ?? 0,
        reviewCount: agg._count,
      },
    });
  }

  console.log(`     ✓ ${created} reviews`);
}
