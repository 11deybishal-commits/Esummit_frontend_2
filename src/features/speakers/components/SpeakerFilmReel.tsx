"use client";

import Link from "next/link";
import type { Speaker } from "../data/speakers";
import { SpeakerWheelCard } from "./SpeakerWheelCard";
import styles from "./SpeakerFilmReel.module.css";

interface SpeakerFilmReelProps {
  speakers: Speaker[];
}

export function SpeakerFilmReel({ speakers }: SpeakerFilmReelProps) {
  return (
    <div className={styles.reelShell} aria-label="Auto-scrolling past speakers film reel">
      <div className={styles.sprocketTrackTop} aria-hidden="true" />
      <div className={styles.viewport}>
        <div className={styles.marqueeTrack}>
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              className={styles.marqueeGroup}
              aria-hidden={dupIndex === 1 || undefined}
            >
              {speakers.map((speaker) => (
                <Link
                  key={`${dupIndex}-${speaker.slug}`}
                  href={`/speakers/${speaker.slug}`}
                  className={styles.reelItem}
                  tabIndex={dupIndex === 1 ? -1 : undefined}
                >
                  <SpeakerWheelCard speaker={speaker} compact hideCaption={false} />
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className={styles.sprocketTrackBottom} aria-hidden="true" />
    </div>
  );
}
