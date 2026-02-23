export interface CategorySeed {
  name: string;
  slug: string;
  imageUrl?: string;
  children?: { name: string; slug: string; imageUrl?: string }[];
}

export const CATEGORIES_DATA: CategorySeed[] = [
  {
    name: 'Electronics',
    slug: 'electronics',
    imageUrl: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400',
    children: [
      {
        name: 'Smartphones',
        slug: 'smartphones',
        imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400',
      },
      {
        name: 'Laptops',
        slug: 'laptops',
        imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400',
      },
      {
        name: 'Headphones',
        slug: 'headphones',
        imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
      },
      {
        name: 'Cameras',
        slug: 'cameras',
        imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400',
      },
    ],
  },
  {
    name: 'Clothing',
    slug: 'clothing',
    imageUrl: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=400',
    children: [
      {
        name: "Men's Wear",
        slug: 'mens-wear',
        imageUrl: 'https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=400',
      },
      {
        name: "Women's Wear",
        slug: 'womens-wear',
        imageUrl: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400',
      },
      {
        name: 'Sportswear',
        slug: 'sportswear',
        imageUrl: 'https://images.unsplash.com/photo-1483721310020-03333e577078?w=400',
      },
    ],
  },
  {
    name: 'Home & Living',
    slug: 'home-living',
    imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400',
    children: [
      {
        name: 'Furniture',
        slug: 'furniture',
        imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400',
      },
      {
        name: 'Kitchen',
        slug: 'kitchen',
        imageUrl: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400',
      },
      {
        name: 'Bedding',
        slug: 'bedding',
        imageUrl: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400',
      },
      {
        name: 'Lighting',
        slug: 'lighting',
        imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400',
      },
    ],
  },
  {
    name: 'Books',
    slug: 'books',
    imageUrl: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400',
    children: [
      {
        name: 'Fiction',
        slug: 'fiction',
        imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400',
      },
      {
        name: 'Non-Fiction',
        slug: 'non-fiction',
        imageUrl: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=400',
      },
      {
        name: 'Science & Tech',
        slug: 'science-tech',
        imageUrl: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400',
      },
    ],
  },
  {
    name: 'Sports & Outdoors',
    slug: 'sports-outdoors',
    imageUrl: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400',
    children: [
      {
        name: 'Gym Equipment',
        slug: 'gym-equipment',
        imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400',
      },
      {
        name: 'Cycling',
        slug: 'cycling',
        imageUrl: 'https://images.unsplash.com/photo-1502744688674-c619d1586c9e?w=400',
      },
      {
        name: 'Camping',
        slug: 'camping',
        imageUrl: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400',
      },
    ],
  },
  {
    name: 'Beauty & Care',
    slug: 'beauty-care',
    imageUrl: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400',
    children: [
      {
        name: 'Skincare',
        slug: 'skincare',
        imageUrl: 'https://images.unsplash.com/photo-1570194065650-d99fb4ee0a39?w=400',
      },
      {
        name: 'Haircare',
        slug: 'haircare',
        imageUrl: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400',
      },
      {
        name: 'Fragrances',
        slug: 'fragrances',
        imageUrl: 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=400',
      },
    ],
  },
  {
    name: 'Toys & Games',
    slug: 'toys-games',
    imageUrl: 'https://images.unsplash.com/photo-1558877385-81a1c7e67d72?w=400',
    children: [
      {
        name: 'Board Games',
        slug: 'board-games',
        imageUrl: 'https://images.unsplash.com/photo-1611891487122-207579d67d98?w=400',
      },
      {
        name: 'Action Figures',
        slug: 'action-figures',
        imageUrl: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400',
      },
      {
        name: 'Puzzles',
        slug: 'puzzles',
        imageUrl: 'https://images.unsplash.com/photo-1494253109108-2e30c049369b?w=400',
      },
    ],
  },
];
