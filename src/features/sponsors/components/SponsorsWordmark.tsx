"use client";

import { useEffect, useState, type CSSProperties } from "react";
import styles from "./SponsorsPage.module.css";

type SponsorLetterKey = "S1" | "P" | "O1" | "N" | "S2" | "O2" | "R" | "S3";

export function SponsorsWordmark() {
  const [hovered, setHovered] = useState<SponsorLetterKey | null>(null);
  const [tapped, setTapped] = useState<SponsorLetterKey | null>(null);

  useEffect(() => {
    if (!tapped) return;
    const timer = setTimeout(() => setTapped(null), 1600);
    return () => clearTimeout(timer);
  }, [tapped]);

  const active = hovered ?? tapped;

  function letterProps(key: SponsorLetterKey, label: string, delay: string) {
    const isActive = active === key;
    return {
      role: "group" as const,
      "aria-label": label,
      "data-active": isActive ? "true" : undefined,
      style: { "--letter-delay": delay } as CSSProperties,
      onPointerEnter: () => setHovered(key),
      onPointerLeave: () => setHovered((prev) => (prev === key ? null : prev)),
      onClick: () => setTapped(key),
    };
  }

  return (
    <svg
      className={styles.wordmark}
      viewBox="0 0 1376 330"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <filter id="sponsors-cast-shadow" x="-12%" y="-15%" width="128%" height="135%">
          <feDropShadow dx="6" dy="9" stdDeviation="2.5" floodColor="#000000" floodOpacity="0.48" />
        </filter>
        <filter id="sponsors-gold-glow" x="-18%" y="-22%" width="142%" height="155%">
          <feDropShadow dx="0" dy="0" stdDeviation="6.5" floodColor="#f4b43a" floodOpacity="0.82" />
          <feDropShadow dx="7" dy="10" stdDeviation="2.8" floodColor="#000000" floodOpacity="0.54" />
        </filter>
      </defs>

      <g>
        {/* ================= 1. S : Solid White Block + Industrial Rack Shelves ================= */}
        <g
          className={`${styles.wordmarkLetter} ${styles.sponsorS1}`}
          {...letterProps("S1", "Letter S rack shelf", "0.03s")}
        >
          <rect x="14" y="52" width="162" height="256" fill="transparent" />
          <g
            className={styles.wordmarkLetterBody}
            filter={active === "S1" ? "url(#sponsors-gold-glow)" : "url(#sponsors-cast-shadow)"}
          >
            <path
              d="M 18 58 H 170 V 114 H 78 V 154 H 170 V 302 H 18 V 246 H 110 V 206 H 18 Z"
              fill="#ffffff"
            />

            {/* Upper Inner Cutout: Industrial Slatted Rack Shelf */}
            <rect x="78" y="114" width="92" height="40" fill="#15171a" opacity="0.94" />
            <g className={styles.sponsorRackUpper}>
              <rect x="82" y="116" width="5" height="36" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.8" />
              <rect x="161" y="116" width="5" height="36" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.8" />
              <polygon points="91,143 96,121 104,121 99,143" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.7" />
              <polygon points="103,143 108,120 116,120 111,143" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.7" />
              <polygon points="115,143 120,122 128,122 123,143" fill="#f59e0b" stroke="#1b1d1e" strokeWidth="1.7" />
              <polygon points="127,143 132,120 140,120 135,143" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.7" />
              <polygon points="139,143 144,121 152,121 147,143" fill="#ff5a00" stroke="#1b1d1e" strokeWidth="1.7" />
              <polygon points="151,143 156,122 162,122 157,143" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.7" />
              <rect x="80" y="142" width="88" height="8" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.9" />
              <circle cx="92" cy="146" r="1.4" fill="#1b1d1e" />
              <circle cx="124" cy="146" r="1.4" fill="#1b1d1e" />
              <circle cx="156" cy="146" r="1.4" fill="#1b1d1e" />
            </g>

            {/* Lower Inner Cutout: Industrial Slatted Rack Shelf */}
            <rect x="18" y="206" width="92" height="40" fill="#15171a" opacity="0.94" />
            <g className={styles.sponsorRackLower}>
              <rect x="22" y="208" width="5" height="36" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.8" />
              <rect x="101" y="208" width="5" height="36" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.8" />
              <polygon points="31,235 36,213 44,213 39,235" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.7" />
              <polygon points="43,235 48,212 56,212 51,235" fill="#ff5a00" stroke="#1b1d1e" strokeWidth="1.7" />
              <polygon points="55,235 60,214 68,214 63,235" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.7" />
              <polygon points="67,235 72,212 80,212 75,235" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.7" />
              <polygon points="79,235 84,213 92,213 87,235" fill="#f59e0b" stroke="#1b1d1e" strokeWidth="1.7" />
              <polygon points="91,235 96,214 102,214 97,235" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.7" />
              <rect x="20" y="234" width="88" height="8" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.9" />
              <circle cx="32" cy="238" r="1.4" fill="#1b1d1e" />
              <circle cx="64" cy="238" r="1.4" fill="#1b1d1e" />
              <circle cx="96" cy="238" r="1.4" fill="#1b1d1e" />
            </g>
          </g>
        </g>

        {/* ================= 2. P : Solid White Block + Tower Crane Mast & Jib ================= */}
        <g
          className={`${styles.wordmarkLetter} ${styles.sponsorP}`}
          {...letterProps("P", "Letter P tower crane", "0.05s")}
        >
          <rect x="182" y="0" width="160" height="308" fill="transparent" />
          <g
            className={styles.wordmarkLetterBody}
            filter={active === "P" ? "url(#sponsors-gold-glow)" : "url(#sponsors-cast-shadow)"}
          >
            <path
              d="M 186 58 H 336 V 206 H 246 V 302 H 186 Z M 246 112 V 152 H 280 V 112 Z"
              fill="#ffffff"
              fillRule="evenodd"
            />

            {/* Lattice Tower Crane Mast & Cab seated on P */}
            <g className={styles.sponsorCrane}>
              <rect x="246" y="50" width="40" height="8" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2.1" />
              <rect x="252" y="43" width="28" height="7" fill="#e7e6e1" stroke="#1b1d1e" strokeWidth="2" />
              <rect x="255" y="18" width="22" height="25" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2.1" />
              <path
                d="M 255 18 L 277 31 M 277 18 L 255 31 M 255 31 L 277 43 M 277 31 L 255 43"
                stroke="#1b1d1e"
                strokeWidth="1.8"
              />
              {/* Operator Cab */}
              <path
                d="M 236 26 H 255 V 44 H 236 L 232 35 Z"
                fill="#ffffff"
                stroke="#1b1d1e"
                strokeWidth="2.1"
                strokeLinejoin="round"
              />
              <rect x="238" y="29" width="11" height="8" rx="1" fill="#1b1d1e" />
              {/* Apex Peak + Surgical Beacon Tick */}
              <polygon
                points="255,16 266,3 277,16"
                fill="#ffffff"
                stroke="#1b1d1e"
                strokeWidth="2.1"
                strokeLinejoin="round"
              />
              <circle cx="266" cy="3" r="3.2" fill="#ff5a00" stroke="#1b1d1e" strokeWidth="1.6" className={styles.sponsorBeacon} />

              {/* Guy-wire cables */}
              <line x1="266" y1="3" x2="223" y2="16" stroke="#1b1d1e" strokeWidth="1.9" />
              <line x1="266" y1="3" x2="392" y2="16" stroke="#1b1d1e" strokeWidth="1.6" />
              <line x1="266" y1="3" x2="488" y2="16" stroke="#1b1d1e" strokeWidth="1.9" />

              {/* Counter-Jib & Counterweight */}
              <rect x="218" y="16" width="37" height="12" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2.1" />
              <rect x="220" y="18" width="11" height="8" fill="#1b1d1e" />

              {/* Horizontal Truss Jib extending cleanly over first O */}
              <rect x="277" y="16" width="217" height="12" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2.1" />
              <path
                d="M 277 28 L 294 16 L 311 28 L 328 16 L 345 28 L 362 16 L 379 28 L 396 16 L 413 28 L 430 16 L 447 28 L 464 16 L 481 28 L 494 16"
                fill="none"
                stroke="#1b1d1e"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />

              {/* Trolley Carriage on Jib Rail */}
              <rect x="412" y="26" width="32" height="9" rx="1.5" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2.1" />
              <circle cx="419" cy="30.5" r="2" fill="#1b1d1e" />
              <circle cx="437" cy="30.5" r="2" fill="#1b1d1e" />
            </g>
          </g>
        </g>

        {/* ================= 3. O (1st) : Crane-Suspended Corrugated Shipping Container ================= */}
        <g
          className={`${styles.wordmarkLetter} ${styles.sponsorO1}`}
          {...letterProps("O1", "Letter O shipping container", "0.07s")}
        >
          <rect x="348" y="34" width="158" height="274" fill="transparent" />
          <g
            className={styles.wordmarkLetterBody}
            filter={active === "O1" ? "url(#sponsors-gold-glow)" : "url(#sponsors-cast-shadow)"}
          >
            {/* Vertical Hoist Cables & Pulley */}
            <line x1="424" y1="35" x2="424" y2="57" stroke="#1b1d1e" strokeWidth="2.1" />
            <line x1="432" y1="35" x2="432" y2="57" stroke="#1b1d1e" strokeWidth="2.1" />
            <rect x="419" y="53" width="18" height="11" rx="2" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2.1" />
            <circle cx="428" cy="58.5" r="2.2" fill="#1b1d1e" />

            {/* Pendulum-Damped Swinging Hook + Rigging + Container O */}
            <g className={styles.wordmarkPendulum}>
              {/* Crane Hook */}
              <path
                d="M 428 64 V 71 C 428 76 434 76 434 81 C 434 86 425 87 423 82"
                fill="none"
                stroke="#1b1d1e"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <circle cx="428" cy="75" r="2.8" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.9" />

              {/* 4-Way Rigging Slings */}
              <line x1="428" y1="75" x2="356" y2="108" stroke="#1b1d1e" strokeWidth="1.9" />
              <line x1="428" y1="75" x2="375" y2="102" stroke="#1b1d1e" strokeWidth="1.9" />
              <line x1="428" y1="75" x2="482" y2="102" stroke="#1b1d1e" strokeWidth="1.9" />
              <line x1="428" y1="75" x2="498" y2="108" stroke="#1b1d1e" strokeWidth="1.9" />

              {/* 3D Corrugated Shipping Container with Clean Center Cutout (reads as O) */}
              <polygon
                points="354,108 374,102 500,102 482,108"
                fill="#e7e6e1"
                stroke="#1b1d1e"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <polygon
                points="354,108 370,112 370,302 354,295"
                fill="#ffffff"
                stroke="#1b1d1e"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              {/* Side Door Locking Rods */}
              <line x1="360" y1="115" x2="360" y2="291" stroke="#1b1d1e" strokeWidth="2" />
              <line x1="365" y1="117" x2="365" y2="293" stroke="#1b1d1e" strokeWidth="1.6" />

              {/* Front Corrugated Face with Hollow O Cutout */}
              <path
                d="M 370 108 H 500 V 302 H 370 Z M 408 158 V 252 H 462 V 158 Z"
                fill="#ffffff"
                fillRule="evenodd"
                stroke="#1b1d1e"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />

              {/* Top & Bottom Structural Rails */}
              <rect x="370" y="108" width="130" height="10" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2" />
              <rect x="370" y="292" width="130" height="10" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2" />

              {/* Vertical Steel Ribs */}
              <line x1="382" y1="118" x2="382" y2="292" stroke="#1b1d1e" strokeWidth="2" />
              <line x1="395" y1="118" x2="395" y2="292" stroke="#1b1d1e" strokeWidth="2" />
              <line x1="474" y1="118" x2="474" y2="292" stroke="#1b1d1e" strokeWidth="2" />
              <line x1="487" y1="118" x2="487" y2="292" stroke="#1b1d1e" strokeWidth="2" />
              {/* Short ribs above and below O window */}
              <line x1="421" y1="118" x2="421" y2="158" stroke="#1b1d1e" strokeWidth="1.9" />
              <line x1="435" y1="118" x2="435" y2="158" stroke="#1b1d1e" strokeWidth="1.9" />
              <line x1="449" y1="118" x2="449" y2="158" stroke="#1b1d1e" strokeWidth="1.9" />
              <line x1="421" y1="252" x2="421" y2="292" stroke="#1b1d1e" strokeWidth="1.9" />
              <line x1="435" y1="252" x2="435" y2="292" stroke="#1b1d1e" strokeWidth="1.9" />
              <line x1="449" y1="252" x2="449" y2="292" stroke="#1b1d1e" strokeWidth="1.9" />

              {/* Small Side Hatch Detail + Surgical Accent */}
              <rect x="470" y="186" width="22" height="40" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.9" />
              <rect x="475" y="192" width="12" height="4" fill="#f59e0b" />

              {/* Corner Castings */}
              <rect x="370" y="108" width="10" height="10" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2" />
              <rect x="490" y="108" width="10" height="10" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2" />
              <rect x="370" y="292" width="10" height="10" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2" />
              <rect x="490" y="292" width="10" height="10" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2" />
              <rect x="492" y="110" width="6" height="6" fill="#ff5a00" />
            </g>
          </g>
        </g>

        {/* ================= 4. N : 3D Extruded Architectural White Block ================= */}
        <g
          className={`${styles.wordmarkLetter} ${styles.sponsorN}`}
          {...letterProps("N", "Letter N", "0.09s")}
        >
          <rect x="514" y="52" width="170" height="256" fill="transparent" />
          <g
            className={styles.wordmarkLetterBody}
            filter={active === "N" ? "url(#sponsors-gold-glow)" : "url(#sponsors-cast-shadow)"}
          >
            {/* Left 3D Side Face */}
            <polygon
              points="518,56 532,66 532,302 518,290"
              fill="#e7e6e1"
              stroke="#1b1d1e"
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            {/* Top-Left Roof Face */}
            <polygon
              points="518,56 568,56 582,66 532,66"
              fill="#ffffff"
              stroke="#1b1d1e"
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            {/* Diagonal 3D Top Bevel */}
            <polygon
              points="568,56 622,196 636,206 582,66"
              fill="#e7e6e1"
              stroke="#1b1d1e"
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            {/* Inner Right-Leg Side Depth */}
            <polygon
              points="622,56 636,66 636,206 622,196"
              fill="#e7e6e1"
              stroke="#1b1d1e"
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            {/* Right-Top Roof Face */}
            <polygon
              points="622,56 666,56 680,66 636,66"
              fill="#ffffff"
              stroke="#1b1d1e"
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            {/* Front White N Face */}
            <polygon
              points="532,66 582,66 636,206 636,66 680,66 680,302 630,302 576,162 576,302 532,302"
              fill="#ffffff"
              stroke="#1b1d1e"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          </g>
        </g>

        {/* ================= 5. S (2nd) : Clean Solid White Block ================= */}
        <g
          className={`${styles.wordmarkLetter} ${styles.sponsorS2}`}
          {...letterProps("S2", "Letter S", "0.11s")}
        >
          <rect x="696" y="52" width="158" height="256" fill="transparent" />
          <g
            className={styles.wordmarkLetterBody}
            filter={active === "S2" ? "url(#sponsors-gold-glow)" : "url(#sponsors-cast-shadow)"}
          >
            <path
              d="M 700 58 H 850 V 114 H 760 V 154 H 850 V 302 H 700 V 246 H 790 V 206 H 700 Z"
              fill="#ffffff"
            />
          </g>
        </g>

        {/* ================= 6. O (2nd) : 3D Extruded Architectural White Block ================= */}
        <g
          className={`${styles.wordmarkLetter} ${styles.sponsorO2}`}
          {...letterProps("O2", "Letter O", "0.13s")}
        >
          <rect x="864" y="52" width="166" height="256" fill="transparent" />
          <g
            className={styles.wordmarkLetterBody}
            filter={active === "O2" ? "url(#sponsors-gold-glow)" : "url(#sponsors-cast-shadow)"}
          >
            {/* Outer 3D Left Side & Top Roof */}
            <polygon
              points="868,56 882,66 882,302 868,290"
              fill="#e7e6e1"
              stroke="#1b1d1e"
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <polygon
              points="868,56 1012,56 1026,66 882,66"
              fill="#ffffff"
              stroke="#1b1d1e"
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            {/* Inner Cutout 3D Depth Walls */}
            <polygon
              points="966,120 978,120 978,248 966,238"
              fill="#e7e6e1"
              stroke="#1b1d1e"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <polygon
              points="930,248 942,238 966,238 978,248"
              fill="#d9d7d1"
              stroke="#1b1d1e"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Front White O Face */}
            <path
              d="M 882 66 H 1026 V 302 H 882 Z M 930 120 V 248 H 978 V 120 Z"
              fill="#ffffff"
              fillRule="evenodd"
              stroke="#1b1d1e"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          </g>
        </g>

        {/* ================= 7. R : Clean Solid White Block ================= */}
        <g
          className={`${styles.wordmarkLetter} ${styles.sponsorR}`}
          {...letterProps("R", "Letter R", "0.15s")}
        >
          <rect x="1040" y="52" width="156" height="256" fill="transparent" />
          <g
            className={styles.wordmarkLetterBody}
            filter={active === "R" ? "url(#sponsors-gold-glow)" : "url(#sponsors-cast-shadow)"}
          >
            <path
              d="M 1044 58 H 1188 V 188 H 1152 L 1192 302 H 1130 L 1098 202 V 302 H 1044 Z M 1098 110 V 150 H 1134 V 110 Z"
              fill="#ffffff"
              fillRule="evenodd"
            />
          </g>
        </g>

        {/* ================= 8. S (Final) : Clean Solid White Block ================= */}
        <g
          className={`${styles.wordmarkLetter} ${styles.sponsorS3}`}
          {...letterProps("S3", "Letter S", "0.17s")}
        >
          <rect x="1204" y="52" width="158" height="256" fill="transparent" />
          <g
            className={styles.wordmarkLetterBody}
            filter={active === "S3" ? "url(#sponsors-gold-glow)" : "url(#sponsors-cast-shadow)"}
          >
            <path
              d="M 1208 58 H 1358 V 114 H 1268 V 154 H 1358 V 302 H 1208 V 246 H 1298 V 206 H 1208 Z"
              fill="#ffffff"
            />
          </g>
        </g>
      </g>
    </svg>
  );
}
