"use client";

import { Barlow_Condensed, Inter } from "next/font/google";
import { useState } from "react";
import styles from "./AboutPage.module.css";

const displayFont = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-about-display",
  display: "swap",
});

const bodyFont = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-about-body",
  display: "swap",
});

const drawers = [
  {
    number: "01",
    title: "INNOVATION TALKS",
    label: "DRAWER 01",
    description:
      "Candid conversations and keynotes from founders, operators, and industry leaders.",
  },
  {
    number: "02",
    title: "NETWORKING",
    label: "DRAWER 02",
    description:
      "Direct access to mentors, investors, alumni, and fellow builders from across campuses.",
  },
  {
    number: "03",
    title: "STARTUP SHOWCASE",
    label: "DRAWER 03",
    description:
      "Live product demos, pitch arenas, and early-stage ventures competing for backing.",
  },
  {
    number: "04",
    title: "AWARDS & RECOGNITION",
    label: "DRAWER 04",
    description:
      "Grants, incubation pathways, and honors for the sharpest teams in the room.",
  },
];

const years = [
  { year: "2026", highlighted: true, metric: "2500+ REGISTRATIONS", metricStyle: "primary" },
  { year: "2025", highlighted: false, metric: "2000+ REGISTRATIONS", metricStyle: "outline" },
  { year: "2024", highlighted: false, metric: "1000+ REGISTRATIONS", metricStyle: "outline" },
  { year: "2023", highlighted: false, metric: "800+ REGISTRATIONS", metricStyle: "outline" },
  { year: "2022", highlighted: false, metric: "500+ REGISTRATIONS", metricStyle: "outline" },
] as const;

const stats = [
  { value: "20+", label: "SPEAKERS", accent: "red" },
  { value: "3000+", label: "ATTENDEES", accent: "gold", offset: true },
  { value: "30+", label: "STARTUPS", accent: "neutral" },
  { value: "50+", label: "WORKSHOPS", accent: "red", offset: true },
] as const;

