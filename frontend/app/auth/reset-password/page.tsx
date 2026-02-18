"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import auth from "../../styles/auth.module.css";
import styles from "./page.module.css";

function ResetPasswordForm() {
  const router = useRouter();
  const token = useSearchParams().get("token");

  const [form, setForm] = useState({ password: "", confirm: "" });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async () => {
    if (!form.password || !form.confirm)
      return setError("Please fill in all fields.");
    if (form.password !== form.confirm)
      return setError("Passwords do not match.");
    if (form.password.length < 8)
      return setError("Password must be at least 8 characters.");
    setLoading(true);
    setError("");
    try {
      // await authService.resetPassword(token, form.password);
      setDone(true);
    } catch (err: any) {
      setError(err.message || "Link is invalid or expired.");
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
    return (
      <>
        <span className={auth.statusIcon}>✗</span>
        <div className={`${auth.statusBox} ${auth.statusError}`}>
          Invalid or missing reset token.
        </div>
        <p className={auth.footer}>
          <Link href="/auth/forgot-password" className={auth.link}>
            Request a new link
          </Link>
        </p>
      </>
    );
  }

  if (done) {
    return (
      <>
        <span className={auth.statusIcon}>✦</span>
        <div
          className={`${auth.statusBox} ${auth.statusSuccess}`}
          style={{ textAlign: "center" }}
        >
          Password updated successfully!
        </div>
        <p className={styles.successText}>
          You can now sign in with your new password.
        </p>
        <button
          className={`${auth.btnPrimary} ${styles.successBtn}`}
          onClick={() => router.push("/auth/login")}
        >
          Sign in
        </button>
      </>
    );
  }

  return (
    <>
      <h1 className={auth.title}>New password</h1>
      <p className={auth.subtitle}>
        Choose a strong password for your account.
      </p>

      {error && (
        <div className={`${auth.statusBox} ${auth.statusError}`}>{error}</div>
      )}

      <div className={auth.formGroup}>
        <label className={auth.label}>New password</label>
        <input
          className={auth.input}
          type="password"
          placeholder="Min. 8 characters"
          value={form.password}
          onChange={set("password")}
        />
      </div>

      <div className={auth.formGroup}>
        <label className={auth.label}>Confirm new password</label>
        <input
          className={auth.input}
          type="password"
          placeholder="••••••••"
          value={form.confirm}
          onChange={set("confirm")}
        />
      </div>

      <button
        className={auth.btnPrimary}
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading ? "Updating..." : "Update password"}
      </button>
    </>
  );
}

export default function ResetPasswordPage() {
  return (
    <div className={auth.card}>
      <Link href="/" className={auth.logo}>
        Aurum.
      </Link>
      <Suspense fallback={<p className={auth.subtitle}>Loading...</p>}>
        <ResetPasswordForm />
      </Suspense>
    </div>
  );
}
