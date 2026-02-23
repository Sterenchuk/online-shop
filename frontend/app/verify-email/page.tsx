"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import auth from "../styles/auth.module.css";
import styles from "./page.module.css";
import { authService } from "../services/auth.service";

type Status = "verifying" | "success" | "error" | "no-token";

function VerifyEmailContent() {
  const router = useRouter();
  const token = useSearchParams().get("token");
  const [status, setStatus] = useState<Status>(
    token ? "verifying" : "no-token",
  );

  useEffect(() => {
    if (!token) return;

    const verify = async () => {
      try {
        await authService.verifyEmail(token);
        setStatus("success");
      } catch {
        setStatus("error");
      }
    };

    verify();
  }, [token]);

  return (
    <>
      {status === "verifying" && (
        <>
          <span className={styles.spinning}>⟳</span>
          <h1 className={`${auth.title} ${styles.title}`}>Verifying...</h1>
          <p className={styles.subtitle}>
            Please wait while we verify your email.
          </p>
        </>
      )}

      {status === "success" && (
        <>
          <span className={auth.statusIcon}>✦</span>
          <div className={`${auth.statusBox} ${auth.statusSuccess}`}>
            Email verified successfully!
          </div>
          <h1 className={`${auth.title} ${styles.title}`}>You're all set</h1>
          <p className={styles.subtitle}>
            Your account is now active. Start shopping.
          </p>
          <button className={auth.btnPrimary} onClick={() => router.push("/")}>
            Continue to sign in
          </button>
        </>
      )}

      {status === "error" && (
        <>
          <span className={auth.statusIcon}>✗</span>
          <div className={`${auth.statusBox} ${auth.statusError}`}>
            This link is invalid or has expired.
          </div>
          <h1 className={`${auth.title} ${styles.title}`}>Link expired</h1>
          <p className={styles.subtitle}>
            Verification links expire after 24 hours.
          </p>
          <button
            className={auth.btnPrimary}
            onClick={() => router.push("/auth/login")}
          >
            Back to sign in
          </button>
        </>
      )}

      {status === "no-token" && (
        <>
          <span className={auth.statusIcon}>✉️</span>
          <h1 className={`${auth.title} ${styles.title}`}>Check your inbox</h1>
          <p className={styles.subtitle}>
            We sent a verification link to your email. Click it to activate your
            account.
          </p>
          <p className={styles.hint}>Didn't get it? Check your spam folder.</p>
        </>
      )}

      <p className={auth.footer} style={{ marginTop: "28px" }}>
        <Link href="/auth/login" className={auth.link}>
          ← Back to sign in
        </Link>
      </p>
    </>
  );
}

export default function VerifyEmailPage() {
  return (
    <div className={auth.layout}>
      <div className={`${auth.card} ${styles.card}`}>
        <Link href="/" className={`${auth.logo} ${styles.logo}`}>
          NoNEx.
        </Link>
        <Suspense fallback={<p className={auth.subtitle}>Loading...</p>}>
          <VerifyEmailContent />
        </Suspense>
      </div>
    </div>
  );
}
