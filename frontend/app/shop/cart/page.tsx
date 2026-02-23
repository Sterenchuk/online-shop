"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { apiGet, apiPut, apiDelete, apiPost } from "@/app/services/api";
import { CartItem } from "@/app/common/types/cart/cart.type";
import { CartItemRow } from "./components/CartItemRow";
import shopStyles from "@/app/styles/shop.module.css";
import styles from "@/app/styles/cart.module.css";

function formatPrice(cents: number) {
  return (cents / 100).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
}

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const data = await apiGet("/cart");

      if (data.success) {
        setItems(data.data.items ?? []);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load cart");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateQuantity = async (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemove(itemId);
      return;
    }
    try {
      setUpdatingId(itemId);
      await apiPut(`/cart/items/${itemId}`, {
        quantityChange:
          quantity - (items.find((i) => i.id === itemId)?.quantity ?? 0),
      });
      setItems((prev) =>
        prev.map((item) => (item.id === itemId ? { ...item, quantity } : item)),
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to update quantity");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleRemove = async (itemId: string) => {
    try {
      setUpdatingId(itemId);
      await apiDelete(`/cart/items/${itemId}`);
      setItems((prev) => prev.filter((item) => item.id !== itemId));
      const count = Math.max(
        0,
        parseInt(localStorage.getItem("cartCount") || "0") - 1,
      );
      localStorage.setItem("cartCount", count.toString());
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to remove item");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleClearCart = async () => {
    try {
      await apiDelete("/cart");
      setItems([]);
      localStorage.setItem("cartCount", "0");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to clear cart");
    }
  };

  const subtotal = items.reduce(
    (acc, item) => acc + (item.product?.price ?? 0) * item.quantity,
    0,
  );
  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  if (loading) {
    return (
      <div className={styles.cartLoadingState}>
        <div className={shopStyles.loadingMore}>
          <span className={shopStyles.loadingMoreDot} />
          <span className={shopStyles.loadingMoreDot} />
          <span className={shopStyles.loadingMoreDot} />
        </div>
        <p>Loading your cart…</p>
      </div>
    );
  }

  return (
    <div className={styles.cartPage}>
      {/* ── HEADER ── */}
      <header className={shopStyles.topBar}>
        <div className={shopStyles.topBarLeft}>
          <Link href="/shop" className={shopStyles.logo}>
            NoNEx.
          </Link>
        </div>
        <Link href="/shop" className={styles.cartBackLink}>
          ← Continue Shopping
        </Link>
      </header>

      <div className={styles.cartLayout}>
        {/* ── LEFT: ITEM LIST ── */}
        <div className={styles.cartMain}>
          <div className={styles.cartHeader}>
            <h1 className={styles.cartTitle}>Shopping Cart</h1>
            {items.length > 0 && (
              <span className={styles.cartCount}>
                {itemCount} {itemCount === 1 ? "item" : "items"}
              </span>
            )}
          </div>

          {error && <div className={shopStyles.errorBanner}>{error}</div>}

          {items.length === 0 ? (
            <div className={styles.cartEmpty}>
              <div className={styles.cartEmptyIcon}>🛒</div>
              <h2 className={styles.cartEmptyTitle}>Your cart is empty</h2>
              <p className={styles.cartEmptyDesc}>
                Looks like you haven't added anything yet.
              </p>
              <Link href="/shop" className={styles.cartEmptyBtn}>
                Browse Products
              </Link>
            </div>
          ) : (
            <>
              {/* Column labels */}
              <div className={styles.cartTableHead}>
                <span>Product</span>
                <span className={styles.cartTableHeadQty}>Quantity</span>
                <span className={styles.cartTableHeadTotal}>Total</span>
              </div>

              <div className={styles.cartItemList}>
                {items.map((item) => (
                  <CartItemRow
                    key={item.id}
                    item={item}
                    onUpdateQuantity={handleUpdateQuantity}
                    onRemove={handleRemove}
                    updating={updatingId === item.id}
                  />
                ))}
              </div>

              {/* Clear cart */}
              <div className={styles.cartActions}>
                <button
                  className={styles.clearCartBtn}
                  onClick={handleClearCart}
                >
                  Clear Cart
                </button>
              </div>
            </>
          )}
        </div>

        {/* ── RIGHT: ORDER SUMMARY ── */}
        {items.length > 0 && (
          <aside className={styles.cartSummary}>
            <h2 className={styles.summaryTitle}>Order Summary</h2>

            <div className={styles.summaryLines}>
              <div className={styles.summaryLine}>
                <span>Subtotal ({itemCount} items)</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
            </div>
            <div className={styles.summaryLine}>
              <span>Shipping</span>
              <span className={styles.summaryShipping}>
                Calculated at checkout
              </span>
            </div>
            <div className={styles.summaryTotal}>
              <span>Total</span>
              <span>{formatPrice(subtotal)}</span>
            </div>

            <Link href="/shop/cart/checkout">
              <button className={styles.checkoutBtn}>
                Proceed to Checkout
              </button>
            </Link>

            <Link href="/shop" className={styles.continueShoppingLink}>
              ← Continue Shopping
            </Link>
          </aside>
        )}
      </div>
    </div>
  );
}
