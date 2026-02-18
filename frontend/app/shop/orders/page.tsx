"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import styles from "@/app/styles/shop.module.css";
import { Order } from "@/app/common/types/order/order.type";

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await fetch("/api/orders");
      const data = await response.json();
      if (data.success) {
        setOrders(data.data);
      }
    } catch (error) {
      console.error("Failed to fetch orders:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading orders...</div>;

  return (
    <div className={styles.shopContainer}>
      <h1>My Orders</h1>

      {orders.length === 0 ? (
        <div>
          <p>You haven't placed any orders yet.</p>
          <Link href="/shop">Start Shopping</Link>
        </div>
      ) : (
        <div>
          {orders.map((order) => (
            <div key={order.id} style={{ marginBottom: "24px" }}>
              <h3>Order #{order.id}</h3>
              <p>Status: {order.status}</p>
              <p>Total: ${(order.totalAmount / 100).toFixed(2)}</p>
              <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
              <Link href={`/shop/orders/${order.id}`}>View Details</Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
