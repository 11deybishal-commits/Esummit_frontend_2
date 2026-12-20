"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties, type PointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { SponsorSlot } from "@/features/sponsors/data/sponsorsData";
import styles from "./SponsorsPage.module.css";

interface SponsorBayCardProps {
  slot: SponsorSlot;
  index: number;
  ignited: boolean;
  onInquire: (slot: SponsorSlot) => void;
}

const TILT_SPRING = { stiffness: 260, damping: 24, mass: 0.6 };

export function SponsorBayCard({ slot, index, ignited, onInquire }: SponsorBayCardProps) {
  const frameRef = useRef(0);
  const boundsRef = useRef<DOMRect | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawLiftY = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, TILT_SPRING);
  const rotateY = useSpring(rawRotateY, TILT_SPRING);
  const liftY = useSpring(rawLiftY, TILT_SPRING);

  useEffect(() => {
    return () => cancelAnimationFrame(frameRef.current);
  }, []);

  function updateTilt(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || shouldReduceMotion) return;
    const rect = boundsRef.current;
    if (!rect || rect.width === 0 || rect.height === 0) return;

    const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));

    // ±5deg max spring-damped 3D tilt
    rawRotateX.set((0.5 - y) * 10);
    rawRotateY.set((x - 0.5) * 10);

    const node = cardRef.current;
    if (!node) return;
    cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      node.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      node.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    });
  }

  function handlePointerEnter(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || shouldReduceMotion) return;
    boundsRef.current = event.currentTarget.getBoundingClientRect();
    rawLiftY.set(-4);
    updateTilt(event);
  }

  function handlePointerLeave() {
    cancelAnimationFrame(frameRef.current);
    boundsRef.current = null;
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawLiftY.set(0);
  }

  const diagonalStep = Math.floor(index / 4) + (index % 4);
  const hasName = Boolean(slot.name?.trim());
  const displayName = slot.name?.trim() || "SLOT AVAILABLE";

  return (
    <li
      className={styles.slot}
      style={
        {
          "--entry-delay": `${150 + diagonalStep * 26}ms`,
          "--scan-delay": `${320 + diagonalStep * 26}ms`,
          "--beam-delay": `-${(index * 0.35).toFixed(2)}s`,
        } as CSSProperties
      }
    >
      <motion.div
        ref={cardRef}
        className={styles.card}
        data-open={ignited}
        style={
          shouldReduceMotion
            ? undefined
            : {
                transformPerspective: 1200,
                rotateX,
                rotateY,
                y: liftY,
              }
        }
        onPointerEnter={handlePointerEnter}
        onPointerMove={updateTilt}
        onPointerLeave={handlePointerLeave}
        onPointerCancel={handlePointerLeave}
      >
        <button
          type="button"
          className={styles.plate}
          aria-label={
            hasName
              ? `View sponsor ${displayName} in bay ${slot.bayNumber}`
              : `View bay ${slot.bayNumber} sponsorship slot`
          }
          aria-haspopup="dialog"
          onClick={() => onInquire(slot)}
        >
          <span className={styles.borderBeam} aria-hidden="true" />
          <span className={styles.plateSurface} aria-hidden="true" />
          <span className={styles.bolts} aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>

          <span className={styles.hud}>
            <span>
              BAY <b>{"//"}</b> {slot.bayNumber}
            </span>
            <span className={styles.status}>
              <span className={styles.ledBars}>
                <i />
                <i />
                <i />
              </span>
              <span className={styles.lockedLabel}>LOCKED</span>
              <span className={styles.readyLabel}>READY</span>
            </span>
          </span>

          <span className={styles.chamber}>
            <span className={styles.worklight} aria-hidden="true" />
            <span className={styles.lightCone} aria-hidden="true" />
            <span className={styles.bayWatermark} aria-hidden="true">
              {slot.bayNumber}
            </span>
            <span className={styles.reticle} aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <span />
            </span>
            {slot.logoUrl && (
              <Image
                src={slot.logoUrl}
                alt={slot.name ?? `Bay ${slot.bayNumber} sponsor`}
                fill
                sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 90vw"
                className={styles.logo}
              />
            )}
            <span className={styles.laser} aria-hidden="true" />
            <span className={`${styles.door} ${styles.doorTop}`} aria-hidden="true">
              <span>{slot.partnerType}</span>
            </span>
            <span className={`${styles.door} ${styles.doorBottom}`} aria-hidden="true">
              <span className={styles.lockPlate}>Ⅱ</span>
              <span className={styles.shutterStamp}>
                SECTOR 04 <b>·</b> {slot.bayNumber}
              </span>
            </span>
            <span className={styles.arrivalGlint} aria-hidden="true" />
          </span>

          <span className={styles.nameplate} data-populated={hasName}>
            <span className={styles.nameplateLeft}>
              <span className={styles.nameplatePip} aria-hidden="true" />
              <span className={hasName ? styles.nameplateName : styles.nameplatePlaceholder}>
                {displayName}
              </span>
            </span>
            <span className={styles.nameplateRight}>
              <span className={styles.nameplateTag}>{slot.partnerType}</span>
              <ArrowUpRight className={styles.cardArrow} size={13} strokeWidth={2} aria-hidden="true" />
            </span>
          </span>

          <span className={styles.hoverSheen} aria-hidden="true" />
          <span className={styles.glare} aria-hidden="true" />
        </button>
      </motion.div>
    </li>
  );
}
