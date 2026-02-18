import { apiFetch } from "./api";
import { ProductFilters } from "../common/types/product/product-filters.type";

export const shopService = {
  async getProducts(filters: ProductFilters) {
    const params = new URLSearchParams();

    if (filters.name) params.append("name", filters.name);
    if (filters.description) params.append("description", filters.description);
    if (filters.priceMin !== undefined)
      params.append("priceMin", filters.priceMin.toString());
    if (filters.priceMax !== undefined)
      params.append("priceMax", filters.priceMax.toString());
    if (filters.categoryId) params.append("categoryId", filters.categoryId);

    const res = await apiFetch(`/products?${params.toString()}`);
    if (!res.ok) throw new Error("Failed to fetch products");

    return res.json();
  },
};
