export function PowerWashCleanArt() {
  return (
    <svg
      viewBox="0 0 400 240"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="pw2-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="50%" stopColor="#074a7a" />
          <stop offset="100%" stopColor="#04192b" />
        </linearGradient>
        <linearGradient id="pw2-dirty" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7a6d52" />
          <stop offset="55%" stopColor="#4f4632" />
          <stop offset="100%" stopColor="#2b2519" />
        </linearGradient>
        <linearGradient id="pw2-clean" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f0f9ff" />
          <stop offset="48%" stopColor="#bae6fd" />
          <stop offset="100%" stopColor="#0ea5e9" />
        </linearGradient>
        <linearGradient id="pw2-jet" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
          <stop offset="38%" stopColor="#bae6fd" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.06" />
        </linearGradient>
        <linearGradient id="pw2-steel" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="28%" stopColor="#f8fafc" />
          <stop offset="55%" stopColor="#94a3b8" />
          <stop offset="85%" stopColor="#334155" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id="pw2-brass" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="32%" stopColor="#f59e0b" />
          <stop offset="72%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
        <radialGradient id="pw2-bubble" cx="32%" cy="26%" r="70%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#e0f2fe" stopOpacity="0.32" />
          <stop offset="78%" stopColor="#f472b6" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.78" />
        </radialGradient>
        <radialGradient id="pw2-vig" cx="50%" cy="50%" r="70%">
          <stop offset="58%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#021120" stopOpacity="0.58" />
        </radialGradient>

        <filter id="pw2-stone-dirty" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.45" numOctaves="3" seed="17" result="s" />
          <feColorMatrix type="matrix" values="0.35 0 0 0 0  0 0.3 0 0 0  0 0 0.14 0 0  0 0 0 0.42 0" in="s" result="ts" />
          <feComposite in="ts" in2="SourceGraphic" operator="atop" />
        </filter>
        <filter id="pw2-stone-clean" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.32" numOctaves="2" seed="17" result="s" />
          <feColorMatrix type="matrix" values="0.8 0 0 0 0  0 0.9 0 0 0  0 0 1 0 0  0 0 0 0.14 0" in="s" result="ts" />
          <feComposite in="ts" in2="SourceGraphic" operator="atop" />
        </filter>
        <filter id="pw2-mist" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <filter id="pw2-shadow" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="9" stdDeviation="7" floodColor="#03162b" floodOpacity="0.62" />
        </filter>
      </defs>

      <rect width="400" height="240" fill="url(#pw2-bg)" />

      {/* Half-dirty Textured Stone Patio */}
      <polygon points="0,124 196,60 184,240 0,240" fill="url(#pw2-dirty)" filter="url(#pw2-stone-dirty)" />
      <g stroke="#1c1810" strokeWidth="2.8" opacity="0.65">
        <line x1="0" y1="168" x2="190" y2="112" />
        <line x1="0" y1="214" x2="188" y2="162" />
        <line x1="66" y1="104" x2="44" y2="240" />
        <line x1="134" y1="82" x2="118" y2="240" />
      </g>
      <g opacity="0.58" filter="url(#pw2-mist)">
        <ellipse cx="44" cy="186" rx="28" ry="13" fill="#365314" />
        <ellipse cx="116" cy="152" rx="34" ry="16" fill="#422006" />
        <ellipse cx="86" cy="212" rx="36" ry="13" fill="#3f6212" />
      </g>

      {/* Half-gleaming Wet Stone Patio */}
      <polygon points="196,60 400,24 400,240 184,240" fill="url(#pw2-clean)" filter="url(#pw2-stone-clean)" />
      <g stroke="#ffffff" strokeWidth="2.6" opacity="0.82">
        <line x1="190" y1="112" x2="400" y2="82" />
        <line x1="188" y1="162" x2="400" y2="142" />
        <line x1="186" y1="214" x2="400" y2="202" />
        <line x1="260" y1="49" x2="264" y2="240" />
        <line x1="336" y1="36" x2="346" y2="240" />
      </g>
      {/* Wet glossy reflections */}
      <polygon points="236,54 288,45 250,240 198,240" fill="#ffffff" opacity="0.34" />
      <polygon points="322,38 358,32 336,240 302,240" fill="#ffffff" opacity="0.22" />
      <line x1="196" y1="60" x2="184" y2="240" stroke="#ffffff" strokeWidth="4" opacity="0.92" />

      {/* Pressurized Water Mist Halo */}
      <ellipse cx="196" cy="160" rx="68" ry="34" fill="#e0f2fe" opacity="0.58" filter="url(#pw2-mist)" transform="rotate(-14 196 160)" />

      {/* High-pressure Spray Fan Jet */}
      <polygon points="122,74 246,146 166,190" fill="url(#pw2-jet)" />
      <g stroke="#ffffff" strokeLinecap="round">
        <line x1="122" y1="74" x2="224" y2="154" strokeWidth="2.8" opacity="0.95" />
        <line x1="122" y1="74" x2="198" y2="170" strokeWidth="2.2" opacity="0.82" />
        <line x1="122" y1="74" x2="232" y2="134" strokeWidth="2" opacity="0.78" />
        <line x1="122" y1="74" x2="180" y2="178" strokeWidth="1.5" opacity="0.65" />
      </g>

      {/* Forged Steel & Brass Nozzle Wand */}
      <g transform="translate(86 50) rotate(32)" filter="url(#pw2-shadow)">
        <rect x="-90" y="-13" width="46" height="26" rx="6" fill="#0f172a" />
        <rect x="-44" y="-8" width="68" height="16" rx="3" fill="url(#pw2-steel)" />
        {/* Brass quick-connect coupler */}
        <rect x="20" y="-11" width="15" height="22" rx="3" fill="url(#pw2-brass)" />
        <line x1="25" y1="-11" x2="25" y2="11" stroke="#451a03" strokeWidth="1.5" opacity="0.55" />
        <polygon points="35,-8.5 48,-5 48,5 35,8.5" fill="url(#pw2-brass)" />
        {/* Sharp metal rim reflection */}
        <line x1="-40" y1="-4.5" x2="18" y2="-4.5" stroke="#ffffff" strokeWidth="2" opacity="0.82" />
      </g>

      {/* Glassy Foam Bubbles with Iridescent Rim & Specular Dots */}
      <g filter="url(#pw2-shadow)">
        {[
          [198, 152, 21],
          [226, 168, 14],
          [172, 180, 15],
          [238, 134, 11],
          [150, 146, 9],
          [260, 154, 8],
          [184, 126, 7],
          [214, 192, 10],
          [274, 136, 5.5],
        ].map(([cx, cy, r], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r={r} fill="url(#pw2-bubble)" stroke="#ffffff" strokeWidth="0.9" strokeOpacity="0.65" />
            <ellipse
              cx={cx - r * 0.32}
              cy={cy - r * 0.34}
              rx={r * 0.28}
              ry={r * 0.16}
              fill="#ffffff"
              opacity="0.92"
              transform={`rotate(-28 ${cx - r * 0.32} ${cy - r * 0.34})`}
            />
          </g>
        ))}
      </g>

      {/* Clean Surface Glints */}
      <g fill="#ffffff">
        <path d="M294 92 L298 105 L311 109 L298 113 L294 126 L290 113 L277 109 L290 105 Z" />
        <path d="M350 156 L353 166 L363 169 L353 172 L350 182 L347 172 L337 169 L347 166 Z" opacity="0.92" />
        <path d="M256 196 L258 202 L264 204 L258 206 L256 212 L254 206 L248 204 L254 202 Z" opacity="0.88" />
      </g>

      <rect width="400" height="240" fill="url(#pw2-vig)" />
    </svg>
  );
}

