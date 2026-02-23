"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { apiGet, apiPost } from "@/app/services/api";
import { Product } from "../common/types/product/product.type";
import { Category } from "../common/types/categories/category.type";
import { ProductFilters } from "../common/types/product/product-filters.type";

import { ShopHeader } from "./components/ShopHeader";
import { CategorySidebar } from "./components/CategorySidebar";
import { PriceRangeFilter } from "./components/PriceRangeFilter";
import { SortControls } from "./components/SortControls";
import { ProductGrid } from "./components/ProductGrid";

import styles from "@/app/styles/shop.module.css";

const PRICE_MIN_LIMIT = 0;
const PRICE_MAX_LIMIT = 150000;
const PAGE_SIZE = 20;

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [childCategories, setChildCategories] = useState<Category[]>([]);
  const [cartCount, setCartCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [noMoreItems, setNoMoreItems] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [offset, setOffset] = useState(0);

  const [filters, setFilters] = useState<ProductFilters>({
    sortBy: "salesCount",
    sortOrder: "desc",
    limit: PAGE_SIZE,
    offset: 0,
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedParentCategory, setSelectedParentCategory] = useState<
    string | null
  >(null);
  const [selectedChildCategory, setSelectedChildCategory] = useState<
    string | null
  >(null);
  const [priceMin, setPriceMin] = useState(PRICE_MIN_LIMIT);
  const [priceMax, setPriceMax] = useState(PRICE_MAX_LIMIT);

  const stateRef = useRef({
    searchQuery,
    selectedChildCategory,
    selectedParentCategory,
    priceMin,
    priceMax,
    filters,
  });
  useEffect(() => {
    stateRef.current = {
      searchQuery,
      selectedChildCategory,
      selectedParentCategory,
      priceMin,
      priceMax,
      filters,
    };
  });

  useEffect(() => {
    fetchProducts();
    fetchCategories();
    setCartCount(parseInt(localStorage.getItem("cartCount") || "0"));
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [filters.sortBy, filters.sortOrder]);

  const buildParams = (currentOffset: number) => {
    const s = stateRef.current;
    const p = new URLSearchParams();
    if (s.searchQuery) p.append("name", s.searchQuery);
    if (s.selectedChildCategory)
      p.append("categoryId", s.selectedChildCategory);
    else if (s.selectedParentCategory)
      p.append("categoryId", s.selectedParentCategory);
    if (s.priceMin !== PRICE_MIN_LIMIT)
      p.append("priceMin", (s.priceMin * 100).toString());
    if (s.priceMax !== PRICE_MAX_LIMIT)
      p.append("priceMax", (s.priceMax * 100).toString());
    if (s.filters.sortBy) p.append("sortBy", s.filters.sortBy);
    if (s.filters.sortOrder) p.append("sortOrder", s.filters.sortOrder);
    p.append("limit", PAGE_SIZE.toString());
    p.append("offset", currentOffset.toString());
    return p;
  };

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      setNoMoreItems(false);
      const data = await apiGet(`/products?${buildParams(0)}`);
      if (data.success) {
        setProducts(data.data);
        setOffset(data.data.length);
        if (data.data.length < PAGE_SIZE) setNoMoreItems(true);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to fetch products");
    } finally {
      setLoading(false);
    }
  }, []);

  const loadMoreProducts = useCallback(async () => {
    if (loadingMore || noMoreItems) return;
    try {
      setLoadingMore(true);
      const currentOffset = offset;
      const data = await apiGet(`/products?${buildParams(currentOffset)}`);
      if (data.success) {
        if (data.data.length < PAGE_SIZE) setNoMoreItems(true);
        if (data.data.length > 0) {
          setProducts((prev) => [...prev, ...data.data]);
          setOffset(currentOffset + data.data.length);
        }
      }
    } catch (e) {
      console.error("Failed to load more:", e);
    } finally {
      setLoadingMore(false);
    }
  }, [loadingMore, noMoreItems, offset]);

  const fetchCategories = async () => {
    try {
      const data = await apiGet("/categories");
      if (data.success) {
        setCategories(data.data.filter((c: Category) => !c.parentId));
      }
    } catch (e) {
      console.error("Failed to fetch categories:", e);
    }
  };

  const handleParentCategorySelect = (categoryId: string) => {
    if (selectedParentCategory === categoryId) {
      setSelectedParentCategory(null);
      setSelectedChildCategory(null);
      setChildCategories([]);
    } else {
      setSelectedParentCategory(categoryId);
      setSelectedChildCategory(null);
      apiGet(`/categories/${categoryId}/children`).then((data) => {
        if (data.success) setChildCategories(data.data);
      });
    }
  };

  const handleChildCategorySelect = (childId: string) => {
    setSelectedChildCategory(
      childId === selectedChildCategory ? null : childId,
    );
  };

  const handleAddToCart = (productId: string) => {
    const newCount = cartCount + 1;
    setCartCount(newCount);
    localStorage.setItem("cartCount", newCount.toString());
    apiPost("/cart/items", { productId, quantity: 1 }).catch(console.error);
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedParentCategory(null);
    setSelectedChildCategory(null);
    setChildCategories([]);
    setPriceMin(PRICE_MIN_LIMIT);
    setPriceMax(PRICE_MAX_LIMIT);
    setFilters({
      sortBy: "salesCount",
      sortOrder: "desc",
      limit: PAGE_SIZE,
      offset: 0,
    });
  };

  return (
    <div className={styles.shopContainer}>
      <ShopHeader
        cartCount={cartCount}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={fetchProducts}
      />

      <div className={styles.mainContent}>
        <aside className={styles.sidebar}>
          <CategorySidebar
            categories={categories}
            childCategories={childCategories}
            selectedParentCategory={selectedParentCategory}
            selectedChildCategory={selectedChildCategory}
            onParentSelect={handleParentCategorySelect}
            onChildSelect={handleChildCategorySelect}
          />

          <PriceRangeFilter
            priceMin={priceMin}
            priceMax={priceMax}
            onMinChange={setPriceMin}
            onMaxChange={setPriceMax}
          />

          <section className={styles.sidebarSection}>
            <button
              className={styles.filterBtn}
              onClick={fetchProducts}
              disabled={loading}
            >
              {loading ? "Applying..." : "Apply Filters"}
            </button>
            <button
              className={styles.clearFiltersBtn}
              onClick={handleClearFilters}
            >
              Clear All
            </button>
          </section>
        </aside>

        <main className={styles.contentArea}>
          <SortControls
            filters={filters}
            onSortByChange={(key) => setFilters((f) => ({ ...f, sortBy: key }))}
            onSortOrderChange={(order) =>
              setFilters((f) => ({ ...f, sortOrder: order }))
            }
          />

          <ProductGrid
            products={products}
            loading={loading}
            loadingMore={loadingMore}
            noMoreItems={noMoreItems}
            error={error}
            onAddToCart={handleAddToCart}
            onLoadMore={loadMoreProducts}
          />
        </main>
      </div>
    </div>
  );
}
