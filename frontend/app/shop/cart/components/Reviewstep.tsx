"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShippingAddress } from "@/app/common/types/shipping-address/shipping-address.type";
import { CartItem } from "@/app/common/types/cart/cart.type";
import { apiPost } from "@/app/services/api";
import styles from "@/app/styles/checkout.module.css";

function formatPrice(cents: number) {
  return (cents / 100).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
}

interface Props {
  selectedAddress: ShippingAddress | undefined;
  cartItems: CartItem[];
  itemCount: number;
  placingOrder: boolean;
  onBack: () => void;
  onEditShipping: () => void;
  onPlaceOrder: () => Promise<string | null>;
}

export function ReviewStep({
  selectedAddress,
  cartItems,
  itemCount,
  placingOrder,
  onBack,
  onEditShipping,
  onPlaceOrder,
}: Props) {
  const router = useRouter();
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePlaceAndPay = async () => {
    setError(null);

    // Step 1 — create the order
    const orderId = await onPlaceOrder();
    if (!orderId) {
      setError("Failed to place order. Please try again.");
      return;
    }

    // Step 2 — initiate payment
    try {
      setPaying(true);
      const res = await apiPost(`/orders/${orderId}/pay`, {});
      const clientSecret: string | undefined = res.data?.clientSecret;
      if (res.success && clientSecret) {
        router.push(
          `/shop/orders/${orderId}/pay?client_secret=${clientSecret}`,
        );
      } else {
        // Payment init failed — fall back to order detail where user can retry
        router.push(`/shop/orders/${orderId}`);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to initiate payment");
      router.push(`/shop/orders/${orderId}`);
    } finally {
      setPaying(false);
    }
  };

  const isLoading = placingOrder || paying;

  return (
    <div className={styles.stepPanel}>
      <h2 className={styles.stepTitle}>Review Your Order</h2>

      {/* Shipping summary */}
      <div className={styles.reviewSection}>
        <div className={styles.reviewSectionHeader}>
          <span className={styles.reviewSectionTitle}>Shipping To</span>
          <button
            className={styles.reviewEditBtn}
            onClick={onEditShipping}
            type="button"
          >
            Edit
          </button>
        </div>
        {selectedAddress ? (
          <div className={styles.reviewSectionBody}>
            <strong>{selectedAddress.label}</strong> ·{" "}
            {selectedAddress.fullName}
            <br />
            {selectedAddress.address}, {selectedAddress.city},{" "}
            {selectedAddress.country} {selectedAddress.postalCode}
          </div>
        ) : (
          <div className={styles.reviewSectionBody}>No address selected.</div>
        )}
      </div>

      {/* Items */}
      <div className={styles.reviewSection}>
        <div className={styles.reviewSectionHeader}>
          <span className={styles.reviewSectionTitle}>Items ({itemCount})</span>
        </div>
        <div className={styles.reviewItems}>
          {cartItems.map((item) => {
            const img =
              item.product?.images?.find((i) => i.isPrimary) ??
              item.product?.images?.[0];
            return (
              <div key={item.id} className={styles.reviewItem}>
                <div className={styles.reviewItemImage}>
                  {img ? (
                    <img src={img.url} alt={item.product?.name} />
                  ) : (
                    <span>🖼️</span>
                  )}
                </div>
                <div className={styles.reviewItemInfo}>
                  <span className={styles.reviewItemName}>
                    {item.product?.name}
                  </span>
                  <span className={styles.reviewItemQty}>
                    Qty: {item.quantity}
                  </span>
                </div>
                <span className={styles.reviewItemPrice}>
                  {formatPrice((item.product?.price ?? 0) * item.quantity)}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {error && (
        <p
          className={styles.reviewPaymentNote}
          style={{ color: "var(--error, red)" }}
        >
          {error}
        </p>
      )}

      <div className={styles.stepActions}>
        <button
          className={styles.btnGhost}
          onClick={onBack}
          disabled={isLoading}
          type="button"
        >
          ← Back
        </button>
        <button
          className={styles.btnPlace}
          onClick={handlePlaceAndPay}
          disabled={isLoading}
          type="button"
        >
          {placingOrder
            ? "Placing Order…"
            : paying
              ? "Redirecting to Payment…"
              : "Place Order & Pay"}
        </button>
      </div>
    </div>
  );
}
