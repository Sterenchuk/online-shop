"use client";

import Link from "next/link";
import { useState } from "react";
import styles from "@/app/styles/shop.module.css";

const Icon = ({
  children,
  size = 18,
}: {
  children: React.ReactNode;
  size?: number;
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const SearchIcon = () => (
  <Icon>
    <circle cx="11" cy="11" r="7" />
    <line x1="16.5" y1="16.5" x2="22" y2="22" />
  </Icon>
);

const CartIcon = () => (
  <Icon>
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </Icon>
);

const MenuIcon = () => (
  <Icon>
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </Icon>
);

const ProfileIcon = () => (
  <Icon>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
  </Icon>
);

const PaymentIcon = () => (
  <Icon>
    <rect x="2" y="5" width="20" height="14" rx="2" />
    <line x1="2" y1="10" x2="22" y2="10" />
    <line x1="6" y1="15" x2="10" y2="15" />
  </Icon>
);

const ShippingIcon = () => (
  <Icon>
    <path d="M21 10l-4-6H3v13h2" />
    <rect x="13" y="14" width="2" height="2" rx="1" />
    <circle cx="7" cy="17" r="2" />
    <circle cx="17" cy="17" r="2" />
    <path d="M3 7h14v8H3z" />
  </Icon>
);

const SecurityIcon = () => (
  <Icon>
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    <circle cx="12" cy="16" r="1" />
  </Icon>
);

const OrdersIcon = () => (
  <Icon>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <line x1="8" y1="8" x2="16" y2="8" />
    <line x1="8" y1="12" x2="16" y2="12" />
    <line x1="8" y1="16" x2="12" y2="16" />
  </Icon>
);

const LogoutIcon = () => (
  <Icon>
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </Icon>
);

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
          NoNEx.
        </Link>
        <div className={styles.searchBox}>
          <SearchIcon />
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
          <CartIcon />
          {cartCount > 0 && (
            <span className={styles.cartBadge}>{cartCount}</span>
          )}
        </Link>

        <div className={styles.userMenu}>
          <button
            className={styles.userMenuBtn}
            onClick={() => setUserMenuOpen((o) => !o)}
          >
            <MenuIcon />
            Menu
          </button>

          {userMenuOpen && (
            <div className={styles.userMenuDropdown}>
              <Link href="/shop/settings">
                <button className={styles.userMenuOption}>
                  <ProfileIcon /> Profile Settings
                </button>
              </Link>
              <Link href="/shop/settings/payment">
                <button className={styles.userMenuOption}>
                  <PaymentIcon /> Payment Methods
                </button>
              </Link>
              <Link href="/shop/settings/shipping">
                <button className={styles.userMenuOption}>
                  <ShippingIcon /> Shipping Addresses
                </button>
              </Link>
              <Link href="/shop/settings/security">
                <button className={styles.userMenuOption}>
                  <SecurityIcon /> Security Settings
                </button>
              </Link>
              <div className={styles.userMenuDivider} />
              <Link href="/shop/orders">
                <button className={styles.userMenuOption}>
                  <OrdersIcon /> My Orders
                </button>
              </Link>
              <div className={styles.userMenuDivider} />
              <button
                className={styles.userMenuOption}
                onClick={() => {
                  localStorage.removeItem("token");
                  window.location.href = "/auth/login";
                }}
              >
                <LogoutIcon /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
