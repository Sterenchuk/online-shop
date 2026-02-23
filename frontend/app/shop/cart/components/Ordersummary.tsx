"use client";

import { CartItem } from "@/app/common/types/cart/cart.type";
import styles from "@/app/styles/checkout.module.css";

function formatPrice(cents: number) {
  return (cents / 100).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
}

interface Props {
  cartItems: CartItem[];
  subtotal: number;
}

export function OrderSummary({ cartItems, subtotal }: Props) {
  return (
    <aside className={styles.checkoutSummary}>
      <h3 className={styles.checkoutSummaryTitle}>Order Summary</h3>
      <div className={styles.checkoutSummaryItems}>
        {cartItems.map((item) => {
          const img =
            item.product?.images?.find((i) => i.isPrimary) ??
            item.product?.images?.[0];
          return (
            <div key={item.id} className={styles.checkoutSummaryItem}>
              <div className={styles.checkoutSummaryThumb}>
                {img ? (
                  <img src={img.url} alt={item.product?.name} />
                ) : (
                  <span>🖼️</span>
                )}
                <span className={styles.checkoutSummaryQtyBadge}>
                  {item.quantity}
                </span>
              </div>
              <div className={styles.checkoutSummaryItemName}>
                {item.product?.name}
              </div>
              <div className={styles.checkoutSummaryItemPrice}>
                {formatPrice((item.product?.price ?? 0) * item.quantity)}
              </div>
            </div>
          );
        })}
      </div>
      <div className={styles.checkoutSummaryDivider} />
      <div className={styles.checkoutSummaryRow}>
        <span>Subtotal</span>
        <span>{formatPrice(subtotal)}</span>
      </div>
      <div className={styles.checkoutSummaryRow}>
        <span>Shipping</span>
        <span className={styles.checkoutSummaryShipping}>TBD</span>
      </div>
      <div className={styles.checkoutSummaryTotal}>
        <span>Total</span>
        <span>{formatPrice(subtotal)}</span>
      </div>
    </aside>
  );
}
