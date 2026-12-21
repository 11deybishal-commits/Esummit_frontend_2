"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./AirPressureStation.module.css";

interface PressureStage {
  psi: number;
  angle: number;
  label: string;
  tone: "low" | "nominal" | "high" | "max";
}

const PRESSURE_STAGES: PressureStage[] = [
  { psi: 34, angle: -48, label: "STANDBY", tone: "low" },
  { psi: 64, angle: 6, label: "NOMINAL", tone: "nominal" },
  { psi: 92, angle: 54, label: "BOOST", tone: "high" },
  { psi: 116, angle: 92, label: "MAX PSI", tone: "max" },
  { psi: 28, angle: -60, label: "PURGED", tone: "low" },
];

function playAirBurstSound(intensity: number) {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const duration = 0.24 + intensity * 0.08;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      const env = Math.pow(1 - i / bufferSize, 1.8);
      data[i] = (Math.random() * 2 - 1) * env;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1900 + intensity * 700, ctx.currentTime);
    filter.Q.setValueAtTime(1.1, ctx.currentTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.075, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start();
    noise.onended = () => {
      void ctx.close().catch(() => {});
    };
  } catch {
    // Ignore audio errors if blocked by browser autoplay policy.
  }
}

interface AirPressureStationProps {
  dimmed?: boolean;
}

