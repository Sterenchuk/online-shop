export type Product = {
  id: string;
  name: string;
  slug: string;
  price: number; // in cents
  stock: number;
  isFeatured: boolean;
  description: string;
  salesCount: number;
  averageRating: number | null;
  reviewCount: number;
  categoryId: string;
  createdAt: string;
  updatedAt: string;
  images?: ProductImage[];
};

export type ProductImage = {
  id: string;
  productId: string;
  url: string;
  position: number;
  isPrimary: boolean;
};
