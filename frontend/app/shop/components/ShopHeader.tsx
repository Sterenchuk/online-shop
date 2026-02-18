"use client";

import Link from "next/link";
import { useState } from "react";
import styles from "@/app/styles/shop.module.css";

interface ShopHeaderProps {
  cartCount: number;
  searchQuery: string;
  onSearchChange: (val: string) => void;
  onSearchSubmit: () => void;
}

export function ShopHeader({
  cartCount,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
}: ShopHeaderProps) {
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  return (
    <header className={styles.topBar}>
      <div className={styles.topBarLeft}>
        <Link href="/" className={styles.logo}>
          Aurum.
        </Link>
        <div className={styles.searchBox}>
          <span>🔍</span>
          <input
            type="text"
            className={styles.searchInput}
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && onSearchSubmit()}
          />
        </div>
      </div>

      <div className={styles.topBarRight}>
        <Link href="/shop/cart" className={styles.cartIcon}>
          🛒
          {cartCount > 0 && (
            <span className={styles.cartBadge}>{cartCount}</span>
          )}
        </Link>

        <div className={styles.userMenu}>
          <button
            className={styles.userMenuBtn}
            onClick={() => setUserMenuOpen((o) => !o)}
          >
            ⚙️ Menu
          </button>

          {userMenuOpen && (
            <div className={styles.userMenuDropdown}>
              <Link href="/shop/settings">
                <button className={styles.userMenuOption}>
                  👤 Profile Settings
                </button>
              </Link>
              <Link href="/shop/settings/payment">
                <button className={styles.userMenuOption}>
                  💳 Payment Methods
                </button>
              </Link>
              <Link href="/shop/settings/shipping">
                <button className={styles.userMenuOption}>
                  📦 Shipping Addresses
                </button>
              </Link>
              <Link href="/shop/settings/security">
                <button className={styles.userMenuOption}>
                  🔒 Security Settings
                </button>
              </Link>
              <div className={styles.userMenuDivider} />
              <Link href="/shop/orders">
                <button className={styles.userMenuOption}>📋 My Orders</button>
              </Link>
              <div className={styles.userMenuDivider} />
              <button
                className={styles.userMenuOption}
                onClick={() => {
                  localStorage.removeItem("token");
                  window.location.href = "/auth/login";
                }}
              >
                🚪 Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
