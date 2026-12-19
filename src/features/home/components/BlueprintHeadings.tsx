"use client";

import { useState } from "react";
import styles from "./BlueprintHeadings.module.css";

function SvgFilters({ prefix }: { prefix: string }) {
  return (
    <defs>
      <filter id={`${prefix}-shadow`} x="-12%" y="-18%" width="130%" height="145%">
        <feDropShadow dx="5" dy="7" stdDeviation="2" floodColor="#000000" floodOpacity="0.48" />
      </filter>
      <filter id={`${prefix}-glow`} x="-18%" y="-22%" width="140%" height="155%">
        <feDropShadow dx="0" dy="0" stdDeviation="5.5" floodColor="#f4b43a" floodOpacity="0.82" />
        <feDropShadow dx="5" dy="7" stdDeviation="2.5" floodColor="#000000" floodOpacity="0.52" />
      </filter>
    </defs>
  );
}

export function GlanceHeadingWordmark() {
  const [activeKey, setActiveKey] = useState<string | null>(null);

  function blockProps(key: string) {
    const active = activeKey === key;
    return {
      className: styles.block,
      "data-active": active ? "true" : undefined,
      filter: active ? "url(#glance-glow)" : "url(#glance-shadow)",
      onPointerEnter: () => setActiveKey(key),
      onPointerLeave: () => setActiveKey((prev) => (prev === key ? null : prev)),
    };
  }

  return (
    <div className={styles.glanceWrap}>
      <svg
        className={styles.svg}
        viewBox="0 0 1288 156"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <SvgFilters prefix="glance" />

        {/* ============== EVERYTHING (x = 10..622, y = 26..128, 102px letter height) ============== */}
        {/* E — filing drawer unit */}
        <g {...blockProps("e1")}>
          <rect x="8" y="24" width="58" height="106" fill="transparent" />
          <path d="M 10 26 H 62 V 49 H 29 V 66 H 54 V 87 H 29 V 105 H 62 V 128 H 10 Z" fill="#ffffff" />
          <rect x="29" y="49" width="29" height="17" fill="#1b1d1e" />
          <rect x="29" y="87" width="29" height="18" fill="#1b1d1e" />
          <g className={styles.drawerTab}>
            <polygon points="33,57 37,49 43,49 39,57" fill="#f4b43a" stroke="#1b1d1e" strokeWidth="1.2" />
            <polygon points="44,57 48,49 54,49 50,57" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.2" />
            <rect x="31" y="56" width="32" height="9" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.5" />
            <rect x="57" y="59" width="4" height="3.5" fill="#1b1d1e" />
            <polygon points="33,96 37,88 43,88 39,96" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.2" />
            <polygon points="44,96 48,88 54,88 50,96" fill="#f4b43a" stroke="#1b1d1e" strokeWidth="1.2" />
            <rect x="31" y="95" width="32" height="9" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.5" />
            <rect x="57" y="98" width="4" height="3.5" fill="#1b1d1e" />
          </g>
        </g>

        {/* V */}
        <g {...blockProps("v1")}>
          <path d="M 70 26 H 91 L 101 94 L 111 26 H 132 L 113 128 H 89 Z" fill="#ffffff" />
        </g>

        {/* E */}
        <g {...blockProps("e2")}>
          <path d="M 140 26 H 190 V 49 H 160 V 66 H 184 V 87 H 160 V 105 H 190 V 128 H 140 Z" fill="#ffffff" />
        </g>

        {/* R — with blueprint bolt detail */}
        <g {...blockProps("r1")}>
          <path
            d="M 198 26 H 250 V 84 H 235 L 254 128 H 231 L 217 87 V 128 H 198 Z"
            fill="#ffffff"
          />
          <rect x="217" y="46" width="15" height="20" fill="#1b1d1e" />
          <circle cx="224.5" cy="56" r="3.5" fill="#f4b43a" />
        </g>

        {/* Y */}
        <g {...blockProps("y1")}>
          <path d="M 260 26 H 282 L 292 66 L 302 26 H 324 L 302 86 V 128 H 282 V 86 Z" fill="#ffffff" />
        </g>

        {/* T — crane mast silhouette */}
        <g {...blockProps("t1")}>
          <path d="M 330 26 H 386 V 49 H 368 V 128 H 348 V 49 H 330 Z" fill="#ffffff" />
          <path d="M 348 49 L 368 74 M 368 49 L 348 74 M 348 74 L 368 99 M 368 74 L 348 99" stroke="#1b1d1e" strokeWidth="1.6" />
        </g>

        {/* H — gantry frame */}
        <g {...blockProps("h1")}>
          <path d="M 394 26 H 414 V 66 H 432 V 26 H 452 V 128 H 432 V 88 H 414 V 128 H 394 Z" fill="#ffffff" />
          <path d="M 414 66 L 423 88 L 432 66" fill="none" stroke="#1b1d1e" strokeWidth="1.8" />
        </g>

        {/* I */}
        <g {...blockProps("i1")}>
          <rect x="462" y="26" width="22" height="17" fill="#ffffff" />
          <rect x="462" y="49" width="22" height="79" fill="#ffffff" />
        </g>

        {/* N */}
        <g {...blockProps("n1")}>
          <path d="M 494 26 H 514 L 534 84 V 26 H 553 V 128 H 533 L 513 70 V 128 H 494 Z" fill="#ffffff" />
        </g>

        {/* G — with container corner */}
        <g {...blockProps("g1")}>
          <path d="M 562 26 H 622 V 49 H 582 V 105 H 603 V 86 H 592 V 66 H 622 V 128 H 562 Z" fill="#ffffff" />
          <rect x="566" y="30" width="7" height="7" fill="#1b1d1e" />
        </g>

        {/* ============== AT A (x = 642..856, framed with blueprint accent bar) ============== */}
        <g {...blockProps("ata")}>
          {/* A */}
          <path d="M 650 26 H 698 L 706 128 H 686 L 684 104 H 664 L 662 128 H 642 Z" fill="#ffffff" />
          <polygon points="668,84 674,48 680,84" fill="#1b1d1e" />
          {/* T */}
          <path d="M 712 26 H 766 V 49 H 749 V 128 H 729 V 49 H 712 Z" fill="#ffffff" />
          {/* A */}
          <path d="M 800 26 H 848 L 856 128 H 836 L 834 104 H 814 L 812 128 H 792 Z" fill="#ffffff" />
          <polygon points="818,84 824,48 830,84" fill="#1b1d1e" />
          {/* Blueprint datum bar beneath AT A */}
          <rect x="644" y="137" width="210" height="5" fill="#f4b43a" opacity="0.88" />
        </g>

        {/* ============== GLANCE (x = 886..1276) ============== */}
        {/* G — crane arm sitting on top */}
        <g {...blockProps("g2")}>
          <rect x="886" y="4" width="76" height="32" fill="transparent" />
          <path d="M 888 26 H 948 V 49 H 908 V 105 H 929 V 86 H 918 V 66 H 948 V 128 H 888 Z" fill="#ffffff" />
          {/* Mini jib crane perched on top of G */}
          <rect x="900" y="8" width="52" height="11" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.6" />
          <path d="M 902 19 L 912 8 L 922 19 L 932 8 L 942 19 L 950 8" fill="none" stroke="#1b1d1e" strokeWidth="1.5" />
          <rect x="910" y="19" width="12" height="7" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.4" />
        </g>

        {/* L */}
        <g {...blockProps("l1")}>
          <path d="M 956 26 H 976 V 105 H 1006 V 128 H 956 Z" fill="#ffffff" />
        </g>

        {/* A */}
        <g {...blockProps("a3")}>
          <path d="M 1020 26 H 1068 L 1076 128 H 1056 L 1054 104 H 1034 L 1032 128 H 1012 Z" fill="#ffffff" />
          <polygon points="1038,84 1044,48 1050,84" fill="#1b1d1e" />
        </g>

        {/* N */}
        <g {...blockProps("n2")}>
          <path d="M 1084 26 H 1104 L 1126 84 V 26 H 1146 V 128 H 1126 L 1104 70 V 128 H 1084 Z" fill="#ffffff" />
        </g>

        {/* C */}
        <g {...blockProps("c1")}>
          <path d="M 1156 26 H 1212 V 49 H 1176 V 105 H 1212 V 128 H 1156 Z" fill="#ffffff" />
          <g className={styles.accentBrackets}>
            <path d="M 1152 40 V 22 H 1168" fill="none" stroke="#f4b43a" strokeWidth="2.5" />
          </g>
        </g>

        {/* E — filing drawer */}
        <g {...blockProps("e3")}>
          <rect x="1220" y="24" width="60" height="106" fill="transparent" />
          <path d="M 1222 26 H 1274 V 49 H 1241 V 66 H 1266 V 87 H 1241 V 105 H 1274 V 128 H 1222 Z" fill="#ffffff" />
          <rect x="1241" y="49" width="29" height="17" fill="#1b1d1e" />
          <rect x="1241" y="87" width="29" height="18" fill="#1b1d1e" />
          <g className={styles.drawerTab}>
            <rect x="1243" y="56" width="32" height="9" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.5" />
            <rect x="1269" y="59" width="4" height="3.5" fill="#f4b43a" />
            <rect x="1243" y="95" width="32" height="9" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.5" />
            <rect x="1269" y="98" width="4" height="3.5" fill="#1b1d1e" />
          </g>
        </g>
      </svg>
    </div>
  );
}

