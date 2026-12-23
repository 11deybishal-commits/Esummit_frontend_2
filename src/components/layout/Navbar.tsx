"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { publicNavigation } from "@/config/navigation";
import styles from "./Navbar.module.css";

const primaryLinks = publicNavigation.filter(({ href }) =>
  href !== "/" && href !== "/contact" && href !== "/gallery" && href !== "/team"
);

function isRouteActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname() || "/";
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={`site-navbar ${styles.headerWrap}`}>
      <a href="#main" className={styles.skip}>
        Skip to content
      </a>
      <div className={styles.header}>
        <Link href="/" className={styles.brandGroup} aria-label="E-Summit home" onClick={() => setMenuOpen(false)}>
          <span className={styles.cellLogo}>
            <Image
              src="/images/events/e-cell-logo.png"
              alt="E-Cell"
              fill
              sizes="(min-width: 901px) 3vw, 34px"
              priority
            />
          </span>
        </Link>

        <button
          type="button"
          className={styles.menuToggle}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            {menuOpen ? (
              <>
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="18" y1="6" x2="6" y2="18" />
              </>
            ) : (
              <>
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </>
            )}
          </svg>
        </button>

        <nav
          id="primary-navigation"
          className={styles.nav}
          data-open={menuOpen ? "true" : undefined}
          aria-label="Main navigation"
        >
          {primaryLinks.map(({ href, label }) => {
            const active = isRouteActive(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                className={styles.navLink}
                aria-current={active ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            );
          })}
          <Link href="/signup" className={styles.registerLink} onClick={() => setMenuOpen(false)}>
            Register
          </Link>
        </nav>
      </div>
    </header>
  );
}
