"use client";

import Link from "next/link";
import type { SummitEvent } from "@/features/events/types/event";
import styles from "./EventDetails.module.css";

export function EventDetailsContent({
  event,
  bayLabel,
}: {
  event: SummitEvent;
  bayLabel: string;
}) {
  const registerHref = event.unstopUrl ?? event.registrationUrl;
  const isExternalRegistration = Boolean(registerHref && /^https?:\/\//i.test(registerHref));

  const prizePool = event.prizePool ?? { total: "TBA" };
  const rules = event.rules ?? [];
  const organizers = event.organizers ?? [];
  const deadline = event.deadline ?? "To be announced";
  const venue = event.venue ?? "IIIT Nagpur";
  const timing = event.timing ?? event.startDate ?? "Schedule to be announced";
  const details = event.details ?? [];
  const registrationFee = event.highlights?.find((h) => h.label.toLowerCase().includes("fee"))?.value;

  const breakdownLines = [
    prizePool.first && `1st: ${prizePool.first}`,
    prizePool.second && `2nd: ${prizePool.second}`,
    prizePool.third && `3rd: ${prizePool.third}`,
  ].filter((line): line is string => Boolean(line));

  return (
    <div className={styles.eventDashboard}>
      {/* Top Row: Overview + 4 Highlights + Flow (Left) | Quick Facts + Registration + Organizers (Right) */}
      <div className={styles.dashGrid}>
        <div className={styles.dashMain}>
          <header className={styles.dashHeader}>
            <div className={styles.dashBadges}>
              <span className={styles.bayStamp}>{bayLabel} • E-SUMMIT ’27</span>
              {event.subtitle && <span className={styles.dashTag}>{event.subtitle}</span>}
            </div>

            <h1 id="event-title" className={styles.dashTitle}>
              {event.title}
            </h1>

            <p className={styles.dashLead}>{event.description}</p>
          </header>

          {event.timeline.length > 0 && (
            <section className={styles.glassCard} aria-labelledby="event-timeline">
              <div className={styles.cardHeader}>
                <h2 id="event-timeline">Event Flow</h2>
                <span className={styles.cardCount}>{event.timeline.length} STAGES</span>
              </div>
              <ol className={styles.flowGrid}>
                {event.timeline.map((item, idx) => (
                  <li key={item.title} className={styles.flowStep}>
                    <span className={styles.flowBadge}>
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className={styles.flowBody}>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>

        <aside className={styles.dashSidebar} aria-label="Event quick facts and registration">
          <div className={styles.sidebarCard}>
            <div className={styles.ctaGroup}>
              {registerHref ? (
                <a
                  href={registerHref}
                  className={styles.dashRegisterBtn}
                  target={isExternalRegistration ? "_blank" : undefined}
                  rel={isExternalRegistration ? "noopener noreferrer" : undefined}
                >
                  <span>Register on Unstop</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <Link href="/register" className={styles.dashRegisterBtn}>
                  <span>Register Now</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              )}
              <Link href="/events" className={styles.dashSecondaryBtn}>
                <span>← All Events</span>
              </Link>
            </div>

            <dl className={styles.sidebarSpecs}>
              <div className={styles.specRow}>
                <dt>Prize Pool</dt>
                <dd className={styles.prizeHighlight}>{prizePool.total}</dd>
              </div>
              {registrationFee && (
                <div className={styles.specRow}>
                  <dt>Registration Fee</dt>
                  <dd>{registrationFee}</dd>
                </div>
              )}
              {breakdownLines.length > 0 && (
                <div className={styles.specRow}>
                  <dt>Breakdown</dt>
                  <dd className={styles.breakdownStack}>
                    {breakdownLines.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </dd>
                </div>
              )}
              {prizePool.note && (
                <div className={styles.specRow}>
                  <dt>Distribution</dt>
                  <dd>{prizePool.note}</dd>
                </div>
              )}
              <div className={styles.specRow}>
                <dt>Venue</dt>
                <dd>{venue}</dd>
              </div>
              <div className={styles.specRow}>
                <dt>Timing</dt>
                <dd>{timing}</dd>
              </div>
              {event.teamSize && (
                <div className={styles.specRow}>
                  <dt>Team Size</dt>
                  <dd>{event.teamSize}</dd>
                </div>
              )}
              <div className={styles.specRow}>
                <dt>Deadline</dt>
                <dd>{deadline}</dd>
              </div>
            </dl>

            <div className={styles.sidebarContacts}>
              <h3 className={styles.contactsHeading}>Contacts</h3>
              {organizers.length > 0 ? (
                <div className={styles.organizersStack}>
                  {organizers.map((organizer) => (
                    <div
                      key={`${organizer.name}-${organizer.role}`}
                      className={styles.organizerItem}
                    >
                      <span className={styles.organizerRole}>{organizer.role}</span>
                      <strong>{organizer.name}</strong>
                      <p>{organizer.contact}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className={styles.organizerEmpty}>Organizer contacts will be announced soon.</p>
              )}
            </div>
          </div>
        </aside>
      </div>

      {/* Bottom Full-Width Row: Format & Rules of Playing (zero wasted empty columns) */}
      {(details.length > 0 || rules.length > 0) && (
        <div className={styles.bottomFullGrid}>
          {details.map((section) => (
            <article key={section.title} className={styles.glassCard}>
              <h2 className={styles.subCardTitle}>{section.title}</h2>
              <ul className={styles.compactList}>
                {section.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}

          {rules.length > 0 && (
            <section
              className={`${styles.glassCard} ${details.length % 2 === 0 ? styles.fullSpanCard : ""}`}
              aria-labelledby="event-rules"
            >
              <div className={styles.cardHeader}>
                <h2 id="event-rules">Rules of Playing &amp; Eligibility</h2>
                <span className={styles.cardCount}>{rules.length} RULES</span>
              </div>
              <ul className={styles.rulesGrid}>
                {rules.map((rule) => (
                  <li key={rule}>{rule}</li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
