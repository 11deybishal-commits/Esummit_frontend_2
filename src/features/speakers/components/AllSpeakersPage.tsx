import { Roboto_Slab } from "next/font/google";
import Link from "next/link";
import type { Speaker } from "../data/speakers";
import { SpeakerFilmReel } from "./SpeakerFilmReel";
import { SpeakerWheelCard } from "./SpeakerWheelCard";
import styles from "./SpeakersPage.module.css";

const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

interface AllSpeakersPageProps {
  currentSpeakers: Speaker[];
  pastSpeakers: Speaker[];
}

export function AllSpeakersPage({ currentSpeakers, pastSpeakers }: AllSpeakersPageProps) {
  const leftSpeaker = currentSpeakers[0];
  const rightSpeaker = currentSpeakers[1];

  return (
    <section
      className={`${styles.page} ${robotoSlab.className}`}
      aria-labelledby="meet-speakers-heading"
    >
      <div className={styles.pageGridBackdrop} aria-hidden="true" />
      <div className={styles.backdropVignette} aria-hidden="true" />

      <div className={styles.allSection}>
        {/* ================= MEET OUR SPEAKERS (2027) ================= */}
        <header className={styles.meetHeader}>
          <h1 id="meet-speakers-heading" className={styles.redOutlineHeading}>
            MEET OUR SPEAKERS
          </h1>
        </header>

        {leftSpeaker && rightSpeaker && (
          <div className={styles.meetSpeakersStage}>
            <div className={`${styles.featuredSideInfo} ${styles.featuredSideLeft}`}>
              <h2 className={styles.featuredSpeakerName}>{leftSpeaker.name}</h2>
              <p className={styles.featuredSpeakerRole}>{leftSpeaker.role}</p>
              <p className={styles.featuredSpeakerCompany}>{leftSpeaker.company}</p>
              <Link href="/register" className={styles.featuredRegisterBtn}>
                Register
              </Link>
            </div>

            <div className={styles.featuredCardsPair}>
              <Link
                href={`/speakers/${leftSpeaker.slug}`}
                className={styles.featuredCardLink}
                aria-label={`${leftSpeaker.name} — ${leftSpeaker.company}`}
              >
                <SpeakerWheelCard speaker={leftSpeaker} hideCaption />
              </Link>

              <Link
                href={`/speakers/${rightSpeaker.slug}`}
                className={styles.featuredCardLink}
                aria-label={`${rightSpeaker.name} — ${rightSpeaker.company}`}
              >
                <SpeakerWheelCard speaker={rightSpeaker} hideCaption />
              </Link>
            </div>

            <div className={`${styles.featuredSideInfo} ${styles.featuredSideRight}`}>
              <h2 className={styles.featuredSpeakerName}>{rightSpeaker.name}</h2>
              <p className={styles.featuredSpeakerRole}>{rightSpeaker.role}</p>
              <p className={styles.featuredSpeakerCompany}>{rightSpeaker.company}</p>
              <Link href="/register" className={styles.featuredRegisterBtn}>
                Register
              </Link>
            </div>
          </div>
        )}

        {/* ================= PAST SPEAKERS FILM REEL ================= */}
        <section className={styles.pastSpeakersSection} aria-labelledby="past-speakers-heading">
          <header className={styles.pastHeader}>
            <h2 id="past-speakers-heading" className={styles.redOutlineHeading}>
              PAST SPEAKERS
            </h2>
            <p className={styles.pastSubline}>
              Entrepreneurs, educators, and industry leaders who shaped earlier editions of E-Summit at IIIT Nagpur.
            </p>
          </header>

          <SpeakerFilmReel speakers={pastSpeakers} />
        </section>
      </div>
    </section>
  );
}