export function WorkshopsHeadingWordmark() {
  const [activeKey, setActiveKey] = useState<string | null>(null);

  function blockProps(key: string) {
    const active = activeKey === key;
    return {
      className: styles.block,
      "data-active": active ? "true" : undefined,
      filter: active ? "url(#workshops-glow)" : "url(#workshops-shadow)",
      onPointerEnter: () => setActiveKey(key),
      onPointerLeave: () => setActiveKey((prev) => (prev === key ? null : prev)),
    };
  }

  return (
    <div className={styles.workshopsWrap}>
      <svg
        className={styles.svg}
        viewBox="0 0 1130 188"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <SvgFilters prefix="workshops" />

        {/* ============== W : Architectural Block + Center Wrench Notch ============== */}
        <g {...blockProps("w")}>
          <rect x="12" y="20" width="144" height="152" fill="transparent" />
          <path
            d="M 16 26 H 50 L 62 122 L 74 68 H 98 L 110 122 L 122 26 H 156 L 134 166 H 98 L 86 116 L 74 166 H 38 Z"
            fill="#ffffff"
          />
          {/* Engraved wrench & bolt detail */}
          <rect x="81" y="74" width="10" height="34" rx="2" fill="#1b1d1e" />
          <circle cx="86" cy="76" r="7" fill="#1b1d1e" />
          <circle cx="86" cy="76" r="3" fill="#ffffff" />
          <circle cx="32" cy="40" r="3" fill="#1b1d1e" />
          <circle cx="140" cy="40" r="3" fill="#1b1d1e" />
        </g>

        {/* ============== O1 : Mechanical Gear Wheel ============== */}
        <g {...blockProps("o1")}>
          <rect x="162" y="16" width="118" height="160" fill="transparent" />
          <g className={styles.gearSpin}>
            {/* Gear teeth around chunky square-ring O */}
            <rect x="206" y="18" width="28" height="16" fill="#ffffff" />
            <rect x="206" y="158" width="28" height="16" fill="#ffffff" />
            <rect x="164" y="82" width="16" height="28" fill="#ffffff" />
            <rect x="260" y="82" width="16" height="28" fill="#ffffff" />
            <rect x="172" y="34" width="22" height="22" transform="rotate(-45 183 45)" fill="#ffffff" />
            <rect x="246" y="34" width="22" height="22" transform="rotate(45 257 45)" fill="#ffffff" />
            <rect x="172" y="136" width="22" height="22" transform="rotate(45 183 147)" fill="#ffffff" />
            <rect x="246" y="136" width="22" height="22" transform="rotate(-45 257 147)" fill="#ffffff" />
            <rect x="172" y="28" width="96" height="136" rx="16" fill="#ffffff" />
            <circle cx="220" cy="96" r="24" fill="#1b1d1e" />
            <circle cx="220" cy="96" r="34" fill="none" stroke="#1b1d1e" strokeWidth="3" />
          </g>
        </g>

        {/* ============== R : Block + Hex Nut Window ============== */}
        <g {...blockProps("r")}>
          <path
            d="M 288 26 H 388 V 104 H 358 L 392 166 H 350 L 322 108 V 166 H 288 Z"
            fill="#ffffff"
          />
          <rect x="322" y="54" width="34" height="28" fill="#1b1d1e" />
          <polygon points="339,58 349,63 349,73 339,78 329,73 329,63" fill="#ffffff" />
          <circle cx="339" cy="68" r="3.5" fill="#1b1d1e" />
        </g>

        {/* ============== K : Truss Lattice Arm ============== */}
        <g {...blockProps("k")}>
          <path
            d="M 406 26 H 442 V 82 L 480 26 H 516 L 472 95 L 518 166 H 478 L 442 108 V 166 H 406 Z"
            fill="#ffffff"
          />
          <path
            d="M 412 42 L 436 66 M 436 42 L 412 66 M 412 118 L 436 142 M 436 118 L 412 142"
            stroke="#1b1d1e"
            strokeWidth="2.4"
          />
        </g>

        {/* ============== S1 : Architectural Block S ============== */}
        <g {...blockProps("s1")}>
          <path
            d="M 528 26 H 626 V 58 H 564 V 80 H 630 V 166 H 528 V 134 H 594 V 112 H 528 Z"
            fill="#ffffff"
          />
          <g className={styles.accentBrackets}>
            <path d="M 522 42 V 20 H 544" fill="none" stroke="#f4b43a" strokeWidth="3" />
            <path d="M 636 150 V 172 H 614" fill="none" stroke="#f4b43a" strokeWidth="3" />
          </g>
        </g>

        {/* ============== H : Gantry Crane + Mini Hoisted Crate ============== */}
        <g {...blockProps("h")}>
          <rect x="642" y="24" width="114" height="146" fill="transparent" />
          <rect x="644" y="26" width="34" height="140" fill="#ffffff" />
          <rect x="720" y="26" width="34" height="140" fill="#ffffff" />
          {/* Gantry crossbeam */}
          <rect x="676" y="72" width="46" height="22" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2.2" />
          <path d="M 678 94 L 689 72 L 700 94 L 711 72 L 720 94" fill="none" stroke="#1b1d1e" strokeWidth="2" />
          {/* Mini hook + cargo cube hanging in H arch */}
          <line x1="699" y1="94" x2="699" y2="112" stroke="#ffffff" strokeWidth="2.6" />
          <rect x="687" y="114" width="24" height="26" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2" />
          <line x1="693" y1="116" x2="693" y2="138" stroke="#1b1d1e" strokeWidth="1.6" />
          <line x1="699" y1="116" x2="699" y2="138" stroke="#1b1d1e" strokeWidth="1.6" />
          <line x1="705" y1="116" x2="705" y2="138" stroke="#1b1d1e" strokeWidth="1.6" />
        </g>

        {/* ============== O2 : Pressure Gauge Dial ============== */}
        <g {...blockProps("o2")}>
          <rect x="766" y="24" width="108" height="144" fill="transparent" />
          <rect x="768" y="26" width="104" height="140" rx="14" fill="#ffffff" />
          <circle cx="820" cy="96" r="32" fill="#1b1d1e" />
          <circle cx="820" cy="96" r="24" fill="none" stroke="#ffffff" strokeWidth="2" strokeDasharray="4 6" />
          <g className={styles.needleFlick}>
            <line x1="820" y1="96" x2="838" y2="76" stroke="#f4b43a" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="820" cy="96" r="5" fill="#ffffff" />
          </g>
          <circle cx="782" cy="40" r="3" fill="#1b1d1e" />
          <circle cx="858" cy="40" r="3" fill="#1b1d1e" />
          <circle cx="782" cy="152" r="3" fill="#1b1d1e" />
          <circle cx="858" cy="152" r="3" fill="#1b1d1e" />
        </g>

        {/* ============== P : 3D Shipping Container Head ============== */}
        <g {...blockProps("p")}>
          <rect x="886" y="20" width="112" height="150" fill="transparent" />
          {/* Left vertical steel post */}
          <rect x="888" y="26" width="36" height="140" fill="#ffffff" />
          {/* Upper container body forming P's loop */}
          <polygon points="922,26 936,18 998,18 986,26" fill="#e7e6e1" stroke="#1b1d1e" strokeWidth="2" />
          <rect x="922" y="26" width="68" height="84" fill="#ffffff" stroke="#1b1d1e" strokeWidth="2.4" />
          <line x1="934" y1="34" x2="934" y2="102" stroke="#1b1d1e" strokeWidth="2.2" />
          <line x1="946" y1="34" x2="946" y2="102" stroke="#1b1d1e" strokeWidth="2" />
          <line x1="958" y1="34" x2="958" y2="102" stroke="#1b1d1e" strokeWidth="2.2" />
          <line x1="970" y1="34" x2="970" y2="102" stroke="#1b1d1e" strokeWidth="2" />
          <line x1="980" y1="34" x2="980" y2="102" stroke="#1b1d1e" strokeWidth="2.2" />
          <rect x="922" y="26" width="68" height="9" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.8" />
          <rect x="922" y="101" width="68" height="9" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.8" />
        </g>

        {/* ============== S2 : Filing Cabinet / Toolbox Drawers ============== */}
        <g {...blockProps("s2")}>
          <rect x="1008" y="24" width="114" height="146" fill="transparent" />
          <path
            d="M 1010 26 H 1110 V 58 H 1046 V 80 H 1114 V 166 H 1010 V 134 H 1078 V 112 H 1010 Z"
            fill="#ffffff"
          />
          <rect x="1046" y="58" width="56" height="22" fill="#1b1d1e" />
          <rect x="1014" y="112" width="64" height="22" fill="#1b1d1e" />
          <g className={styles.drawerTab}>
            <polygon points="1052,66 1057,58 1064,58 1059,66" fill="#f4b43a" stroke="#1b1d1e" strokeWidth="1.4" />
            <polygon points="1066,66 1071,58 1078,58 1073,66" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.4" />
            <rect x="1050" y="65" width="58" height="11" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.8" />
            <rect x="1096" y="68" width="7" height="4" fill="#1b1d1e" />

            <polygon points="1020,120 1025,112 1032,112 1027,120" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.4" />
            <polygon points="1034,120 1039,112 1046,112 1041,120" fill="#f4b43a" stroke="#1b1d1e" strokeWidth="1.4" />
            <rect x="1018" y="119" width="58" height="11" fill="#ffffff" stroke="#1b1d1e" strokeWidth="1.8" />
            <rect x="1064" y="122" width="7" height="4" fill="#1b1d1e" />
          </g>
        </g>
      </svg>
    </div>
  );
}
