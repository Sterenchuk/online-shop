import { Prisma } from '@prisma/client';

export type FindManyProductsArgs = {
  name?: string;
  description?: string;
  priceMin?: number;
  priceMax?: number;
  categoryId?: string;
  limit?: number;
  offset?: number;
  sortBy?: 'salesCount' | 'averageRating' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
  minSalesCount?: number;
  minRating?: number;
};

export type FindManyOptions = {
  orderBy?: Prisma.ProductOrderByWithRelationInput;
  take?: number;
  skip?: number;
};
