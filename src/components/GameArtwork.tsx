interface GameArtworkProps {
  gameId: string;
}

export function GameArtwork({ gameId }: GameArtworkProps) {
  switch (gameId) {
    case 'fruit-cut':
      return <FruitCutArt />;
    case 'ludo-khelo':
      return <LudoKheloArt />;
    case 'sheep-battle':
      return <SheepBattleArt />;
    case 'rang-dhamaka':
      return <RangDhamakaArt />;
    case 'teer-paheli':
      return <TeerPaheliArt />;
    case 'cricket':
      return <CricketArt />;
    case 'power-wash-clean':
      return <PowerWashCleanArt />;
    case 'nuts-and-bolts':
      return <NutsAndBoltsArt />;
    default:
      return null;
  }
}

function FruitCutArt() {
  return (
    <svg
      viewBox="0 0 400 240"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="fc-bg" cx="52%" cy="46%" r="72%">
          <stop offset="0%" stopColor="#ff7b29" />
          <stop offset="52%" stopColor="#d9214e" />
          <stop offset="100%" stopColor="#4c0924" />
        </radialGradient>
        <radialGradient id="fc-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe29a" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ff5f1f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="fc-rind" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3ad16a" />
          <stop offset="100%" stopColor="#0e6e35" />
        </linearGradient>
        <linearGradient id="fc-flesh" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#ff5e7e" />
          <stop offset="55%" stopColor="#e61c3d" />
          <stop offset="100%" stopColor="#a30b27" />
        </linearGradient>
        <radialGradient id="fc-orange" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ffe46b" />
          <stop offset="48%" stopColor="#ff9a14" />
          <stop offset="100%" stopColor="#c94b00" />
        </radialGradient>
        <linearGradient id="fc-blade" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
          <stop offset="45%" stopColor="#a5f3fc" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="fc-splash" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ff6b81" />
          <stop offset="100%" stopColor="#c81e45" />
        </linearGradient>
        <filter id="fc-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#2b0411" floodOpacity="0.55" />
        </filter>
      </defs>

      {/* Background */}
      <rect width="400" height="240" fill="url(#fc-bg)" />
      <circle cx="205" cy="115" r="145" fill="url(#fc-glow)" />

      {/* Subtle diagonal light rays */}
      <g opacity="0.14">
        <polygon points="80,0 130,0 240,240 160,240" fill="#fff5d6" />
        <polygon points="220,0 285,0 380,240 300,240" fill="#fff5d6" />
      </g>

      {/* Background kiwi slice */}
      <g transform="translate(322 64) rotate(24)" opacity="0.85" filter="url(#fc-shadow)">
        <circle cx="0" cy="0" r="30" fill="#6b4423" />
        <circle cx="0" cy="0" r="26" fill="#7ec829" />
        <circle cx="0" cy="0" r="19" fill="#b7f05c" />
        <ellipse cx="0" cy="0" rx="8" ry="6" fill="#eefce0" />
        <g fill="#2b2116">
          <circle cx="-11" cy="-6" r="1.5" />
          <circle cx="11" cy="-5" r="1.5" />
          <circle cx="-10" cy="7" r="1.5" />
          <circle cx="10" cy="7" r="1.5" />
          <circle cx="0" cy="-12" r="1.5" />
          <circle cx="0" cy="12" r="1.5" />
        </g>
      </g>

      {/* Juice Splash Back Layer */}
      <g fill="url(#fc-splash)" opacity="0.9">
        <path d="M180 112 C135 60 112 40 94 26 C120 42 152 62 192 98 Z" />
        <path d="M214 102 C258 58 292 42 318 32 C286 58 258 76 226 116 Z" />
        <path d="M198 148 C178 188 158 206 142 222 C164 196 184 176 206 144 Z" />
        <circle cx="76" cy="58" r="9" />
        <circle cx="108" cy="40" r="5" />
        <circle cx="298" cy="142" r="7" />
        <circle cx="332" cy="130" r="4.5" />
        <circle cx="122" cy="196" r="6" />
        <circle cx="246" cy="192" r="8" fill="#ff9e1b" />
        <circle cx="272" cy="204" r="4" fill="#ffcb3b" />
      </g>

      {/* Orange Slice (Right Foreground) */}
      <g transform="translate(278 140) rotate(18)" filter="url(#fc-shadow)">
        <circle cx="0" cy="5" r="46" fill="#9a3412" />
        <circle cx="0" cy="0" r="46" fill="#ff7a00" />
        <circle cx="0" cy="0" r="40" fill="#fff6e0" />
        <circle cx="0" cy="0" r="36" fill="url(#fc-orange)" />
        {/* Segments */}
        <g stroke="#fff6e0" strokeWidth="3.2" strokeLinecap="round">
          <line x1="0" y1="-36" x2="0" y2="36" />
          <line x1="-36" y1="0" x2="36" y2="0" />
          <line x1="-25" y1="-25" x2="25" y2="25" />
          <line x1="25" y1="-25" x2="-25" y2="25" />
        </g>
        <circle cx="0" cy="0" r="5" fill="#fff6e0" />
        {/* Gloss highlight */}
        <path
          d="M-26 -20 A32 32 0 0 1 20 -26"
          fill="none"
          stroke="#ffffff"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.55"
        />
      </g>

      {/* Watermelon Slice - Upper Cut Half */}
      <g transform="translate(154 96) rotate(-26)" filter="url(#fc-shadow)">
        <path d="M-76 6 A76 76 0 0 0 76 6 Z" fill="#0d5228" transform="translate(0 7)" />
        <path d="M-76 0 A76 76 0 0 0 76 0 Z" fill="url(#fc-rind)" />
        <path d="M-67 0 A67 67 0 0 0 67 0 Z" fill="#f3fceb" />
        <path d="M-60 0 A60 60 0 0 0 60 0 Z" fill="url(#fc-flesh)" />
        {/* Flesh highlight */}
        <ellipse cx="-20" cy="14" rx="22" ry="7" fill="#ff9bb0" opacity="0.45" />
        {/* Watermelon seeds */}
        <g fill="#2d131a">
          <ellipse cx="-34" cy="24" rx="3" ry="5" transform="rotate(-18 -34 24)" />
          <ellipse cx="-12" cy="36" rx="3" ry="5" transform="rotate(-6 -12 36)" />
          <ellipse cx="14" cy="35" rx="3" ry="5" transform="rotate(8 14 35)" />
          <ellipse cx="36" cy="22" rx="3" ry="5" transform="rotate(20 36 22)" />
          <ellipse cx="0" cy="18" rx="2.8" ry="4.5" />
        </g>
        {/* Cut surface rim shine */}
        <line x1="-68" y1="0" x2="68" y2="0" stroke="#ffffff" strokeWidth="2.5" opacity="0.6" />
      </g>

      {/* Lower Sliced Watermelon Piece */}
      <g transform="translate(118 164) rotate(12)" filter="url(#fc-shadow)">
        <path d="M-46 0 A46 46 0 0 0 46 0 Z" fill="#0d5228" transform="translate(0 5)" />
        <path d="M-46 0 A46 46 0 0 0 46 0 Z" fill="url(#fc-rind)" />
        <path d="M-40 0 A40 40 0 0 0 40 0 Z" fill="#f3fceb" />
        <path d="M-35 0 A35 35 0 0 0 35 0 Z" fill="url(#fc-flesh)" />
        <g fill="#2d131a">
          <ellipse cx="-14" cy="16" rx="2.4" ry="4" transform="rotate(-12 -14 16)" />
          <ellipse cx="2" cy="22" rx="2.4" ry="4" />
          <ellipse cx="18" cy="14" rx="2.4" ry="4" transform="rotate(14 18 14)" />
        </g>
      </g>

      {/* Katana Blade Swoosh */}
      <g>
        <path
          d="M18 186 Q190 96 382 28 Q210 116 32 204 Z"
          fill="url(#fc-blade)"
        />
        <path
          d="M36 184 Q194 98 370 32"
          fill="none"
          stroke="#ffffff"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.95"
        />
      </g>

      {/* Glossy splash highlights & sparks */}
      <g fill="#ffffff">
        <circle cx="72" cy="54" r="3" opacity="0.85" />
        <circle cx="242" cy="188" r="2.5" opacity="0.85" />
        <path d="M222 52 L226 62 L236 66 L226 70 L222 80 L218 70 L208 66 L218 62 Z" opacity="0.9" />
        <circle cx="192" cy="126" r="4" opacity="0.9" />
      </g>
    </svg>
  );
}

