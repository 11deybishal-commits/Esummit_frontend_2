import { Roboto_Slab } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import type { Speaker } from "../data/speakers";
import { OurSpeakersWordmark } from "./OurSpeakersWordmark";
import styles from "./SpeakersPage.module.css";

const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

function formatIndex(index: number) {
  return String(index + 1).padStart(2, "0");
}

export function AllSpeakersPage({ speakers }: { speakers: Speaker[] }) {
  return (
    <section
      className={`${styles.page} ${robotoSlab.className}`}
      aria-labelledby="all-speakers-heading"
    >
      <div className={styles.pageDiamondBackdrop} aria-hidden="true" />
      <div className={styles.backdropVignette} aria-hidden="true" />

      <div className={styles.allSection}>
        <header className={styles.allHeader}>
          <h1 id="all-speakers-heading" className={styles.allTitle}>
            <span className="sr-only">Our Past Speakers</span>
            <OurSpeakersWordmark />
          </h1>
        </header>

        <ul className={styles.simpleGrid} aria-label="Our past speakers">
          {speakers.map((speaker, index) => (
            <li key={speaker.slug} className={styles.simpleItem}>
              <Link href={`/speakers/${speaker.slug}`} className={styles.simpleCard}>
                <span className={styles.simpleCardShadow} aria-hidden="true" />
                <span className={styles.simpleCardTape} aria-hidden="true" />

                <div className={styles.simpleCardBody}>
                  <span className={`${styles.cardBracket} ${styles.cardBracketTl}`} aria-hidden="true" />
                  <span className={`${styles.cardBracket} ${styles.cardBracketTr}`} aria-hidden="true" />
                  <span className={`${styles.cardBracket} ${styles.cardBracketBl}`} aria-hidden="true" />
                  <span className={`${styles.cardBracket} ${styles.cardBracketBr}`} aria-hidden="true" />

                  <div className={styles.simpleMeta}>
                    <span className={styles.stampIndex}>NO. {formatIndex(index)}</span>
                    <span className={styles.stampTag}>{speaker.tag}</span>
                  </div>

                  <div className={styles.simplePhotoFrame}>
                    <Image
                      src={speaker.image}
                      alt={speaker.name}
                      fill
                      sizes="(max-width: 600px) 84vw, (max-width: 1000px) 28vw, 260px"
                      className={styles.portrait}
                    />
                  </div>

                  <div className={styles.simpleDivider} aria-hidden="true" />

                  <div className={styles.simpleInfo}>
                    <h2 className={styles.simpleName}>{speaker.name}</h2>
                    <p className={styles.simpleRole}>
                      {speaker.role} · {speaker.company}
                    </p>
                  </div>

                  <div className={styles.simpleFooter}>
                    <span>VIEW DOSSIER</span>
                    <span className={styles.simpleArrow} aria-hidden="true">
                      ↗
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
