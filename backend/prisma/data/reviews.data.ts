export const REVIEW_POOL: { title: string; body: string; rating: number }[] = [
  {
    rating: 5,
    title: 'Absolutely love it!',
    body: 'Exceeded all my expectations. The build quality is exceptional and it arrived well-packaged.',
  },
  {
    rating: 5,
    title: 'Best purchase this year',
    body: "I've tried many similar products and this is by far the best. Would recommend to everyone.",
  },
  {
    rating: 4,
    title: 'Great value for money',
    body: 'Really happy with this purchase. Minor quibble with the packaging but the product itself is fantastic.',
  },
  {
    rating: 4,
    title: 'Solid product overall',
    body: "Does exactly what it says on the tin. Setup was easy and it's been reliable since day one.",
  },
  {
    rating: 5,
    title: 'Premium quality',
    body: 'You can feel the quality the moment you open the box. This is exactly what I was looking for.',
  },
  {
    rating: 3,
    title: 'Decent but not perfect',
    body: "It's a good product for the price, but there are a few improvements I'd like to see in future versions.",
  },
  {
    rating: 5,
    title: 'Game changer',
    body: "I didn't realise how much I needed this until I had it. Completely changed my routine for the better.",
  },
  {
    rating: 4,
    title: 'Very pleased',
    body: 'Arrived quickly, works as described. A small learning curve but well worth the effort.',
  },
  {
    rating: 5,
    title: "Couldn't be happier",
    body: 'Perfect in every way. The attention to detail on this product is remarkable.',
  },
  {
    rating: 4,
    title: 'Good build, great performance',
    body: 'Sturdy construction and performs consistently. Will definitely buy from this brand again.',
  },
  {
    rating: 3,
    title: 'Fair but room for improvement',
    body: 'Solid enough for the price. Would be five stars with a few tweaks, but overall no regrets buying.',
  },
  {
    rating: 5,
    title: 'Highly recommend',
    body: 'Told all my friends about this. The quality is unmatched at this price point.',
  },
  {
    rating: 4,
    title: 'Does what it promises',
    body: 'No frills, just works perfectly every single time. Exactly what a product should be.',
  },
  {
    rating: 5,
    title: 'Blown away by the quality',
    body: 'Honestly shocked at how good this is. Feels much more expensive than it is.',
  },
  {
    rating: 4,
    title: 'Really happy with this',
    body: 'Took a chance based on the reviews and they were right. Very satisfied with my purchase.',
  },
  {
    rating: 5,
    title: 'Five stars all the way',
    body: 'Everything about this product is top-notch. Fast delivery too!',
  },
  {
    rating: 3,
    title: 'Average but functional',
    body: 'Gets the job done. Nothing special but reliable for everyday use.',
  },
  {
    rating: 5,
    title: 'Worth every penny',
    body: 'Initially hesitant about the price but after using it I understand why. Total quality.',
  },
  {
    rating: 4,
    title: 'Very good indeed',
    body: 'A thoughtfully designed product that shows the maker really cares about the end user.',
  },
  {
    rating: 5,
    title: 'Exceptional experience',
    body: 'From ordering to delivery to product quality — everything was seamless and brilliant.',
  },
  {
    rating: 4,
    title: 'Smart design',
    body: "I appreciate the thought that's gone into this. Small details make a big difference.",
  },
  {
    rating: 5,
    title: 'Love the quality',
    body: 'The materials and finish are superb. This is clearly made to last, not just sell.',
  },
  {
    rating: 3,
    title: 'OK for the price',
    body: "Decent enough. Don't expect miracles but it serves its purpose without complaint.",
  },
  {
    rating: 5,
    title: 'Perfect gift too',
    body: 'Bought one for myself and one as a gift. Both recipients were thrilled.',
  },
  {
    rating: 4,
    title: 'Reliable and well-made',
    body: 'Been using it for a month now and zero issues. Exactly what I wanted.',
  },
  {
    rating: 5,
    title: 'Beyond expectations',
    body: "The photos don't do it justice. In person it's even better. Truly impressive.",
  },
  {
    rating: 4,
    title: 'Good purchase',
    body: 'Straightforward to use, does its job well. The quality feels premium without being over the top.',
  },
  {
    rating: 5,
    title: 'Simply the best',
    body: "I've tried cheaper alternatives but always come back to quality products like this.",
  },
  {
    rating: 4,
    title: 'Impressed',
    body: 'Surpassed what I expected from the price range. Would buy again without hesitation.',
  },
  {
    rating: 5,
    title: 'Wonderful',
    body: 'A joy to use every day. Exactly what was described, and then some. Excellent.',
  },
];

/** Pick a pseudo-random review entry that won't conflict */
export function pickReview(userIndex: number, productIndex: number) {
  return REVIEW_POOL[(userIndex * 7 + productIndex * 3) % REVIEW_POOL.length];
}