function LudoKheloArt() {
  return (
    <svg
      viewBox="0 0 400 240"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="ld-bg" cx="50%" cy="35%" r="75%">
          <stop offset="0%" stopColor="#14b887" />
          <stop offset="55%" stopColor="#0b6e56" />
          <stop offset="100%" stopColor="#062e29" />
        </radialGradient>
        <linearGradient id="ld-wood" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f8d27d" />
          <stop offset="100%" stopColor="#9d5b1a" />
        </linearGradient>
        <linearGradient id="ld-pawn-red" x1="30%" y1="10%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#ff7a8a" />
          <stop offset="55%" stopColor="#e11d48" />
          <stop offset="100%" stopColor="#881337" />
        </linearGradient>
        <linearGradient id="ld-pawn-blue" x1="30%" y1="10%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#7dd3fc" />
          <stop offset="55%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
        <linearGradient id="ld-pawn-yellow" x1="30%" y1="10%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
        <linearGradient id="ld-pawn-green" x1="30%" y1="10%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#86efac" />
          <stop offset="55%" stopColor="#16a34a" />
          <stop offset="100%" stopColor="#14532d" />
        </linearGradient>
        <linearGradient id="ld-dice-top" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e2e8f0" />
        </linearGradient>
        <linearGradient id="ld-dice-left" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
        <linearGradient id="ld-dice-right" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
        <filter id="ld-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#021f19" floodOpacity="0.6" />
        </filter>
      </defs>

      {/* Background */}
      <rect width="400" height="240" fill="url(#ld-bg)" />

      {/* Radial spotlight */}
      <ellipse cx="200" cy="110" rx="190" ry="120" fill="#6ee7b7" opacity="0.16" />

      {/* Subtle floating sparkle dots */}
      <g fill="#fef08a" opacity="0.6">
        <circle cx="52" cy="48" r="3" />
        <circle cx="344" cy="42" r="2.5" />
        <circle cx="88" cy="198" r="2" />
        <circle cx="356" cy="186" r="3.5" />
      </g>

      {/* 3D Tilted Ludo Board */}
      <g transform="translate(185 128)" filter="url(#ld-shadow)">
        <g transform="scale(1 0.58) rotate(36)">
          {/* Thick wooden board base */}
          <rect x="-112" y="-112" width="224" height="224" rx="16" fill="#5c3310" transform="translate(14 14)" />
          <rect x="-112" y="-112" width="224" height="224" rx="16" fill="url(#ld-wood)" />
          {/* Inner white board */}
          <rect x="-100" y="-100" width="200" height="200" rx="8" fill="#f8fafc" />

          {/* 4 Corner Home Zones */}
          {/* Red (Top Left) */}
          <rect x="-96" y="-96" width="76" height="76" rx="6" fill="#e11d48" />
          <rect x="-82" y="-82" width="48" height="48" rx="6" fill="#fff1f2" />
          <circle cx="-70" cy="-70" r="8" fill="#e11d48" />
          <circle cx="-46" cy="-70" r="8" fill="#e11d48" />
          <circle cx="-70" cy="-46" r="8" fill="#e11d48" />
          <circle cx="-46" cy="-46" r="8" fill="#e11d48" />

          {/* Green (Top Right) */}
          <rect x="20" y="-96" width="76" height="76" rx="6" fill="#16a34a" />
          <rect x="34" y="-82" width="48" height="48" rx="6" fill="#f0fdf4" />
          <circle cx="46" cy="-70" r="8" fill="#16a34a" />
          <circle cx="70" cy="-70" r="8" fill="#16a34a" />
          <circle cx="46" cy="-46" r="8" fill="#16a34a" />
          <circle cx="70" cy="-46" r="8" fill="#16a34a" />

          {/* Blue (Bottom Left) */}
          <rect x="-96" y="20" width="76" height="76" rx="6" fill="#2563eb" />
          <rect x="-82" y="34" width="48" height="48" rx="6" fill="#eff6ff" />
          <circle cx="-70" cy="46" r="8" fill="#2563eb" />
          <circle cx="-46" cy="46" r="8" fill="#2563eb" />
          <circle cx="-70" cy="70" r="8" fill="#2563eb" />
          <circle cx="-46" cy="70" r="8" fill="#2563eb" />

          {/* Yellow (Bottom Right) */}
          <rect x="20" y="20" width="76" height="76" rx="6" fill="#f59e0b" />
          <rect x="34" y="34" width="48" height="48" rx="6" fill="#fefce8" />
          <circle cx="46" cy="46" r="8" fill="#f59e0b" />
          <circle cx="70" cy="46" r="8" fill="#f59e0b" />
          <circle cx="46" cy="70" r="8" fill="#f59e0b" />
          <circle cx="70" cy="70" r="8" fill="#f59e0b" />

          {/* Colored Home Run Paths */}
          <rect x="-82" y="-7" width="62" height="14" fill="#e11d48" />
          <rect x="-7" y="-82" width="14" height="62" fill="#16a34a" />
          <rect x="20" y="-7" width="62" height="14" fill="#f59e0b" />
          <rect x="-7" y="20" width="14" height="62" fill="#2563eb" />

          {/* Center Star Triangles */}
          <polygon points="0,0 -20,-20 -20,20" fill="#e11d48" />
          <polygon points="0,0 -20,-20 20,-20" fill="#16a34a" />
          <polygon points="0,0 20,-20 20,20" fill="#f59e0b" />
          <polygon points="0,0 -20,20 20,20" fill="#2563eb" />
          <circle cx="0" cy="0" r="6" fill="#fef08a" stroke="#ffffff" strokeWidth="2" />

          {/* Subtle path grid lines */}
          <g stroke="#cbd5e1" strokeWidth="1.5" fill="none">
            <rect x="-20" y="-96" width="40" height="76" />
            <rect x="-20" y="20" width="40" height="76" />
            <rect x="-96" y="-20" width="76" height="40" />
            <rect x="20" y="-20" width="76" height="40" />
          </g>
        </g>
      </g>

      {/* Glossy 3D Pawns / Tokens */}
      {/* Red Pawn */}
      <g transform="translate(116 90)" filter="url(#ld-shadow)">
        <ellipse cx="0" cy="22" rx="14" ry="6" fill="#042f2e" opacity="0.45" />
        <path d="M-12 20 C-10 4 -4 -4 0 -4 C4 -4 10 4 12 20 Z" fill="url(#ld-pawn-red)" />
        <circle cx="0" cy="-9" r="10.5" fill="url(#ld-pawn-red)" />
        <ellipse cx="-3.5" cy="-13" rx="3.2" ry="2.2" fill="#ffffff" opacity="0.7" transform="rotate(-28 -3.5 -13)" />
      </g>

      {/* Green Pawn */}
      <g transform="translate(226 68)" filter="url(#ld-shadow)">
        <ellipse cx="0" cy="21" rx="13" ry="5.5" fill="#042f2e" opacity="0.45" />
        <path d="M-11 19 C-9 4 -3.5 -3 0 -3 C3.5 -3 9 4 11 19 Z" fill="url(#ld-pawn-green)" />
        <circle cx="0" cy="-8" r="9.5" fill="url(#ld-pawn-green)" />
        <ellipse cx="-3" cy="-11.5" rx="3" ry="2" fill="#ffffff" opacity="0.7" transform="rotate(-28 -3 -11.5)" />
      </g>

      {/* Blue Pawn */}
      <g transform="translate(158 164)" filter="url(#ld-shadow)">
        <ellipse cx="0" cy="22" rx="14" ry="6" fill="#042f2e" opacity="0.45" />
        <path d="M-12 20 C-10 4 -4 -4 0 -4 C4 -4 10 4 12 20 Z" fill="url(#ld-pawn-blue)" />
        <circle cx="0" cy="-9" r="10.5" fill="url(#ld-pawn-blue)" />
        <ellipse cx="-3.5" cy="-13" rx="3.2" ry="2.2" fill="#ffffff" opacity="0.75" transform="rotate(-28 -3.5 -13)" />
      </g>

      {/* Yellow Pawn */}
      <g transform="translate(216 142)" filter="url(#ld-shadow)">
        <ellipse cx="0" cy="20" rx="12" ry="5" fill="#042f2e" opacity="0.45" />
        <path d="M-10.5 18 C-8.5 3 -3 -3 0 -3 C3 -3 8.5 3 10.5 18 Z" fill="url(#ld-pawn-yellow)" />
        <circle cx="0" cy="-8" r="9" fill="url(#ld-pawn-yellow)" />
        <ellipse cx="-3" cy="-11" rx="2.8" ry="2" fill="#ffffff" opacity="0.75" transform="rotate(-28 -3 -11)" />
      </g>

      {/* Big Glossy 3D Dice (Front Right) */}
      <g transform="translate(312 132) rotate(-8)" filter="url(#ld-shadow)">
        {/* Shadow */}
        <ellipse cx="4" cy="48" rx="42" ry="12" fill="#021f19" opacity="0.5" />
        {/* Top Face */}
        <polygon points="0,-38 40,-18 0,2 -40,-18" fill="url(#ld-dice-top)" stroke="#ffffff" strokeWidth="1.5" />
        {/* Left Face */}
        <polygon points="-40,-18 0,2 0,44 -40,24" fill="url(#ld-dice-left)" />
        {/* Right Face */}
        <polygon points="40,-18 0,2 0,44 40,24" fill="url(#ld-dice-right)" />

        {/* Glossy corner highlight */}
        <path d="M-32 -16 L0 -32 L32 -16" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.9" />

        {/* Pips on Top (5) */}
        <g fill="#e11d48">
          <ellipse cx="0" cy="-18" rx="5" ry="3.2" />
          <ellipse cx="-16" cy="-18" rx="4.2" ry="2.7" />
          <ellipse cx="16" cy="-18" rx="4.2" ry="2.7" />
          <ellipse cx="0" cy="-27" rx="4.2" ry="2.7" />
          <ellipse cx="0" cy="-9" rx="4.2" ry="2.7" />
        </g>

        {/* Pips on Left (3) */}
        <g fill="#1e293b">
          <ellipse cx="-29" cy="-1" rx="3.4" ry="4.2" transform="rotate(24 -29 -1)" />
          <ellipse cx="-20" cy="13" rx="3.4" ry="4.2" transform="rotate(24 -20 13)" />
          <ellipse cx="-11" cy="27" rx="3.4" ry="4.2" transform="rotate(24 -11 27)" />
        </g>

        {/* Pips on Right (2) */}
        <g fill="#1e293b">
          <ellipse cx="13" cy="13" rx="3.4" ry="4.2" transform="rotate(-24 13 13)" />
          <ellipse cx="27" cy="14" rx="3.4" ry="4.2" transform="rotate(-24 27 14)" />
        </g>
      </g>
    </svg>
  );
}

