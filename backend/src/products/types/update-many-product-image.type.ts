import { UpdateProductImage } from './update-product-image.type';

export type UpdateManyProductImage = {
  id: string;
} & Partial<Omit<UpdateProductImage, 'id'>>;
