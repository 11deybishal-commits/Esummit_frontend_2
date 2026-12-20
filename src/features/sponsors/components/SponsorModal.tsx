"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { SponsorSlot } from "@/features/sponsors/data/sponsorsData";
import styles from "./SponsorsPage.module.css";

interface SponsorModalProps {
  slot: SponsorSlot | null;
  onClose: () => void;
}

const MODAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function SponsorModal({ slot, onClose }: SponsorModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (slot) {
      if (!wasOpenRef.current) {
        previousFocusRef.current =
          document.activeElement instanceof HTMLElement ? document.activeElement : null;
        wasOpenRef.current = true;
      }

      const prevOverflow = document.body.style.overflow;
      const prevPaddingRight = document.body.style.paddingRight;
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

      document.body.style.overflow = "hidden";
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
      }

      const focusTimer = window.requestAnimationFrame(() => {
        closeButtonRef.current?.focus({ preventScroll: true });
      });

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          event.preventDefault();
          onCloseRef.current();
          return;
        }
        if (event.key === "Tab") {
          event.preventDefault();
          closeButtonRef.current?.focus();
        }
      };

      window.addEventListener("keydown", handleKeyDown);

      return () => {
        window.cancelAnimationFrame(focusTimer);
        window.removeEventListener("keydown", handleKeyDown);
        document.body.style.overflow = prevOverflow;
        document.body.style.paddingRight = prevPaddingRight;
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      previousFocusRef.current?.focus({ preventScroll: true });
      previousFocusRef.current = null;
    }

    return undefined;
  }, [slot]);

  const sponsorName = slot?.name?.trim() || "SLOT AVAILABLE";
  const isPopulated = Boolean(slot?.name?.trim());
  const partnerType = slot?.partnerType?.trim() || "OFFICIAL PARTNER";

  return (
    <AnimatePresence>
      {slot && (
        <motion.div
          key="sponsor-modal-backdrop"
          className={styles.modalBackdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: MODAL_EASE }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
        >
          <motion.div
            key={slot.id}
            role="dialog"
            aria-modal="true"
            aria-labelledby="sponsor-modal-title"
            className={styles.modalPanel}
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.24, ease: MODAL_EASE }}
          >
            <button
              ref={closeButtonRef}
              type="button"
              className={styles.modalClose}
              aria-label="Close sponsor details"
              onClick={onClose}
            >
              <X size={18} strokeWidth={2} aria-hidden="true" />
            </button>

            <div className={styles.modalBody}>
              <div className={styles.modalLogoStage}>
                <span className={styles.modalWorklight} aria-hidden="true" />
                <span className={styles.modalLightCone} aria-hidden="true" />
                {slot.logoUrl ? (
                  <Image
                    src={slot.logoUrl}
                    alt={slot.name ?? `Bay ${slot.bayNumber} sponsor logo`}
                    fill
                    sizes="(min-width: 640px) 420px, 85vw"
                    className={styles.modalLogoImage}
                  />
                ) : (
                  <div className={styles.modalLogoEmpty} aria-label="Logo pending">
                    <span className={styles.modalReticle} aria-hidden="true">
                      <i />
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className={styles.logoPlaceholder}>LOGO</span>
                  </div>
                )}
              </div>

              <h2
                id="sponsor-modal-title"
                className={isPopulated ? styles.modalSponsorName : styles.modalSponsorPlaceholder}
              >
                {sponsorName}
              </h2>

              <div className={styles.modalPartnerBadge}>
                <span className={styles.modalPartnerDot} aria-hidden="true" />
                <span>{partnerType}</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