function SheepBattleArt() {
  return (
    <svg
      viewBox="0 0 400 240"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sb-sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1d6fd6" />
          <stop offset="56%" stopColor="#5cc5ff" />
          <stop offset="100%" stopColor="#fde68a" />
        </linearGradient>
        <linearGradient id="sb-hill-far" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4ade80" />
          <stop offset="100%" stopColor="#15803d" />
        </linearGradient>
        <linearGradient id="sb-hill-near" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#84cc16" />
          <stop offset="55%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#14532d" />
        </linearGradient>
        <radialGradient id="sb-wool" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="72%" stopColor="#eef2ff" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </radialGradient>
        <radialGradient id="sb-wool-dark" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="62%" stopColor="#475569" />
          <stop offset="100%" stopColor="#1e293b" />
        </radialGradient>
        <linearGradient id="sb-wood" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="50%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
        <filter id="sb-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#0f3d1d" floodOpacity="0.45" />
        </filter>
      </defs>

      {/* Sky */}
      <rect width="400" height="240" fill="url(#sb-sky)" />

      {/* Warm Sun */}
      <circle cx="200" cy="72" r="46" fill="#fef08a" opacity="0.32" />
      <circle cx="200" cy="72" r="24" fill="#fef9c3" opacity="0.9" />

      {/* Fluffy Clouds */}
      <g fill="#ffffff" opacity="0.92">
        <path d="M40 58 Q40 42 58 42 Q66 28 84 32 Q100 30 106 44 Q120 46 118 60 Z" />
        <path d="M276 48 Q276 34 292 34 Q300 22 318 26 Q332 24 338 38 Q350 40 348 52 Z" />
        <path d="M150 32 Q150 22 162 22 Q170 14 184 18 Q192 20 192 32 Z" opacity="0.7" />
      </g>

      {/* Far Meadow Hill */}
      <path d="M0 148 Q105 98 210 132 T400 120 L400 240 L0 240 Z" fill="url(#sb-hill-far)" />

      {/* Wooden Ranch Fence along ridge */}
      <g fill="url(#sb-wood)" stroke="#451a03" strokeWidth="1">
        <rect x="0" y="138" width="400" height="6" />
        <rect x="0" y="152" width="400" height="6" />
        <rect x="28" y="128" width="10" height="40" rx="2" />
        <rect x="88" y="124" width="10" height="42" rx="2" />
        <rect x="148" y="126" width="10" height="42" rx="2" />
        <rect x="242" y="126" width="10" height="42" rx="2" />
        <rect x="302" y="122" width="10" height="44" rx="2" />
        <rect x="362" y="120" width="10" height="44" rx="2" />
      </g>

      {/* Foreground Rolling Hill */}
      <path d="M0 158 Q190 124 400 162 L400 240 L0 240 Z" fill="url(#sb-hill-near)" />
      <path d="M0 158 Q190 124 400 162" fill="none" stroke="#bef264" strokeWidth="3" opacity="0.55" />

      {/* Clash Burst & Speed Lines at Center */}
      <g transform="translate(200 146)">
        <path
          d="M0 -30 L8 -10 L28 -14 L14 2 L24 22 L4 12 L-10 28 L-10 8 L-28 2 L-12 -10 Z"
          fill="#fef08a"
          opacity="0.92"
        />
        <circle cx="0" cy="0" r="10" fill="#ffffff" />
      </g>

      {/* White Hero Sheep (Left charging right) */}
      <g transform="translate(120 146) rotate(-4)" filter="url(#sb-shadow)">
        {/* Ground shadow */}
        <ellipse cx="4" cy="40" rx="46" ry="10" fill="#0d3b1b" opacity="0.4" />
        {/* Legs */}
        <rect x="-26" y="18" width="9" height="22" rx="4" fill="#1e293b" />
        <rect x="-8" y="20" width="9" height="20" rx="4" fill="#334155" />
        <rect x="16" y="17" width="9" height="22" rx="4" fill="#1e293b" />
        {/* Fluffy Wool Body */}
        <g fill="url(#sb-wool)">
          <circle cx="-26" cy="2" r="21" />
          <circle cx="-6" cy="-12" r="23" />
          <circle cx="16" cy="-4" r="20" />
          <circle cx="-4" cy="10" r="22" />
          <circle cx="16" cy="10" r="18" />
        </g>
        {/* Head */}
        <g transform="translate(36 -2)">
          <ellipse cx="0" cy="2" rx="18" ry="15" fill="#1e293b" />
          <ellipse cx="-14" cy="-6" rx="9" ry="4.5" fill="#334155" transform="rotate(-32 -14 -6)" />
          <circle cx="6" cy="-1" r="4.5" fill="#ffffff" />
          <circle cx="7.5" cy="-1" r="2.3" fill="#0f172a" />
          {/* Determined brow */}
          <line x1="1" y1="-7" x2="11" y2="-4" stroke="#f8fafc" strokeWidth="2.4" strokeLinecap="round" />
          {/* Fluffy top tuft */}
          <circle cx="-2" cy="-12" r="8" fill="#ffffff" />
          <circle cx="5" cy="-10" r="6" fill="#f1f5f9" />
        </g>
      </g>

      {/* Dark Rival Sheep (Right charging left) */}
      <g transform="translate(282 146) rotate(4)" filter="url(#sb-shadow)">
        <ellipse cx="-4" cy="40" rx="46" ry="10" fill="#0d3b1b" opacity="0.4" />
        {/* Legs */}
        <rect x="-25" y="17" width="9" height="22" rx="4" fill="#0f172a" />
        <rect x="-2" y="20" width="9" height="20" rx="4" fill="#1e293b" />
        <rect x="17" y="18" width="9" height="22" rx="4" fill="#0f172a" />
        {/* Fluffy Dark Wool Body */}
        <g fill="url(#sb-wool-dark)">
          <circle cx="24" cy="2" r="21" />
          <circle cx="6" cy="-12" r="23" />
          <circle cx="-16" cy="-4" r="20" />
          <circle cx="4" cy="10" r="22" />
          <circle cx="-16" cy="10" r="18" />
        </g>
        {/* Head */}
        <g transform="translate(-36 -2)">
          <ellipse cx="0" cy="2" rx="18" ry="15" fill="#0f172a" />
          <ellipse cx="14" cy="-6" rx="9" ry="4.5" fill="#1e293b" transform="rotate(32 14 -6)" />
          <circle cx="-6" cy="-1" r="4.5" fill="#fef08a" />
          <circle cx="-7.5" cy="-1" r="2.3" fill="#0f172a" />
          <line x1="-1" y1="-7" x2="-11" y2="-4" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="2" cy="-12" r="8" fill="#64748b" />
          <circle cx="-5" cy="-10" r="6" fill="#475569" />
        </g>
      </g>
    </svg>
  );
}

