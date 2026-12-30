"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useScrollReveal } from "@/features/home/hooks/useScrollReveal";
import type { ShutterState } from "./HomeHero";
import styles from "./ToolboxSection.module.css";

type ToolboxId = "about" | "events" | "workshops" | "speakers";
type ClockPosition = "top" | "right" | "bottom" | "left";

const ANTICLOCKWISE_RING: ClockPosition[] = ["top", "left", "bottom", "right"];

interface ToolboxItem {
  id: ToolboxId;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
  side: "left" | "right";
  clockPosition: ClockPosition;
  scrollTargetId?: string;
  faceAsset: string;
  faceClassName: string;
}

interface ToolboxSectionProps {
  shutterState?: ShutterState;
  eventCount: number;
  onSpotlightChange?: (active: boolean) => void;
}

export function ToolboxSection({
  shutterState = "open",
  eventCount,
  onSpotlightChange,
}: ToolboxSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<Partial<Record<ToolboxId, HTMLDivElement | null>>>({});
  const prevRectsRef = useRef<Partial<Record<ToolboxId, DOMRect>>>({});
  const [hoveredId, setHoveredId] = useState<ToolboxId | null>(null);
  const [openId, setOpenId] = useState<ToolboxId | null>(null);
  const [rotationStep, setRotationStep] = useState(0);

  useScrollReveal(sectionRef);

  const items: ToolboxItem[] = [
    {
      id: "workshops",
      title: "WORKSHOPS",
      description: "Get to know about various workshops conducted in ESummit’27",
      href: "/events/workshops",
      ctaLabel: "ALL WORKSHOPS",
      side: "left",
      clockPosition: "top",
      faceAsset: "/images/homepage/toolbox/face-workshops.svg",
      faceClassName: styles.faceWorkshops,
    },
    {
      id: "events",
      title: "EVENTS",
      description: `Here are the ${eventCount} amazing Events in ESummit’27`,
      href: "/events",
      ctaLabel: "ALL EVENTS",
      side: "left",
      clockPosition: "left",
      faceAsset: "/images/homepage/toolbox/face-events.svg",
      faceClassName: styles.faceEvents,
    },
    {
      id: "speakers",
      title: "SPEAKERS",
      description: "Have a look at our Guest speakers for ESummit’27!",
      href: "/speakers",
      ctaLabel: "SPEAKERS",
      side: "right",
      clockPosition: "right",
      faceAsset: "/images/homepage/toolbox/face-speakers.svg",
      faceClassName: styles.faceSpeakers,
    },
    {
      id: "about",
      title: "ABOUT",
      description: "Discover the story, pillars, and numbers behind E-Summit ’27.",
      href: "/about",
      ctaLabel: "ABOUT",
      side: "right",
      clockPosition: "bottom",
      faceAsset: "/images/homepage/toolbox/face-about.svg",
      faceClassName: styles.faceAbout,
    },
  ];

  function scrollToPartners() {
    setHoveredId(null);
    setOpenId(null);
    const target = document.getElementById("industry-partners");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  useEffect(() => {
    if (!openId) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpenId(null);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [openId]);

  const spotlightId = openId ?? hoveredId;

  useEffect(() => {
    onSpotlightChange?.(spotlightId !== null);
  }, [spotlightId, onSpotlightChange]);

  useEffect(() => {
    if (shutterState !== "open" || hoveredId !== null || openId !== null) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      // Snapshot current bounding rects right before shifting slots anticlockwise
      const snapshot: Partial<Record<ToolboxId, DOMRect>> = {};
      (Object.keys(cardRefs.current) as ToolboxId[]).forEach((id) => {
        const el = cardRefs.current[id];
        if (el) snapshot[id] = el.getBoundingClientRect();
      });
      prevRectsRef.current = snapshot;
      setRotationStep((prev) => (prev + 1) % 4);
    }, 1500);

    return () => window.clearInterval(timer);
  }, [shutterState, hoveredId, openId]);

  useLayoutEffect(() => {
    const prevRects = prevRectsRef.current;
    if (Object.keys(prevRects).length === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    (Object.keys(prevRects) as ToolboxId[]).forEach((id) => {
      const el = cardRefs.current[id];
      const prevRect = prevRects[id];
      if (!el || !prevRect) return;
      const nextRect = el.getBoundingClientRect();
      const dx = prevRect.left - nextRect.left;
      const dy = prevRect.top - nextRect.top;
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;

      el.animate(
        [
          { transform: `translate3d(${dx}px, ${dy}px, 0)` },
          { transform: "translate3d(0, 0, 0)" },
        ],
        {
          duration: 540,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        },
      );
    });

    prevRectsRef.current = {};
  }, [rotationStep]);

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="toolbox-heading"
      aria-hidden={shutterState !== "open"}
      inert={shutterState !== "open"}
      data-spotlight={spotlightId !== null}
    >
      <button
        type="button"
        className={styles.scrim}
        data-visible={openId !== null}
        aria-label="Close open toolbox"
        tabIndex={openId ? 0 : -1}
        onClick={() => setOpenId(null)}
      />

      <div className={styles.stage}>
        <header className={styles.header} data-reveal="">
          <h2 id="toolbox-heading" className={styles.heading}>
            EVERYTHING AT A GLANCE
          </h2>
        </header>

        <div className={styles.grid}>
          <div
            className={styles.centerGearWrap}
            data-dimmed={openId !== null}
            data-hovered={openId ? undefined : (hoveredId ?? undefined)}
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
            const baseIdx = ANTICLOCKWISE_RING.indexOf(item.clockPosition);
            const activeClock =
              baseIdx >= 0
                ? ANTICLOCKWISE_RING[(baseIdx + rotationStep) % 4]
                : item.clockPosition;
            const isOpen = openId === item.id;
            const isHovered = hoveredId === item.id;
            const isFocused = !openId && isHovered;
            const isDimmed = spotlightId !== null && spotlightId !== item.id;
            const isMirrored = item.side === "right";
            const panelId = `toolbox-panel-${item.id}`;

            return (
              <div
                key={item.id}
                ref={(el) => {
                  cardRefs.current[item.id] = el;
                }}
                className={styles.card}
                data-clock={activeClock}
                data-reveal=""
                data-stagger={index % 2 === 1 ? "right" : "left"}
                data-focused={isFocused}
                data-dimmed={isDimmed}
                data-open={isOpen}
                onMouseEnter={() => {
                  if (!openId) setHoveredId(item.id);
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

                <div className={styles.openAssembly}>
                  <div
                    className={
                      isMirrored
                        ? `${styles.backAssembly} ${styles.mirrorLayer}`
                        : styles.backAssembly
                    }
                    aria-hidden="true"
                  >
                    <div className={styles.interiorLayer}>
                      <Image
                        src="/images/homepage/toolbox/toolbox-interior-left.svg"
                        alt=""
                        width={570}
                        height={450}
                        unoptimized
                        className={styles.fillContain}
                      />
                    </div>

                    <div className={styles.lidClip}>
                      <div className={styles.lidArtwork}>
                        <Image
                          src="/images/homepage/toolbox/toolbox-closed.png"
                          alt=""
                          width={1200}
                          height={675}
                          className={styles.fillCover}
                        />
                      </div>
                    </div>
                  </div>

                  <div
                    id={panelId}
                    role="region"
                    aria-label={item.title}
                    className={styles.risingPanel}
                  >
                    <div className={styles.panelTopBar}>
                      <span className={styles.panelDivider} aria-hidden="true" />
                      <button
                        type="button"
                        className={styles.closeBtn}
                        aria-label={`Close ${item.title}`}
                        tabIndex={isOpen ? 0 : -1}
                        onClick={() => setOpenId(null)}
                      >
                        ×
                      </button>
                    </div>
                    <h2 className={styles.panelTitle}>{item.title}</h2>
                    <p className={styles.panelDescription}>{item.description}</p>
                    <div className={styles.panelActions}>
                      <Link
                        href={item.href}
                        className={styles.viewButton}
                        tabIndex={isOpen ? 0 : -1}
                      >
                        {item.ctaLabel}
                      </Link>
                    </div>
                  </div>

                  <div
                    className={
                      isMirrored
                        ? `${styles.frontAssembly} ${styles.mirrorLayer}`
                        : styles.frontAssembly
                    }
                    aria-hidden="true"
                  >
                    <div className={styles.baseClip}>
                      <div className={styles.baseArtwork}>
                        <Image
                          src="/images/homepage/toolbox/toolbox-closed.png"
                          alt=""
                          width={1200}
                          height={675}
                          className={styles.fillCover}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className={`${styles.faceLettering} ${item.faceClassName}`} aria-hidden="true">
                  <span className={styles.clockLabel}>
                    {item.id === "speakers" ? "SPEAKER SESSIONS" : item.title}
                  </span>
                </div>

                {item.scrollTargetId ? (
                  <button
                    type="button"
                    className={styles.triggerButton}
                    aria-label="Scroll to Industry Partners and Sponsors"
                    onFocus={() => {
                      if (!openId) setHoveredId(item.id);
                    }}
                    onBlur={() => {
                      if (hoveredId === item.id) setHoveredId(null);
                    }}
                    onClick={scrollToPartners}
                  />
                ) : (
                  <Link
                    href={item.href}
                    className={styles.triggerButton}
                    aria-label={`Go to ${item.title}`}
                    onFocus={() => {
                      if (!openId) setHoveredId(item.id);
                    }}
                    onBlur={() => {
                      if (hoveredId === item.id) setHoveredId(null);
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
