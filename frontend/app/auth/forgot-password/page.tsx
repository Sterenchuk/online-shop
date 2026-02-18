"use client";

import { useState } from "react";
import Link from "next/link";
import auth from "../../styles/auth.module.css";
import styles from "./page.module.css";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async () => {
    if (!email) return;
    setLoading(true);
    try {
      // await authService.forgotPassword(email);
      setSent(true);
    } catch {
      setSent(true); // don't reveal if email exists
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={auth.card}>
      <Link href="/" className={auth.logo}>
        Aurum.
      </Link>

      {!sent ? (
        <>
          <h1 className={auth.title}>Reset password</h1>
          <p className={auth.subtitle}>
            Enter your email and we&apos;ll send you a reset link.
          </p>

          <div className={auth.formGroup}>
            <label className={auth.label}>Email</label>
            <input
              className={auth.input}
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <button
            className={auth.btnPrimary}
            onClick={handleSubmit}
            disabled={loading || !email}
          >
            {loading ? "Sending..." : "Send reset link"}
          </button>
        </>
      ) : (
        <>
          <span className={auth.statusIcon}>📬</span>
          <h1 className={`${auth.title} ${styles.sentTitle}`}>
            Check your inbox
          </h1>
          <p className={styles.sentSubtitle}>
            We&apos;ve sent a reset link to{" "}
            <span className={styles.sentEmail}>{email}</span>. It expires in 15
            minutes.
          </p>
          <button className={auth.btnGhost} onClick={() => setSent(false)}>
            Try a different email
          </button>
        </>
      )}

      <p className={auth.footer}>
        <Link href="/auth/login" className={auth.link}>
          ← Back to sign in
        </Link>
      </p>
    </div>
  );
}