function RangDhamakaArt() {
  return (
    <svg
      viewBox="0 0 400 240"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="rd-bg" cx="50%" cy="46%" r="72%">
          <stop offset="0%" stopColor="#9333ea" />
          <stop offset="55%" stopColor="#3b0764" />
          <stop offset="100%" stopColor="#12052b" />
        </radialGradient>
        <radialGradient id="rd-burst" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#facc15" stopOpacity="0.65" />
          <stop offset="55%" stopColor="#ec4899" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#7e22ce" stopOpacity="0" />
        </radialGradient>
        <filter id="rd-shadow" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#130324" floodOpacity="0.6" />
        </filter>
      </defs>

      <rect width="400" height="240" fill="url(#rd-bg)" />
      <circle cx="200" cy="118" r="145" fill="url(#rd-burst)" />

      {/* Organic Paint Splashes */}
      <g>
        <path
          d="M196 112 C136 52 96 48 76 72 C56 96 108 110 176 124 Z"
          fill="#06b6d4"
          opacity="0.88"
        />
        <path
          d="M206 106 C260 36 312 34 328 62 C344 90 278 106 218 122 Z"
          fill="#f43f5e"
          opacity="0.88"
        />
        <path
          d="M198 128 C144 166 106 184 96 206 C140 198 184 168 208 134 Z"
          fill="#facc15"
          opacity="0.92"
        />
        <path
          d="M214 126 C268 170 302 190 330 192 C310 162 270 144 222 120 Z"
          fill="#22c55e"
          opacity="0.9"
        />
        <circle cx="62" cy="48" r="11" fill="#facc15" />
        <circle cx="348" cy="118" r="10" fill="#38bdf8" />
        <circle cx="318" cy="42" r="8" fill="#a855f7" />
        <circle cx="78" cy="170" r="8" fill="#fb7185" />
      </g>

      {/* 3D Isometric Exploding Cubes */}
      {/* Cube 1 - Top Left Cyan */}
      <g transform="translate(124 78) rotate(-18)" filter="url(#rd-shadow)">
        <polygon points="0,-24 24,-11 0,2 -24,-11" fill="#67e8f9" />
        <polygon points="-24,-11 0,2 0,28 -24,15" fill="#06b6d4" />
        <polygon points="24,-11 0,2 0,28 24,15" fill="#0e7490" />
        <path d="M-16 -9 L0 -18 L16 -9" stroke="#ffffff" strokeWidth="2" fill="none" opacity="0.8" />
      </g>

      {/* Cube 2 - Top Right Pink */}
      <g transform="translate(278 72) rotate(16)" filter="url(#rd-shadow)">
        <polygon points="0,-25 25,-12 0,1 -25,-12" fill="#f9a8d4" />
        <polygon points="-25,-12 0,1 0,28 -25,15" fill="#ec4899" />
        <polygon points="25,-12 0,1 0,28 25,15" fill="#9d174d" />
        <path d="M-17 -10 L0 -19 L17 -10" stroke="#ffffff" strokeWidth="2" fill="none" opacity="0.8" />
      </g>

      {/* Cube 3 - Center Giant Amber Gold */}
      <g transform="translate(200 116) rotate(-6)" filter="url(#rd-shadow)">
        <polygon points="0,-36 36,-17 0,2 -36,-17" fill="#fef08a" />
        <polygon points="-36,-17 0,2 0,42 -36,23" fill="#f59e0b" />
        <polygon points="36,-17 0,2 0,42 36,23" fill="#b45309" />
        <path d="M-24 -14 L0 -27 L24 -14" stroke="#ffffff" strokeWidth="2.8" fill="none" opacity="0.9" />
      </g>

      {/* Cube 4 - Bottom Left Green */}
      <g transform="translate(132 162) rotate(22)" filter="url(#rd-shadow)">
        <polygon points="0,-22 22,-10 0,2 -22,-10" fill="#86efac" />
        <polygon points="-22,-10 0,2 0,26 -22,14" fill="#22c55e" />
        <polygon points="22,-10 0,2 0,26 22,14" fill="#15803d" />
      </g>

      {/* Cube 5 - Bottom Right Electric Orange/Red */}
      <g transform="translate(274 160) rotate(-20)" filter="url(#rd-shadow)">
        <polygon points="0,-23 23,-11 0,1 -23,-11" fill="#fdba74" />
        <polygon points="-23,-11 0,1 0,27 -23,15" fill="#f97316" />
        <polygon points="23,-11 0,1 0,27 23,15" fill="#c2410c" />
      </g>

      {/* Confetti Ribbons & Sparks */}
      <g>
        <rect x="64" y="110" width="14" height="6" rx="2" fill="#facc15" transform="rotate(-34 64 110)" />
        <rect x="172" y="34" width="14" height="6" rx="2" fill="#38bdf8" transform="rotate(28 172 34)" />
        <rect x="228" y="36" width="12" height="6" rx="2" fill="#4ade80" transform="rotate(-24 228 36)" />
        <rect x="330" y="84" width="14" height="6" rx="2" fill="#fef08a" transform="rotate(42 330 84)" />
        <rect x="212" y="188" width="16" height="6" rx="2" fill="#f472b6" transform="rotate(14 212 188)" />
        <path d="M90 88 L93 96 L101 99 L93 102 L90 110 L87 102 L79 99 L87 96 Z" fill="#ffffff" />
        <path d="M312 132 L315 139 L322 142 L315 145 L312 152 L309 145 L302 142 L309 139 Z" fill="#fef08a" />
      </g>
    </svg>
  );
}

