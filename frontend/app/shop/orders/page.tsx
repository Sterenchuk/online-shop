"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { apiGet } from "@/app/services/api";
import { OrderSummary } from "@/app/common/types/order/order-list.type";
import {
  STATUS_LABELS,
  STATUS_ICONS,
} from "@/app/common/constants/order.constants";
import { formatPrice } from "@/app/common/utils/order.utils";
import shopStyles from "@/app/styles/shop.module.css";
import styles from "@/app/styles/orders.module.css";

export default function OrdersPage() {
  const [orders, setOrders] = useState<OrderSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await apiGet("/orders");
        if (data.success) setOrders(data.data);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Failed to load orders");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <div className={styles.ordersLoading}>
        <div className={shopStyles.loadingMore}>
          <span className={shopStyles.loadingMoreDot} />
          <span className={shopStyles.loadingMoreDot} />
          <span className={shopStyles.loadingMoreDot} />
        </div>
        <p>Loading your orders…</p>
      </div>
    );
  }

  return (
    <div className={styles.ordersPage}>
      <header className={shopStyles.topBar}>
        <div className={shopStyles.topBarLeft}>
          <Link href="/shop" className={shopStyles.logo}>
            NoNEx.
          </Link>
        </div>
        <Link href="/shop/settings" className={styles.ordersBackLink}>
          ← Account
        </Link>
      </header>

      <div className={styles.ordersInner}>
        <div className={styles.ordersHeader}>
          <h1 className={styles.ordersTitle}>My Orders</h1>
          {orders.length > 0 && (
            <span className={styles.ordersSubtitle}>
              {orders.length} {orders.length === 1 ? "order" : "orders"}
            </span>
          )}
        </div>

        {error && <div className={shopStyles.errorBanner}>{error}</div>}

        {orders.length === 0 ? (
          <div className={styles.ordersEmpty}>
            <div className={styles.ordersEmptyIcon}>◈</div>
            <h2>No orders yet</h2>
            <p className={styles.ordersSubtitle}>
              When you place an order it will appear here.
            </p>
            <Link href="/shop" className={styles.ordersBrowseBtn}>
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className={styles.ordersList}>
            {orders.map((order) => (
              <Link
                key={order.id}
                href={`/shop/orders/${order.id}`}
                className={styles.orderRow}
              >
                <div className={styles.orderRowLeft}>
                  <span className={styles.orderNumber}>
                    #{order.id.slice(-8).toUpperCase()}
                  </span>
                  <span className={styles.ordersSubtitle}>
                    {new Date(order.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                </div>

                {/* Right: status + total + chevron */}
                <div className={styles.orderRowRight}>
                  <span
                    className={`${styles.orderStatusBadge} ${styles[`orderStatus${order.status}`]}`}
                  >
                    {STATUS_ICONS[order.status]} {STATUS_LABELS[order.status]}
                  </span>
                  <span className={styles.orderTotalAmount}>
                    {formatPrice(order.totalAmount)}
                  </span>
                  <span className={styles.orderChevron}>→</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
