"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import styles from "@/app/styles/shop.module.css"; // Reuse shop styles
import { CartItem } from "@/app/common/types/cart/cart.type";

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const response = await fetch("/api/cart");
      const data = await response.json();
      if (data.success) {
        setItems(data.data.items || []);
        calculateTotal(data.data.items);
      }
    } catch (error) {
      console.error("Failed to fetch cart:", error);
    } finally {
      setLoading(false);
    }
  };

  const calculateTotal = (cartItems: CartItem[]) => {
    const sum = cartItems.reduce((acc, item) => {
      return acc + (item.product?.price || 0) * item.quantity;
    }, 0);
    setTotal(sum);
  };

  const handleRemoveItem = async (itemId: string) => {
    try {
      await fetch(`/api/cart/items/${itemId}`, { method: "DELETE" });
      setItems(items.filter((item) => item.id !== itemId));
    } catch (error) {
      console.error("Failed to remove item:", error);
    }
  };

  const handleUpdateQuantity = async (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(itemId);
      return;
    }
    try {
      await fetch(`/api/cart/items/${itemId}`, {
        method: "PUT",
        body: JSON.stringify({ quantity }),
      });
      fetchCart();
    } catch (error) {
      console.error("Failed to update quantity:", error);
    }
  };

  if (loading) return <div>Loading cart...</div>;

  return (
    <div className={styles.shopContainer}>
      <h1>Shopping Cart</h1>

      {items.length === 0 ? (
        <div>
          <p>Your cart is empty</p>
          <Link href="/shop">Continue Shopping</Link>
        </div>
      ) : (
        <>
          <div>
            {items.map((item) => (
              <div key={item.id}>
                <h3>{item.product?.name}</h3>
                <p>Price: ${(item.product?.price || 0) / 100}</p>
                <input
                  type="number"
                  value={item.quantity}
                  onChange={(e) =>
                    handleUpdateQuantity(item.id, parseInt(e.target.value))
                  }
                />
                <button onClick={() => handleRemoveItem(item.id)}>
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div>
            <h2>Total: ${(total / 100).toFixed(2)}</h2>
            <button>Proceed to Checkout</button>
          </div>
        </>
      )}
    </div>
  );
}
