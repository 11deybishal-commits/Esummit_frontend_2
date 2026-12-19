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

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <section className={`${styles.page} ${robotoSlab.className}`}>
      <div className={styles.cardWrap}>
        <div className={styles.cardShadow} aria-hidden="true" />
        <div className={styles.tape} aria-hidden="true" />

        <div className={styles.card}>
          <h1 className={`${styles.title} ${styles.registerTitle}`}>PASS REGISTER</h1>
          <div className={styles.divider} aria-hidden="true" />

          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.fieldGroup}>
              <label htmlFor="register-email" className={styles.label}>
                EMAIL ID :
              </label>
              <input
                id="register-email"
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
              <label htmlFor="register-password" className={styles.label}>
                PASSWORD :
              </label>
              <input
                id="register-password"
                name="password"
                type="password"
                autoComplete="new-password"
                placeholder="•••••••••••••••"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className={`${styles.input} ${styles.passwordInput}`}
              />
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="register-confirm-password" className={styles.label}>
                CONFIRM PASSWORD :
              </label>
              <input
                id="register-confirm-password"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                placeholder="•••••••••••••••"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                className={`${styles.input} ${styles.passwordInput}`}
              />
            </div>

            <div className={styles.submitWrap}>
              <div className={styles.submitShadow} aria-hidden="true" />
              <button type="submit" className={styles.submitButton}>
                REGISTER
              </button>
            </div>
          </form>

          <p className={styles.footerText}>
            HAVE A PASS ?{" "}
            <Link href="/login" className={styles.registerLink}>
              Login
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