export function AirPressureStation({ dimmed = false }: AirPressureStationProps) {
  const [stageIndex, setStageIndex] = useState(0);
  const [burstKey, setBurstKey] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const current = PRESSURE_STAGES[stageIndex];

  function handlePumpClick() {
    const nextIndex = (stageIndex + 1) % PRESSURE_STAGES.length;
    setStageIndex(nextIndex);
    setBurstKey((prev) => prev + 1);
    setIsAnimating(true);

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setIsAnimating(false);
    }, 780);

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      playAirBurstSound(nextIndex / (PRESSURE_STAGES.length - 1));
    }
  }

  return (
    <button
      type="button"
      onClick={handlePumpClick}
      className={styles.airStation}
      data-dimmed={dimmed}
      data-tone={current.tone}
      data-pumping={isAnimating}
      aria-label={`Air pressure gauge at ${current.psi} PSI (${current.label}). Click to pump air and change pressure range.`}
      title={`Click to blow air — ${current.psi} PSI (${current.label})`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 320 590"
        fill="none"
        className={styles.svg}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="air-plate" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#7e7669" />
            <stop offset=".32" stopColor="#292b2b" />
            <stop offset="1" stopColor="#141718" />
          </linearGradient>
          <linearGradient id="air-metal" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#ddd0b8" />
            <stop offset=".42" stopColor="#756f62" />
            <stop offset=".75" stopColor="#c9b99b" />
            <stop offset="1" stopColor="#4b4944" />
          </linearGradient>
          <linearGradient id="air-hose" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#ed8136" />
            <stop offset=".5" stopColor="#9e3a19" />
            <stop offset="1" stopColor="#e09b47" />
          </linearGradient>
          <filter id="air-shadow" x="-40%" y="-40%" width="180%" height="190%">
            <feDropShadow dx="6" dy="14" stdDeviation="11" floodColor="#000" floodOpacity=".78" />
          </filter>
        </defs>

        <g filter="url(#air-shadow)">
          {/* Backplate & Nameplate */}
          <rect
            x="89"
            y="20"
            width="142"
            height="112"
            rx="10"
            fill="url(#air-plate)"
            stroke="#a69a82"
            strokeWidth="3"
          />
          <rect
            x="101"
            y="31"
            width="118"
            height="37"
            rx="3"
            fill="#c49543"
            stroke="#221c15"
            strokeWidth="2"
          />
          <text
            x="160"
            y="56"
            textAnchor="middle"
            fill="#171613"
            fontFamily="Arial,sans-serif"
            fontSize="19"
            fontWeight="900"
            letterSpacing="4"
          >
            AIR
          </text>

          {/* Live PSI Digital/Stencil Window */}
          <rect x="115" y="73" width="90" height="16" rx="2.5" fill="#101314" stroke="#534d42" strokeWidth="1.4" />
          <text
            x="160"
            y="84.5"
            textAnchor="middle"
            className={styles.psiReadout}
            fontFamily="monospace"
            fontSize="10"
            fontWeight="700"
            letterSpacing="1"
          >
            {current.psi} PSI
          </text>

          {/* Corner Rivets & Status LED */}
          <circle cx="106" cy="110" r="5" fill="#c9bca5" stroke="#1c201e" strokeWidth="2" />
          <circle cx="214" cy="110" r="5" fill="#c9bca5" stroke="#1c201e" strokeWidth="2" />
          <circle cx="216" cy="40" r="3.2" className={styles.statusLed} />

          {/* Gauge Housing */}
          <circle cx="160" cy="143" r="53" fill="url(#air-metal)" stroke="#282b2b" strokeWidth="4" />
          <circle cx="160" cy="143" r="42" fill="#e0d8c6" stroke="#333330" strokeWidth="3" />
          <circle cx="160" cy="143" r="35" fill="#b8b19f" />

          {/* Colored Range Arcs */}
          <path
            d="M 124.5 149 A 36 36 0 0 1 163 107"
            stroke="#2b7a6f"
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity="0.78"
          />
          <path
            d="M 166 107.5 A 36 36 0 0 1 189 122"
            stroke="#d98a1c"
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity="0.88"
          />
          <path
            d="M 191 125 A 36 36 0 0 1 195.5 149"
            stroke="#c93018"
            strokeWidth="3.6"
            strokeLinecap="round"
            opacity="0.92"
          />

          {/* Dial Tick Marks */}
          <path
            d="M126 149h7M132 125l6 4M149 111l2 7M171 111l-2 7M188 125l-6 4M194 149h-7"
            stroke="#313330"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Animated Needle */}
          <g
            className={styles.needleGroup}
            style={{ transform: `rotate(${current.angle}deg)` }}
          >
            <g className={styles.needleJitter}>
              <line
                x1="160"
                y1="151"
                x2="160"
                y2="112"
                stroke="#a93220"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </g>
          </g>

          <circle cx="160" cy="143" r="5.5" fill="#252727" stroke="#ddd0b8" strokeWidth="1.2" />
          <text
            x="160"
            y="171"
            textAnchor="middle"
            fill="#3f403a"
            fontFamily="Arial,sans-serif"
            fontSize="8"
            fontWeight="900"
            letterSpacing="1"
          >
            PRESSURE
          </text>

          {/* Valve Collar */}
          <path d="M145 194h30v24h-30z" fill="url(#air-metal)" stroke="#292b29" strokeWidth="3" />

          {/* Coiled Hose + Nozzle */}
          <g className={styles.hoseGroup}>
            <path
              d="M160 218v17c-111 4-116 58-16 70 107 13 115 57 5 71-110 14-111 59-3 70 100 11 95 58 1 66"
              stroke="#171717"
              strokeWidth="23"
              strokeLinecap="round"
            />
            <path
              d="M160 218v17c-111 4-116 58-16 70 107 13 115 57 5 71-110 14-111 59-3 70 100 11 95 58 1 66"
              stroke="url(#air-hose)"
              strokeWidth="15"
              strokeLinecap="round"
            />
            <path
              d="M160 224v12c-101 5-106 55-16 66 99 12 107 54 5 68-101 14-102 55-3 65 92 10 87 53 1 62"
              stroke="#f7b969"
              strokeWidth="2"
              strokeLinecap="round"
              opacity=".58"
            />

            <g className={styles.nozzleGroup}>
              <path
                d="M147 505l-18 16 11 18 22-15z"
                fill="url(#air-metal)"
                stroke="#2b2b29"
                strokeWidth="3"
              />
              <path
                d="M134 534l-30 22 6 10 36-18z"
                fill="#9a9080"
                stroke="#272827"
                strokeWidth="3"
              />
              <path
                d="M101 555l-16 10 4 10 23-9z"
                fill="#c5b699"
                stroke="#282927"
                strokeWidth="2"
              />
            </g>
          </g>

          {/* Air Blow Burst Particles from Nozzle Tip (84, 570) */}
          {burstKey > 0 && (
            <g key={burstKey} className={styles.airBurst}>
              <path
                d="M 80 568 Q 52 578 24 584"
                stroke="#e8f6ff"
                strokeWidth="3.5"
                strokeLinecap="round"
                className={styles.airStream1}
              />
              <path
                d="M 82 573 Q 56 590 30 604"
                stroke="#ffffff"
                strokeWidth="2.8"
                strokeLinecap="round"
                className={styles.airStream2}
              />
              <path
                d="M 78 564 Q 44 565 14 564"
                stroke="#cfe8f7"
                strokeWidth="2.6"
                strokeLinecap="round"
                className={styles.airStream3}
              />
              <circle cx="52" cy="582" r="8" fill="#e8f6ff" className={styles.airPuff1} />
              <circle cx="34" cy="592" r="11" fill="#ffffff" className={styles.airPuff2} />
              <circle cx="18" cy="574" r="13" fill="#cfe8f7" className={styles.airPuff3} />
            </g>
          )}
        </g>
      </svg>
    </button>
  );
}