function TeerPaheliArt() {
  return (
    <svg
      viewBox="0 0 400 240"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="tp-sky" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1e1b4b" />
          <stop offset="48%" stopColor="#9a3412" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
        <radialGradient id="tp-sun" cx="68%" cy="42%" r="48%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.85" />
          <stop offset="55%" stopColor="#fb923c" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#7c2d12" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="tp-wood" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fcd34d" />
          <stop offset="55%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
        <filter id="tp-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#1c0804" floodOpacity="0.55" />
        </filter>
      </defs>

      {/* Dramatic Sky */}
      <rect width="400" height="240" fill="url(#tp-sky)" />
      <circle cx="272" cy="102" r="130" fill="url(#tp-sun)" />

      {/* Distant Mountain Silhouettes */}
      <path d="M0 194 L72 136 L142 178 L224 126 L310 176 L400 132 L400 240 L0 240 Z" fill="#451a03" opacity="0.55" />
      <path d="M0 208 L92 166 L190 204 L290 158 L400 198 L400 240 L0 240 Z" fill="#270e04" opacity="0.72" />

      {/* Glowing Puzzle Trajectory Arcs */}
      <g fill="none" stroke="#fde68a" strokeWidth="2.5" strokeDasharray="7 7" opacity="0.65">
        <path d="M84 134 Q188 46 290 108" />
        <path d="M72 170 Q176 204 282 142" strokeOpacity="0.45" />
      </g>

      {/* 3D Archery Target (Right) */}
      <g transform="translate(292 114)" filter="url(#tp-shadow)">
        <g transform="scale(0.84 1)">
          {/* Thick wooden side rim */}
          <circle cx="10" cy="4" r="64" fill="#451a03" />
          {/* Rings */}
          <circle cx="0" cy="0" r="64" fill="#f8fafc" />
          <circle cx="0" cy="0" r="50" fill="#1e293b" />
          <circle cx="0" cy="0" r="38" fill="#0ea5e9" />
          <circle cx="0" cy="0" r="26" fill="#ef4444" />
          <circle cx="0" cy="0" r="14" fill="#facc15" />
          <circle cx="0" cy="0" r="6" fill="#ffffff" opacity="0.7" />
        </g>
      </g>

      {/* Recurve Bow (Foreground Left) */}
      <g transform="translate(76 122) rotate(-14)" filter="url(#tp-shadow)">
        {/* Taut Bowstring */}
        <line x1="-10" y1="-84" x2="-42" y2="0" stroke="#fef3c7" strokeWidth="2.5" />
        <line x1="-10" y1="84" x2="-42" y2="0" stroke="#fef3c7" strokeWidth="2.5" />
        {/* Wooden Bow Curve */}
        <path
          d="M-12 -88 C28 -52 30 52 -12 88"
          fill="none"
          stroke="url(#tp-wood)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M-10 -84 C24 -50 26 50 -10 84"
          fill="none"
          stroke="#fde68a"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.7"
        />
        {/* Leather Grip */}
        <rect x="12" y="-16" width="12" height="32" rx="4" fill="#7c2d12" stroke="#fef08a" strokeWidth="1.5" />
      </g>

      {/* Arrow #1 pinned into Bullseye */}
      <g transform="translate(292 114) rotate(-18)" filter="url(#tp-shadow)">
        <line x1="-112" y1="0" x2="0" y2="0" stroke="#fde68a" strokeWidth="5" strokeLinecap="round" />
        <line x1="-112" y1="0" x2="0" y2="0" stroke="#92400e" strokeWidth="2" />
        {/* Feathers */}
        <polygon points="-112,0 -128,-12 -102,-10 -94,0" fill="#ef4444" />
        <polygon points="-112,0 -128,12 -102,10 -94,0" fill="#facc15" />
        {/* Impact burst */}
        <circle cx="0" cy="0" r="10" fill="#ffffff" opacity="0.85" />
      </g>

      {/* Arrow #2 flying mid-air */}
      <g transform="translate(206 150) rotate(-14)" filter="url(#tp-shadow)">
        <line x1="-90" y1="0" x2="26" y2="0" stroke="#fef3c7" strokeWidth="4.5" strokeLinecap="round" />
        <polygon points="34,0 16,-8 20,0 16,8" fill="#e2e8f0" />
        <polygon points="-86,0 -100,-10 -78,-9 -72,0" fill="#38bdf8" />
        <polygon points="-86,0 -100,10 -78,9 -72,0" fill="#0ea5e9" />
      </g>

      {/* Hit Sparks */}
      <g fill="#fef08a">
        <path d="M292 94 L295 103 L304 106 L295 109 L292 118 L289 109 L280 106 L289 103 Z" />
        <circle cx="268" cy="96" r="3" fill="#ffffff" />
        <circle cx="314" cy="132" r="2.5" fill="#ffffff" />
      </g>
    </svg>
  );
}

