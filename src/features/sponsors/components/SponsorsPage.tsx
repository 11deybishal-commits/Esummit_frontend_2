import { SponsorsMotionConfig } from "./SponsorsMotionConfig";
import { SponsorsWordmark } from "./SponsorsWordmark";
import { SponsorGarage } from "./SponsorGarage";
import { GarageAtmosphere } from "./GarageAtmosphere";
import styles from "./SponsorsPage.module.css";

export default function SponsorsPage() {
  return (
    <SponsorsMotionConfig>
      <div className={styles.page}>
        <GarageAtmosphere />
        <div className={styles.entryLight} aria-hidden="true" />

        <div className={styles.content}>
          <header className={styles.hero}>
            <h1 className={styles.wordmarkHeading} aria-label="Sponsors">
              <SponsorsWordmark />
            </h1>
          </header>

          <SponsorGarage />
        </div>
      </div>
    </SponsorsMotionConfig>
  );
}
