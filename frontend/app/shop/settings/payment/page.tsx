"use client";

import { useState, useEffect } from "react";
import { apiGet, apiPut, apiDelete } from "@/app/services/api";
import { PaymentMethod } from "@/app/common/types/payment-method/payment-method.type";
import styles from "@/app/styles/settings.module.css";

const BRAND_ICONS: Record<string, string> = {
  visa: "💳",
  mastercard: "💳",
  amex: "💳",
  discover: "💳",
};

export default function PaymentMethodsPage() {
  const [methods, setMethods] = useState<PaymentMethod[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionId, setActionId] = useState<string | null>(null);

  useEffect(() => {
    fetchPaymentMethods();
  }, []);

  const fetchPaymentMethods = async () => {
    try {
      setLoading(true);
      const data = await apiGet("/payment-methods");
      if (data.success) setMethods(data.data);
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Failed to load payment methods",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSetDefault = async (methodId: string) => {
    try {
      setActionId(methodId);
      await apiPut(`/payment-methods/${methodId}/default`);
      await fetchPaymentMethods();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to set default");
    } finally {
      setActionId(null);
    }
  };

  const handleDelete = async (methodId: string) => {
    try {
      setActionId(methodId);
      await apiDelete(`/payment-methods/${methodId}`);
      setMethods((prev) => prev.filter((m) => m.id !== methodId));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to delete");
    } finally {
      setActionId(null);
    }
  };

  if (loading) {
    return (
      <div className={styles.pageLoadingState}>
        <div className={styles.loadingDots}>
          <span />
          <span />
          <span />
        </div>
      </div>
    );
  }

  return (
    <div className={styles.settingsPage}>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Payment</h1>
      </div>

      {error && <div className={styles.errorBanner}>{error}</div>}

      <div className={styles.sectionCard}>
        <h2 className={styles.sectionTitle}>Saved Cards</h2>

        {methods.length === 0 ? (
          <div className={styles.emptyState}>No payment methods added yet.</div>
        ) : (
          <div className={styles.cardList}>
            {methods.map((method) => (
              <div
                key={method.id}
                className={`${styles.itemCard} ${method.isDefault ? styles.itemCardDefault : ""}`}
              >
                <div className={styles.itemCardBody}>
                  <div className={styles.itemCardTitle}>
                    <span className={styles.cardBrandIcon}>
                      {BRAND_ICONS[method.brand?.toLowerCase()] ?? "💳"}
                    </span>
                    <span className={styles.cardBrand}>{method.brand}</span>
                    <span className={styles.cardNumber}>
                      •••• {method.last4}
                    </span>
                    {method.isDefault && (
                      <span className={styles.defaultBadge}>Default</span>
                    )}
                  </div>
                  <p className={styles.itemCardSub}>
                    Expires {method.expiryMonth}/{method.expiryYear}
                  </p>
                </div>

                <div className={styles.itemCardActions}>
                  {!method.isDefault && (
                    <button
                      className={styles.btnSecondary}
                      onClick={() => handleSetDefault(method.id)}
                      disabled={actionId === method.id}
                    >
                      Set Default
                    </button>
                  )}
                  <button
                    className={styles.btnDanger}
                    onClick={() => handleDelete(method.id)}
                    disabled={actionId === method.id}
                  >
                    {actionId === method.id ? "…" : "Delete"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <button className={styles.btnPrimary}>+ Add Card</button>
      </div>
    </div>
  );
}
