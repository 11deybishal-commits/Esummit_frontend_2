"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { workshops } from "@/features/events/data/workshops";
import { useScrollReveal } from "@/features/home/hooks/useScrollReveal";
import type { ShutterState } from "./HomeHero";
import styles from "./WorkshopsSection.module.css";

interface WorkshopsSectionProps {
  shutterState?: ShutterState;
}

const AUTOSLIDE_MS = 4500;

function OrganizerLogo({ slug }: { slug: string }) {
  if (slug === "ai-agent") {
    return (
      <div className={styles.brandTile} aria-label="Microsoft">
        <div className={styles.msGridMark} aria-hidden="true">
          <span style={{ background: "#f25022" }} />
          <span style={{ background: "#7fba00" }} />
          <span style={{ background: "#00a4ef" }} />
          <span style={{ background: "#ffb900" }} />
        </div>
        <span className={styles.msWordmark}>Microsoft</span>
      </div>
    );
  }

  if (slug === "finance") {
    return (
      <div className={styles.brandTile} aria-label="BSE 500 Trading Simulator">
        <svg viewBox="0 0 40 40" className={styles.emblemSvg} aria-hidden="true">
          <rect x="4" y="22" width="7" height="14" rx="1.5" fill="#1b4332" />
          <rect x="16" y="14" width="7" height="22" rx="1.5" fill="#2d6a4f" />
          <rect x="28" y="6" width="7" height="30" rx="1.5" fill="#f14500" />
        </svg>
        <div className={styles.emblemText}>
          <strong>BSE 500</strong>
          <span>FINANCE LAB</span>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.brandTile} aria-label="Creator AI Studio">
      <svg viewBox="0 0 40 40" className={styles.emblemSvg} aria-hidden="true">
        <rect x="4" y="8" width="32" height="24" rx="4" fill="#141518" />
        <polygon points="16,14 28,20 16,26" fill="#f4b43a" />
      </svg>
      <div className={styles.emblemText}>
        <strong>CREATOR AI</strong>
        <span>AUTOMATION</span>
      </div>
    </div>
  );
}

