"use client";

import { useRef, type RefObject } from "react";
import { CountdownTimer } from "./CountdownTimer";
import Image from "next/image";
import { HomeScrollGears } from "./HomeScrollGears";
import styles from "./HomeHero.module.css";

export type ShutterState = "closed" | "opening" | "open";

interface HomeHeroProps {
  shutterState?: ShutterState;
  headingRef?: RefObject<HTMLHeadingElement | null>;
  dimmed?: boolean;
}

export function HomeHero({ shutterState = "open", headingRef, dimmed = false }: HomeHeroProps) {
  const heroRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={heroRef}
      className={styles.hero}
      data-state={shutterState}
      aria-labelledby="home-heading"
      aria-hidden={shutterState !== "open"}
      inert={shutterState !== "open"}
    >
      <HomeScrollGears shutterState={shutterState} dimmed={dimmed} />
      <div id="hero-content" className={styles.heroMain}>
        <div className={styles.heroColumn}>
          <h1 id="home-heading" ref={headingRef} tabIndex={-1} className="sr-only">
            E-Summit 2027 — Ground Zero: The Garage
          </h1>

          <div className={styles.heroArtworkWrap}>
            <Image
              src="/images/homepage/hero-esummit-reference.png"
              alt="E-Summit 2027 ? Ground Zero: The Garage"
              width={1920}
              height={819}
              className={styles.heroArtwork}
              sizes="(min-width: 1800px) 930px, (min-width: 800px) 52vw, 100vw"
            />
          </div>

          <CountdownTimer />
        </div>
      </div>
    </section>
  );
}
