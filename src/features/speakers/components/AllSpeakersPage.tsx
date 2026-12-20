import { Roboto_Slab } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import type { Speaker } from "../data/speakers";
import { HangingTie } from "./HangingTie";
import styles from "./SpeakersPage.module.css";

const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export function AllSpeakersPage({ speakers }: { speakers: Speaker[] }) {
  return (
    <section
      className={`${styles.page} ${robotoSlab.className}`}
      aria-labelledby="all-speakers-heading"
    >
      <div className={styles.pageDiamondBackdrop} aria-hidden="true" />
      <div className={styles.backdropVignette} aria-hidden="true" />

      <HangingTie />

      <div className={styles.allSection}>
        <div className={styles.allHeader}>
          <Link href="/speakers" className={styles.showAllLink}>
            ← Back
          </Link>
          <h1 id="all-speakers-heading" className={styles.allTitle}>
            ALL SPEAKERS
          </h1>
        </div>

        <ul className={styles.simpleGrid} aria-label="All speakers">
          {speakers.map((speaker) => (
            <li key={speaker.slug} className={styles.simpleItem}>
              <Link href={`/speakers/${speaker.slug}`} className={styles.simpleCard}>
                <div className={styles.simplePhotoFrame}>
                  <Image
                    src={speaker.image}
                    alt={speaker.name}
                    fill
                    sizes="(max-width: 600px) 44vw, (max-width: 1000px) 28vw, 220px"
                    className={styles.portrait}
                  />
                </div>
                <span className={styles.simpleName}>{speaker.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
