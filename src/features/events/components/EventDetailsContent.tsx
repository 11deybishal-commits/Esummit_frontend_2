"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import type { SummitEvent } from "@/features/events/types/event";
import styles from "./EventDetails.module.css";

export function EventDetailsContent({
  event,
  bayLabel,
}: {
  event: SummitEvent;
  bayLabel: string;
}) {
  const [showDetails, setShowDetails] = useState(false);

  const registerHref = event.unstopUrl ?? event.registrationUrl;
  const isExternalRegistration = Boolean(registerHref && /^https?:\/\//i.test(registerHref));

  const prizePool = event.prizePool ?? {
    total: "TBA",
  };
  const rules = event.rules ?? [];
  const organizers = event.organizers ?? [];
  const deadline = event.deadline ?? "To be announced";
  const venue = event.venue ?? "To be announced";

  const titleWords = event.title.trim().split(/\s+/);
  const subtitleDelay = 580 + titleWords.length * 110;
  const ctaDelay = 760 + titleWords.length * 110;

  if (!showDetails) {
    return (
      <div className={styles.introStage}>
        <div className={styles.introTopMeta}>
          <span className={styles.bayStamp}>{bayLabel} • IIIT NAGPUR</span>
        </div>

        <div className={styles.introCenter}>
          <p className={styles.presentsLine}>
            <span
              className={styles.wordReveal}
              style={{ "--delay": "80ms" } as CSSProperties}
            >
              E-SUMMIT ’27
            </span>
            <span
              className={`${styles.wordReveal} ${styles.presentsWord}`}
              style={{ "--delay": "240ms" } as CSSProperties}
            >
              PRESENTS
            </span>
          </p>

          <h1 id="event-title" className={styles.introTitle}>
            {titleWords.map((word, index) => (
              <span key={`${word}-${index}`} className={styles.titleWordClip}>
                <span
                  className={styles.titleWord}
                  style={{ "--delay": `${400 + index * 110}ms` } as CSSProperties}
                >
                  {word}
                </span>
              </span>
            ))}
          </h1>

          {event.subtitle && (
            <p
              className={styles.introSubtitle}
              style={{ "--delay": `${subtitleDelay}ms` } as CSSProperties}
            >
              {event.subtitle}
            </p>
          )}
        </div>

        <div
          className={styles.introBottom}
          style={{ "--delay": `${ctaDelay}ms` } as CSSProperties}
        >
          <button
            type="button"
            className={styles.moreInfoHeroBtn}
            onClick={() => setShowDetails(true)}
          >
            <span>More info</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.contentStack}>
      <header className={styles.containerHeader}>
        <div className={styles.headerMeta}>
          <span className={styles.bayStamp}>{bayLabel} • E-SUMMIT ’27</span>
          {event.subtitle && <span className={styles.subtitlePill}>{event.subtitle}</span>}
        </div>
        <h1 id="event-title" className={styles.eventTitle}>
          {event.title}
        </h1>
      </header>

      {/* Warm cream/parchment shipping manifest plate matching the yard theme */}
      <div className={styles.manifestPlate}>
        <div className={styles.manifestTopBar}>
          <span className={styles.manifestLabel}>Event briefing</span>

          <div className={styles.manifestQuickMeta}>
            <span>
              <strong>Prize:</strong> {prizePool.total}
            </span>
            <span>
              <strong>Deadline:</strong> {deadline}
            </span>
          </div>
        </div>

        <div className={styles.manifestBody}>
            <section className={styles.overviewPane} aria-label="Overview">
              <p className={styles.descriptionText}>{event.description}</p>

              <div className={styles.specsRow}>
                {event.teamSize && <div className={styles.specCell}>
                  <span className={styles.specLabel}>Team size</span>
                  <strong className={styles.specValue}>{event.teamSize}</strong>
                </div>}
                <div className={styles.specCell}>
                  <span className={styles.specLabel}>Total Prize Pool</span>
                  <strong className={styles.specValue}>{prizePool.total}</strong>
                </div>
                {(prizePool.first || prizePool.second || prizePool.third) && <div className={styles.specCell}>
                  <span className={styles.specLabel}>Prize distribution</span>
                  <strong className={styles.specValue}>
                    {[
                      prizePool.first && `1st: ${prizePool.first}`,
                      prizePool.second && `2nd: ${prizePool.second}`,
                      prizePool.third && `3rd: ${prizePool.third}`,
                    ].filter(Boolean).join(" • ")}
                  </strong>
                </div>}
                {prizePool.note && <div className={styles.specCell}>
                  <span className={styles.specLabel}>Prize distribution</span>
                  <strong className={styles.specValue}>{prizePool.note}</strong>
                </div>}
                <div className={styles.specCell}>
                  <span className={styles.specLabel}>Venue</span>
                  <strong className={styles.specValue}>{venue}</strong>
                </div>
                {event.highlights?.map((item) => <div className={styles.specCell} key={item.label}>
                  <span className={styles.specLabel}>{item.label}</span>
                  <strong className={styles.specValue}>{item.value}</strong>
                </div>)}
              </div>
            </section>

          {event.details?.map((section) => <section className={styles.detailSection} key={section.title}>
            <h2>{section.title}</h2>
            <ul className={styles.detailList}>{section.points.map((point) => <li key={point}>{point}</li>)}</ul>
          </section>)}

          <section className={styles.detailSection} aria-labelledby="event-timeline">
            <h2 id="event-timeline">Event flow</h2>
            <div className={styles.paneScroll}>
              {event.timeline.length > 0 ? (
                <ol className={styles.timelineList}>
                  {event.timeline.map((item, idx) => (
                    <li key={item.title} className={styles.timelineItem}>
                      <span className={styles.stageNum}>
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className={styles.emptyNote}>Timeline details will be announced soon.</p>
              )}
            </div>
          </section>

          <section className={styles.detailSection} aria-labelledby="event-rules">
            <h2 id="event-rules">Rules & eligibility</h2>
            <div className={styles.paneScroll}>
              {rules.length > 0 ? (
                <ol className={styles.rulesList}>
                  {rules.map((rule) => (
                    <li key={rule}>{rule}</li>
                  ))}
                </ol>
              ) : (
                <p className={styles.emptyNote}>Rules will be published soon.</p>
              )}
            </div>
          </section>

          <section className={styles.detailSection} aria-labelledby="event-contacts">
            <h2 id="event-contacts">Contacts</h2>
            <div className={styles.contactsGrid}>
              {organizers.length > 0 ? (
                organizers.map((organizer) => (
                  <div
                    key={`${organizer.name}-${organizer.role}`}
                    className={styles.contactCard}
                  >
                    <span className={styles.contactRole}>{organizer.role}</span>
                    <h3>{organizer.name}</h3>
                    <p>{organizer.contact}</p>
                  </div>
                ))
              ) : (
                <p className={styles.emptyNote}>Organizer details coming soon.</p>
              )}
            </div>
          </section>
        </div>
      </div>

      {/* Black action pills matching the container screenshot */}
      <div className={styles.actionsRow}>
        {registerHref ? (
          <a
            href={registerHref}
            className={styles.actionBtnPrimary}
            target={isExternalRegistration ? "_blank" : undefined}
            rel={isExternalRegistration ? "noopener noreferrer" : undefined}
          >
            <span>Register on Unstop</span>
            <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <Link href="/register" className={styles.actionBtnPrimary}>
            <span>Register on Unstop • Soon</span>
            <span aria-hidden="true">↗</span>
          </Link>
        )}

        <button
          type="button"
          className={styles.actionBtnSecondary}
          onClick={() => {
            setShowDetails(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <span>← Summary</span>
        </button>
      </div>
    </div>
  );
}