function CricketArt() {
  return (
    <svg
      viewBox="0 0 400 240"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cr-sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#071936" />
          <stop offset="56%" stopColor="#0c4a6e" />
          <stop offset="100%" stopColor="#0f766e" />
        </linearGradient>
        <linearGradient id="cr-turf" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#16a34a" />
          <stop offset="100%" stopColor="#064e3b" />
        </linearGradient>
        <linearGradient id="cr-pitch" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
        <linearGradient id="cr-beam-l" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef9c3" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#fef9c3" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="cr-beam-r" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fef9c3" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#fef9c3" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="cr-bat" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="55%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
        <radialGradient id="cr-ball" cx="32%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#ff6b81" />
          <stop offset="50%" stopColor="#dc2626" />
          <stop offset="100%" stopColor="#7f1d1d" />
        </radialGradient>
        <linearGradient id="cr-trail" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#facc15" stopOpacity="0" />
          <stop offset="60%" stopColor="#fde047" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.95" />
        </linearGradient>
        <filter id="cr-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#041b13" floodOpacity="0.6" />
        </filter>
      </defs>

      {/* Night Stadium Sky */}
      <rect width="400" height="240" fill="url(#cr-sky)" />

      {/* Floodlight Volumetric Beams */}
      <polygon points="48,30 220,165 110,190" fill="url(#cr-beam-l)" />
      <polygon points="352,30 180,165 290,190" fill="url(#cr-beam-r)" />

      {/* Stadium Bowl Silhouette & Crowd Lights */}
      <path d="M0 116 Q200 84 400 116 L400 154 L0 154 Z" fill="#0b2545" />
      <path d="M0 124 Q200 94 400 124" fill="none" stroke="#38bdf8" strokeWidth="2" opacity="0.35" />

      {/* Left Floodlight Tower */}
      <g>
        <line x1="48" y1="36" x2="36" y2="122" stroke="#64748b" strokeWidth="5" />
        <rect x="28" y="20" width="40" height="22" rx="4" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.5" />
        <g fill="#fef9c3">
          <circle cx="36" cy="27" r="3" />
          <circle cx="48" cy="27" r="3" />
          <circle cx="60" cy="27" r="3" />
          <circle cx="36" cy="35" r="3" />
          <circle cx="48" cy="35" r="3" />
          <circle cx="60" cy="35" r="3" />
        </g>
      </g>

      {/* Right Floodlight Tower */}
      <g>
        <line x1="352" y1="36" x2="364" y2="122" stroke="#64748b" strokeWidth="5" />
        <rect x="332" y="20" width="40" height="22" rx="4" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.5" />
        <g fill="#fef9c3">
          <circle cx="340" cy="27" r="3" />
          <circle cx="352" cy="27" r="3" />
          <circle cx="364" cy="27" r="3" />
          <circle cx="340" cy="35" r="3" />
          <circle cx="352" cy="35" r="3" />
          <circle cx="364" cy="35" r="3" />
        </g>
      </g>

      {/* Lush Striped Turf Field */}
      <path d="M0 140 Q200 116 400 140 L400 240 L0 240 Z" fill="url(#cr-turf)" />
      <g opacity="0.16" fill="#bef264">
        <polygon points="0,164 400,164 400,186 0,186" />
        <polygon points="0,204 400,204 400,226 0,226" />
      </g>

      {/* Perspective Cricket Pitch */}
      <polygon points="154,138 246,138 294,240 106,240" fill="url(#cr-pitch)" />
      <line x1="138" y1="168" x2="262" y2="168" stroke="#ffffff" strokeWidth="2.5" opacity="0.8" />
      <line x1="118" y1="214" x2="282" y2="214" stroke="#ffffff" strokeWidth="3" opacity="0.85" />

      {/* 3 Wooden Stumps & Bails */}
      <g transform="translate(200 162)" filter="url(#cr-shadow)">
        <rect x="-15" y="-36" width="5.5" height="44" rx="2" fill="#fde047" />
        <rect x="-2.75" y="-36" width="5.5" height="44" rx="2" fill="#facc15" />
        <rect x="9.5" y="-36" width="5.5" height="44" rx="2" fill="#fde047" />
        {/* Bails */}
        <rect x="-14" y="-40" width="12" height="4" rx="2" fill="#f59e0b" />
        <rect x="2" y="-40" width="12" height="4" rx="2" fill="#f59e0b" />
      </g>

      {/* Flying Ball Comet Trail */}
      <path d="M168 156 Q234 114 316 58" fill="none" stroke="url(#cr-trail)" strokeWidth="14" strokeLinecap="round" />

      {/* Cricket Bat Swinging Dramatically */}
      <g transform="translate(132 148) rotate(-32)" filter="url(#cr-shadow)">
        {/* Handle */}
        <rect x="-6" y="-76" width="12" height="46" rx="5" fill="#1e293b" />
        <line x1="-6" y1="-64" x2="6" y2="-64" stroke="#22c55e" strokeWidth="3" />
        <line x1="-6" y1="-56" x2="6" y2="-56" stroke="#22c55e" strokeWidth="3" />
        <line x1="-6" y1="-48" x2="6" y2="-48" stroke="#22c55e" strokeWidth="3" />
        {/* Blade */}
        <rect x="-16" y="-32" width="32" height="92" rx="6" fill="url(#cr-bat)" stroke="#78350f" strokeWidth="1.5" />
        <rect x="-4" y="-32" width="8" height="86" fill="#fef3c7" opacity="0.32" />
      </g>

      {/* Impact Star */}
      <g transform="translate(172 152)">
        <path d="M0 -18 L4 -5 L18 -4 L6 4 L10 18 L0 9 L-10 18 L-6 4 L-18 -4 L-4 -5 Z" fill="#fef08a" />
      </g>

      {/* Glossy Flying Cricket Ball */}
      <g transform="translate(316 58)" filter="url(#cr-shadow)">
        <circle cx="0" cy="0" r="22" fill="url(#cr-ball)" />
        {/* Stitched Seam */}
        <path d="M-16 -12 Q0 0 16 14" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeDasharray="3.5 2.5" />
        <path d="M-14 -16 Q2 -4 18 10" fill="none" stroke="#fecaca" strokeWidth="1.4" strokeDasharray="3 3" opacity="0.8" />
        {/* Gloss specular */}
        <ellipse cx="-7" cy="-9" rx="7" ry="4" fill="#ffffff" opacity="0.65" transform="rotate(-28 -7 -9)" />
      </g>
    </svg>
  );
}

