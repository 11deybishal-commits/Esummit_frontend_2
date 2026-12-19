"use client";

import { Roboto_Slab } from "next/font/google";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import styles from "./LoginPage.module.css";

const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <section className={`${styles.page} ${robotoSlab.className}`}>
      <div className={styles.cardWrap}>
        <div className={styles.cardShadow} aria-hidden="true" />
        <div className={styles.tape} aria-hidden="true" />

        <div className={styles.card}>
          <h1 className={styles.title}>PASS LOGIN</h1>
          <div className={styles.divider} aria-hidden="true" />

          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.fieldGroup}>
              <label htmlFor="login-email" className={styles.label}>
                EMAIL ID :
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="founder@iiitn.ac.in"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className={styles.input}
              />
            </div>

            <div className={styles.fieldGroup}>
              <div className={styles.labelRow}>
                <label htmlFor="login-password" className={styles.label}>
                  PASSWORD :
                </label>
                <button type="button" className={styles.resetButton}>
                  RESET PASS
                </button>
              </div>
              <input
                id="login-password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="•••••••••••••••"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className={`${styles.input} ${styles.passwordInput}`}
              />
            </div>

            <div className={styles.submitWrap}>
              <div className={styles.submitShadow} aria-hidden="true" />
              <button type="submit" className={styles.submitButton}>
                LOGIN
              </button>
            </div>
          </form>

          <p className={styles.footerText}>
            NEED A PASS ?{" "}
            <Link href="/register" className={styles.registerLink}>
              Register
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
