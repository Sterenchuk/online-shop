export interface ProductSeed {
  name: string;
  slug: string;
  price: number; // cents
  stock: number;
  description: string;
  categorySlug: string;
  images: { url: string; position: number; isPrimary: boolean }[];
}

export const PRODUCTS_DATA: ProductSeed[] = [
  {
    name: 'ProMax X15 Smartphone',
    slug: 'promax-x15-smartphone',
    price: 99900,
    categorySlug: 'smartphones',
    stock: 45,
    description:
      'Flagship smartphone with 6.7" OLED display, 200MP camera, and all-day battery life.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Slim Z9 Lite',
    slug: 'slim-z9-lite',
    price: 49900,
    categorySlug: 'smartphones',
    stock: 80,
    description: 'Compact mid-range phone with 5G, 64MP camera, and 5000mAh battery.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1607936854279-55e8a4c64888?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1529653762956-b0a27278529c?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'FoldPro 3 Foldable',
    slug: 'foldpro-3-foldable',
    price: 149900,
    categorySlug: 'smartphones',
    stock: 20,
    description: 'Next-gen foldable phone with 7.6" inner display and S-Pen support.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1598965402089-897ce52e8355?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1546054454-aa26e2b734c7?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },

  {
    name: 'UltraBook Air 14',
    slug: 'ultrabook-air-14',
    price: 129900,
    categorySlug: 'laptops',
    stock: 30,
    description: 'Ultra-thin 14" laptop with M3 chip, 16GB RAM, and 18-hour battery.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'WorkStation Pro 16',
    slug: 'workstation-pro-16',
    price: 199900,
    categorySlug: 'laptops',
    stock: 15,
    description: 'Professional 16" laptop with RTX 4080, 32GB RAM, perfect for creators.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'StudentBook 13',
    slug: 'studentbook-13',
    price: 59900,
    categorySlug: 'laptops',
    stock: 60,
    description: 'Affordable 13" laptop for students — fast SSD, full-day battery, lightweight.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1542393545-10f5cde2c810?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },

  {
    name: 'SoundMax ANC Pro',
    slug: 'soundmax-anc-pro',
    price: 34900,
    categorySlug: 'headphones',
    stock: 100,
    description:
      'Over-ear headphones with industry-leading active noise cancellation and 30h battery.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'BassBoost Studio',
    slug: 'bassboost-studio',
    price: 24900,
    categorySlug: 'headphones',
    stock: 75,
    description: 'Studio-quality sound with deep bass and foldable design for on-the-go use.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1572536147248-ac59a8abfa4b?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'TrueAir Buds Pro',
    slug: 'trueair-buds-pro',
    price: 17900,
    categorySlug: 'headphones',
    stock: 200,
    description: 'True wireless earbuds with spatial audio, transparency mode, and 6h battery.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },

  // ── Cameras ───────────────────────────────────────────────────────────────
  {
    name: 'Alpha Z7 Mirrorless',
    slug: 'alpha-z7-mirrorless',
    price: 249900,
    categorySlug: 'cameras',
    stock: 12,
    description: 'Full-frame mirrorless camera with 61MP sensor and 4K120 video capability.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1613408889808-99fefb934f15?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'VlogCam Mini 4K',
    slug: 'vlogcam-mini-4k',
    price: 89900,
    categorySlug: 'cameras',
    stock: 35,
    description:
      'Compact 4K vlogging camera with flip screen, built-in ND filter and stabilization.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1543244703-8c729fd84f2c?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1460134785672-e2a8d8c8e4b1?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },

  // ── Men's Wear ───────────────────────────────────────────────────────────
  {
    name: 'Classic Oxford Shirt',
    slug: 'classic-oxford-shirt',
    price: 5900,
    categorySlug: 'mens-wear',
    stock: 150,
    description: 'Timeless Oxford shirt in pure cotton, slim-fit, available in 8 colours.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Slim Chino Trousers',
    slug: 'slim-chino-trousers',
    price: 6900,
    categorySlug: 'mens-wear',
    stock: 120,
    description: 'Versatile slim-fit chinos in stretch cotton — office to weekend.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Merino Crew Sweater',
    slug: 'merino-crew-sweater',
    price: 8900,
    categorySlug: 'mens-wear',
    stock: 90,
    description: 'Luxuriously soft merino wool crew-neck sweater, perfect for layering.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1620799139834-6106b63576ff?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1608234808654-2a8875faa7fd?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },

  // ── Women's Wear ─────────────────────────────────────────────────────────
  {
    name: 'Floral Wrap Dress',
    slug: 'floral-wrap-dress',
    price: 7900,
    categorySlug: 'womens-wear',
    stock: 80,
    description: 'Elegant wrap dress in floral chiffon, adjustable fit, knee-length.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'High-Waist Linen Pants',
    slug: 'high-waist-linen-pants',
    price: 6500,
    categorySlug: 'womens-wear',
    stock: 110,
    description: 'Breathable linen high-waist trousers for warm days — relaxed yet polished.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1594938298603-c8148c4b6830?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Ribbed Knit Top',
    slug: 'ribbed-knit-top',
    price: 3900,
    categorySlug: 'womens-wear',
    stock: 200,
    description: 'Form-fitting ribbed knit top in a range of neutral and bold tones.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1571945192089-c8e7568ed97e?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },

  // ── Sportswear ───────────────────────────────────────────────────────────
  {
    name: 'AeroFit Running Shorts',
    slug: 'aerofit-running-shorts',
    price: 3500,
    categorySlug: 'sportswear',
    stock: 180,
    description: 'Lightweight 5" running shorts with built-in liner and zip pocket.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1483721310020-03333e577078?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'FlexPro Leggings',
    slug: 'flexpro-leggings',
    price: 5500,
    categorySlug: 'sportswear',
    stock: 130,
    description: 'High-waist compression leggings with 4-way stretch and squat-proof fabric.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1535743686920-55e4145369b9?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1598971861713-54ad16a7e72e?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },

  // ── Furniture ────────────────────────────────────────────────────────────
  {
    name: 'Nordic Lounge Chair',
    slug: 'nordic-lounge-chair',
    price: 39900,
    categorySlug: 'furniture',
    stock: 18,
    description: 'Minimalist lounge chair in solid oak and premium boucle upholstery.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Walnut Desk 120cm',
    slug: 'walnut-desk-120cm',
    price: 49900,
    categorySlug: 'furniture',
    stock: 10,
    description: 'Solid walnut writing desk with cable management tray and minimalist legs.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1486946255434-2466348c2166?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Modular Bookshelf Unit',
    slug: 'modular-bookshelf-unit',
    price: 29900,
    categorySlug: 'furniture',
    stock: 22,
    description: 'Stackable modular bookshelf in powder-coated steel and pine shelves.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },

  // ── Kitchen ───────────────────────────────────────────────────────────────
  {
    name: 'Chef\'s Knife 8"',
    slug: 'chefs-knife-8in',
    price: 8900,
    categorySlug: 'kitchen',
    stock: 70,
    description: "German high-carbon steel chef's knife with ergonomic pakkawood handle.",
    images: [
      {
        url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1593759608142-e976bfe24a0a?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1566454825481-9b23c7a98b5a?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Cast Iron Skillet 10"',
    slug: 'cast-iron-skillet-10in',
    price: 4500,
    categorySlug: 'kitchen',
    stock: 55,
    description: 'Pre-seasoned cast iron skillet, oven-safe to 500°F, perfect for searing.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1574484284002-952d92a03a05?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1585664811087-47f65abbad64?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1589993507151-a6fa0c47bbbf?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Espresso Machine Slim',
    slug: 'espresso-machine-slim',
    price: 29900,
    categorySlug: 'kitchen',
    stock: 25,
    description: 'Compact 15-bar pump espresso machine with steam wand and 1.2L tank.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1610889556528-9a770e32642f?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },

  // ── Bedding ───────────────────────────────────────────────────────────────
  {
    name: 'Egyptian Cotton Duvet Set',
    slug: 'egyptian-cotton-duvet-set',
    price: 12900,
    categorySlug: 'bedding',
    stock: 40,
    description: '800-thread-count Egyptian cotton duvet cover and two pillowcases.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Memory Foam Pillow',
    slug: 'memory-foam-pillow',
    price: 4900,
    categorySlug: 'bedding',
    stock: 90,
    description: 'Contour memory foam pillow with cooling gel layer and bamboo cover.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1562438668-bcf0ca6578f0?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },

  // ── Lighting ──────────────────────────────────────────────────────────────
  {
    name: 'Adjustable Arc Floor Lamp',
    slug: 'adjustable-arc-floor-lamp',
    price: 19900,
    categorySlug: 'lighting',
    stock: 28,
    description: 'Modern arc floor lamp with adjustable arm, marble base, and warm-white bulb.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1513506003901-1e6a35e06bea?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Hexagon LED Panel Set',
    slug: 'hexagon-led-panel-set',
    price: 8900,
    categorySlug: 'lighting',
    stock: 60,
    description: 'Set of 9 magnetic hexagonal LED panels with app-controlled RGB colors.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },

  // ── Fiction ───────────────────────────────────────────────────────────────
  {
    name: 'The Midnight Archive',
    slug: 'the-midnight-archive',
    price: 1799,
    categorySlug: 'fiction',
    stock: 200,
    description:
      'A gripping thriller following a librarian who discovers a hidden archive of unsolved mysteries.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Stars We Carry',
    slug: 'stars-we-carry',
    price: 1599,
    categorySlug: 'fiction',
    stock: 180,
    description:
      'An emotional debut novel about grief, family, and finding light in unexpected places.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Iron Republic',
    slug: 'iron-republic',
    price: 1899,
    categorySlug: 'fiction',
    stock: 150,
    description: 'Dystopian sci-fi epic: a mechanical city ruled by an AI, and one rebel engineer.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1531243269054-5ebf6f34081e?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1519791883288-dc8bd696e667?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1533669955142-6a73332af4db?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },

  // ── Non-Fiction ───────────────────────────────────────────────────────────
  {
    name: 'How Systems Fail',
    slug: 'how-systems-fail',
    price: 2199,
    categorySlug: 'non-fiction',
    stock: 130,
    description: 'A fascinating investigation into the hidden flaws behind catastrophic failures.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'The Quiet Mind',
    slug: 'the-quiet-mind',
    price: 1699,
    categorySlug: 'non-fiction',
    stock: 160,
    description: 'Practical guide to mindfulness, habit-building, and sustainable mental clarity.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1485546246426-74dc88dec4d9?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1423592707957-3b212afa6733?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },

  // ── Science & Tech ────────────────────────────────────────────────────────
  {
    name: 'Code That Thinks',
    slug: 'code-that-thinks',
    price: 3999,
    categorySlug: 'science-tech',
    stock: 85,
    description:
      'A deep-dive into machine learning — from linear regression to transformer architecture.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1550439062-609e1531270e?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Quantum Basics',
    slug: 'quantum-basics',
    price: 2999,
    categorySlug: 'science-tech',
    stock: 70,
    description: 'Accessible introduction to quantum computing for software engineers.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },

  // ── Gym Equipment ─────────────────────────────────────────────────────────
  {
    name: 'Adjustable Dumbbell Set',
    slug: 'adjustable-dumbbell-set',
    price: 29900,
    categorySlug: 'gym-equipment',
    stock: 35,
    description: 'Space-saving adjustable dumbbells from 2.5kg to 24kg per hand.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Pull-Up Bar Door Mount',
    slug: 'pull-up-bar-door-mount',
    price: 4900,
    categorySlug: 'gym-equipment',
    stock: 90,
    description: 'No-drill doorframe pull-up bar, fits 60–100cm doors, 150kg load rated.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Resistance Band Pack',
    slug: 'resistance-band-pack',
    price: 2900,
    categorySlug: 'gym-equipment',
    stock: 200,
    description: 'Set of 5 fabric resistance bands with levels from extra-light to heavy.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1592441250729-3e6c898c4b63?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1607962837359-5e7e89f86776?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },

  // ── Cycling ───────────────────────────────────────────────────────────────
  {
    name: 'Urban Road Bike 700c',
    slug: 'urban-road-bike-700c',
    price: 89900,
    categorySlug: 'cycling',
    stock: 8,
    description: 'Lightweight aluminum frame road bike with Shimano 21-speed gearing.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1502744688674-c619d1586c9e?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Aero Cycling Helmet',
    slug: 'aero-cycling-helmet',
    price: 7900,
    categorySlug: 'cycling',
    stock: 55,
    description: 'Aerodynamic MIPS cycling helmet with 20-vent airflow and magnetic buckle.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1544191696-102dbeb46b71?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },

  // ── Camping ───────────────────────────────────────────────────────────────
  {
    name: 'UltraLight Tent 2P',
    slug: 'ultralight-tent-2p',
    price: 24900,
    categorySlug: 'camping',
    stock: 20,
    description: '2-person freestanding tent, 1.8kg, fully waterproof with two vestibules.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1445308394109-4ec2920981b1?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Sleeping Bag -10°C',
    slug: 'sleeping-bag-minus10',
    price: 13900,
    categorySlug: 'camping',
    stock: 30,
    description: 'Mummy-style sleeping bag rated to -10°C with 600-fill down insulation.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1533240332313-0db49b459ad6?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1532339142463-fd0a8979791a?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Titanium Camp Cookset',
    slug: 'titanium-camp-cookset',
    price: 6900,
    categorySlug: 'camping',
    stock: 45,
    description: 'Ultralight 3-piece titanium cookset with 750ml pot, pan, and folding handle.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1520095972714-e8f5f3e43038?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1496545672447-f699b503d270?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1532362258062-ef0d8a3b5dcd?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },

  // ── Skincare ──────────────────────────────────────────────────────────────
  {
    name: 'Vitamin C Serum 30ml',
    slug: 'vitamin-c-serum-30ml',
    price: 3900,
    categorySlug: 'skincare',
    stock: 150,
    description: '20% stabilized Vitamin C serum with hyaluronic acid and ferulic acid.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1570194065650-d99fb4ee0a39?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'SPF 50 Lightweight Sunscreen',
    slug: 'spf50-lightweight-sunscreen',
    price: 2200,
    categorySlug: 'skincare',
    stock: 200,
    description: 'Non-greasy SPF 50+ PA++++ sunscreen, suitable for all skin types.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1614806687007-2215094e4572?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1556228994-e94f62ef4d96?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Retinol Night Cream',
    slug: 'retinol-night-cream',
    price: 4900,
    categorySlug: 'skincare',
    stock: 90,
    description: '0.5% encapsulated retinol night cream with ceramides and niacinamide.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1601049676869-702ea24cfd58?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },

  // ── Haircare ──────────────────────────────────────────────────────────────
  {
    name: 'Bonding Repair Shampoo',
    slug: 'bonding-repair-shampoo',
    price: 2900,
    categorySlug: 'haircare',
    stock: 120,
    description: 'Bond-building shampoo that repairs damaged hair from chemical processing.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1556760544-74068565f05c?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Hair Growth Serum',
    slug: 'hair-growth-serum',
    price: 5500,
    categorySlug: 'haircare',
    stock: 80,
    description: 'Caffeine and biotin scalp serum clinically shown to reduce hair shedding by 70%.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1526045612212-70caf35c14df?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1615397349754-cfa2066a298e?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1583211776861-8e79252c97a2?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },

  // ── Fragrances ────────────────────────────────────────────────────────────
  {
    name: 'Oud & Amber EDP 50ml',
    slug: 'oud-amber-edp-50ml',
    price: 12900,
    categorySlug: 'fragrances',
    stock: 40,
    description: 'Rich oriental fragrance with oud wood, amber, and a hint of rose.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1595535873420-a599195b3f4a?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Fresh Citrus EDT 100ml',
    slug: 'fresh-citrus-edt-100ml',
    price: 7900,
    categorySlug: 'fragrances',
    stock: 75,
    description: 'Zesty everyday eau de toilette with bergamot, lemon, and white musk.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1574134369912-2e4fef5fe2e8?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1594750018564-a21ba7ccef3a?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },

  // ── Board Games ───────────────────────────────────────────────────────────
  {
    name: 'Empire Builder Strategy',
    slug: 'empire-builder-strategy',
    price: 5900,
    categorySlug: 'board-games',
    stock: 60,
    description: 'Epic civilization-building board game for 2-6 players, 90-150 min playtime.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1611891487122-207579d67d98?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1632501641765-e568d28b0015?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1606503153255-59d5e417b325?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Word Blitz Card Game',
    slug: 'word-blitz-card-game',
    price: 1900,
    categorySlug: 'board-games',
    stock: 100,
    description: 'Fast-paced word card game for 2-8 players, 15-minute rounds, all ages.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1585366119957-e9730b6d0f60?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1567446537708-ac4aa75c9c28?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1529594304030-7cb5c5c82e16?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },

  // ── Action Figures ────────────────────────────────────────────────────────
  {
    name: 'Space Ranger Figure 12"',
    slug: 'space-ranger-figure-12in',
    price: 3900,
    categorySlug: 'action-figures',
    stock: 70,
    description: 'Articulated 12" space ranger action figure with 22 points of articulation.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1619760558964-6e4e2a6fc76b?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Dino Collector Set',
    slug: 'dino-collector-set',
    price: 2900,
    categorySlug: 'action-figures',
    stock: 55,
    description: 'Set of 6 hand-painted realistic dinosaur figurines in various species.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1555448248-2571daf6344b?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1614551958789-9c43399fd895?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1610069302033-d2e5e46e74ef?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },

  // ── Puzzles ───────────────────────────────────────────────────────────────
  {
    name: 'Cityscape 1000pc Puzzle',
    slug: 'cityscape-1000pc-puzzle',
    price: 2500,
    categorySlug: 'puzzles',
    stock: 85,
    description: '1000-piece puzzle featuring a detailed aerial cityscape, 68x48cm complete.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1494253109108-2e30c049369b?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1582845512747-e42001c95638?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1611042553365-9b101441c135?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Wooden 3D Brain Teaser',
    slug: 'wooden-3d-brain-teaser',
    price: 1900,
    categorySlug: 'puzzles',
    stock: 120,
    description: 'Interlocking wooden 3D puzzle that challenges spatial reasoning and patience.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1617791160505-6f00504e3519?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },

  // ── Extra products to reach 100 ───────────────────────────────────────────
  {
    name: 'Smart Watch Series 9',
    slug: 'smart-watch-series-9',
    price: 39900,
    categorySlug: 'smartphones',
    stock: 50,
    description: 'Advanced smartwatch with ECG, blood-oxygen sensor, and 18-day battery.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Mechanical Keyboard TKL',
    slug: 'mechanical-keyboard-tkl',
    price: 13900,
    categorySlug: 'laptops',
    stock: 65,
    description: 'Tenkeyless mechanical keyboard with Cherry MX Red switches and per-key RGB.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1595044426077-d36d9236d54a?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1601445638532-3c6f6c3aa1d6?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Wireless Charging Pad 15W',
    slug: 'wireless-charging-pad-15w',
    price: 3500,
    categorySlug: 'smartphones',
    stock: 200,
    description: 'Slim 15W Qi2 wireless charger compatible with all Qi-enabled devices.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1621330396173-e41b1cafd17f?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1609081219090-a6d81d3085bf?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Portable Power Bank 20000mAh',
    slug: 'portable-power-bank-20000',
    price: 5900,
    categorySlug: 'smartphones',
    stock: 120,
    description: '20000mAh power bank with 65W PD fast charging and dual USB-A outputs.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Gaming Mouse Pro',
    slug: 'gaming-mouse-pro',
    price: 7900,
    categorySlug: 'laptops',
    stock: 80,
    description: 'Lightweight 61g wireless gaming mouse with 25K DPI sensor and 70h battery.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Leather Chelsea Boots',
    slug: 'leather-chelsea-boots',
    price: 18900,
    categorySlug: 'mens-wear',
    stock: 40,
    description: 'Genuine leather Chelsea boots with elastic gore panels and Cuban heel.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Canvas Tote Bag',
    slug: 'canvas-tote-bag',
    price: 2900,
    categorySlug: 'womens-wear',
    stock: 180,
    description: 'Heavy-duty cotton canvas tote with zip closure and inner pocket.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1594938298603-c8148c4b6830?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Yoga Mat 6mm',
    slug: 'yoga-mat-6mm',
    price: 4900,
    categorySlug: 'sportswear',
    stock: 130,
    description: 'Non-slip 6mm natural rubber yoga mat with alignment lines and carry strap.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Ceramic Diffuser Set',
    slug: 'ceramic-diffuser-set',
    price: 5900,
    categorySlug: 'home-living',
    stock: 55,
    description: 'Ultrasonic ceramic diffuser with 6 essential oils, 7-colour LED, 4h timer.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Bamboo Cutting Board',
    slug: 'bamboo-cutting-board',
    price: 3500,
    categorySlug: 'kitchen',
    stock: 100,
    description: 'Extra-large bamboo cutting board with juice groove and non-slip feet.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Blackout Curtain Pair',
    slug: 'blackout-curtain-pair',
    price: 7900,
    categorySlug: 'bedding',
    stock: 50,
    description: '100% blackout linen-look curtains, thermal insulated, 250cm drop.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Desk Lamp with Wireless Charge',
    slug: 'desk-lamp-wireless-charge',
    price: 8900,
    categorySlug: 'lighting',
    stock: 40,
    description: 'LED desk lamp with 5 colour temperatures, dimmer, and 15W wireless charger base.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1513506003901-1e6a35e06bea?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Kettlebell 16kg',
    slug: 'kettlebell-16kg',
    price: 5900,
    categorySlug: 'gym-equipment',
    stock: 45,
    description: 'Cast iron competition kettlebell with flat base, powder-coat finish, 16kg.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Trail Running Shoes',
    slug: 'trail-running-shoes',
    price: 14900,
    categorySlug: 'sportswear',
    stock: 60,
    description: 'Aggressive-lugged trail shoes with Vibram outsole and waterproof Gore-Tex.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Folding Camping Chair',
    slug: 'folding-camping-chair',
    price: 4900,
    categorySlug: 'camping',
    stock: 70,
    description: 'Ultra-packable camping chair, 120kg rated, weighs only 0.9kg.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Niacinamide 10% Serum',
    slug: 'niacinamide-10pct-serum',
    price: 1900,
    categorySlug: 'skincare',
    stock: 250,
    description: '10% niacinamide + 1% zinc serum to reduce blemishes and minimise pores.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1570194065650-d99fb4ee0a39?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Argan Oil Treatment',
    slug: 'argan-oil-treatment',
    price: 2200,
    categorySlug: 'haircare',
    stock: 100,
    description: '100% pure cold-pressed argan oil for frizz control and shine enhancement.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1526045612212-70caf35c14df?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1615397349754-cfa2066a298e?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Velvet Rose EDP 75ml',
    slug: 'velvet-rose-edp-75ml',
    price: 9900,
    categorySlug: 'fragrances',
    stock: 35,
    description: 'Feminine floral EDP with Turkish rose, patchouli, and warm vanilla base.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1595535873420-a599195b3f4a?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Trivia Night XL Edition',
    slug: 'trivia-night-xl-edition',
    price: 4500,
    categorySlug: 'board-games',
    stock: 80,
    description: '2000-question trivia game across 8 categories, great for parties up to 20.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1632501641765-e568d28b0015?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1611891487122-207579d67d98?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1585366119957-e9730b6d0f60?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Robot Builder Kit',
    slug: 'robot-builder-kit',
    price: 7900,
    categorySlug: 'action-figures',
    stock: 45,
    description: 'STEM robot kit for kids 8+, builds 3 different robots with motorised parts.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Vintage Map 2000pc',
    slug: 'vintage-map-2000pc',
    price: 3900,
    categorySlug: 'puzzles',
    stock: 65,
    description: '2000-piece vintage world map puzzle, framing-ready finish, 97x70cm.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1582845512747-e42001c95638?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1494253109108-2e30c049369b?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1611042553365-9b101441c135?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Bamboo Sunglasses',
    slug: 'bamboo-sunglasses',
    price: 6900,
    categorySlug: 'mens-wear',
    stock: 75,
    description: 'Eco-friendly polarised sunglasses with real bamboo arms and UV400 lenses.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1509695507497-903c140c43b0?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Smart Doorbell Camera',
    slug: 'smart-doorbell-camera',
    price: 14900,
    categorySlug: 'cameras',
    stock: 30,
    description: '1080p wireless video doorbell with AI face detection and 2-way audio.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Weighted Blanket 8kg',
    slug: 'weighted-blanket-8kg',
    price: 8900,
    categorySlug: 'bedding',
    stock: 50,
    description: '8kg gravity blanket with glass bead filling, 100% cotton cover, 150x200cm.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Indoor Herb Garden Kit',
    slug: 'indoor-herb-garden-kit',
    price: 3900,
    categorySlug: 'home-living',
    stock: 85,
    description: 'Self-watering indoor herb growing kit with basil, mint, and parsley seeds.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1515517340878-eab4ed2f82bc?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Stainless Steel Water Bottle 1L',
    slug: 'stainless-water-bottle-1l',
    price: 3500,
    categorySlug: 'sports-outdoors',
    stock: 200,
    description: 'Double-wall vacuum insulated 1L bottle, keeps cold 24h, hot 12h.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1553531384-411a247ccd73?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1545071559-b78d0b61e49c?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Silk Pillowcase Set',
    slug: 'silk-pillowcase-set',
    price: 6900,
    categorySlug: 'bedding',
    stock: 65,
    description: '22 momme mulberry silk pillowcase set, hypoallergenic, two sizes available.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'French Press 1L',
    slug: 'french-press-1l',
    price: 3900,
    categorySlug: 'kitchen',
    stock: 90,
    description: 'Borosilicate glass French press with stainless steel frame and double filter.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1585687433399-d4ea90cedb07?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
  {
    name: 'Padded Cycling Shorts',
    slug: 'padded-cycling-shorts',
    price: 5500,
    categorySlug: 'cycling',
    stock: 70,
    description: '8-panel chamois-padded cycling bib shorts with silicone leg grippers.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1502744688674-c619d1586c9e?w=600',
        position: 0,
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=600',
        position: 1,
        isPrimary: false,
      },
      {
        url: 'https://images.unsplash.com/photo-1544191696-102dbeb46b71?w=600',
        position: 2,
        isPrimary: false,
      },
    ],
  },
];
