"use client";

import Image from "next/image";
import type { ShutterState } from "./HomeHero";
import styles from "./HomeScrollGears.module.css";

interface HomeScrollGearsProps {
  shutterState: ShutterState;
  dimmed?: boolean;
}

export function HomeScrollGears({ shutterState, dimmed = false }: HomeScrollGearsProps) {
  return (
    <div
      className={styles.gearsCluster}
      data-home-gears="true"
      data-state={shutterState}
      data-dimmed={dimmed}
      aria-hidden="true"
    >
      <div className={styles.goldGear}>
        <Image
          src="/images/homepage/toolbox/center-gear.png"
          alt=""
          width={736}
          height={736}
          sizes="(min-width: 800px) 171px, 80px"
          className={styles.gearImage}
        />
      </div>

      <div className={styles.largeGear}>
        <Image
          src="/images/homepage/hero-gear-large.png"
          alt=""
          width={2160}
          height={2160}
          sizes="(min-width: 800px) 570px, 320px"
          className={styles.gearImage}
        />
      </div>
    </div>
  );
}
