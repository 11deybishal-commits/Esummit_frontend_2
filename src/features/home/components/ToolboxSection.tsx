"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useScrollReveal } from "@/features/home/hooks/useScrollReveal";
import type { ShutterState } from "./HomeHero";
import styles from "./ToolboxSection.module.css";

type ToolboxId = "about" | "events" | "workshops" | "speakers";
type ClockPosition = "top" | "right" | "bottom" | "left";

interface ToolboxItem {
  id: ToolboxId;
  title: string;
  href: string;
  side: "left" | "right";
  clockPosition: ClockPosition;
  scrollTargetId?: string;
  faceAsset: string;
  faceClassName: string;
}

interface ToolboxSectionProps {
  shutterState?: ShutterState;
  onSpotlightChange?: (active: boolean) => void;
}

export function ToolboxSection({
  shutterState = "open",
  onSpotlightChange,
}: ToolboxSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredId, setHoveredId] = useState<ToolboxId | null>(null);

  useScrollReveal(sectionRef);

  const items: ToolboxItem[] = [
    {
      id: "workshops",
      title: "WORKSHOPS",
      href: "/events/workshops",
      side: "left",
      clockPosition: "top",
      faceAsset: "/images/homepage/toolbox/face-workshops.svg",
      faceClassName: styles.faceWorkshops,
    },
    {
      id: "events",
      title: "EVENTS",
      href: "/events",
      side: "left",
      clockPosition: "left",
      faceAsset: "/images/homepage/toolbox/face-events.svg",
      faceClassName: styles.faceEvents,
    },
    {
      id: "speakers",
      title: "SPEAKERS",
      href: "/speakers",
      side: "right",
      clockPosition: "right",
      faceAsset: "/images/homepage/toolbox/face-speakers.svg",
      faceClassName: styles.faceSpeakers,
    },
    {
      id: "about",
      title: "SPONSORS",
      href: "#industry-partners",
      side: "right",
      clockPosition: "bottom",
      scrollTargetId: "industry-partners",
      faceAsset: "/images/homepage/toolbox/face-about.svg",
      faceClassName: styles.faceAbout,
    },
  ];

  function scrollToPartners() {
    setHoveredId(null);
    const target = document.getElementById("industry-partners");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  const spotlightId = hoveredId;

  useEffect(() => {
    onSpotlightChange?.(spotlightId !== null);
  }, [spotlightId, onSpotlightChange]);

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="toolbox-heading"
      aria-hidden={shutterState !== "open"}
      inert={shutterState !== "open"}
      data-spotlight={spotlightId !== null}
    >
      <div className={styles.stage}>
        <header className={styles.header} data-reveal="">
          <h2 id="toolbox-heading" className={styles.heading}>
            EVERYTHING AT A GLANCE
          </h2>
        </header>

        <div className={styles.grid}>
          <div
            className={styles.centerGearWrap}
            data-hovered={hoveredId ?? undefined}
            aria-hidden="true"
          >
            <div className={styles.gearBloom} />
            <Image
              src="/images/homepage/toolbox/center-gear.png"
              alt=""
              width={736}
              height={736}
              className={styles.centerGearImg}
            />
          </div>

          {items.map((item, index) => {
            const isHovered = hoveredId === item.id;
            const isFocused = isHovered;
            const isDimmed = spotlightId !== null && spotlightId !== item.id;
            const isMirrored = item.side === "right";

            return (
              <div
                key={item.id}
                className={styles.card}
                data-clock={item.clockPosition}
                data-reveal=""
                data-stagger={index % 2 === 1 ? "right" : "left"}
                data-focused={isFocused}
                data-dimmed={isDimmed}
                onMouseEnter={() => {
                  setHoveredId(item.id);
                }}
                onMouseLeave={() => {
                  if (hoveredId === item.id) setHoveredId(null);
                }}
              >
                <div className={styles.hoverHalo} aria-hidden="true" />

                <div className={styles.closedAssembly} aria-hidden="true">
                  <div
                    className={
                      isMirrored
                        ? `${styles.closedFinish} ${styles.mirrorHorizontal}`
                        : styles.closedFinish
                    }
                  >
                    <Image
                      src="/images/homepage/toolbox/toolbox-closed.png"
                      alt=""
                      width={1200}
                      height={675}
                      className={styles.fillCover}
                    />
                  </div>
                </div>

                <div className={`${styles.faceLettering} ${item.faceClassName}`} aria-hidden="true">
                  <span className={styles.clockLabel}>
                    {item.clockPosition === "right" ? "SPEAKER SESSIONS" : item.clockPosition === "bottom" ? "SPONSORS" : item.title}
                  </span>
                </div>

                <Link
                  href={item.href}
                  className={styles.triggerButton}
                  aria-label={
                    item.scrollTargetId
                      ? "Scroll to Industry Partners and Sponsors"
                      : `View ${item.title}`
                  }
                  onFocus={() => setHoveredId(item.id)}
                  onBlur={() => setHoveredId(null)}
                  onNavigate={(event) => {
                    setHoveredId(null);
                    if (item.scrollTargetId) {
                      event.preventDefault();
                      scrollToPartners();
                    }
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
