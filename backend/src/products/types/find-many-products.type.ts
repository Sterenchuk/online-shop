export type FindManyProductsArgs = {
  name?: string;
  description?: string;
  priceMin?: number;
  priceMax?: number;
  categoryId?: string;
};
