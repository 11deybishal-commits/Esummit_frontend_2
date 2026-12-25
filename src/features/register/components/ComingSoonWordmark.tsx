"use client";

import { useEffect, useState, type CSSProperties } from "react";
import styles from "./ComingSoonWordmark.module.css";

type ComingSoonLetterKey =
  | "DATUM"
  | "C"
  | "O1"
  | "M"
  | "I"
  | "N1"
  | "G"
  | "S"
  | "O2"
  | "O3"
  | "N2";

export function ComingSoonWordmark() {
  const [hovered, setHovered] = useState<ComingSoonLetterKey | null>(null);
  const [tapped, setTapped] = useState<ComingSoonLetterKey | null>(null);

  useEffect(() => {
    if (!tapped) return;
    const timer = setTimeout(() => setTapped(null), 1600);
    return () => clearTimeout(timer);
  }, [tapped]);

  const active = hovered ?? tapped;

  function letterProps(key: ComingSoonLetterKey, delay: string) {
    const isActive = active === key;
    return {
      className: styles.letter,
      "data-active": isActive ? "true" : undefined,
      style: { "--letter-delay": delay } as CSSProperties,
      filter: isActive ? "url(#coming-soon-gold-glow)" : "url(#coming-soon-cast-shadow)",
      onPointerEnter: () => setHovered(key),
      onPointerLeave: () => setHovered((prev) => (prev === key ? null : prev)),
      onClick: () => setTapped(key),
    };
  }

  return (
    <div className={styles.wrap}>
      <svg
        className={styles.svg}
        viewBox="0 0 920 416"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <filter id="coming-soon-cast-shadow" x="-12%" y="-16%" width="130%" height="145%">
            <feDropShadow dx="5" dy="8" stdDeviation="2.5" floodColor="#000000" floodOpacity="0.54" />
          </filter>
          <filter id="coming-soon-gold-glow" x="-18%" y="-22%" width="140%" height="155%">
            <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#f4b43a" floodOpacity="0.82" />
            <feDropShadow dx="6" dy="9" stdDeviation="2.5" floodColor="#000000" floodOpacity="0.55" />
          </filter>
        </defs>

        {/* ================= TOP BLUEPRINT DATUM RAIL ================= */}
        <g {...letterProps("DATUM", "0.02s")}>
          <rect x="24" y="6" width="872" height="32" fill="transparent" />
          <line x1="28" y1="22" x2="386" y2="22" stroke="#746b5d" strokeWidth="2.5" />
          <line x1="534" y1="22" x2="892" y2="22" stroke="#746b5d" strokeWidth="2.5" />
          <rect x="28" y="17" width="10" height="10" fill="#f4b43a" stroke="#1b1d1e" strokeWidth="1.8" />
          <rect x="882" y="17" width="10" height="10" fill="#f4b43a" stroke="#1b1d1e" strokeWidth="1.8" />
          <circle cx="386" cy="22" r="4" fill="#f4b43a" stroke="#1b1d1e" strokeWidth="1.6" />
          <circle cx="534" cy="22" r="4" fill="#f4b43a" stroke="#1b1d1e" strokeWidth="1.6" />

          {/* Center Blueprint Plate */}
          <rect x="404" y="11" width="112" height="22" fill="#15171a" stroke="#746b5d" strokeWidth="1.8" />
          <rect x="411" y="18" width="8" height="8" fill="#ff5a00" />
          <rect x="427" y="19" width="66" height="6" fill="#ffffff" />
          <rect x="501" y="18" width="8" height="8" fill="#f4b43a" />
        </g>

        {/* ================= ROW 1: C O M I N G ================= */}

        {/* C : 3D Architectural Block + Corner Brackets */}
        <g {...letterProps("C", "0.04s")}>
          <rect x="75" y="42" width="128" height="166" fill="transparent" />
          <polygon
            points="75,45 83,52 83,200 75,192"
            fill="#e7e6e1"
            stroke="#1b1d1e"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <polygon
            points="75,45 187,45 195,52 83,52"
            fill="#ffffff"
            stroke="#1b1d1e"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M 83 52 H 195 V 88 H 125 V 164 H 195 V 200 H 83 Z"
            fill="#ffffff"
            stroke="#1b1d1e"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <rect x="89" y="58" width="7" height="7" fill="#ff5a00" />
          <g className={styles.accentBrackets}>
            <path d="M 77 70 V 46 H 101" fill="none" stroke="#f4b43a" strokeWidth="3.2" />
            <path d="M 201 182 V 206 H 177" fill="none" stroke="#f4b43a" strokeWidth="3.2" />
          </g>
        </g>

        {/* O1 : Mechanical Gear Wheel */}
        <g {...letterProps("O1", "0.06s")}>
          <rect x="206" y="40" width="134" height="172" fill="transparent" />
          <g className={styles.gearSpin}>
            <rect x="259" y="42" width="28" height="16" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2" />
            <rect x="259" y="194" width="28" height="16" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2" />
            <rect x="207" y="112" width="16" height="28" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2" />
            <rect x="323" y="112" width="16" height="28" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2" />
            <rect
              x="220"
              y="58"
              width="22"
              height="22"
              transform="rotate(-45 231 69)"
              fill="#ffffff"
              stroke="#1b1d1e"
              strokeWidth="2"
            />
            <rect
              x="304"
              y="58"
              width="22"
              height="22"
              transform="rotate(45 315 69)"
              fill="#ffffff"
              stroke="#1b1d1e"
              strokeWidth="2"
            />
            <rect
              x="220"
              y="172"
              width="22"
              height="22"
              transform="rotate(45 231 183)"
              fill="#ffffff"
              stroke="#1b1d1e"
              strokeWidth="2"
            />
            <rect
              x="304"
              y="172"
              width="22"
              height="22"
              transform="rotate(-45 315 183)"
              fill="#ffffff"
              stroke="#1b1d1e"
              strokeWidth="2"
            />
            <rect
              x="217"
              y="54"
              width="112"
              height="144"
              rx="18"
              fill="#ffffff"
              stroke="#1b1d1e"
              strokeWidth="2.2"
            />
            <circle cx="273" cy="126" r="27" fill="#1b1d1e" />
            <circle cx="273" cy="126" r="37" fill="none" stroke="#1b1d1e" strokeWidth="3" />
            <circle cx="273" cy="126" r="7" fill="#f4b43a" />
          </g>
        </g>

        {/* M : Twin-Arch Gantry Block + Signal Beacon */}
        <g {...letterProps("M", "0.08s")}>
          <rect x="345" y="38" width="148" height="170" fill="transparent" />
          <polygon
            points="343,45 351,52 351,200 343,192"
            fill="#e7e6e1"
            stroke="#1b1d1e"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M 351 52 H 391 L 419 124 L 447 52 H 487 V 200 H 449 V 114 L 429 166 H 409 L 389 114 V 200 H 351 Z"
            fill="#ffffff"
            stroke="#1b1d1e"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Center Blueprint Bolt */}
          <circle cx="419" cy="145" r="5" fill="#1b1d1e" />
          <circle cx="419" cy="145" r="2.2" fill="#f4b43a" />
          {/* Rooftop Mast Beacon */}
          <rect x="362" y="42" width="18" height="10" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.8" />
          <circle cx="371" cy="42" r="3.4" fill="#ff5a00" stroke="#1b1d1e" strokeWidth="1.5" />
        </g>

        {/* I : Floating Cap & Steel Pillar */}
        <g {...letterProps("I", "0.10s")}>
          <rect x="502" y="42" width="66" height="166" fill="transparent" />
          <rect x="509" y="52" width="52" height="36" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2.2" />
          <rect x="515" y="58" width="8" height="8" fill="#f4b43a" />
          <rect x="509" y="102" width="52" height="98" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2.2" />
          <line x1="521" y1="112" x2="521" y2="190" stroke="#1b1d1e" strokeWidth="2" />
          <line x1="535" y1="112" x2="535" y2="190" stroke="#1b1d1e" strokeWidth="2" />
          <line x1="549" y1="112" x2="549" y2="190" stroke="#1b1d1e" strokeWidth="2" />
        </g>

        {/* N1 : 3D Truss Diagonal Brace */}
        <g {...letterProps("N1", "0.12s")}>
          <rect x="574" y="42" width="130" height="166" fill="transparent" />
          <polygon
            points="575,45 583,52 583,200 575,192"
            fill="#e7e6e1"
            stroke="#1b1d1e"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M 583 52 H 619 L 663 136 V 52 H 699 V 200 H 663 L 619 116 V 200 H 583 Z"
            fill="#ffffff"
            stroke="#1b1d1e"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M 589 144 L 613 168 M 613 144 L 589 168" stroke="#1b1d1e" strokeWidth="2" />
          <circle cx="681" cy="70" r="3.5" fill="#1b1d1e" />
        </g>

        {/* G : Filing Cabinet Drawer Unit */}
        <g {...letterProps("G", "0.14s")}>
          <rect x="716" y="42" width="128" height="166" fill="transparent" />
          <path
            d="M 721 52 H 837 V 88 H 763 V 164 H 799 V 140 H 781 V 108 H 837 V 200 H 721 Z"
            fill="#ffffff"
            stroke="#1b1d1e"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <rect x="763" y="88" width="66" height="22" fill="#15171a" opacity="0.95" />
          <g className={styles.drawerSlide}>
            <polygon points="770,101 775,88 782,88 777,101" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.4" />
            <polygon points="782,101 787,87 794,87 789,101" fill="#f4b43a" stroke="#1b1d1e" strokeWidth="1.4" />
            <polygon points="794,101 799,88 806,88 801,101" fill="#ff5a00" stroke="#1b1d1e" strokeWidth="1.4" />
            <rect x="767" y="99" width="64" height="10" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.8" />
            <rect x="819" y="102" width="7" height="4" rx="1" fill="#1b1d1e" />
          </g>
        </g>

        {/* ================= ROW 2: S O O N ================= */}

        {/* S : Solid Block + Industrial Rack Shelves */}
        <g {...letterProps("S", "0.16s")}>
          <rect x="179" y="230" width="130" height="166" fill="transparent" />
          <path
            d="M 185 236 H 303 V 274 H 229 V 300 H 303 V 388 H 185 V 350 H 259 V 324 H 185 Z"
            fill="#ffffff"
            stroke="#1b1d1e"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Upper Rack Bay */}
          <rect x="229" y="274" width="74" height="26" fill="#15171a" opacity="0.95" />
          <polygon points="237,294 242,277 250,277 245,294" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.4" />
          <polygon points="249,294 254,276 262,276 257,294" fill="#f4b43a" stroke="#1b1d1e" strokeWidth="1.4" />
          <polygon points="261,294 266,277 274,277 269,294" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.4" />
          <polygon points="273,294 278,276 286,276 281,294" fill="#ff5a00" stroke="#1b1d1e" strokeWidth="1.4" />
          <polygon points="285,294 290,277 298,277 293,294" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.4" />
          <rect x="231" y="293" width="70" height="6" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.6" />

          {/* Lower Rack Bay */}
          <rect x="185" y="324" width="74" height="26" fill="#15171a" opacity="0.95" />
          <polygon points="193,344 198,327 206,327 201,344" fill="#ff5a00" stroke="#1b1d1e" strokeWidth="1.4" />
          <polygon points="205,344 210,326 218,326 213,344" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.4" />
          <polygon points="217,344 222,327 230,327 225,344" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.4" />
          <polygon points="229,344 234,326 242,326 237,344" fill="#f4b43a" stroke="#1b1d1e" strokeWidth="1.4" />
          <polygon points="241,344 246,327 254,327 249,344" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.4" />
          <rect x="187" y="343" width="70" height="6" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.6" />
        </g>

        {/* O2 : Pressure Gauge Dial */}
        <g {...letterProps("O2", "0.18s")}>
          <rect x="323" y="230" width="130" height="166" fill="transparent" />
          <rect
            x="329"
            y="236"
            width="118"
            height="152"
            rx="16"
            fill="#ffffff"
            stroke="#1b1d1e"
            strokeWidth="2.2"
          />
          <circle cx="388" cy="312" r="36" fill="#1b1d1e" />
          <circle cx="388" cy="312" r="27" fill="none" stroke="#ffffff" strokeWidth="2" strokeDasharray="4 6" />
          <g className={styles.needleFlick}>
            <line
              x1="388"
              y1="312"
              x2="408"
              y2="290"
              stroke="#f4b43a"
              strokeWidth="3.6"
              strokeLinecap="round"
            />
            <circle cx="388" cy="312" r="5.5" fill="#ffffff" />
          </g>
          <circle cx="344" cy="251" r="3.2" fill="#1b1d1e" />
          <circle cx="432" cy="251" r="3.2" fill="#1b1d1e" />
          <circle cx="344" cy="373" r="3.2" fill="#1b1d1e" />
          <circle cx="432" cy="373" r="3.2" fill="#1b1d1e" />
        </g>

        {/* O3 : 3D Shipping Container Block */}
        <g {...letterProps("O3", "0.20s")}>
          <rect x="465" y="226" width="132" height="170" fill="transparent" />
          <polygon
            points="465,229 473,236 473,388 465,380"
            fill="#e7e6e1"
            stroke="#1b1d1e"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <polygon
            points="465,229 583,229 591,236 473,236"
            fill="#ffffff"
            stroke="#1b1d1e"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M 473 236 H 591 V 388 H 473 Z M 513 276 V 348 H 551 V 276 Z"
            fill="#ffffff"
            fillRule="evenodd"
            stroke="#1b1d1e"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Container Ribs */}
          <line x1="487" y1="246" x2="487" y2="378" stroke="#1b1d1e" strokeWidth="1.8" />
          <line x1="500" y1="246" x2="500" y2="378" stroke="#1b1d1e" strokeWidth="1.8" />
          <line x1="564" y1="246" x2="564" y2="378" stroke="#1b1d1e" strokeWidth="1.8" />
          <line x1="577" y1="246" x2="577" y2="378" stroke="#1b1d1e" strokeWidth="1.8" />
          <rect x="479" y="242" width="7" height="7" fill="#f4b43a" />
          <rect x="578" y="375" width="7" height="7" fill="#ff5a00" />
        </g>

        {/* N2 : 3D Architectural Block + Corner Brackets */}
        <g {...letterProps("N2", "0.22s")}>
          <rect x="609" y="226" width="132" height="170" fill="transparent" />
          <polygon
            points="609,229 617,236 617,388 609,380"
            fill="#e7e6e1"
            stroke="#1b1d1e"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M 617 236 H 653 L 699 322 V 236 H 735 V 388 H 699 L 653 302 V 388 H 617 Z"
            fill="#ffffff"
            stroke="#1b1d1e"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="635" cy="368" r="3.4" fill="#1b1d1e" />
          <rect x="711" y="226" width="18" height="10" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.8" />
          <circle cx="720" cy="226" r="3.4" fill="#f4b43a" stroke="#1b1d1e" strokeWidth="1.5" />
          <g className={styles.accentBrackets}>
            <path d="M 611 254 V 230 H 635" fill="none" stroke="#f4b43a" strokeWidth="3.2" />
            <path d="M 741 370 V 394 H 717" fill="none" stroke="#f4b43a" strokeWidth="3.2" />
          </g>
        </g>
      </svg>
    </div>
  );
}