export function NutsAndBoltsArt() {
  return (
    <svg
      viewBox="0 0 400 240"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="nb2-bg" cx="50%" cy="38%" r="76%">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="48%" stopColor="#232544" />
          <stop offset="100%" stopColor="#090b17" />
        </radialGradient>
        <linearGradient id="nb2-wood" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c78344" />
          <stop offset="50%" stopColor="#85481a" />
          <stop offset="100%" stopColor="#3d1e07" />
        </linearGradient>
        <linearGradient id="nb2-chrome" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="26%" stopColor="#f8fafc" />
          <stop offset="50%" stopColor="#94a3b8" />
          <stop offset="76%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
        <linearGradient id="nb2-brass" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="35%" stopColor="#eab308" />
          <stop offset="76%" stopColor="#a16207" />
          <stop offset="100%" stopColor="#422006" />
        </linearGradient>
        <linearGradient id="nb2-red" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fda4af" />
          <stop offset="35%" stopColor="#e11d48" />
          <stop offset="100%" stopColor="#6b0724" />
        </linearGradient>
        <linearGradient id="nb2-teal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#99f6e4" />
          <stop offset="35%" stopColor="#14b8a6" />
          <stop offset="100%" stopColor="#064e3b" />
        </linearGradient>
        <linearGradient id="nb2-amber" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="35%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
        <radialGradient id="nb2-vig" cx="50%" cy="50%" r="70%">
          <stop offset="56%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#05060f" stopOpacity="0.62" />
        </radialGradient>

        <filter id="nb2-wood-tex" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04 0.36" numOctaves="3" seed="12" result="g" />
          <feColorMatrix type="matrix" values="0.52 0 0 0 0  0 0.28 0 0 0  0 0 0.1 0 0  0 0 0 0.38 0" in="g" result="tg" />
          <feComposite in="tg" in2="SourceGraphic" operator="atop" />
        </filter>
        <filter id="nb2-brushed" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.02 0.75" numOctaves="2" seed="3" result="m" />
          <feColorMatrix type="matrix" values="0.7 0 0 0 0  0 0.75 0 0 0  0 0 0.8 0 0  0 0 0 0.18 0" in="m" result="tm" />
          <feComposite in="tm" in2="SourceGraphic" operator="atop" />
        </filter>
        <filter id="nb2-shadow" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="10" stdDeviation="7" floodColor="#04050c" floodOpacity="0.72" />
        </filter>
      </defs>

      <rect width="400" height="240" fill="url(#nb2-bg)" />

      {/* Hardwood Puzzle Board */}
      <g transform="translate(182 128) rotate(-4)" filter="url(#nb2-shadow)">
        <rect x="-140" y="-88" width="280" height="176" rx="18" fill="#2c1405" transform="translate(0 12)" />
        <rect x="-140" y="-88" width="280" height="176" rx="18" fill="url(#nb2-wood)" filter="url(#nb2-wood-tex)" stroke="#e6b67a" strokeWidth="2.2" />

        {/* Countersunk empty threaded holes */}
        {[
          [-108, -56],
          [108, -56],
          [-108, 56],
          [108, 56],
        ].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <circle cx="0" cy="0" r="11" fill="#1b0b03" stroke="#d4a373" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="7.5" fill="none" stroke="#6b3712" strokeWidth="1.4" strokeDasharray="3 2" />
          </g>
        ))}

        {/* Bevelled Metal Plates */}
        <g transform="translate(-14 14) rotate(22)" filter="url(#nb2-shadow)">
          <rect x="-80" y="-22" width="160" height="44" rx="22" fill="#451a03" transform="translate(0 4)" />
          <rect x="-80" y="-22" width="160" height="44" rx="22" fill="url(#nb2-amber)" stroke="#fef9c3" strokeWidth="1.6" />
          <line x1="-60" y1="-16" x2="60" y2="-16" stroke="#ffffff" strokeWidth="2" opacity="0.45" />
          <circle cx="-54" cy="0" r="8" fill="#3a1604" />
          <circle cx="54" cy="0" r="8" fill="#3a1604" />
        </g>

        <g transform="translate(-12 -24) rotate(-14)" filter="url(#nb2-shadow)">
          <rect x="-88" y="-22" width="176" height="44" rx="22" fill="#042f2e" transform="translate(0 4)" />
          <rect x="-88" y="-22" width="176" height="44" rx="22" fill="url(#nb2-teal)" stroke="#ccfbf1" strokeWidth="1.6" />
          <line x1="-66" y1="-16" x2="66" y2="-16" stroke="#ffffff" strokeWidth="2" opacity="0.45" />
          <circle cx="-62" cy="0" r="8.5" fill="#042f2e" />
          <circle cx="0" cy="0" r="8.5" fill="#042f2e" />
          <circle cx="62" cy="0" r="8.5" fill="#042f2e" />
        </g>

        <g transform="translate(26 4) rotate(-52)" filter="url(#nb2-shadow)">
          <rect x="-70" y="-20" width="140" height="40" rx="20" fill="#4c0519" transform="translate(0 4)" />
          <rect x="-70" y="-20" width="140" height="40" rx="20" fill="url(#nb2-red)" stroke="#ffe4e6" strokeWidth="1.6" />
          <line x1="-52" y1="-14" x2="52" y2="-14" stroke="#ffffff" strokeWidth="2" opacity="0.45" />
          <circle cx="-46" cy="0" r="8" fill="#4c0519" />
          <circle cx="46" cy="0" r="8" fill="#4c0519" />
        </g>
      </g>

      {/* Big Brushed-Brass Hex Bolt with Deep Thread Ridges */}
      <g transform="translate(76 70) rotate(-26)" filter="url(#nb2-shadow)">
        <rect x="-12.5" y="-6" width="25" height="60" rx="4" fill="#6b3406" />
        {[4, 13, 22, 31, 40].map((y) => (
          <g key={y}>
            <line x1="-13.5" y1={y - 2} x2="13.5" y2={y + 4} stroke="#3b1802" strokeWidth="3.2" strokeLinecap="round" />
            <line x1="-13.5" y1={y} x2="13.5" y2={y + 6} stroke="#fef08a" strokeWidth="2.8" strokeLinecap="round" />
          </g>
        ))}
        {/* Bevelled 3D Hex Head */}
        <polygon points="0,-28 24,-14 24,2 0,14 -24,2 -24,-14" fill="url(#nb2-brass)" stroke="#fef9c3" strokeWidth="1.4" />
        <ellipse cx="-5" cy="-10" rx="10" ry="4.5" fill="#ffffff" opacity="0.48" />
        <line x1="-22" y1="-14" x2="0" y2="-26" stroke="#ffffff" strokeWidth="1.6" opacity="0.7" />
      </g>

      {/* Heavy Brushed-Steel Hex Nut */}
      <g transform="translate(118 174)" filter="url(#nb2-shadow)">
        <polygon points="0,-24 23,-11 23,11 0,24 -23,11 -23,-11" fill="#334155" transform="translate(0 8)" />
        <polygon points="0,-24 23,-11 23,11 0,24 -23,11 -23,-11" fill="url(#nb2-chrome)" filter="url(#nb2-brushed)" stroke="#ffffff" strokeWidth="1.3" />
        <circle cx="0" cy="0" r="11" fill="#0f172a" stroke="#94a3b8" strokeWidth="2" />
        {/* Inner thread rings */}
        <circle cx="0" cy="0" r="9" fill="none" stroke="#64748b" strokeWidth="1.4" strokeDasharray="4 2" />
        <circle cx="0" cy="0" r="7" fill="none" stroke="#cbd5e1" strokeWidth="1.2" opacity="0.55" />
      </g>

      {/* Fastened Machined Screws */}
      <g filter="url(#nb2-shadow)">
        <g transform="translate(168 106)">
          <circle cx="0" cy="0" r="15" fill="url(#nb2-chrome)" stroke="#ffffff" strokeWidth="1.4" />
          <line x1="-9" y1="-4" x2="9" y2="4" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
          <line x1="-8" y1="-5" x2="8" y2="3" stroke="#64748b" strokeWidth="1.2" />
        </g>
        <g transform="translate(226 144)">
          <circle cx="0" cy="0" r="15" fill="url(#nb2-brass)" stroke="#fef9c3" strokeWidth="1.4" />
          <line x1="-8" y1="6" x2="8" y2="-6" stroke="#3b1802" strokeWidth="4" strokeLinecap="round" />
        </g>
      </g>

      {/* Mirror-Chrome Open-End Wrench */}
      <g transform="translate(310 122) rotate(32)" filter="url(#nb2-shadow)">
        <rect x="-13.5" y="-68" width="27" height="150" rx="10" fill="url(#nb2-chrome)" filter="url(#nb2-brushed)" stroke="#ffffff" strokeWidth="1.4" />
        {/* Recessed shaft groove */}
        <rect x="-4.5" y="-50" width="9" height="112" rx="4.5" fill="#334155" opacity="0.55" />
        {/* Open Jaw */}
        <path
          d="M-27 -80 A29 29 0 1 1 27 -80 L15 -57 L8 -75 L-8 -75 L-15 -57 Z"
          fill="url(#nb2-chrome)"
          stroke="#ffffff"
          strokeWidth="1.4"
        />
        {/* Box Ring End */}
        <circle cx="0" cy="82" r="25" fill="url(#nb2-chrome)" stroke="#ffffff" strokeWidth="1.4" />
        <polygon points="0,69 12,75.5 12,88.5 0,95 -12,88.5 -12,75.5" fill="#0f172a" />
        <line x1="-9" y1="-44" x2="-9" y2="48" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" opacity="0.78" />
      </g>

      <g fill="#ffffff">
        <path d="M168 48 L171 56 L179 59 L171 62 L168 70 L165 62 L157 59 L165 56 Z" opacity="0.95" />
        <path d="M300 54 L302 60 L308 62 L302 64 L300 70 L298 64 L292 62 L298 60 Z" opacity="0.88" />
      </g>

      <rect width="400" height="240" fill="url(#nb2-vig)" />
    </svg>
  );
}

