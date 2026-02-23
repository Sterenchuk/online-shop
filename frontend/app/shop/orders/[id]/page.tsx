"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { apiGet, apiPost } from "@/app/services/api";
import { Order, OrderItem } from "@/app/common/types/order/order.type";
import {
  STATUS_STEPS,
  STATUS_LABELS,
  STATUS_ICONS,
  ActiveStatus,
} from "@/app/common/constants/order.constants";
import { formatPrice, formatDate } from "@/app/common/utils/order.utils";
import shopStyles from "@/app/styles/shop.module.css";
import orderStyles from "@/app/styles/orders.module.css";

export default function OrderDetailPage() {
  const params = useParams();
  const orderId = params?.id as string;

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cancelling, setCancelling] = useState(false);
  const [cancelConfirm, setCancelConfirm] = useState(false);
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    if (orderId) fetchOrder();
  }, [orderId]);

  const fetchOrder = async () => {
    try {
      const res = await apiGet(`/orders/${orderId}`);
      if (res.success) {
        setOrder(res.data);
      } else {
        setError("Order not found");
      }
    } catch {
      setError("Failed to load order");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async () => {
    if (!cancelConfirm) {
      setCancelConfirm(true);
      return;
    }
    try {
      setCancelling(true);
      const res = await apiPost(`/orders/${orderId}/cancel`, {});
      if (res.success) {
        setOrder((prev) => (prev ? { ...prev, status: "CANCELLED" } : prev));
        setCancelConfirm(false);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to cancel order");
    } finally {
      setCancelling(false);
    }
  };

  const handlePay = async () => {
    try {
      setPaying(true);
      const res = await apiPost(`/orders/${orderId}/pay`, {});
      const clientSecret: string | undefined = res.data?.clientSecret;
      if (res.success && clientSecret) {
        window.location.href = `/shop/orders/${orderId}/pay?client_secret=${clientSecret}`;
      } else {
        setError("Could not start payment. Please try again.");
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to initiate payment");
    } finally {
      setPaying(false);
    }
  };

  if (loading) {
    return (
      <div className={orderStyles.ordersLoading}>
        <div className={shopStyles.loadingMore}>
          <span className={shopStyles.loadingMoreDot} />
          <span className={shopStyles.loadingMoreDot} />
          <span className={shopStyles.loadingMoreDot} />
        </div>
        <p>Loading order…</p>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className={orderStyles.ordersEmpty}>
        <span className={orderStyles.ordersEmptyIcon}>⚠️</span>
        <h2>{error ?? "Order not found"}</h2>
        <Link href="/shop/orders" className={orderStyles.ordersBrowseBtn}>
          Back to Orders
        </Link>
      </div>
    );
  }

  const isCancelled = order.status === "CANCELLED";
  const isPending = order.status === "PENDING";
  const activeStepIndex = STATUS_STEPS.indexOf(order.status as ActiveStatus);
  const itemCount = order.items.reduce((a, i) => a + i.quantity, 0);

  return (
    <div className={orderStyles.ordersPage}>
      {/* ── HEADER ── */}
      <div className={orderStyles.ordersHeader}>
        <div>
          <Link href="/shop/orders" className={orderStyles.ordersBackLink}>
            ← All Orders
          </Link>
          <h1 className={orderStyles.ordersTitle}>
            Order #{order.id.slice(-8).toUpperCase()}
          </h1>
          <p className={orderStyles.ordersSubtitle}>
            Placed {formatDate(order.createdAt)}
          </p>
        </div>
        <div className={orderStyles.orderDetailBadgeWrap}>
          <span
            className={`${orderStyles.orderStatusBadge} ${orderStyles[`orderStatus${order.status}`]}`}
          >
            {STATUS_ICONS[order.status]} {STATUS_LABELS[order.status]}
          </span>
        </div>
      </div>

      {error && <div className={shopStyles.errorBanner}>{error}</div>}

      {/* ── PROGRESS TRACKER ── */}
      {!isCancelled && (
        <div className={orderStyles.orderProgress}>
          {STATUS_STEPS.map((s, i) => {
            const done = i < activeStepIndex;
            const active = i === activeStepIndex;
            return (
              <div key={s} className={orderStyles.orderProgressStep}>
                <div
                  className={`${orderStyles.orderProgressDot} ${
                    done
                      ? orderStyles.orderProgressDotDone
                      : active
                        ? orderStyles.orderProgressDotActive
                        : ""
                  }`}
                >
                  {done ? "✓" : STATUS_ICONS[s]}
                </div>
                <span
                  className={`${orderStyles.orderProgressLabel} ${
                    active ? orderStyles.orderProgressLabelActive : ""
                  }`}
                >
                  {STATUS_LABELS[s]}
                </span>
                {i < STATUS_STEPS.length - 1 && (
                  <div
                    className={`${orderStyles.orderProgressLine} ${
                      done ? orderStyles.orderProgressLineDone : ""
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>
      )}

      <div className={orderStyles.orderDetailGrid}>
        {/* ── LEFT: ITEMS ── */}
        <div className={orderStyles.orderDetailMain}>
          <div className={orderStyles.orderCard}>
            <h2 className={orderStyles.orderCardTitle}>Items ({itemCount})</h2>

            <div className={orderStyles.orderItemsList}>
              {order.items.map((item: OrderItem) => (
                <div key={item.productId} className={orderStyles.orderItemRow}>
                  <div className={orderStyles.orderItemInfo}>
                    <span className={orderStyles.orderItemName}>
                      {item.productName}
                    </span>
                    <span className={orderStyles.orderItemMeta}>
                      {formatPrice(item.unitPrice)} × {item.quantity}
                    </span>
                  </div>
                  <span className={orderStyles.orderItemTotal}>
                    {formatPrice(item.unitPrice * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className={orderStyles.orderItemsDivider} />
            <div className={orderStyles.orderTotalRow}>
              <span>Total</span>
              <span className={orderStyles.orderTotalAmount}>
                {formatPrice(order.totalAmount)}
              </span>
            </div>
          </div>

          {/* ── PENDING ACTIONS: PAY + CANCEL ── */}
          {isPending && (
            <div className={orderStyles.orderActionsWrap}>
              <button
                className={orderStyles.orderPayBtn}
                onClick={handlePay}
                disabled={paying}
                type="button"
              >
                {paying ? "Redirecting…" : "Pay Now"}
              </button>

              {cancelConfirm ? (
                <div className={orderStyles.orderCancelConfirm}>
                  <p>Are you sure you want to cancel this order?</p>
                  <div className={orderStyles.orderCancelActions}>
                    <button
                      className={orderStyles.orderCancelConfirmBtn}
                      onClick={handleCancel}
                      disabled={cancelling}
                      type="button"
                    >
                      {cancelling ? "Cancelling…" : "Yes, Cancel Order"}
                    </button>
                    <button
                      className={orderStyles.orderCancelAbortBtn}
                      onClick={() => setCancelConfirm(false)}
                      type="button"
                    >
                      Keep Order
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  className={orderStyles.orderCancelBtn}
                  onClick={handleCancel}
                  type="button"
                >
                  Cancel Order
                </button>
              )}
            </div>
          )}
        </div>

        {/* ── RIGHT: SHIPPING + PAYMENT + ORDER INFO ── */}
        <aside className={orderStyles.orderDetailSidebar}>
          <div className={orderStyles.orderCard}>
            <h2 className={orderStyles.orderCardTitle}>Shipping Address</h2>
            <div className={orderStyles.orderCardBody}>
              <strong>{order.fullName}</strong>
              <br />
              {order.address}
              <br />
              {order.city}, {order.country} {order.postalCode}
              {order.phone && (
                <>
                  <br />
                  {order.phone}
                </>
              )}
            </div>
          </div>

          {order.paymentMethod && (
            <div className={orderStyles.orderCard}>
              <h2 className={orderStyles.orderCardTitle}>Payment Method</h2>
              <div className={orderStyles.orderCardBody}>
                <strong>{order.paymentMethod.brand}</strong> ••••{" "}
                {order.paymentMethod.last4}
                <br />
                Expires {order.paymentMethod.expiryMonth}/
                {order.paymentMethod.expiryYear}
              </div>
            </div>
          )}

          <div className={orderStyles.orderCard}>
            <h2 className={orderStyles.orderCardTitle}>Order Info</h2>
            <div className={orderStyles.orderCardBody}>
              <div className={orderStyles.orderInfoRow}>
                <span className={orderStyles.orderInfoLabel}>Order ID</span>
                <span className={orderStyles.orderInfoValue}>
                  #{order.id.slice(-8).toUpperCase()}
                </span>
              </div>
              <div className={orderStyles.orderInfoRow}>
                <span className={orderStyles.orderInfoLabel}>Status</span>
                <span className={orderStyles.orderInfoValue}>
                  {STATUS_LABELS[order.status]}
                </span>
              </div>
              <div className={orderStyles.orderInfoRow}>
                <span className={orderStyles.orderInfoLabel}>Date</span>
                <span className={orderStyles.orderInfoValue}>
                  {new Date(order.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