function PowerWashCleanArt() {
  return (
    <svg
      viewBox="0 0 400 240"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="pw-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="55%" stopColor="#0369a1" />
          <stop offset="100%" stopColor="#0c2f4f" />
        </linearGradient>
        <linearGradient id="pw-dirty" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#786c52" />
          <stop offset="55%" stopColor="#5c5139" />
          <stop offset="100%" stopColor="#3c3424" />
        </linearGradient>
        <linearGradient id="pw-clean" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f0f9ff" />
          <stop offset="55%" stopColor="#bae6fd" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
        <linearGradient id="pw-jet" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
          <stop offset="48%" stopColor="#7dd3fc" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.08" />
        </linearGradient>
        <linearGradient id="pw-nozzle" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="45%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
        <linearGradient id="pw-brass" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#92400e" />
        </linearGradient>
        <radialGradient id="pw-bubble" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#e0f2fe" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.72" />
        </radialGradient>
        <filter id="pw-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#041e38" floodOpacity="0.55" />
        </filter>
      </defs>

      {/* Background */}
      <rect width="400" height="240" fill="url(#pw-bg)" />

      {/* Half-dirty Patio Surface (Bottom Left) */}
      <polygon points="0,126 196,62 184,240 0,240" fill="url(#pw-dirty)" />
      {/* Dirty Tile Lines */}
      <g stroke="#2c2416" strokeWidth="2.5" opacity="0.55">
        <line x1="0" y1="168" x2="190" y2="112" />
        <line x1="0" y1="212" x2="188" y2="162" />
        <line x1="64" y1="106" x2="46" y2="240" />
        <line x1="132" y1="84" x2="118" y2="240" />
      </g>
      {/* Moss & Mud Grime Blobs */}
      <g opacity="0.6">
        <ellipse cx="42" cy="186" rx="26" ry="12" fill="#3f6212" />
        <ellipse cx="118" cy="152" rx="30" ry="14" fill="#422006" />
        <ellipse cx="86" cy="212" rx="34" ry="12" fill="#365314" />
        <ellipse cx="148" cy="202" rx="22" ry="10" fill="#451a03" />
      </g>

      {/* Half-shiny Clean Patio Surface (Bottom Right) */}
      <polygon points="196,62 400,26 400,240 184,240" fill="url(#pw-clean)" />
      {/* Clean Tile Grid */}
      <g stroke="#ffffff" strokeWidth="2.5" opacity="0.8">
        <line x1="190" y1="112" x2="400" y2="82" />
        <line x1="188" y1="162" x2="400" y2="142" />
        <line x1="186" y1="212" x2="400" y2="202" />
        <line x1="258" y1="51" x2="262" y2="240" />
        <line x1="334" y1="38" x2="344" y2="240" />
      </g>
      {/* Glossy Clean Shine Streaks */}
      <polygon points="240,56 286,48 250,240 202,240" fill="#ffffff" opacity="0.32" />
      <polygon points="322,40 356,34 334,240 300,240" fill="#ffffff" opacity="0.22" />

      {/* Crisp Clean/Dirty Division Glow */}
      <line x1="196" y1="62" x2="184" y2="240" stroke="#ffffff" strokeWidth="3.5" opacity="0.85" />

      {/* High-Pressure Water Jet Fan */}
      <polygon points="122,74 238,144 170,186" fill="url(#pw-jet)" />
      <g stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.9">
        <line x1="122" y1="74" x2="218" y2="152" />
        <line x1="122" y1="74" x2="196" y2="168" opacity="0.75" />
        <line x1="122" y1="74" x2="226" y2="132" opacity="0.75" />
      </g>

      {/* Pressure Washer Wand & Brass Nozzle */}
      <g transform="translate(88 52) rotate(32)" filter="url(#pw-shadow)">
        <rect x="-86" y="-12" width="44" height="24" rx="6" fill="#0f172a" />
        <rect x="-42" y="-7" width="66" height="14" rx="3" fill="url(#pw-nozzle)" />
        {/* Brass Quick-Connect Collar & Tip */}
        <rect x="20" y="-10" width="14" height="20" rx="3" fill="url(#pw-brass)" />
        <polygon points="34,-8 46,-5 46,5 34,8" fill="url(#pw-brass)" />
        <line x1="-38" y1="-3" x2="18" y2="-3" stroke="#ffffff" strokeWidth="2" opacity="0.7" />
      </g>

      {/* Glossy Foam Bubbles & Spray Droplets */}
      <g filter="url(#pw-shadow)">
        <circle cx="196" cy="154" r="19" fill="url(#pw-bubble)" />
        <circle cx="222" cy="168" r="13" fill="url(#pw-bubble)" />
        <circle cx="174" cy="178" r="14" fill="url(#pw-bubble)" />
        <circle cx="236" cy="136" r="10" fill="url(#pw-bubble)" />
        <circle cx="152" cy="144" r="8" fill="url(#pw-bubble)" />
        <circle cx="256" cy="156" r="7" fill="url(#pw-bubble)" />
        <circle cx="188" cy="128" r="6" fill="#ffffff" opacity="0.9" />
      </g>

      {/* Bubble Specular Dots */}
      <g fill="#ffffff">
        <circle cx="190" cy="147" r="4" opacity="0.95" />
        <circle cx="218" cy="163" r="3" opacity="0.9" />
        <circle cx="169" cy="173" r="3" opacity="0.9" />
      </g>

      {/* Sparkling Shine Stars on Clean Surface */}
      <g fill="#ffffff">
        <path d="M294 94 L298 106 L310 110 L298 114 L294 126 L290 114 L278 110 L290 106 Z" />
        <path d="M348 158 L351 167 L360 170 L351 173 L348 182 L345 173 L336 170 L345 167 Z" opacity="0.92" />
        <path d="M256 196 L258 202 L264 204 L258 206 L256 212 L254 206 L248 204 L254 202 Z" opacity="0.85" />
        <circle cx="326" cy="74" r="3" opacity="0.85" />
        <circle cx="366" cy="112" r="2.5" opacity="0.85" />
      </g>
    </svg>
  );
}

