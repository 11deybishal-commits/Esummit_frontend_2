"use client";

import { useCallback, useEffect, useState } from "react";
import { SPONSOR_SLOTS, type SponsorSlot } from "@/features/sponsors/data/sponsorsData";
import { SponsorBayCard } from "./SponsorBayCard";
import { SponsorModal } from "./SponsorModal";
import styles from "./SponsorsPage.module.css";

export function SponsorGarage() {
  const [ignited, setIgnited] = useState(false);
  const [selected, setSelected] = useState<SponsorSlot | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const delay = prefersReduced ? 0 : 770;
    const timer = window.setTimeout(() => setIgnited(true), delay);
    return () => window.clearTimeout(timer);
  }, []);

  const handleInquire = useCallback((slot: SponsorSlot) => {
    setSelected(slot);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelected(null);
  }, []);

  return (
    <>
      <ul id="sponsor-bays" className={styles.grid} aria-label="Sponsor bays" data-ignited={ignited}>
        {SPONSOR_SLOTS.map((slot, index) => (
          <SponsorBayCard
            key={slot.id}
            slot={slot}
            index={index}
            ignited={ignited}
            onInquire={handleInquire}
          />
        ))}
      </ul>

      <SponsorModal slot={selected} onClose={handleCloseModal} />
    </>
  );
}
