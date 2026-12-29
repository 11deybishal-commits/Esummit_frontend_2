"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./ESummitLogo.module.css";

type LetterKey = "E" | "S" | "U" | "M" | "I" | "T" | "Y2027";

interface ESummitLogoProps {
  variant?: "shutter" | "hero";
  priority?: boolean;
}

export function ESummitLogo({ variant = "shutter", priority = true }: ESummitLogoProps) {
  const [hovered, setHovered] = useState<LetterKey | null>(null);
  const [tapped, setTapped] = useState<LetterKey | null>(null);

  useEffect(() => {
    if (!tapped) return;
    const timer = setTimeout(() => setTapped(null), 1600);
    return () => clearTimeout(timer);
  }, [tapped]);

  if (variant === "hero") {
    return (
      <div className={styles.logoWrap} data-variant="hero">
        <Image
          src="/images/homepage/esummit-2027-logo.webp"
          alt="E-Summit 2027"
          width={1864}
          height={578}
          sizes="(min-width: 821px) 12vw, 120px"
          className={styles.logoImg}
          preload={priority}
        />
      </div>
    );
  }

  const active = hovered ?? tapped;

  function hitProps(letter: LetterKey, label: string) {
    return {
      role: "button" as const,
      tabIndex: 0,
      "aria-label": label,
      onPointerEnter: () => setHovered(letter),
      onPointerLeave: () => setHovered((prev) => (prev === letter ? null : prev)),
      onFocus: () => setHovered(letter),
      onBlur: () => setHovered((prev) => (prev === letter ? null : prev)),
      onClick: () => setTapped(letter),
    };
  }

  const renderPiece = (clipClass: string, animClass: string, keyName: LetterKey) => {
    const isActive = active === keyName;
    return (
      <div
        className={`${styles.pieceLayer} ${animClass}`}
        data-active={isActive ? "true" : undefined}
        aria-hidden="true"
      >
        <div className={`${styles.pieceClip} ${clipClass}`}>
          <Image
            src="/images/homepage/esummit-2027-logo.webp"
            alt=""
            width={1864}
            height={578}
            sizes="(min-width: 1024px) 960px, 94vw"
            className={styles.pieceImg}
            preload={priority}
            fetchPriority={priority ? "high" : undefined}
          />
          <div className={styles.glazeSweep} />
        </div>
      </div>
    );
  };

  return (
    <div
      className={styles.logoWrap}
      data-variant="shutter"
      aria-label="E-Summit 2027"
    >
      <div className={styles.stage}>
        {/* E */}
        {renderPiece(styles.clipE, styles.animE, "E")}

        {/* S */}
        {renderPiece(styles.clipS, styles.animS, "S")}

        {/* U: Crane + Container split so crane stays seated while picking up U */}
        {renderPiece(styles.clipCrane, styles.animCrane, "U")}
        {renderPiece(styles.clipUContainer, styles.animUContainer, "U")}

        {/* M: Top and bottom 3D stacked blocks */}
        {renderPiece(styles.clipMTop, styles.animMTop, "M")}
        {renderPiece(styles.clipMBottom, styles.animMBottom, "M")}

        {/* i: Dot and stem */}
        {renderPiece(styles.clipIDot, styles.animIDot, "I")}
        {renderPiece(styles.clipIStem, styles.animIStem, "I")}

        {/* T */}
        {renderPiece(styles.clipT, styles.animT, "T")}

        {/* 2027 */}
        {renderPiece(styles.clipYear, styles.animYear, "Y2027")}

        {/* Interactive hit targets matching each letter's bounds */}
        <div className={`${styles.hitZone} ${styles.hitE}`} {...hitProps("E", "Letter E")} />
        <div className={`${styles.hitZone} ${styles.hitS}`} {...hitProps("S", "Letter S")} />
        <div className={`${styles.hitZone} ${styles.hitCrane}`} {...hitProps("U", "Letter U tower crane")} />
        <div className={`${styles.hitZone} ${styles.hitU}`} {...hitProps("U", "Letter U container")} />
        <div className={`${styles.hitZone} ${styles.hitM}`} {...hitProps("M", "Letter M")} />
        <div className={`${styles.hitZone} ${styles.hitI}`} {...hitProps("I", "Letter i")} />
        <div className={`${styles.hitZone} ${styles.hitT}`} {...hitProps("T", "Letter T")} />
        <div className={`${styles.hitZone} ${styles.hitYear}`} {...hitProps("Y2027", "Year 2027")} />
      </div>
    </div>
  );
}
