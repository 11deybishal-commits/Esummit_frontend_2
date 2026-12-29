export function HighwayCarSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 184" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="headlight-cone-ow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.78" />
          <stop offset="55%" stopColor="#ffb27d" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#ff5a1f" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="car-body-ow" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#c92b00" />
          <stop offset="22%" stopColor="#f14500" />
          <stop offset="50%" stopColor="#ff6424" />
          <stop offset="78%" stopColor="#f14500" />
          <stop offset="100%" stopColor="#b32400" />
        </linearGradient>
        <linearGradient id="windshield-ow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#080c18" />
          <stop offset="100%" stopColor="#1b2944" />
        </linearGradient>
      </defs>

      {/* Headlight beams projecting forward (downward along scroll direction) */}
      <polygon points="24,116 6,182 40,182" fill="url(#headlight-cone-ow)" />
      <polygon points="72,116 56,182 90,182" fill="url(#headlight-cone-ow)" />

      {/* Ground contact shadow */}
      <rect x="19" y="16" width="58" height="106" rx="18" fill="rgba(2,4,12,0.78)" />

      {/* Wheels */}
      <rect x="17" y="28" width="8" height="20" rx="3" fill="#0b0d14" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="0.9" />
      <rect x="71" y="28" width="8" height="20" rx="3" fill="#0b0d14" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="0.9" />
      <rect x="17" y="88" width="8" height="20" rx="3" fill="#0b0d14" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="0.9" />
      <rect x="71" y="88" width="8" height="20" rx="3" fill="#0b0d14" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="0.9" />

      {/* Main racing coupe chassis (orange-red & white) */}
      <path
        d="M 27 16 Q 48 11 69 16 L 73 34 L 74 96 Q 73 116 64 120 Q 48 124 32 120 Q 23 116 22 96 L 23 34 Z"
        fill="url(#car-body-ow)"
        stroke="#ffffff"
        strokeWidth="1.6"
      />

      {/* Side mirrors */}
      <path d="M 22 72 L 15 70 L 16 76 L 22 76 Z" fill="#ffffff" stroke="#c92b00" strokeWidth="0.9" />
      <path d="M 74 72 L 81 70 L 80 76 L 74 76 Z" fill="#ffffff" stroke="#c92b00" strokeWidth="0.9" />

      {/* Dual crisp white racing stripes */}
      <rect x="41.5" y="16" width="4.6" height="104" fill="#ffffff" opacity="0.96" />
      <rect x="49.9" y="16" width="4.6" height="104" fill="#ffffff" opacity="0.96" />

      {/* Rear wing / spoiler */}
      <rect x="24" y="15" width="48" height="7" rx="2.5" fill="#141824" stroke="#ffffff" strokeWidth="1.1" />

      {/* Cabin glass */}
      <path
        d="M 32 34 L 64 34 L 61 48 L 35 48 Z"
        fill="url(#windshield-ow)"
        stroke="#0a0e1a"
        strokeWidth="1.2"
      />
      <rect x="33" y="49" width="30" height="24" rx="5" fill="#161b28" stroke="#0a0e1a" strokeWidth="1.2" />
      <rect x="41.5" y="49" width="4.6" height="24" fill="#ffffff" opacity="0.92" />
      <rect x="49.9" y="49" width="4.6" height="24" fill="#ffffff" opacity="0.92" />
      <path
        d="M 31 74 L 65 74 L 61 92 Q 48 95 35 92 Z"
        fill="url(#windshield-ow)"
        stroke="#0a0e1a"
        strokeWidth="1.2"
      />

      {/* Hood vents */}
      <line x1="34" y1="100" x2="38" y2="108" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="62" y1="100" x2="58" y2="108" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="1.8" strokeLinecap="round" />

      {/* Front headlights & rear taillights */}
      <ellipse cx="30" cy="116" rx="4.5" ry="2.2" fill="#ffffff" />
      <ellipse cx="66" cy="116" rx="4.5" ry="2.2" fill="#ffffff" />
      <rect x="27" y="18" width="10" height="2.6" rx="1" fill="#ff2a1a" />
      <rect x="59" y="18" width="10" height="2.6" rx="1" fill="#ff2a1a" />
    </svg>
  );
}