export default function AboutPage() {
  const [pulledDrawers, setPulledDrawers] = useState<Record<string, boolean>>({});

  function toggleDrawer(id: string) {
    setPulledDrawers((current) => ({ ...current, [id]: !current[id] }));
  }

  return (
    <div className={`${styles.page} ${displayFont.variable} ${bodyFont.variable}`}>
      {/* 1. Garage shutter — About E-Summit */}
      <section aria-labelledby="hero-heading" className={styles.hero}>
        <div className={styles.heroHousing}>
          <div className={styles.heroHousingInner}>
            <div className={styles.housingSide}>
              <span aria-hidden="true" className={styles.boltOuter}>
                <span className={styles.boltInner} />
              </span>
              <span className={styles.eyebrow}>BAY 01 · IIIT NAGPUR</span>
            </div>
            <div className={styles.housingSide}>
              <span aria-hidden="true" className={styles.statusDot} />
              <span className={styles.eyebrow}>GARAGE EDITION</span>
            </div>
          </div>
        </div>

        <div aria-hidden="true" className={styles.hangingSign}>
          <div className={styles.signChains}>
            <div className={styles.signChain} />
            <div className={styles.signChain} />
          </div>
          <div className={styles.sign}>
            <div className={styles.signDots}>
              <span className={styles.signDot} />
              <span className={styles.signDot} />
            </div>
            <p className={styles.signTitle}>WORKSHOP OPEN</p>
            <p className={styles.signSub}>EST. 2022</p>
          </div>
        </div>

        <div className={styles.heroBody}>
          <div className={styles.heroInner}>
            <div className={styles.heroFlags}>
              <span className={styles.flagRed} />
              <span className={styles.flagGold} />
            </div>
            <h1 id="hero-heading" className={styles.heroTitle}>
              ABOUT
              <br />
              E-SUMMIT
            </h1>
            <p className={styles.heroTagline}>
              Where ideas, ambition, and entrepreneurship come together at IIIT Nagpur.
            </p>
          </div>
        </div>

        <div aria-hidden="true" className={styles.heroHandleBar}>
          <div className={styles.heroHandleInner}>
            <div className={styles.handleLeft}>
              <div className={styles.handlePlate}>
                <span className={styles.handleDot} />
                <span className={styles.handleDot} />
              </div>
              <span className={styles.lockLabel}>SHUTTER LOCK ENGAGED</span>
            </div>
            <div className={styles.handlePlateRight} />
          </div>
        </div>

        <div aria-hidden="true" className={styles.cornerToolbox}>
          <div className={styles.cornerHandle} />
          <div className={styles.cornerLid}>
            <div className={styles.cornerLatch} />
            <div className={styles.cornerLatch} />
          </div>
          <div className={styles.cornerBody}>
            <span className={styles.cornerBodyText}>BUILT HERE</span>
            <span className={styles.cornerRivet} />
          </div>
        </div>
      </section>

      {/* 2. Workshop noticeboard — The people behind E-Summit */}
      <section aria-labelledby="noticeboard-heading" className={styles.noticeboard}>
        <div className={styles.noticeboardInner}>
          <div className={styles.board}>
            <span aria-hidden="true" className={`${styles.boardBolt} ${styles.boardBoltTopLeft}`} />
            <span aria-hidden="true" className={`${styles.boardBolt} ${styles.boardBoltTopRight}`} />
            <span aria-hidden="true" className={`${styles.boardBolt} ${styles.boardBoltBottomLeft}`} />
            <span aria-hidden="true" className={`${styles.boardBolt} ${styles.boardBoltBottomRight}`} />

            <div className={styles.boardHeader}>
              <div>
                <p className={styles.eyebrowGold}>WORKSHOP NOTICEBOARD</p>
                <h2 id="noticeboard-heading" className={styles.displayLg}>
                  THE PEOPLE
                  <br />
                  BEHIND THE SUMMIT
                </h2>
              </div>
              <div className={styles.boardBadge}>
                <span>3 CORE BODIES</span>
              </div>
            </div>

            <div className={styles.boardGrid}>
              <article className={styles.sheetIic}>
                <div aria-hidden="true" className={styles.clip}>
                  <span />
                </div>
                <div className={styles.sheetHeader}>
                  <h3 className={styles.headlineMd}>IIC</h3>
                  <span className={styles.sheetTagDark}>BOARD 01</span>
                </div>
                <p className={styles.bodyMd}>
                  The Institute Innovation Council at IIIT Nagpur fosters innovation and
                  entrepreneurship among students, faculty, and alumni. It encourages creative
                  thinking, idea development, startup awareness, and the creation of an
                  entrepreneurial campus ecosystem.
                </p>
              </article>

              <article className={styles.sheetUdyam}>
                <span aria-hidden="true" className={`${styles.rivet} ${styles.rivetLeft}`} />
                <span aria-hidden="true" className={`${styles.rivet} ${styles.rivetRight}`} />
                <div className={styles.sheetHeaderUdyam}>
                  <h3 className={`${styles.headlineMd} ${styles.sheetTitleLight}`}>UDYAM</h3>
                  <span className={styles.sheetTagOutline}>E-CELL · 02</span>
                </div>
                <p className={styles.bodyLgLight}>
                  Udyam Entrepreneurship Cell empowers young entrepreneurs with mentorship,
                  workshops, competitions, and networking opportunities, helping students transform
                  ideas into real-world startups.
                </p>
              </article>

              <article className={styles.sheetEsummit}>
                <div className={styles.sheetHeaderEsummit}>
                  <div className={styles.sheetHeadingRow}>
                    <span aria-hidden="true" className={styles.goldSquare} />
                    <h3 className={`${styles.headlineMd} ${styles.sheetTitleLight}`}>E-SUMMIT</h3>
                  </div>
                  <span className={styles.flagshipLabel}>FLAGSHIP FESTIVAL · 03</span>
                </div>
                <p className={styles.bodyLgMuted}>
                  E-Summit IIIT Nagpur is the flagship annual entrepreneurship festival uniting
                  founders, investors, industry leaders, and aspiring builders across India.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Red tool chest — What to expect */}
      <section aria-labelledby="toolbox-heading" className={styles.toolbox}>
        <div className={styles.toolboxInner}>
          <div className={styles.toolboxHeading}>
            <p className={styles.eyebrowGold}>GARAGE INVENTORY</p>
            <h2 id="toolbox-heading" className={styles.displayLg}>
              WHAT’S IN
              <br />
              THE TOOLBOX?
            </h2>
          </div>

          <div className={styles.chestWrap}>
            <div aria-hidden="true" className={styles.chestHandle} />

            <div className={styles.chestLid}>
              <div aria-hidden="true" className={styles.latch}>
                <span className={styles.latchBar} />
                <span className={styles.latchBolt} />
              </div>
              <div className={styles.chestLidLabel}>
                <span>HEAVY DUTY · E-SUMMIT KIT</span>
              </div>
              <div aria-hidden="true" className={styles.latch}>
                <span className={styles.latchBar} />
                <span className={styles.latchBolt} />
              </div>
            </div>

            <div className={styles.chestCabinet}>
              <div className={styles.drawerStack}>
                {drawers.map((drawer) => (
                  <button
                    key={drawer.number}
                    type="button"
                    className={styles.drawer}
                    aria-pressed={Boolean(pulledDrawers[drawer.number])}
                    data-pulled={pulledDrawers[drawer.number] ? "true" : undefined}
                    onClick={() => toggleDrawer(drawer.number)}
                  >
                    <div aria-hidden="true" className={styles.drawerPull}>
                      <span />
                      <span />
                      <span />
                    </div>
                    <div className={styles.drawerHead}>
                      <div className={styles.drawerTitleRow}>
                        <span className={styles.drawerNumber}>{drawer.number}</span>
                        <h3 className={styles.drawerTitle}>{drawer.title}</h3>
                      </div>
                      <span className={styles.drawerLabel}>{drawer.label}</span>
                    </div>
                    <p className={styles.drawerDescription}>{drawer.description}</p>
                  </button>
                ))}
              </div>
            </div>

            <div aria-hidden="true" className={styles.chestFeet}>
              <div className={styles.chestFoot} />
              <div className={styles.chestFoot} />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Service record — E-Summit through the years */}
      <section aria-labelledby="service-record-heading" className={styles.serviceSection}>
        <div className={styles.serviceInner}>
          <div className={styles.clipboard}>
            <div aria-hidden="true" className={styles.clamp}>
              <span className={styles.clampDot} />
              <div className={styles.clampBar} />
              <span className={styles.clampDot} />
            </div>

            <div className={styles.servicePaper}>
              <div className={styles.recordHeader}>
                <div>
                  <p className={styles.recordKicker}>WORKSHOP LOGBOOK · FORM 04</p>
                  <h2 id="service-record-heading" className={styles.displayMd}>
                    E-SUMMIT THROUGH THE YEARS
                  </h2>
                </div>
                <div className={styles.verifiedBadge}>
                  <span>VERIFIED LOG</span>
                </div>
              </div>

              <div className={styles.recordList}>
                {years.map((entry) => (
                  <div key={entry.year} className={styles.recordRow}>
                    <div className={styles.recordRowLeft}>
                      <span
                        className={
                          entry.highlighted ? styles.yearHighlighted : styles.yearDefault
                        }
                      >
                        {entry.year}
                      </span>
                      <div>
                        <h3 className={styles.recordTitle}>E-SUMMIT</h3>
                        <p className={styles.recordPlace}>IIIT Nagpur</p>
                      </div>
                    </div>
                    <div className={styles.recordMetricWrap}>
                      {entry.metricStyle === "primary" && (
                        <span className={styles.metricPrimary}>{entry.metric}</span>
                      )}
                      {entry.metricStyle === "outline" && (
                        <span className={styles.metricOutline}>{entry.metric}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Workshop wall — E-Summit in numbers */}
      <section aria-labelledby="numbers-heading" className={styles.numbers}>
        <div aria-hidden="true" className={styles.conduit}>
          <span className={styles.conduitBracket} />
          <div className={styles.conduitPipe} />
          <span className={styles.conduitBracket} />
          <div className={styles.conduitPipeRed} />
          <span className={styles.conduitBracket} />
        </div>

        <div className={styles.numbersInner}>
          <div className={styles.numbersHeading}>
            <p className={styles.eyebrowGold}>SHOP FLOOR TELEMETRY</p>
            <h2 id="numbers-heading" className={styles.displayLg}>
              E-SUMMIT IN NUMBERS
            </h2>
          </div>

          <div className={styles.numbersGrid}>
            {stats.map((stat) => (
              <div
                key={stat.label}
                className={[
                  styles.stat,
                  styles[`stat${stat.accent.charAt(0).toUpperCase()}${stat.accent.slice(1)}`],
                  "offset" in stat && stat.offset ? styles.statOffset : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <p className={styles.statNumber}>{stat.value}</p>
                <p
                  className={`${styles.statLabel} ${
                    stat.accent === "gold" || stat.accent === "neutral"
                      ? styles.statLabelMuted
                      : styles.statLabelGold
                  }`}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Closing — Shutter sign-off */}
      <section aria-labelledby="closing-heading" className={styles.closing}>
        <div className={styles.closingInner}>
          <div>
            <div className={styles.closingRule} />
            <h2 id="closing-heading" className={styles.closingTitle}>
              BUILD THE
              <br />
              FUTURE.
            </h2>
            <p className={styles.closingText}>Every great venture begins with an idea.</p>
          </div>

          <div aria-hidden="true" className={styles.closingDetail}>
            <div className={styles.closingSign}>
              <span>IIIT NAGPUR</span>
            </div>
            <div className={styles.closingLatch}>
              <span className={styles.closingLatchBar} />
              <span className={styles.closingLatchBolt} />
            </div>
          </div>
        </div>

        <div aria-hidden="true" className={styles.closingSeal} />
      </section>
    </div>
  );
}