export function SnakeArenaArt() {
  return (
    <svg
      viewBox="0 0 400 240"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="sa2-bg" cx="56%" cy="46%" r="76%">
          <stop offset="0%" stopColor="#124259" />
          <stop offset="48%" stopColor="#081633" />
          <stop offset="100%" stopColor="#03050d" />
        </radialGradient>
        <radialGradient id="sa2-pool-green" cx="56%" cy="54%" r="48%">
          <stop offset="0%" stopColor="#34d399" stopOpacity="0.44" />
          <stop offset="55%" stopColor="#0ea5e9" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sa2-pool-pink" cx="84%" cy="18%" r="36%">
          <stop offset="0%" stopColor="#f472b6" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sa2-body" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0891b2" />
          <stop offset="32%" stopColor="#059669" />
          <stop offset="68%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#a3e635" />
        </linearGradient>
        <linearGradient id="sa2-belly" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#d9f99d" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#15803d" stopOpacity="0.15" />
        </linearGradient>
        <linearGradient id="sa2-rival" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f43f5e" />
          <stop offset="55%" stopColor="#d946ef" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
        <radialGradient id="sa2-eye" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="52%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#7c2d12" />
        </radialGradient>
        <radialGradient id="sa2-vig" cx="50%" cy="50%" r="68%">
          <stop offset="54%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#02030a" stopOpacity="0.72" />
        </radialGradient>

        {/* Realistic Overlapping Diamond Snake Scales Pattern */}
        <pattern id="sa2-scales" width="16" height="14" patternUnits="userSpaceOnUse">
          <path
            d="M8 0 L16 7 L8 14 L0 7 Z"
            fill="none"
            stroke="#022c22"
            strokeWidth="1.4"
            opacity="0.58"
          />
          <path d="M8 2 L13 6.5 L8 11 L3 6.5 Z" fill="#6ee7b7" opacity="0.2" />
          <circle cx="8" cy="4" r="1.1" fill="#ecfccb" opacity="0.45" />
        </pattern>
        <pattern id="sa2-hex-grid" width="38" height="33" patternUnits="userSpaceOnUse">
          <path
            d="M19 0 L38 11 L38 22 L19 33 L0 22 L0 11 Z"
            fill="none"
            stroke="#22d3ee"
            strokeWidth="0.9"
            opacity="0.18"
          />
        </pattern>

        <filter id="sa2-dof" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="3.4" />
        </filter>
        <filter id="sa2-bloom" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="sa2-shadow" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="14" stdDeviation="8" floodColor="#01030a" floodOpacity="0.82" />
        </filter>
      </defs>

      {/* Dark Neon Arena Backdrop */}
      <rect width="400" height="240" fill="url(#sa2-bg)" />
      <rect width="400" height="240" fill="url(#sa2-hex-grid)" />
      <circle cx="220" cy="126" r="158" fill="url(#sa2-pool-green)" />
      <circle cx="336" cy="42" r="120" fill="url(#sa2-pool-pink)" />

      {/* Floor Mirror Reflection under Hero Snake */}
      <g opacity="0.22" filter="url(#sa2-dof)" transform="translate(0 18)">
        <path
          d="M28 58 C126 18 46 146 148 158 C236 168 182 72 254 98"
          fill="none"
          stroke="#34d399"
          strokeWidth="36"
          strokeLinecap="round"
        />
      </g>

      {/* Background Rival Snake in Atmospheric DoF Haze */}
      <g filter="url(#sa2-dof)" opacity="0.72">
        <path
          d="M250 -14 C244 46 318 68 416 40"
          fill="none"
          stroke="url(#sa2-rival)"
          strokeWidth="26"
          strokeLinecap="round"
        />
        <path
          d="M-16 198 C50 184 96 226 176 254"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="22"
          strokeLinecap="round"
        />
      </g>

      {/* Blooming Glowing Energy Orbs */}
      <g filter="url(#sa2-bloom)">
        {[
          [322, 114, 13, '#fde047'],
          [358, 148, 8.5, '#f472b6'],
          [294, 168, 9.5, '#38bdf8'],
          [162, 46, 7.5, '#a3e635'],
          [68, 136, 6.5, '#facc15'],
          [224, 192, 6, '#67e8f9'],
        ].map(([cx, cy, r, fill], i) => (
          <g key={i}>
            <circle cx={cx as number} cy={cy as number} r={r as number} fill={fill as string} />
            <circle
              cx={(cx as number) - (r as number) * 0.25}
              cy={(cy as number) - (r as number) * 0.25}
              r={(r as number) * 0.44}
              fill="#ffffff"
              opacity="0.92"
            />
          </g>
        ))}
      </g>

      {/* Hero Realistic Coiling Snake Body */}
      <g filter="url(#sa2-shadow)">
        {/* Core shadow cylinder */}
        <path
          d="M24 58 C126 16 44 150 148 160 C236 170 180 72 254 98"
          fill="none"
          stroke="#022c22"
          strokeWidth="46"
          strokeLinecap="round"
        />
        {/* Main sculpted body gradient */}
        <path
          d="M24 58 C126 16 44 150 148 160 C236 170 180 72 254 98"
          fill="none"
          stroke="url(#sa2-body)"
          strokeWidth="38"
          strokeLinecap="round"
        />
        {/* Overlapping diamond scale texture layer */}
        <path
          d="M24 58 C126 16 44 150 148 160 C236 170 180 72 254 98"
          fill="none"
          stroke="url(#sa2-scales)"
          strokeWidth="36"
          strokeLinecap="round"
        />
        {/* Lighter ventral belly stripe */}
        <path
          d="M28 69 C122 30 48 162 150 171 C234 180 184 85 252 108"
          fill="none"
          stroke="url(#sa2-belly)"
          strokeWidth="9"
          strokeDasharray="5 4"
          strokeLinecap="round"
        />
        {/* Wet glossy rim light along dorsal spine */}
        <path
          d="M28 49 C122 10 42 138 144 148 C228 158 176 62 248 88"
          fill="none"
          stroke="#ecfccb"
          strokeWidth="5.5"
          strokeLinecap="round"
          opacity="0.72"
        />
      </g>

      {/* Anatomically Detailed Snake Head */}
      <g transform="translate(262 102) rotate(14)" filter="url(#sa2-shadow)">
        {/* Wet Forked Neon Tongue */}
        <path
          d="M24 2 L46 2 L55 -5 M46 2 L55 9"
          fill="none"
          stroke="#fb7185"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Lower jaw & subtle pearly fangs */}
        <path d="M10 10 L26 6 L22 13 Z" fill="#064e3b" />
        <polygon points="18,6 22,6 20,13" fill="#ffffff" />
        <polygon points="14,7 17,7 15.5,12" fill="#f1f5f9" />
        {/* Sculpted skull shape with snout taper */}
        <path d="M-24 -8 Q-6 -26 22 -12 Q32 -2 28 6 Q20 18 -6 20 Q-26 16 -24 -8 Z" fill="#022c22" />
        <path d="M-22 -8 Q-6 -24 20 -11 Q29 -2 26 5 Q18 16 -6 18 Q-24 14 -22 -8 Z" fill="url(#sa2-body)" />
        <path d="M-22 -8 Q-6 -24 20 -11 Q29 -2 26 5 Q18 16 -6 18 Q-24 14 -22 -8 Z" fill="url(#sa2-scales)" />
        {/* Brow ridges & glossy crown highlight */}
        <path d="M-10 -14 Q6 -20 18 -10" fill="none" stroke="#d9f99d" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />
        {/* Nostrils */}
        <circle cx="21" cy="-4" r="1.4" fill="#022c22" />
        <circle cx="21" cy="2" r="1.4" fill="#022c22" />
        {/* Reptilian Amber Eyes with Slit Pupil & Wet Glint */}
        <g transform="translate(8 -10)">
          <circle cx="0" cy="0" r="7" fill="#022c22" />
          <circle cx="0" cy="0" r="5.6" fill="url(#sa2-eye)" />
          <ellipse cx="1.2" cy="0" rx="1.6" ry="4.4" fill="#09090b" />
          <circle cx="-1.8" cy="-2" r="1.5" fill="#ffffff" opacity="0.95" />
        </g>
        <g transform="translate(8 9)">
          <circle cx="0" cy="0" r="7" fill="#022c22" />
          <circle cx="0" cy="0" r="5.6" fill="url(#sa2-eye)" />
          <ellipse cx="1.2" cy="0" rx="1.6" ry="4.4" fill="#09090b" />
          <circle cx="-1.8" cy="-2" r="1.5" fill="#ffffff" opacity="0.95" />
        </g>
      </g>

      <rect width="400" height="240" fill="url(#sa2-vig)" />
    </svg>
  );
}

