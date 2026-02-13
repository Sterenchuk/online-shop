import { CreateProductInput } from './create-product.type';
import { ProductImageInput } from 'src/product-images/types/product-image.type';
export type UpdateProductImageInput = Partial<Omit<ProductImageInput, 'id'>> & { id: string };

export type UpdateProductInput = Partial<Omit<CreateProductInput, 'images'>> & {
  images?: UpdateProductImageInput[];
};
