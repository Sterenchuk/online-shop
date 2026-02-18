"use client";

import { useState, useEffect } from "react";
import styles from "@/app/shop/page.module.css";
import { PaymentMethod } from "@/app/common/types/payment-method/payment-method.type";

export default function PaymentMethodsPage() {
  const [methods, setMethods] = useState<PaymentMethod[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPaymentMethods();
  }, []);

  const fetchPaymentMethods = async () => {
    try {
      const response = await fetch("/api/payment-methods");
      const data = await response.json();
      if (data.success) {
        setMethods(data.data);
      }
    } catch (error) {
      console.error("Failed to fetch payment methods:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteMethod = async (methodId: string) => {
    try {
      await fetch(`/api/payment-methods/${methodId}`, { method: "DELETE" });
      setMethods(methods.filter((m) => m.id !== methodId));
    } catch (error) {
      console.error("Failed to delete payment method:", error);
    }
  };

  const handleSetDefault = async (methodId: string) => {
    try {
      await fetch(`/api/payment-methods/${methodId}/default`, {
        method: "PUT",
      });
      fetchPaymentMethods();
    } catch (error) {
      console.error("Failed to set default payment method:", error);
    }
  };

  if (loading) return <div>Loading payment methods...</div>;

  return (
    <div className={styles.shopContainer}>
      <h1>Payment Methods</h1>

      {methods.length === 0 ? (
        <p>No payment methods added yet.</p>
      ) : (
        <div>
          {methods.map((method) => (
            <div key={method.id} style={{ marginBottom: "16px" }}>
              <h3>
                {method.brand} •••• {method.last4}
              </h3>
              <p>
                Expires: {method.expiryMonth}/{method.expiryYear}
              </p>
              {method.isDefault && <span>Default</span>}
              <button onClick={() => handleSetDefault(method.id)}>
                Set as Default
              </button>
              <button onClick={() => handleDeleteMethod(method.id)}>
                Delete
              </button>
            </div>
          ))}
        </div>
      )}

      <button className={styles.btnPrimary}>Add Payment Method</button>
    </div>
  );
}
