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

const ArrowDown = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="12" y1="3" x2="12" y2="21" />
    <polyline points="6 15 12 21 18 15" />
  </svg>
);

const ArrowUp = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="12" y1="21" x2="12" y2="3" />
    <polyline points="6 9 12 3 18 9" />
  </svg>
);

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
              <ArrowDown />
            </button>
            <button
              className={`${styles.sortOrderBtn} ${filters.sortOrder === "asc" ? styles.sortOrderBtnActive : ""}`}
              onClick={() => onSortOrderChange("asc")}
              title="Ascending"
            >
              <ArrowUp />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
