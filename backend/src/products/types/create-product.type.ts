import { ProductImageInput } from 'src/products/types/product-image.type';

export type CreateProductInput = {
  name: string;
  price: number;
  stock: number;
  isFeatured: boolean;
  description: string;
  categoryId: string;
  images?: ProductImageInput[];
};
