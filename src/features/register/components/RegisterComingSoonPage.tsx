import Link from "next/link";
import { ComingSoonWordmark } from "./ComingSoonWordmark";
import styles from "./RegisterComingSoonPage.module.css";

export default function RegisterComingSoonPage() {
  return (
    <section className={styles.page} aria-labelledby="register-coming-soon-heading">
      <div className={styles.pageDiamondBackdrop} aria-hidden="true" />
      <div className={styles.backdropVignette} aria-hidden="true" />

      <div className={styles.inner}>
        <div className={styles.badgeRow}>
          <span className={styles.eyebrow}>
            <span className={styles.statusDot} aria-hidden="true" />
            BAY 00 • REGISTRATIONS
          </span>
        </div>

        <h1 id="register-coming-soon-heading" className={styles.heading}>
          <span className="sr-only">Coming Soon</span>
          <ComingSoonWordmark />
        </h1>

        <div className={styles.placard}>
          <span className={`${styles.rivet} ${styles.rivetTl}`} aria-hidden="true" />
          <span className={`${styles.rivet} ${styles.rivetTr}`} aria-hidden="true" />
          <span className={`${styles.rivet} ${styles.rivetBl}`} aria-hidden="true" />
          <span className={`${styles.rivet} ${styles.rivetBr}`} aria-hidden="true" />

          <p className={styles.kicker}>E-SUMMIT ’27 / THE GARAGE EDITION • IIIT NAGPUR</p>
          <p className={styles.copy}>
            Summit passes, competition slots, and workshop seats are gearing up. Registrations will
            open shortly—stay tuned!
          </p>

          <div className={styles.actions}>
            <Link href="/events" className={styles.primaryAction}>
              EXPLORE EVENTS <span aria-hidden="true">↗</span>
            </Link>
            <Link href="/" className={styles.secondaryAction}>
              BACK TO HOME
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
