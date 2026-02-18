"use client";

import { ProductFilters } from "@/app/common/types/product/product-filters.type";
import styles from "@/app/styles/shop.module.css";

const SORT_OPTIONS = [
  { key: "salesCount", label: "Best Selling" },
  { key: "averageRating", label: "Top Rated" },
  { key: "createdAt", label: "Newest" },
] as const;

const TITLE_MAP: Record<string, string> = {
  averageRating: "Top Rated",
  createdAt: "Newest",
  salesCount: "Top Sellers",
};

interface SortControlsProps {
  filters: ProductFilters;
  onSortByChange: (key: ProductFilters["sortBy"]) => void;
  onSortOrderChange: (order: "asc" | "desc") => void;
}

export function SortControls({
  filters,
  onSortByChange,
  onSortOrderChange,
}: SortControlsProps) {
  return (
    <div className={styles.contentHeader}>
      <div className={styles.contentHeaderTop}>
        <div>
          <h1 className={styles.contentTitle}>
            {TITLE_MAP[filters.sortBy ?? "salesCount"]}
          </h1>
          <p className={styles.contentSubtitle}>
            Discover our most popular products
          </p>
        </div>

        <div className={styles.sortControls}>
          <div className={styles.sortByGroup}>
            {SORT_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                className={`${styles.sortByBtn} ${filters.sortBy === opt.key ? styles.sortByBtnActive : ""}`}
                onClick={() => onSortByChange(opt.key)}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className={styles.sortOrderGroup}>
            <button
              className={`${styles.sortOrderBtn} ${filters.sortOrder === "desc" ? styles.sortOrderBtnActive : ""}`}
              onClick={() => onSortOrderChange("desc")}
              title="Descending"
            >
              ↓
            </button>
            <button
              className={`${styles.sortOrderBtn} ${filters.sortOrder === "asc" ? styles.sortOrderBtnActive : ""}`}
              onClick={() => onSortOrderChange("asc")}
              title="Ascending"
            >
              ↑
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
