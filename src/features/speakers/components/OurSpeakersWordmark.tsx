"use client";

import { useState, type CSSProperties } from "react";
import styles from "./OurSpeakersWordmark.module.css";

type SpeakerLetterKey =
  | "OUR"
  | "S1"
  | "P"
  | "E1"
  | "A"
  | "K"
  | "E2"
  | "R"
  | "S2";

export function OurSpeakersWordmark() {
  const [activeKey, setActiveKey] = useState<SpeakerLetterKey | null>(null);

  function letterProps(key: SpeakerLetterKey, delay: string) {
    const active = activeKey === key;
    return {
      className: styles.letter,
      "data-active": active ? "true" : undefined,
      style: { "--letter-delay": delay } as CSSProperties,
      filter: active ? "url(#speakers-gold-glow)" : "url(#speakers-cast-shadow)",
      onPointerEnter: () => setActiveKey(key),
      onPointerLeave: () => setActiveKey((prev) => (prev === key ? null : prev)),
    };
  }

  return (
    <div className={styles.wrap}>
      <svg
        className={styles.svg}
        viewBox="0 0 1140 284"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <filter id="speakers-cast-shadow" x="-12%" y="-16%" width="130%" height="145%">
            <feDropShadow dx="5" dy="8" stdDeviation="2.5" floodColor="#000000" floodOpacity="0.54" />
          </filter>
          <filter id="speakers-gold-glow" x="-18%" y="-22%" width="140%" height="155%">
            <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#f4b43a" floodOpacity="0.82" />
            <feDropShadow dx="6" dy="9" stdDeviation="2.5" floodColor="#000000" floodOpacity="0.55" />
          </filter>
        </defs>

        {/* ================= TOP "OUR PAST" LOCKUP (NO DATUM LINES) ================= */}
        <g {...letterProps("OUR", "0.02s")}>
          <rect x="308" y="10" width="524" height="72" fill="transparent" />

          {/* O */}
          <path
            d="M 318 16 H 374 V 74 H 318 Z M 336 33 V 57 H 356 V 33 Z"
            fill="#ffffff"
            fillRule="evenodd"
            stroke="#1b1d1e"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <rect x="320" y="18" width="6" height="6" fill="#ff5a00" />

          {/* U */}
          <path
            d="M 388 16 H 407 V 56 H 425 V 16 H 444 V 74 H 388 Z"
            fill="#ffffff"
            stroke="#1b1d1e"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* R */}
          <path
            d="M 458 16 H 514 V 50 H 497 L 516 74 H 493 L 478 51 V 74 H 458 Z"
            fill="#ffffff"
            stroke="#1b1d1e"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <rect x="476" y="29" width="19" height="12" fill="#1b1d1e" />
          <circle cx="485.5" cy="35" r="3" fill="#f4b43a" />

          {/* P */}
          <path
            d="M 558 16 H 612 V 50 H 577 V 74 H 558 Z M 577 29 V 39 H 593 V 29 Z"
            fill="#ffffff"
            fillRule="evenodd"
            stroke="#1b1d1e"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* A */}
          <path
            d="M 636 16 H 674 L 684 74 H 664 L 661 59 H 649 L 646 74 H 626 Z"
            fill="#ffffff"
            stroke="#1b1d1e"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <polygon points="651,46 655,28 659,46" fill="#1b1d1e" />
          <rect x="652.5" y="50" width="5" height="3.5" fill="#f4b43a" />

          {/* S */}
          <path
            d="M 698 16 H 752 V 32 H 717 V 39 H 752 V 74 H 698 V 58 H 733 V 51 H 698 Z"
            fill="#ffffff"
            stroke="#1b1d1e"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* T */}
          <path
            d="M 766 16 H 822 V 33 H 804 V 74 H 784 V 33 H 766 Z"
            fill="#ffffff"
            stroke="#1b1d1e"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <rect x="768" y="18" width="6" height="6" fill="#f4b43a" />
        </g>

        {/* ================= 1. S : Solid White Block + Slatted Rack Shelves ================= */}
        <g {...letterProps("S1", "0.04s")}>
          <rect x="20" y="92" width="124" height="180" fill="transparent" />
          <path
            d="M 24 96 H 140 V 138 H 68 V 168 H 140 V 268 H 24 V 226 H 96 V 196 H 24 Z"
            fill="#ffffff"
            stroke="#1b1d1e"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Upper Rack Bay */}
          <rect x="68" y="138" width="72" height="30" fill="#15171a" opacity="0.95" />
          <polygon points="76,161 81,142 89,142 84,161" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.4" />
          <polygon points="88,161 93,141 101,141 96,161" fill="#f4b43a" stroke="#1b1d1e" strokeWidth="1.4" />
          <polygon points="100,161 105,142 113,142 108,161" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.4" />
          <polygon points="112,161 117,141 125,141 120,161" fill="#ff5a00" stroke="#1b1d1e" strokeWidth="1.4" />
          <polygon points="124,161 129,142 136,142 131,161" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.4" />
          <rect x="70" y="160" width="68" height="6" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.6" />

          {/* Lower Rack Bay */}
          <rect x="24" y="196" width="72" height="30" fill="#15171a" opacity="0.95" />
          <polygon points="32,219 37,200 45,200 40,219" fill="#ff5a00" stroke="#1b1d1e" strokeWidth="1.4" />
          <polygon points="44,219 49,199 57,199 52,219" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.4" />
          <polygon points="56,219 61,200 69,200 64,219" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.4" />
          <polygon points="68,219 73,199 81,199 76,219" fill="#f4b43a" stroke="#1b1d1e" strokeWidth="1.4" />
          <polygon points="80,219 85,200 92,200 87,219" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.4" />
          <rect x="26" y="218" width="68" height="6" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.6" />
        </g>

        {/* ================= 2. P : 3D Architectural Block + Signal Beacon ================= */}
        <g {...letterProps("P", "0.06s")}>
          <rect x="158" y="84" width="126" height="188" fill="transparent" />
          {/* 3D Side & Top Bevels */}
          <polygon
            points="155,89 163,96 163,268 155,260"
            fill="#e7e6e1"
            stroke="#1b1d1e"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <polygon
            points="155,89 271,89 279,96 163,96"
            fill="#ffffff"
            stroke="#1b1d1e"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M 163 96 H 279 V 198 H 207 V 268 H 163 Z M 207 134 V 162 H 239 V 134 Z"
            fill="#ffffff"
            fillRule="evenodd"
            stroke="#1b1d1e"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Mini rooftop mast tick */}
          <rect x="213" y="80" width="20" height="9" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.8" />
          <circle cx="223" cy="80" r="3.2" fill="#ff5a00" stroke="#1b1d1e" strokeWidth="1.5" />
        </g>

        {/* ================= 3. E (1st) : Filing Cabinet Drawers ================= */}
        <g {...letterProps("E1", "0.08s")}>
          <rect x="298" y="92" width="124" height="180" fill="transparent" />
          <path
            d="M 302 96 H 418 V 134 H 346 V 164 H 404 V 198 H 346 V 230 H 418 V 268 H 302 Z"
            fill="#ffffff"
            stroke="#1b1d1e"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <rect x="346" y="134" width="62" height="30" fill="#1b1d1e" opacity="0.94" />
          <rect x="346" y="198" width="62" height="32" fill="#1b1d1e" opacity="0.94" />

          <g className={styles.drawerSlide}>
            <polygon points="354,151 359,138 366,138 361,151" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.4" />
            <polygon points="365,151 370,137 377,137 372,151" fill="#f4b43a" stroke="#1b1d1e" strokeWidth="1.4" />
            <polygon points="376,151 381,138 388,138 383,151" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.4" />
            <polygon points="387,151 392,137 399,137 394,151" fill="#ff5a00" stroke="#1b1d1e" strokeWidth="1.4" />
            <rect x="350" y="150" width="62" height="11" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.8" />
            <rect x="401" y="153.5" width="7" height="4" rx="1" fill="#1b1d1e" />

            <polygon points="354,217 359,202 366,202 361,217" fill="#f4b43a" stroke="#1b1d1e" strokeWidth="1.4" />
            <polygon points="365,217 370,201 377,201 372,217" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.4" />
            <polygon points="376,217 381,202 388,202 383,217" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.4" />
            <polygon points="387,217 392,201 399,201 394,217" fill="#f7e3b5" stroke="#1b1d1e" strokeWidth="1.4" />
            <rect x="350" y="216" width="62" height="11" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.8" />
            <rect x="401" y="219.5" width="7" height="4" rx="1" fill="#1b1d1e" />
          </g>
        </g>

        {/* ================= 4. A : 3D Architectural Block + Triangular Truss ================= */}
        <g {...letterProps("A", "0.10s")}>
          <rect x="436" y="92" width="126" height="180" fill="transparent" />
          <polygon
            points="460,89 532,89 538,96 466,96"
            fill="#ffffff"
            stroke="#1b1d1e"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <polygon
            points="433,260 460,89 466,96 441,268"
            fill="#e7e6e1"
            stroke="#1b1d1e"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M 466 96 H 532 L 557 268 H 515 L 509 224 H 489 L 483 268 H 441 Z"
            fill="#ffffff"
            stroke="#1b1d1e"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <polygon points="491,188 499,132 507,188" fill="#1b1d1e" />
          <rect x="494" y="198" width="10" height="5" fill="#f4b43a" />
        </g>

        {/* ================= 5. K : Architectural Steel Joint Block ================= */}
        <g {...letterProps("K", "0.12s")}>
          <rect x="576" y="92" width="124" height="180" fill="transparent" />
          <polygon
            points="572,89 580,96 580,268 572,260"
            fill="#e7e6e1"
            stroke="#1b1d1e"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M 580 96 H 624 V 164 L 660 96 H 698 L 654 178 L 700 268 H 658 L 624 198 V 268 H 580 Z"
            fill="#ffffff"
            stroke="#1b1d1e"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="602" cy="182" r="5" fill="#1b1d1e" />
          <circle cx="602" cy="182" r="2.2" fill="#f4b43a" />
        </g>

        {/* ================= 6. E (2nd) : 3D Architectural Block + Corner Brackets ================= */}
        <g {...letterProps("E2", "0.14s")}>
          <rect x="714" y="92" width="124" height="180" fill="transparent" />
          <polygon
            points="711,89 719,96 719,268 711,260"
            fill="#e7e6e1"
            stroke="#1b1d1e"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M 719 96 H 835 V 134 H 763 V 164 H 821 V 198 H 763 V 230 H 835 V 268 H 719 Z"
            fill="#ffffff"
            stroke="#1b1d1e"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <g className={styles.accentBrackets}>
            <path d="M 713 114 V 90 H 737" fill="none" stroke="#f4b43a" strokeWidth="3.2" />
            <path d="M 841 250 V 274 H 817" fill="none" stroke="#f4b43a" strokeWidth="3.2" />
          </g>
        </g>

        {/* ================= 7. R : Riveted Blueprint Block ================= */}
        <g {...letterProps("R", "0.16s")}>
          <rect x="854" y="92" width="124" height="180" fill="transparent" />
          <polygon
            points="850,89 858,96 858,268 850,260"
            fill="#e7e6e1"
            stroke="#1b1d1e"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M 858 96 H 968 V 192 H 939 L 976 268 H 932 L 902 198 V 268 H 858 Z"
            fill="#ffffff"
            stroke="#1b1d1e"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <rect x="902" y="132" width="32" height="32" fill="#1b1d1e" />
          <circle cx="918" cy="148" r="6" fill="#f4b43a" />
        </g>

        {/* ================= 8. S (2nd) : 3D Extruded Block + Corner Casting ================= */}
        <g {...letterProps("S2", "0.18s")}>
          <rect x="990" y="92" width="128" height="180" fill="transparent" />
          <polygon
            points="989,89 1105,89 1113,96 997,96"
            fill="#ffffff"
            stroke="#1b1d1e"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <polygon
            points="989,89 997,96 997,196 989,188"
            fill="#e7e6e1"
            stroke="#1b1d1e"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M 997 96 H 1113 V 138 H 1041 V 168 H 1113 V 268 H 997 V 226 H 1069 V 196 H 997 Z"
            fill="#ffffff"
            stroke="#1b1d1e"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <rect x="1100" y="102" width="7" height="7" fill="#ff5a00" />
          <rect x="1003" y="254" width="7" height="7" fill="#f4b43a" />
        </g>
      </svg>
    </div>
  );
}