export function WorkshopsSection({ shutterState = "open" }: WorkshopsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useScrollReveal(sectionRef);

  const total = workshops.length;
  const activeWorkshop = workshops[activeIndex] ?? workshops[0];
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;
  const prevWorkshop = workshops[prevIndex];
  const nextWorkshop = workshops[nextIndex];

  useEffect(() => {
    if (shutterState !== "open" || isPaused || total <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTOSLIDE_MS);

    return () => window.clearInterval(timer);
  }, [shutterState, isPaused, total]);

  const displayTitle =
    activeWorkshop.slug === "ai-agent"
      ? "MICROSOFT - BUILD YOUR OWN AGENTIC AI"
      : activeWorkshop.title;

  const previewHighlights = activeWorkshop.sections[0]?.items.slice(0, 3) ?? [];

  return (
    <section
      ref={sectionRef}
      id="workshops"
      className={styles.section}
      aria-labelledby="workshops-heading"
      aria-hidden={shutterState !== "open"}
      inert={shutterState !== "open"}
    >
      <div className={styles.container}>
        <header className={styles.header} data-reveal="">
          <h2 id="workshops-heading" className={styles.heading}>
            WORKSHOPS
          </h2>
        </header>

        <div
          className={styles.showcaseStage}
          data-reveal=""
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          {/* Left flanking card (Previous workshop) */}
          <button
            type="button"
            className={`${styles.sidePeekCard} ${styles.sidePeekLeft}`}
            onClick={() => setActiveIndex(prevIndex)}
            aria-label={`Show previous workshop: ${prevWorkshop.title}`}
          >
            <span className={styles.peekIndex}>0{prevIndex + 1}</span>
            <strong className={styles.peekTitle}>{prevWorkshop.shortTitle}</strong>
            <span className={styles.peekDate}>{prevWorkshop.date}</span>
            <span className={styles.peekArrow} aria-hidden="true">←</span>
          </button>

          {/* Center featured workshop card */}
          <article key={activeWorkshop.slug} className={styles.centerCard} aria-live="polite">
            <div className={styles.centerTopRow}>
              <OrganizerLogo slug={activeWorkshop.slug} />

              <div className={styles.centerTitleBlock}>
                <span className={styles.sessionTag}>
                  SESSION 0{activeIndex + 1} / 0{total} • {activeWorkshop.category.toUpperCase()}
                </span>
                <h3 className={styles.centerTitle}>{displayTitle}</h3>
                <p className={styles.centerMeta}>
                  {activeWorkshop.date}
                  {activeWorkshop.time && activeWorkshop.time !== "To be decided" ? ` • ${activeWorkshop.time}` : ""}
                  {" • "}
                  {activeWorkshop.venue ?? "IIIT Nagpur"}
                  {activeWorkshop.registrationFee ? ` • ${activeWorkshop.registrationFee}` : ""}
                </p>
              </div>

              {activeWorkshop.hosts && activeWorkshop.hosts.length > 0 ? (
                <div className={styles.hostDuoRow}>
                  {activeWorkshop.hosts.map((host) => (
                    <div key={host.name} className={styles.hostBadgeCompact}>
                      <div className={styles.hostAvatarWrapCompact}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={host.image}
                          alt={host.name}
                          className={styles.hostAvatar}
                        />
                      </div>
                      <div className={styles.hostInfo}>
                        <span className={styles.hostLabel}>HOSTED BY</span>
                        <strong className={styles.hostName}>{host.name}</strong>
                        <span className={styles.hostRole}>{host.role}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                activeWorkshop.speakerName &&
                activeWorkshop.speakerImage && (
                  <div className={styles.hostBadge}>
                    <div className={styles.hostAvatarWrap}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={activeWorkshop.speakerImage}
                        alt={activeWorkshop.speakerName}
                        className={styles.hostAvatar}
                      />
                    </div>
                    <div className={styles.hostInfo}>
                      <span className={styles.hostLabel}>HOSTED BY</span>
                      <strong className={styles.hostName}>{activeWorkshop.speakerName}</strong>
                      {activeWorkshop.speakerRole && (
                        <span className={styles.hostRole}>{activeWorkshop.speakerRole}</span>
                      )}
                    </div>
                  </div>
                )
              )}
            </div>

            <div className={styles.boxesPanel}>
              <div className={styles.summaryRow}>
                <p className={styles.activeSummary}>{activeWorkshop.summary}</p>
                <Link href="/events/workshops" className={styles.exploreBtn}>
                  Explore <span aria-hidden="true">↗</span>
                </Link>
              </div>

              {previewHighlights.length > 0 && (
                <div className={styles.highlightBoxes}>
                  {previewHighlights.map((point, idx) => (
                    <div key={point} className={styles.highlightBox}>
                      <span className={styles.boxNumber}>0{idx + 1}</span>
                      <p>{point}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </article>

          {/* Right flanking card (Next workshop) */}
          <button
            type="button"
            className={`${styles.sidePeekCard} ${styles.sidePeekRight}`}
            onClick={() => setActiveIndex(nextIndex)}
            aria-label={`Show next workshop: ${nextWorkshop.title}`}
          >
            <span className={styles.peekIndex}>0{nextIndex + 1}</span>
            <strong className={styles.peekTitle}>{nextWorkshop.shortTitle}</strong>
            <span className={styles.peekDate}>{nextWorkshop.date}</span>
            <span className={styles.peekArrow} aria-hidden="true">→</span>
          </button>
        </div>

        <div className={styles.dotsRow} role="tablist" aria-label="Workshop slides">
          {workshops.map((workshop, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={workshop.slug}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Show ${workshop.shortTitle}`}
                onClick={() => setActiveIndex(idx)}
                className={`${styles.slideDot} ${active ? styles.slideDotActive : ""}`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
