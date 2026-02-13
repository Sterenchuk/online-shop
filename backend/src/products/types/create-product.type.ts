import { ProductImageInput } from 'src/product-images/types/product-image.type';

export type CreateProductInput = {
  name: string;
  price: number;
  stock: number;
  isFeatured: boolean;
  description: string;
  categoryId: string;
  images?: ProductImageInput[];
};
