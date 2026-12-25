import Link from "next/link";
import { workshops, type Workshop } from "@/features/events/data/workshops";
import { EventDetailsStage } from "./EventDetailsStage";
import styles from "./EventDetails.module.css";

export function WorkshopDetails({ workshop, index }: { workshop: Workshop; index: number }) {
  const totalSessions = String(workshops.length).padStart(2, "0");

  return (
    <div className={styles.workshopsExperience}>
      <EventDetailsStage
        asset={workshop.containerAsset}
        title={workshop.title}
        backHref="/events/workshops"
        backLabel="All workshops"
      >
        <div className={styles.workshopStandaloneIntro}>
          <span className={styles.bayStamp}>WORKSHOP {String(index + 1).padStart(2, "0")} / {totalSessions} • E-SUMMIT ’27</span>
          <p className={styles.workshopIntroMeta}>{workshop.category} / {workshop.date}</p>
          <h1>{workshop.shortTitle}</h1>
          <p className={styles.workshopIntroSummary}>{workshop.summary}</p>
          <a href="#workshop-details" className={styles.workshopIntroLink}>Explore workshop <span aria-hidden="true">↓</span></a>
        </div>
      </EventDetailsStage>

      <section id="workshop-details" className={styles.workshopDetailSection} aria-label={`${workshop.shortTitle} details`}>
        <div className={styles.workshopDetailToolbar}>
          <Link href="/events/workshops" className={styles.workshopBack}>← All workshops</Link>
          <span>WORKSHOP DETAILS / E-SUMMIT ’27</span>
        </div>
        <article className={styles.workshopDetailPanel}>
          <div className={styles.workshopEyebrow}>Session {String(index + 1).padStart(2, "0")} / {totalSessions}</div>
          <h2>{workshop.title}</h2>
          <p className={styles.workshopMeta}>{workshop.format} <span aria-hidden="true">•</span> {workshop.date} <span aria-hidden="true">•</span> E-Summit 2027, IIIT Nagpur</p>
          {workshop.registrationFee && <p className={styles.workshopMeta}>Registration fee: {workshop.registrationFee}</p>}
          <button type="button" className={styles.workshopRegister}>
            Register now <span aria-hidden="true">↗</span>
          </button>
          {workshop.introduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {workshop.sections.map((section) => (
            <section key={section.heading} className={styles.workshopSection}>
              <h3>{section.heading}</h3>
              <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
          ))}
          {workshop.highlight && (
            <aside className={styles.workshopHighlight}>
              <h3>{workshop.highlight.heading}</h3>
              <p>{workshop.highlight.text}</p>
            </aside>
          )}
          <section className={styles.workshopSection}>
            <h3>Who should attend</h3>
            <p>{workshop.audience}</p>
            <p>Seats are limited. Registration is through the E-Summit 2027 website.</p>
          </section>
        </article>
      </section>
    </div>
  );
}
