"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import auth from "../../styles/auth.module.css";
import styles from "./page.module.css";
import { authService } from "@/app/services/auth.service";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.password)
      return setError("Please fill in all fields.");
    if (form.password !== form.confirm)
      return setError("Passwords do not match.");
    if (form.password.length < 8)
      return setError("Password must be at least 8 characters.");
    setLoading(true);
    setError("");
    try {
      await authService.register(form.name, form.email, form.password);
      router.push("/verify-email");
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={auth.card}>
      <Link href="/" className={auth.logo}>
        Aurum.
      </Link>

      <h1 className={auth.title}>Create account</h1>
      <p className={auth.subtitle}>Join thousands of happy shoppers today.</p>

      {error && (
        <div className={`${auth.statusBox} ${auth.statusError}`}>{error}</div>
      )}

      <div className={auth.formGroup}>
        <label className={auth.label}>Full name</label>
        <input
          className={auth.input}
          type="text"
          placeholder="John Doe"
          value={form.name}
          onChange={set("name")}
        />
      </div>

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

      <div className={styles.twoCol}>
        <div className={auth.formGroup}>
          <label className={auth.label}>Password</label>
          <input
            className={auth.input}
            type="password"
            placeholder="Min. 8 chars"
            value={form.password}
            onChange={set("password")}
          />
        </div>

        <div className={auth.formGroup}>
          <label className={auth.label}>Confirm</label>
          <input
            className={auth.input}
            type="password"
            placeholder="••••••••"
            value={form.confirm}
            onChange={set("confirm")}
          />
        </div>
      </div>

      <button
        className={auth.btnPrimary}
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading ? "Creating account..." : "Create account"}
      </button>

      <p className={auth.footer}>
        Already have an account?{" "}
        <Link href="/auth/login" className={auth.link}>
          Sign in
        </Link>
      </p>
    </div>
  );
}
