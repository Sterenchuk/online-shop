export type ProductFilters = {
  name?: string;
  description?: string;
  priceMin?: number;
  priceMax?: number;
  categoryId?: string;
  limit?: number;
  offset?: number;
  sortBy?: "salesCount" | "averageRating" | "createdAt";
  sortOrder?: "asc" | "desc";
  minSalesCount?: number;
  minRating?: number;
};
