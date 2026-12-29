"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { workshops, workshopPath } from "@/features/events/data/workshops";
import { useScrollReveal } from "@/features/home/hooks/useScrollReveal";
import type { ShutterState } from "./HomeHero";
import styles from "./WorkshopsSection.module.css";

interface WorkshopsSectionProps {
  shutterState?: ShutterState;
}

function getWorkshopEmblem(slug: string) {
  if (slug === "ai-agent") return { tag: "Microsoft", accent: "MS" };
  if (slug === "finance") return { tag: "BSE 500 SIMULATOR", accent: "₹5K" };
  return { tag: "CREATOR PIPELINE", accent: "AI" };
}

export function WorkshopsSection({ shutterState = "open" }: WorkshopsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useScrollReveal(sectionRef);

  const total = workshops.length;
  const activeWorkshop = workshops[activeIndex] ?? workshops[0];
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;
  const prevWorkshop = workshops[prevIndex];
  const nextWorkshop = workshops[nextIndex];

  const activeEmblem = getWorkshopEmblem(activeWorkshop.slug);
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

        <div className={styles.showcaseStage} data-reveal="">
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
          <article className={styles.centerCard} aria-live="polite">
            <div className={styles.centerTopRow}>
              <div className={styles.brandTile}>
                {activeWorkshop.slug === "ai-agent" ? (
                  <div className={styles.msGridMark} aria-hidden="true">
                    <span style={{ background: "#f25022" }} />
                    <span style={{ background: "#7fba00" }} />
                    <span style={{ background: "#00a4ef" }} />
                    <span style={{ background: "#ffb900" }} />
                  </div>
                ) : (
                  <span className={styles.emblemCode}>{activeEmblem.accent}</span>
                )}
                <span className={styles.brandTileSub}>{activeEmblem.tag}</span>
              </div>

              <div className={styles.centerTitleBlock}>
                <span className={styles.sessionTag}>
                  SESSION 0{activeIndex + 1} / 0{total} • {activeWorkshop.category.toUpperCase()}
                </span>
                <h3 className={styles.centerTitle}>{activeWorkshop.slug === "ai-agent" ? "MICROSOFT- BUILD YOUR OWN AGENTIC AI" : activeWorkshop.title}</h3>
                <p className={styles.centerMeta}>
                  {activeWorkshop.date}
                  {activeWorkshop.time && activeWorkshop.time !== "To be decided" ? ` • ${activeWorkshop.time}` : ""}
                  {" • "}
                  {activeWorkshop.venue ?? "IIIT Nagpur"}
                  {activeWorkshop.registrationFee ? ` • ${activeWorkshop.registrationFee}` : ""}
                </p>
              </div>
            </div>

            {/* Boxes area replacing the black placeholder rectangle */}
            <div className={styles.boxesPanel}>
              <div className={styles.summaryRow}>
                <p className={styles.activeSummary}>{activeWorkshop.summary}</p>
                <div className={styles.activeActions}>
                  <Link href={workshopPath(activeWorkshop.slug)} className={styles.exploreBtn}>
                    Explore workshop <span aria-hidden="true">↗</span>
                  </Link>
                </div>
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

              <div className={styles.allWorkshopsGrid} role="tablist" aria-label="Select workshop">
                {workshops.map((workshop, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <button
                      key={workshop.slug}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveIndex(idx)}
                      className={`${styles.workshopSelectorBox} ${selected ? styles.workshopSelectorActive : ""}`}
                    >
                      <div className={styles.selectorTop}>
                        <span className={styles.selectorNum}>WORKSHOP 0{idx + 1}</span>
                        {workshop.registrationFee && (
                          <span className={styles.selectorFee}>{workshop.registrationFee.replace(" per participant", "")}</span>
                        )}
                      </div>
                      <strong className={styles.selectorName}>{workshop.shortTitle}</strong>
                      <span className={styles.selectorMeta}>
                        {workshop.date} • {workshop.venue ?? "IIIT Nagpur"}
                      </span>
                    </button>
                  );
                })}
              </div>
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

        <div className={styles.footerLinkRow}>
          <Link href="/events/workshops" className={styles.viewAllWorkshopsLink}>
            View all {total} workshops & full curriculum <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
