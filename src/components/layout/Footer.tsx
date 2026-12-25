import Image from "next/image";
import Link from "next/link";
import styles from "./Footer.module.css";

const links = [
  { label: "About", href: "/about" },
  { label: "Events", href: "/events" },
  { label: "Workshops", href: "/events/workshops" },
  { label: "Speakers", href: "/speakers" },
  { label: "Sponsors", href: "/sponsors" },
  { label: "Our Developers", href: "/team" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className={`site-footer ${styles.footer}`}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link href="/" aria-label="E-Summit home" className={styles.logo}>
              <Image src="/images/homepage/esummit-wordmark.png" alt="E-Summit" width={300} height={129} />
            </Link>
            <span className={styles.edition}>2027 <span> / </span> THE GARAGE EDITION</span>
            <p>E-Cell, IIIT Nagpur</p>
          </div>
          <nav className={styles.navigation} aria-label="Footer navigation">
            <h2>QUICK LINKS</h2>
            <div className={styles.links}>{links.map(({ href, label }) => <Link href={href} key={href}>{label}</Link>)}</div>
          </nav>
          <div className={styles.visit}>
            <h2>MEET US AT</h2>
            <p>IIIT Nagpur<br />Nagpur, Maharashtra</p>
            <button className={styles.register} type="button">REGISTER <span aria-hidden="true">↗</span></button>
          </div>
        </div>
        <div className={styles.bottom}><span>© 2027 E-CELL, IIIT NAGPUR</span><a href="#main">BACK TO TOP ↑</a></div>
      </div>
    </footer>
  );
}
