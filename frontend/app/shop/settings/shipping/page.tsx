"use client";

import { useState, useEffect } from "react";
import styles from "@/app/shop/page.module.css";
import { ShippingAddress } from "@/app/common/types/shipping-address/shipping-address.type";

export default function ShippingAddressesPage() {
  const [addresses, setAddresses] = useState<ShippingAddress[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAddresses();
  }, []);

  const fetchAddresses = async () => {
    try {
      const response = await fetch("/api/shipping-addresses");
      const data = await response.json();
      if (data.success) {
        setAddresses(data.data);
      }
    } catch (error) {
      console.error("Failed to fetch addresses:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAddress = async (addressId: string) => {
    try {
      await fetch(`/api/shipping-addresses/${addressId}`, {
        method: "DELETE",
      });
      setAddresses(addresses.filter((a) => a.id !== addressId));
    } catch (error) {
      console.error("Failed to delete address:", error);
    }
  };

  const handleSetDefault = async (addressId: string) => {
    try {
      await fetch(`/api/shipping-addresses/${addressId}/default`, {
        method: "PUT",
      });
      fetchAddresses();
    } catch (error) {
      console.error("Failed to set default address:", error);
    }
  };

  if (loading) return <div>Loading addresses...</div>;

  return (
    <div className={styles.shopContainer}>
      <h1>Shipping Addresses</h1>

      {addresses.length === 0 ? (
        <p>No shipping addresses added yet.</p>
      ) : (
        <div>
          {addresses.map((address) => (
            <div key={address.id} style={{ marginBottom: "16px" }}>
              <h3>{address.label}</h3>
              <p>{address.fullName}</p>
              <p>
                {address.address}, {address.city}, {address.country}{" "}
                {address.postalCode}
              </p>
              {address.isDefault && <span>Default</span>}
              <button onClick={() => handleSetDefault(address.id)}>
                Set as Default
              </button>
              <button onClick={() => handleDeleteAddress(address.id)}>
                Delete
              </button>
            </div>
          ))}
        </div>
      )}

      <button className={styles.btnPrimary}>Add Address</button>
    </div>
  );
}