function NutsAndBoltsArt() {
  return (
    <svg
      viewBox="0 0 400 240"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="nb-bg" cx="50%" cy="42%" r="72%">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="52%" stopColor="#26294b" />
          <stop offset="100%" stopColor="#0f1224" />
        </radialGradient>
        <linearGradient id="nb-wood" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c27a3a" />
          <stop offset="55%" stopColor="#8f4f1e" />
          <stop offset="100%" stopColor="#52290c" />
        </linearGradient>
        <linearGradient id="nb-plate-red" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fb7185" />
          <stop offset="100%" stopColor="#be123c" />
        </linearGradient>
        <linearGradient id="nb-plate-teal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2dd4bf" />
          <stop offset="100%" stopColor="#0f766e" />
        </linearGradient>
        <linearGradient id="nb-plate-amber" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
        <linearGradient id="nb-chrome" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="35%" stopColor="#cbd5e1" />
          <stop offset="70%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#e2e8f0" />
        </linearGradient>
        <linearGradient id="nb-brass" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="50%" stopColor="#eab308" />
          <stop offset="100%" stopColor="#854d0e" />
        </linearGradient>
        <filter id="nb-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#090b18" floodOpacity="0.62" />
        </filter>
      </defs>

      {/* Background */}
      <rect width="400" height="240" fill="url(#nb-bg)" />

      {/* Workshop Wooden Puzzle Board */}
      <g transform="translate(184 128) rotate(-4)" filter="url(#nb-shadow)">
        <rect x="-138" y="-86" width="276" height="172" rx="18" fill="#3a1c08" transform="translate(0 10)" />
        <rect x="-138" y="-86" width="276" height="172" rx="18" fill="url(#nb-wood)" stroke="#e0a96d" strokeWidth="2.5" />
        {/* Wood grain subtle lines */}
        <g stroke="#6b3712" strokeWidth="2" opacity="0.35">
          <line x1="-126" y1="-54" x2="126" y2="-54" />
          <line x1="-126" y1="-18" x2="126" y2="-18" />
          <line x1="-126" y1="22" x2="126" y2="22" />
          <line x1="-126" y1="58" x2="126" y2="58" />
        </g>

        {/* Empty threaded hole slots */}
        <g fill="#231004" stroke="#d4a373" strokeWidth="1.5">
          <circle cx="-106" cy="-54" r="10" />
          <circle cx="106" cy="-54" r="10" />
          <circle cx="-106" cy="54" r="10" />
          <circle cx="106" cy="54" r="10" />
        </g>

        {/* Coloured Metal Plate 1 (Amber diagonal) */}
        <g transform="translate(-14 14) rotate(22)" filter="url(#nb-shadow)">
          <rect x="-78" y="-22" width="156" height="44" rx="22" fill="url(#nb-plate-amber)" stroke="#fef9c3" strokeWidth="2" />
          <circle cx="-54" cy="0" r="8" fill="#451a03" />
          <circle cx="54" cy="0" r="8" fill="#451a03" />
        </g>

        {/* Coloured Metal Plate 2 (Teal horizontal) */}
        <g transform="translate(-12 -24) rotate(-14)" filter="url(#nb-shadow)">
          <rect x="-86" y="-22" width="172" height="44" rx="22" fill="url(#nb-plate-teal)" stroke="#ccfbf1" strokeWidth="2" />
          <circle cx="-62" cy="0" r="8.5" fill="#042f2e" />
          <circle cx="0" cy="0" r="8.5" fill="#042f2e" />
          <circle cx="62" cy="0" r="8.5" fill="#042f2e" />
        </g>

        {/* Coloured Metal Plate 3 (Coral vertical-angled) */}
        <g transform="translate(26 4) rotate(-52)" filter="url(#nb-shadow)">
          <rect x="-68" y="-20" width="136" height="40" rx="20" fill="url(#nb-plate-red)" stroke="#ffe4e6" strokeWidth="2" />
          <circle cx="-46" cy="0" r="8" fill="#4c0519" />
          <circle cx="46" cy="0" r="8" fill="#4c0519" />
        </g>
      </g>

      {/* Big 3D Threaded Brass Bolt (Top Left) */}
      <g transform="translate(78 72) rotate(-26)" filter="url(#nb-shadow)">
        {/* Shaft + Threads */}
        <rect x="-12" y="-8" width="24" height="58" rx="4" fill="#92400e" />
        <g stroke="#fde047" strokeWidth="3.5" strokeLinecap="round">
          <line x1="-13" y1="4" x2="13" y2="10" />
          <line x1="-13" y1="15" x2="13" y2="21" />
          <line x1="-13" y1="26" x2="13" y2="32" />
          <line x1="-13" y1="37" x2="13" y2="43" />
        </g>
        {/* Hex Head */}
        <polygon points="0,-28 24,-14 24,2 0,14 -24,2 -24,-14" fill="url(#nb-brass)" stroke="#fef9c3" strokeWidth="1.5" />
        <ellipse cx="-6" cy="-10" rx="9" ry="4" fill="#ffffff" opacity="0.45" />
      </g>

      {/* Shiny 3D Chrome Hex Nut (Bottom Left) */}
      <g transform="translate(120 172)" filter="url(#nb-shadow)">
        <polygon points="0,-24 23,-11 23,11 0,24 -23,11 -23,-11" fill="#475569" transform="translate(0 7)" />
        <polygon points="0,-24 23,-11 23,11 0,24 -23,11 -23,-11" fill="url(#nb-chrome)" stroke="#ffffff" strokeWidth="1.5" />
        <circle cx="0" cy="0" r="10.5" fill="#1e293b" stroke="#94a3b8" strokeWidth="2" />
        <path d="M-8 -4 A9 9 0 0 1 8 -4" stroke="#e2e8f0" strokeWidth="1.5" fill="none" opacity="0.5" />
      </g>

      {/* Fastened Slotted Screw Heads on Plates */}
      <g filter="url(#nb-shadow)">
        <g transform="translate(168 106)">
          <circle cx="0" cy="0" r="14" fill="url(#nb-chrome)" stroke="#ffffff" strokeWidth="1.5" />
          <line x1="-8" y1="-4" x2="8" y2="4" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
        </g>
        <g transform="translate(226 144)">
          <circle cx="0" cy="0" r="14" fill="url(#nb-brass)" stroke="#fef9c3" strokeWidth="1.5" />
          <line x1="-7" y1="5" x2="7" y2="-5" stroke="#451a03" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      </g>

      {/* Shiny Chrome Open-End Wrench (Right Foreground) */}
      <g transform="translate(310 122) rotate(32)" filter="url(#nb-shadow)">
        {/* Wrench Shaft */}
        <rect x="-13" y="-68" width="26" height="148" rx="10" fill="url(#nb-chrome)" stroke="#ffffff" strokeWidth="1.5" />
        <rect x="-4" y="-50" width="8" height="110" rx="4" fill="#475569" opacity="0.45" />
        {/* Top Open Jaw */}
        <path
          d="M-26 -80 A28 28 0 1 1 26 -80 L14 -58 L8 -74 L-8 -74 L-14 -58 Z"
          fill="url(#nb-chrome)"
          stroke="#ffffff"
          strokeWidth="1.5"
        />
        {/* Bottom Ring Jaw */}
        <circle cx="0" cy="82" r="24" fill="url(#nb-chrome)" stroke="#ffffff" strokeWidth="1.5" />
        <polygon points="0,70 11,76 11,88 0,94 -11,88 -11,76" fill="#1e293b" />
        {/* Metallic Glint */}
        <path d="M-8 -44 L-8 46" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
      </g>

      {/* Crisp Specular Sparkles */}
      <g fill="#ffffff">
        <path d="M168 48 L171 56 L179 59 L171 62 L168 70 L165 62 L157 59 L165 56 Z" opacity="0.9" />
        <path d="M300 54 L302 60 L308 62 L302 64 L300 70 L298 64 L292 62 L298 60 Z" opacity="0.85" />
      </g>
    </svg>
  );
}
