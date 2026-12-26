"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { publicNavigation } from "@/config/navigation";
import { markHomeEntered } from "@/features/home/state/shutter";
import styles from "./Navbar.module.css";

const primaryLinks = publicNavigation.filter(({ href }) =>
  href !== "/" && href !== "/contact" && href !== "/gallery" && href !== "/team"
);

function isRouteActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname() || "/";

  return (
    <header className={`site-navbar ${styles.headerWrap}`}>
      <a href="#main" className={styles.skip}>
        Skip to content
      </a>
      <div className={styles.header}>
        <Link
          href="/"
          className={styles.brandGroup}
          aria-label="E-Summit home"
          onClick={(event) => {
            markHomeEntered();
            if (pathname === "/") {
              event.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
        >
          <span className={styles.cellLogo}>
            <Image
              src="/images/events/e-cell-logo.png"
              alt="E-Cell"
              fill
              sizes="(min-width: 821px) 3vw, 28px"
              priority
            />
          </span>
        </Link>

        <nav id="primary-navigation" className={styles.nav} aria-label="Main navigation">
          {primaryLinks.map(({ href, label }) => {
            const active = isRouteActive(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                className={styles.navLink}
                aria-current={active ? "page" : undefined}
              >
                {label}
              </Link>
            );
          })}
          <Link href="/register" className={styles.registerLink}>
            Register
          </Link>
        </nav>
      </div>
    </header>
  );
}