export function ChickenCrossArt() {
  return (
    <svg
      viewBox="0 0 400 240"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cc2-grass" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#84cc16" />
          <stop offset="55%" stopColor="#4d7c0f" />
          <stop offset="100%" stopColor="#2b4a07" />
        </linearGradient>
        <linearGradient id="cc2-river" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0ea5e9" />
          <stop offset="55%" stopColor="#0369a1" />
          <stop offset="100%" stopColor="#082f49" />
        </linearGradient>
        <linearGradient id="cc2-asphalt" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="50%" stopColor="#293241" />
          <stop offset="100%" stopColor="#141a24" />
        </linearGradient>
        <linearGradient id="cc2-log" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#b87333" />
          <stop offset="48%" stopColor="#7c4314" />
          <stop offset="100%" stopColor="#3b1d06" />
        </linearGradient>
        <linearGradient id="cc2-car-red" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ff8fa3" />
          <stop offset="28%" stopColor="#e11d48" />
          <stop offset="76%" stopColor="#9f1239" />
          <stop offset="100%" stopColor="#4c0519" />
        </linearGradient>
        <linearGradient id="cc2-car-taxi" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="30%" stopColor="#f59e0b" />
          <stop offset="78%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
        <linearGradient id="cc2-glass" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="45%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <radialGradient id="cc2-feather" cx="38%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="56%" stopColor="#f1ece4" />
          <stop offset="88%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#94a3b8" />
        </radialGradient>
        <radialGradient id="cc2-comb" cx="36%" cy="26%" r="70%">
          <stop offset="0%" stopColor="#ff7a8a" />
          <stop offset="52%" stopColor="#dc2626" />
          <stop offset="100%" stopColor="#7f1d1d" />
        </radialGradient>
        <linearGradient id="cc2-beak" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="55%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#9a3412" />
        </linearGradient>
        <radialGradient id="cc2-vig" cx="50%" cy="50%" r="70%">
          <stop offset="58%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#070a12" stopOpacity="0.52" />
        </radialGradient>

        {/* Gritty Asphalt Texture */}
        <filter id="cc2-asphalt-tex" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="31" result="a" />
          <feColorMatrix type="matrix" values="0.25 0 0 0 0  0 0.27 0 0 0  0 0 0.3 0 0  0 0 0 0.36 0" in="a" result="ta" />
          <feComposite in="ta" in2="SourceGraphic" operator="atop" />
        </filter>
        {/* Bark Wood Grain */}
        <filter id="cc2-bark-tex" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.06 0.55" numOctaves="2" seed="9" result="b" />
          <feColorMatrix type="matrix" values="0.45 0 0 0 0  0 0.22 0 0 0  0 0 0.08 0 0  0 0 0 0.45 0" in="b" result="tb" />
          <feComposite in="tb" in2="SourceGraphic" operator="atop" />
        </filter>
        <filter id="cc2-shadow" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="9" stdDeviation="6" floodColor="#090f1d" floodOpacity="0.58" />
        </filter>
      </defs>

      {/* Top Grass Verge */}
      <rect x="0" y="0" width="400" height="36" fill="url(#cc2-grass)" />
      <rect x="0" y="31" width="400" height="5" fill="#294007" />

      {/* Sparkling Rippling River */}
      <rect x="0" y="36" width="400" height="48" fill="url(#cc2-river)" />
      <g stroke="#bae6fd" strokeWidth="2" strokeLinecap="round" opacity="0.55">
        <path d="M10 48 Q28 44 48 48 T84 48" fill="none" />
        <path d="M168 70 Q188 66 208 70 T246 70" fill="none" />
        <path d="M312 52 Q334 48 356 52 T392 52" fill="none" />
      </g>

      {/* Bark-Textured Floating Wooden Logs */}
      <g filter="url(#cc2-shadow)">
        <g transform="translate(42 43)">
          <rect width="102" height="27" rx="10" fill="url(#cc2-log)" filter="url(#cc2-bark-tex)" />
          <ellipse cx="4" cy="13.5" rx="6.5" ry="13.5" fill="#e6b67a" />
          <ellipse cx="4" cy="13.5" rx="3.2" ry="7" fill="none" stroke="#8c501b" strokeWidth="1.2" />
          <line x1="16" y1="6" x2="92" y2="6" stroke="#fde68a" strokeWidth="1.8" opacity="0.32" />
        </g>
        <g transform="translate(230 45)">
          <rect width="116" height="27" rx="10" fill="url(#cc2-log)" filter="url(#cc2-bark-tex)" />
          <ellipse cx="4" cy="13.5" rx="6.5" ry="13.5" fill="#e6b67a" />
          <ellipse cx="4" cy="13.5" rx="3.2" ry="7" fill="none" stroke="#8c501b" strokeWidth="1.2" />
          <line x1="18" y1="6" x2="104" y2="6" stroke="#fde68a" strokeWidth="1.8" opacity="0.32" />
        </g>
      </g>

      {/* Median Grass Strip & Detailed Shrubs */}
      <rect x="0" y="84" width="400" height="26" fill="url(#cc2-grass)" />
      <rect x="0" y="106" width="400" height="4" fill="#294007" />
      <g filter="url(#cc2-shadow)">
        <circle cx="38" cy="84" r="14" fill="#14532d" />
        <circle cx="34" cy="80" r="10" fill="#22c55e" />
        <circle cx="30" cy="76" r="5" fill="#86efac" opacity="0.7" />
        <circle cx="360" cy="84" r="15" fill="#14532d" />
        <circle cx="355" cy="80" r="10.5" fill="#22c55e" />
        <circle cx="350" cy="76" r="5" fill="#86efac" opacity="0.7" />
      </g>

      {/* Textured Asphalt 2-Lane Road */}
      <rect x="0" y="110" width="400" height="92" fill="url(#cc2-asphalt)" filter="url(#cc2-asphalt-tex)" />
      {/* Subtle tire wear tracks */}
      <rect x="0" y="122" width="400" height="16" fill="#0b1019" opacity="0.32" />
      <rect x="0" y="168" width="400" height="16" fill="#0b1019" opacity="0.32" />
      {/* Worn Dashed Lane Paint */}
      <line x1="10" y1="156" x2="394" y2="156" stroke="#facc15" strokeWidth="4.2" strokeDasharray="24 20" strokeLinecap="round" opacity="0.9" />
      <line x1="0" y1="113" x2="400" y2="113" stroke="#e2e8f0" strokeWidth="2.2" opacity="0.65" />
      <line x1="0" y1="199" x2="400" y2="199" stroke="#e2e8f0" strokeWidth="2.2" opacity="0.65" />

      {/* Speed Streaks */}
      <g stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.55">
        <line x1="10" y1="124" x2="46" y2="124" />
        <line x1="20" y1="138" x2="52" y2="138" />
        <line x1="354" y1="168" x2="390" y2="168" stroke="#fef08a" />
        <line x1="348" y1="184" x2="384" y2="184" stroke="#fef08a" />
      </g>

      {/* Detailed Red Sports Car (Top Lane) */}
      <g transform="translate(102 130)" filter="url(#cc2-shadow)">
        <ellipse cx="0" cy="24" rx="48" ry="8" fill="#020617" opacity="0.62" />
        {/* Tires & alloy rims */}
        <rect x="-34" y="13" width="22" height="10" rx="4" fill="#0f172a" />
        <circle cx="-23" cy="18" r="3" fill="#cbd5e1" />
        <rect x="12" y="13" width="22" height="10" rx="4" fill="#0f172a" />
        <circle cx="23" cy="18" r="3" fill="#cbd5e1" />
        {/* Clearcoat body shell */}
        <rect x="-48" y="-12" width="96" height="32" rx="10" fill="url(#cc2-car-red)" stroke="#ffe4e6" strokeWidth="1.2" />
        <rect x="-42" y="-8" width="84" height="5" rx="2.5" fill="#ffffff" opacity="0.3" />
        {/* Cabin & Tinted Glass Windshields */}
        <rect x="-25" y="-22" width="48" height="20" rx="8" fill="#9f1239" />
        <rect x="5" y="-18" width="15" height="13" rx="3" fill="url(#cc2-glass)" />
        <rect x="-19" y="-18" width="19" height="13" rx="3" fill="url(#cc2-glass)" />
        {/* Headlights & warm glow */}
        <circle cx="46" cy="-2" r="4" fill="#fef9c3" />
        <circle cx="46" cy="10" r="4" fill="#fef9c3" />
        <ellipse cx="58" cy="4" rx="12" ry="9" fill="#fef08a" opacity="0.2" />
      </g>

      {/* Detailed Yellow Cab (Bottom Lane) */}
      <g transform="translate(302 176)" filter="url(#cc2-shadow)">
        <ellipse cx="0" cy="24" rx="48" ry="8" fill="#020617" opacity="0.62" />
        <rect x="-34" y="13" width="22" height="10" rx="4" fill="#0f172a" />
        <circle cx="-23" cy="18" r="3" fill="#cbd5e1" />
        <rect x="12" y="13" width="22" height="10" rx="4" fill="#0f172a" />
        <circle cx="23" cy="18" r="3" fill="#cbd5e1" />
        <rect x="-48" y="-12" width="96" height="32" rx="10" fill="url(#cc2-car-taxi)" stroke="#fef9c3" strokeWidth="1.2" />
        <rect x="-42" y="-8" width="84" height="5" rx="2.5" fill="#ffffff" opacity="0.32" />
        <rect x="-23" y="-22" width="48" height="20" rx="8" fill="#b45309" />
        <rect x="-19" y="-18" width="15" height="13" rx="3" fill="url(#cc2-glass)" />
        <rect x="1" y="-18" width="19" height="13" rx="3" fill="url(#cc2-glass)" />
        <rect x="-9" y="-28" width="18" height="7" rx="2" fill="#ffffff" stroke="#0f172a" strokeWidth="1" />
        <circle cx="-46" cy="-2" r="4" fill="#fef9c3" />
        <circle cx="-46" cy="10" r="4" fill="#fef9c3" />
        <ellipse cx="-58" cy="4" rx="12" ry="9" fill="#fef08a" opacity="0.2" />
      </g>

      {/* Foreground Grass Verge */}
      <rect x="0" y="202" width="400" height="38" fill="url(#cc2-grass)" />
      <rect x="0" y="202" width="400" height="4" fill="#a3e635" opacity="0.65" />

      {/* Realistic Detailed Chicken Mid-Hop */}
      <g transform="translate(200 142)" filter="url(#cc2-shadow)">
        {/* Ambient Ground Shadow */}
        <ellipse cx="0" cy="42" rx="26" ry="8" fill="#090f1d" opacity="0.56" />
        {/* Crisp Hop Arcs */}
        <path d="M-34 12 Q-42 -8 -24 -26" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" opacity="0.72" />
        <path d="M34 12 Q42 -8 24 -26" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" opacity="0.72" />
        {/* Scaled Orange Legs & 3-Toed Claws Mid-Hop */}
        <path d="M-9 20 L-13 30 L-17 33 M-13 30 L-9 34 M-13 30 L-5 31" stroke="#ea580c" strokeWidth="3.6" strokeLinecap="round" fill="none" />
        <path d="M9 20 L13 30 L17 33 M13 30 L9 34 M13 30 L5 31" stroke="#ea580c" strokeWidth="3.6" strokeLinecap="round" fill="none" />
        {/* Layered Wing Plumes */}
        <g>
          <path d="M-20 -4 Q-36 -10 -34 2 Q-26 10 -18 8 Z" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1" />
          <path d="M-22 2 Q-34 0 -30 8 Q-23 12 -18 9 Z" fill="#e2e8f0" />
          <path d="M20 -4 Q36 -10 34 2 Q26 10 18 8 Z" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1" />
          <path d="M22 2 Q34 0 30 8 Q23 12 18 9 Z" fill="#e2e8f0" />
        </g>
        {/* Rounded Plump Body + Layered Feather Scallops */}
        <ellipse cx="0" cy="1" rx="26" ry="25" fill="url(#cc2-feather)" />
        <g fill="#e2e8f0" opacity="0.65">
          <path d="M-14 8 Q-8 14 -2 8 Q4 14 10 8 Q16 14 20 7 Q12 19 0 21 Q-12 19 -14 8 Z" />
          <path d="M-10 -2 Q-4 4 2 -2 Q8 4 14 -2 Q8 7 0 8 Q-8 7 -10 -2 Z" fill="#ffffff" opacity="0.7" />
        </g>
        <ellipse cx="-6" cy="-13" rx="9.5" ry="5" fill="#ffffff" opacity="0.82" transform="rotate(-18 -6 -13)" />
        {/* Shaded Translucent Red Comb */}
        <g fill="url(#cc2-comb)">
          <circle cx="-6" cy="-24" r="6" />
          <circle cx="2" cy="-29" r="7.5" />
          <circle cx="10" cy="-24" r="5.5" />
        </g>
        {/* Detailed Eyes with Iris & Double Cornea Glint */}
        <g transform="translate(-8 -4)">
          <circle cx="0" cy="0" r="4.8" fill="#ffffff" stroke="#94a3b8" strokeWidth="0.8" />
          <circle cx="0.6" cy="0.2" r="3" fill="#0f172a" />
          <circle cx="-1" cy="-1.4" r="1.2" fill="#ffffff" />
        </g>
        <g transform="translate(8 -4)">
          <circle cx="0" cy="0" r="4.8" fill="#ffffff" stroke="#94a3b8" strokeWidth="0.8" />
          <circle cx="-0.6" cy="0.2" r="3" fill="#0f172a" />
          <circle cx="-2" cy="-1.4" r="1.2" fill="#ffffff" />
        </g>
        {/* Red Wattle & Shaded Keratin Beak */}
        <ellipse cx="0" cy="9" rx="4.5" ry="5.8" fill="url(#cc2-comb)" />
        <polygon points="-7.5,2 7.5,2 0,11" fill="url(#cc2-beak)" stroke="#9a3412" strokeWidth="0.9" />
        <line x1="-5" y1="3.8" x2="5" y2="3.8" stroke="#fef9c3" strokeWidth="1.2" opacity="0.7" />
      </g>

      <rect width="400" height="240" fill="url(#cc2-vig)" />
    </svg>
  );
}
