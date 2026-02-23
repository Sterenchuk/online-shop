"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "@/app/styles/settings.module.css";

const NAV_ITEMS = [
  { href: "/shop/settings", label: "Profile", icon: "◈" },
  { href: "/shop/settings/security", label: "Security", icon: "⬡" },
  { href: "/shop/settings/payment", label: "Payment", icon: "◇" },
  { href: "/shop/settings/shipping", label: "Shipping", icon: "△" },
  { href: "/shop/settings/reviews", label: "My Reviews", icon: "✦" },
];

export function SettingsNav() {
  const pathname = usePathname();

  return (
    <nav className={styles.settingsNav}>
      <div className={styles.settingsNavHeader}>
        <Link href="/shop" className={styles.settingsNavBack}>
          ← Shop
        </Link>
        <span className={styles.settingsNavTitle}>Account</span>
      </div>

      <ul className={styles.settingsNavList}>
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`${styles.settingsNavItem} ${isActive ? styles.settingsNavItemActive : ""}`}
              >
                <span className={styles.settingsNavIcon}>{item.icon}</span>
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>

      <button
        className={styles.settingsNavLogout}
        onClick={() => {
          localStorage.clear();
          window.location.href = "/auth/login";
        }}
      >
        <span>⬡</span> Sign Out
      </button>
    </nav>
  );
}
