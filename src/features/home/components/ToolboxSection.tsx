"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useScrollReveal } from "@/features/home/hooks/useScrollReveal";
import { GlanceHeadingWordmark } from "./BlueprintHeadings";
import type { ShutterState } from "./HomeHero";
import styles from "./ToolboxSection.module.css";

type ToolboxId = "about" | "events" | "workshops" | "speakers";

interface ToolboxSecondaryOption {
  label: string;
  href: string;
}

interface ToolboxItem {
  id: ToolboxId;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
  secondaryLinks: ToolboxSecondaryOption[];
  side: "left" | "right";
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
  const [hoveredId, setHoveredId] = useState<ToolboxId | null>(null);
  const [openId, setOpenId] = useState<ToolboxId | null>(null);

  useScrollReveal(sectionRef);

  const items: ToolboxItem[] = [
    {
      id: "about",
      title: "ABOUT ESUMMIT",
      description: "Get to know more about ESummit!",
      href: "/about",
      ctaLabel: "ABOUT",
      secondaryLinks: [
        { label: "Sponsors", href: "/sponsors" },
        { label: "Contact", href: "/contact" },
      ],
      side: "left",
      faceAsset: "/images/homepage/toolbox/face-about.svg",
      faceClassName: styles.faceAbout,
    },
    {
      id: "events",
      title: "EVENTS",
      description: `Here are the ${eventCount} amazing Events in ESummit’27`,
      href: "/events",
      ctaLabel: "ALL EVENTS",
      secondaryLinks: [
        { label: "Hackathon", href: "/events/hackathon" },
        { label: "Pitchers", href: "/events/pitchers" },
      ],
      side: "right",
      faceAsset: "/images/homepage/toolbox/face-events.svg",
      faceClassName: styles.faceEvents,
    },
    {
      id: "workshops",
      title: "WORKSHOPS",
      description: "Get to know about various workshops conducted in ESummit’27",
      href: "/events/workshops",
      ctaLabel: "WORKSHOPS",
      secondaryLinks: [{ label: "All Events", href: "/events" }],
      side: "left",
      faceAsset: "/images/homepage/toolbox/face-workshops.svg",
      faceClassName: styles.faceWorkshops,
    },
    {
      id: "speakers",
      title: "SPEAKERS",
      description: "Have a look at our Guest speakers for ESummit’27!",
      href: "/speakers",
      ctaLabel: "SPEAKERS",
      secondaryLinks: [{ label: "Gallery", href: "/gallery" }],
      side: "right",
      faceAsset: "/images/homepage/toolbox/face-speakers.svg",
      faceClassName: styles.faceSpeakers,
    },
  ];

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

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="toolbox-heading"
      aria-hidden={shutterState !== "open"}
      inert={shutterState !== "open"}
      data-spotlight={spotlightId !== null}
    >
      <div className={styles.bayMarker} aria-hidden="true">
        <span>SERVICE BAY / 01</span>
      </div>
      <Image
        src="/images/homepage/garage-air-hose.svg"
        alt=""
        width={320}
        height={590}
        className={styles.airStation}
        aria-hidden="true"
      />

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
            <span className="sr-only">Everything at a Glance</span>
            <GlanceHeadingWordmark />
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
            const isOpen = openId === item.id;
            const isHovered = hoveredId === item.id;
            const isFocused = !openId && isHovered;
            const isDimmed = spotlightId !== null && spotlightId !== item.id;
            const isMirrored = item.side === "right";
            const panelId = `toolbox-panel-${item.id}`;

            return (
              <div
                key={item.id}
                className={styles.card}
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
                      {item.secondaryLinks.map((option) => (
                        <Link
                          key={option.href}
                          href={option.href}
                          className={styles.secondaryLink}
                          tabIndex={isOpen ? 0 : -1}
                        >
                          {option.label}
                        </Link>
                      ))}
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
                  <Image
                    src={item.faceAsset}
                    alt=""
                    width={405}
                    height={220}
                    unoptimized
                    className={styles.fillContain}
                  />
                </div>

                <button
                  type="button"
                  className={styles.triggerButton}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  aria-label={`Open ${item.title} toolbox`}
                  onFocus={() => {
                    if (!openId) setHoveredId(item.id);
                  }}
                  onBlur={() => {
                    if (hoveredId === item.id) setHoveredId(null);
                  }}
                  onClick={() => {
                    setHoveredId(null);
                    setOpenId(item.id);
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
