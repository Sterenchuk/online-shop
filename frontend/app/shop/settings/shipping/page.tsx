"use client";

import { useState, useEffect } from "react";
import { apiGet, apiPut, apiDelete } from "@/app/services/api";
import { ShippingAddress } from "@/app/common/types/shipping-address/shipping-address.type";
import styles from "@/app/styles/settings.module.css";

export default function ShippingAddressesPage() {
  const [addresses, setAddresses] = useState<ShippingAddress[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionId, setActionId] = useState<string | null>(null);

  useEffect(() => {
    fetchAddresses();
  }, []);

  const fetchAddresses = async () => {
    try {
      setLoading(true);
      const data = await apiGet("/shipping-addresses");
      if (data.success) setAddresses(data.data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load addresses");
    } finally {
      setLoading(false);
    }
  };

  const handleSetDefault = async (addressId: string) => {
    try {
      setActionId(addressId);
      await apiPut(`/shipping-addresses/${addressId}/default`);
      await fetchAddresses();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to set default");
    } finally {
      setActionId(null);
    }
  };

  const handleDelete = async (addressId: string) => {
    try {
      setActionId(addressId);
      await apiDelete(`/shipping-addresses/${addressId}`);
      setAddresses((prev) => prev.filter((a) => a.id !== addressId));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to delete address");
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
        <h1 className={styles.pageTitle}>Shipping</h1>
      </div>

      {error && <div className={styles.errorBanner}>{error}</div>}

      <div className={styles.sectionCard}>
        <h2 className={styles.sectionTitle}>Saved Addresses</h2>

        {addresses.length === 0 ? (
          <div className={styles.emptyState}>
            No shipping addresses added yet.
          </div>
        ) : (
          <div className={styles.cardList}>
            {addresses.map((address) => (
              <div
                key={address.id}
                className={`${styles.itemCard} ${address.isDefault ? styles.itemCardDefault : ""}`}
              >
                <div className={styles.itemCardBody}>
                  <div className={styles.itemCardTitle}>
                    {address.label}
                    {address.isDefault && (
                      <span className={styles.defaultBadge}>Default</span>
                    )}
                  </div>
                  <p className={styles.itemCardSub}>{address.fullName}</p>
                  <p className={styles.itemCardSub}>
                    {address.address}, {address.city}, {address.country}{" "}
                    {address.postalCode}
                  </p>
                </div>

                <div className={styles.itemCardActions}>
                  {!address.isDefault && (
                    <button
                      className={styles.btnSecondary}
                      onClick={() => handleSetDefault(address.id)}
                      disabled={actionId === address.id}
                    >
                      Set Default
                    </button>
                  )}
                  <button
                    className={styles.btnDanger}
                    onClick={() => handleDelete(address.id)}
                    disabled={actionId === address.id}
                  >
                    {actionId === address.id ? "…" : "Delete"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <button className={styles.btnPrimary}>+ Add Address</button>
      </div>
    </div>
  );
}
