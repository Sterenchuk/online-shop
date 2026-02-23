"use client";

import Link from "next/link";
import { Product } from "@/app/common/types/product/product.type";
import styles from "@/app/styles/shop.module.css";

interface ProductCardProps {
  product: Product;
  onAddToCart: (productId: string) => void;
}

function formatPrice(cents: number) {
  return (cents / 100).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
}

function formatRating(rating: number | null) {
  if (!rating) return "0";
  return parseFloat(String(rating)).toFixed(1);
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <Link
      href={`/shop/products/${product.id}`}
      style={{ textDecoration: "none" }}
    >
      <div className={styles.productCard}>
        <div className={styles.productImage}>
          {product.images && product.images.length > 0 ? (
            <img
              src={product.images[0].url}
              alt={product.name}
              loading="lazy"
            />
          ) : (
            "🖼️"
          )}
        </div>

        <div className={styles.productInfo}>
          <h3 className={styles.productName}>{product.name}</h3>

          <div className={styles.productMeta}>
            <span className={styles.productPrice}>
              {formatPrice(product.price)}
            </span>
            {product.averageRating && (
              <div className={styles.productRating}>
                <span>⭐</span>
                <span>
                  {formatRating(product.averageRating)} ({product.reviewCount})
                </span>
              </div>
            )}
          </div>

          <div className={styles.productSales}>{product.salesCount} sold</div>

          <button
            className={styles.addToCartBtn}
            onClick={(e) => {
              e.preventDefault();
              onAddToCart(product.id);
            }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </Link>
  );
}
