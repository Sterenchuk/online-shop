"use client";

import Link from "next/link";
import { CartItem as CartItemType } from "@/app/common/types/cart/cart.type";
import styles from "@/app/styles/cart.module.css";

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemove: (itemId: string) => void;
  updating: boolean;
}

function formatPrice(cents: number) {
  return (cents / 100).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
}

export function CartItemRow({
  item,
  onUpdateQuantity,
  onRemove,
  updating,
}: CartItemProps) {
  const product = item.product;
  const primaryImage =
    product?.images?.find((i) => i.isPrimary) ?? product?.images?.[0];
  const lineTotal = (product?.price ?? 0) * item.quantity;

  return (
    <div className={styles.cartItem}>
      {/* Image */}
      <Link
        href={`/shop/products/${product?.id}`}
        className={styles.cartItemImage}
      >
        {primaryImage ? (
          <img src={primaryImage.url} alt={product?.name} />
        ) : (
          <span className={styles.cartItemImagePlaceholder}>🖼️</span>
        )}
      </Link>

      {/* Info */}
      <div className={styles.cartItemInfo}>
        <Link
          href={`/shop/products/${product?.id}`}
          className={styles.cartItemName}
        >
          {product?.name ?? "Unknown Product"}
        </Link>
        <span className={styles.cartItemUnitPrice}>
          {formatPrice(product?.price ?? 0)} each
        </span>
      </div>

      {/* Quantity control */}
      <div className={styles.cartItemQty}>
        <button
          className={styles.qtyBtn}
          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
          disabled={updating}
          aria-label="Decrease quantity"
        >
          −
        </button>
        <span className={styles.qtyValue}>{item.quantity}</span>
        <button
          className={styles.qtyBtn}
          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
          disabled={updating || item.quantity >= (product?.stock ?? 999)}
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>

      {/* Line total */}
      <span className={styles.cartItemTotal}>{formatPrice(lineTotal)}</span>

      {/* Remove */}
      <button
        className={styles.cartItemRemove}
        onClick={() => onRemove(item.id)}
        disabled={updating}
        aria-label="Remove item"
      >
        ✕
      </button>
    </div>
  );
}
