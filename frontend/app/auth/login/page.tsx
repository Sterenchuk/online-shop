"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import auth from "../../styles/auth.module.css";
import styles from "./page.module.css";
import { authService } from "@/app/services/auth.service";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async () => {
    if (!form.email || !form.password)
      return setError("Please fill in all fields.");
    setLoading(true);
    setError("");
    try {
      await authService.login(form.email, form.password);
      router.push("/");
    } catch (err: any) {
      setError(err.message || "Invalid credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={auth.card}>
      <Link href="/" className={auth.logo}>
        Aurum.
      </Link>

      <h1 className={auth.title}>Welcome back</h1>
      <p className={auth.subtitle}>Sign in to your account to continue.</p>

      {error && (
        <div className={`${auth.statusBox} ${auth.statusError}`}>{error}</div>
      )}

      <div className={auth.formGroup}>
        <label className={auth.label}>Email</label>
        <input
          className={auth.input}
          type="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={set("email")}
        />
      </div>

      <div className={auth.formGroup}>
        <label className={auth.label}>Password</label>
        <input
          className={auth.input}
          type="password"
          placeholder="••••••••"
          value={form.password}
          onChange={set("password")}
        />
      </div>

      <div className={styles.forgotRow}>
        <Link href="/auth/forgot-password" className={styles.forgotLink}>
          Forgot password?
        </Link>
      </div>

      <button
        className={auth.btnPrimary}
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading ? "Signing in..." : "Sign in"}
      </button>

      <p className={auth.footer}>
        Don&apos;t have an account?{" "}
        <Link href="/auth/register" className={auth.link}>
          Create one
        </Link>
      </p>
    </div>
  );
}
