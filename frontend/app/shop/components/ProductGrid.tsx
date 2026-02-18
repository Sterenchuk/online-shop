"use client";

import { useRef, useEffect } from "react";
import { Product } from "@/app/common/types/product/product.type";
import { ProductCard } from "./ProductCard";
import styles from "@/app/styles/shop.module.css";

interface ProductGridProps {
  products: Product[];
  loading: boolean;
  loadingMore: boolean;
  noMoreItems: boolean;
  error: string | null;
  onAddToCart: (productId: string) => void;
  onLoadMore: () => void;
}

export function ProductGrid({
  products,
  loading,
  loadingMore,
  noMoreItems,
  error,
  onAddToCart,
  onLoadMore,
}: ProductGridProps) {
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (
          entries[0].isIntersecting &&
          !loadingMore &&
          !loading &&
          !noMoreItems
        ) {
          onLoadMore();
        }
      },
      { threshold: 0.1 },
    );

    if (sentinelRef.current) observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [loadingMore, loading, noMoreItems, onLoadMore]);

  if (error) {
    return <div className={styles.errorBanner}>{error}</div>;
  }

  if (loading) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyStateIcon}>⏳</div>
        <h3 className={styles.emptyStateTitle}>Loading...</h3>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyStateIcon}>🔍</div>
        <h3 className={styles.emptyStateTitle}>No products found</h3>
        <p className={styles.emptyStateDesc}>
          Try adjusting your filters or search query
        </p>
      </div>
    );
  }

  return (
    <>
      <div className={styles.productsContainer}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>

      <div ref={sentinelRef} className={styles.scrollSentinel}>
        {loadingMore && (
          <div className={styles.loadingMore}>
            <span className={styles.loadingMoreDot} />
            <span className={styles.loadingMoreDot} />
            <span className={styles.loadingMoreDot} />
          </div>
        )}
        {noMoreItems && products.length > 0 && (
          <div className={styles.noMoreItems}>
            <span>✦</span> No more items to show
          </div>
        )}
      </div>
    </>
  );
}
