"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";
import { authService } from "@/app/services/auth.service";

export default function LandingPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is authenticated and refresh token if needed
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      setIsLoading(true);
      // Try to refresh the token - this will determine if user is authenticated
      await authService.refresh();
      setIsAuthenticated(true);
      // Redirect authenticated users to shop page
      router.push("/shop");
    } catch (error) {
      // User is not authenticated or refresh failed
      setIsAuthenticated(false);
    } finally {
      setIsLoading(false);
    }
  };

  // Show loading state while checking auth
  if (isLoading) {
    return (
      <div className={styles.landing}>
        <nav className={styles.nav}>
          <Link href="/" className={styles.navLogo}>
            Aurum.
          </Link>
        </nav>
        <section className={styles.hero}>
          <div style={{ fontSize: "2rem", color: "var(--text-muted)" }}>
            Loading...
          </div>
        </section>
      </div>
    );
  }

  // Only render for unauthenticated users
  if (isAuthenticated) {
    return null; // Will redirect in useEffect
  }

  return (
    <div className={styles.landing}>
      <nav className={styles.nav}>
        <Link href="/" className={styles.navLogo}>
          Aurum.
        </Link>
        <ul className={styles.navLinks}>
          <li>
            <Link href="/shop" className={styles.navLink}>
              Shop
            </Link>
          </li>
          <li>
            <a href="#features" className={styles.navLink}>
              Features
            </a>
          </li>
          <li>
            <a className={styles.navLink}>About</a>
          </li>
        </ul>
        <div className={styles.navActions}>
          <Link href="/auth/login">
            <button className={styles.btnNavGhost}>Sign in</button>
          </Link>
          <Link href="/auth/register">
            <button className={styles.btnNavPrimary}>Get started</button>
          </Link>
        </div>
      </nav>

      <section className={styles.hero}>
        <span className={styles.heroEyebrow}>
          ✦ New non existing collection available
        </span>
        <h1 className={styles.heroTitle}>
          Shop with
          <br />
          <em>intention not to buy</em>
        </h1>
        <p className={styles.heroSub}>
          Curated products, seamless checkout, and a shopping experience that
          actually feels good.
        </p>
        <div className={styles.heroCta}>
          <Link href="/auth/register">
            <button className={styles.btnHeroPrimary}>Start shopping</button>
          </Link>
          <Link href="/shop">
            <button className={styles.btnHeroGhost}>Browse catalog</button>
          </Link>
        </div>
      </section>

      <section id="features" className={styles.features}>
        <div className={styles.featuresGrid}>
          {[
            {
              icon: "◈",
              title: "Curated selection",
              desc: "Every product is handpicked for quality and value. No noise, just signal.",
            },
            {
              icon: "◎",
              title: "Secure checkout",
              desc: "Stripe-powered payments. Your card data never touches our servers.",
            },
            {
              icon: "◇",
              title: "Fast delivery",
              desc: "Real-time tracking and reliable shipping partners worldwide. We deliver nothing fast",
            },
          ].map((f) => (
            <div key={f.title} className={styles.featureItem}>
              <span className={styles.featureIcon}>{f.icon}</span>
              <h3 className={styles.featureTitle}>{f.title}</h3>
              <p className={styles.featureDesc}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
