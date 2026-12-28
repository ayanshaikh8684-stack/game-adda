export function FruitCutArt() {
  return (
    <svg
      viewBox="0 0 400 240"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="fc2-studio" cx="50%" cy="44%" r="78%">
          <stop offset="0%" stopColor="#ff7c3a" />
          <stop offset="40%" stopColor="#b01936" />
          <stop offset="78%" stopColor="#3c0819" />
          <stop offset="100%" stopColor="#14020a" />
        </radialGradient>
        <radialGradient id="fc2-rim" cx="68%" cy="22%" r="48%">
          <stop offset="0%" stopColor="#ffe8a3" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#ff5f1f" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="fc2-vig" cx="50%" cy="50%" r="65%">
          <stop offset="55%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#090106" stopOpacity="0.68" />
        </radialGradient>

        {/* Watermelon Flesh with multi-stop depth */}
        <radialGradient id="fc2-flesh" cx="38%" cy="30%" r="76%">
          <stop offset="0%" stopColor="#ff6b81" />
          <stop offset="32%" stopColor="#e81d3f" />
          <stop offset="72%" stopColor="#a80d28" />
          <stop offset="100%" stopColor="#650516" />
        </radialGradient>
        <linearGradient id="fc2-rind" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#65d46e" />
          <stop offset="42%" stopColor="#1f8c43" />
          <stop offset="85%" stopColor="#0c4d21" />
          <stop offset="100%" stopColor="#062811" />
        </linearGradient>
        <linearGradient id="fc2-pith" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f5fbe6" />
          <stop offset="100%" stopColor="#c5d9a9" />
        </linearGradient>

        {/* Seed glossy gradient */}
        <radialGradient id="fc2-seed" cx="35%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#6b443d" />
          <stop offset="38%" stopColor="#2a1110" />
          <stop offset="100%" stopColor="#090304" />
        </radialGradient>

        {/* Orange realistic citrus */}
        <radialGradient id="fc2-orange-rind" cx="32%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#ffbc3b" />
          <stop offset="55%" stopColor="#ea580c" />
          <stop offset="100%" stopColor="#7c2d12" />
        </radialGradient>
        <radialGradient id="fc2-orange-pulp" cx="42%" cy="36%" r="66%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="44%" stopColor="#fb923c" />
          <stop offset="85%" stopColor="#c2410c" />
          <stop offset="100%" stopColor="#7c2d12" />
        </radialGradient>

        {/* Forged steel blade gradient */}
        <linearGradient id="fc2-steel" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="28%" stopColor="#f8fafc" />
          <stop offset="48%" stopColor="#94a3b8" />
          <stop offset="72%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        <linearGradient id="fc2-swoosh" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#fef3c7" stopOpacity="0" />
          <stop offset="35%" stopColor="#bae6fd" stopOpacity="0.55" />
          <stop offset="75%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="fc2-drop" cx="30%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#ffe4e6" stopOpacity="0.95" />
          <stop offset="40%" stopColor="#fb7185" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#881337" stopOpacity="0.95" />
        </radialGradient>
        <radialGradient id="fc2-drop-or" cx="30%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#fef9c3" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#fb923c" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#9a3412" stopOpacity="0.95" />
        </radialGradient>

        {/* Fine crystalline pulp texture */}
        <filter id="fc2-pulp-tex" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" seed="7" result="noise" />
          <feColorMatrix type="matrix" values="1 0 0 0 0  0 0.25 0 0 0  0 0 0.3 0 0  0 0 0 0.28 0" in="noise" result="tinted" />
          <feComposite in="tinted" in2="SourceGraphic" operator="atop" />
        </filter>
        <filter id="fc2-dof" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
        <filter id="fc2-shadow" x="-24%" y="-24%" width="148%" height="148%">
          <feDropShadow dx="0" dy="12" stdDeviation="9" floodColor="#19020a" floodOpacity="0.72" />
        </filter>
        <pattern id="fc2-rind-stripes" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)">
          <rect width="26" height="26" fill="transparent" />
          <path d="M4 0 Q9 13 4 26 L12 26 Q17 13 12 0 Z" fill="#083817" opacity="0.45" />
        </pattern>
      </defs>

      {/* Studio backdrop */}
      <rect width="400" height="240" fill="url(#fc2-studio)" />
      <circle cx="280" cy="48" r="150" fill="url(#fc2-rim)" />

      {/* Background Out-of-focus Fruit Slices (Depth of Field) */}
      <g filter="url(#fc2-dof)" opacity="0.5">
        <g transform="translate(56 48) rotate(-28)">
          <circle cx="0" cy="0" r="30" fill="#7c2d12" />
          <circle cx="0" cy="0" r="26" fill="#fb923c" />
          <circle cx="0" cy="0" r="18" fill="#fef08a" />
        </g>
        <g transform="translate(342 52) rotate(22)">
          <circle cx="0" cy="0" r="34" fill="#3f6212" />
          <circle cx="0" cy="0" r="28" fill="#a3e635" />
          <ellipse cx="0" cy="0" rx="10" ry="7" fill="#ecfccb" />
        </g>
      </g>

      {/* Atmospheric Spray Mist */}
      <g opacity="0.22" filter="url(#fc2-dof)">
        <ellipse cx="195" cy="118" rx="125" ry="42" fill="#fda4af" transform="rotate(-18 195 118)" />
        <ellipse cx="265" cy="148" rx="75" ry="30" fill="#fdba74" transform="rotate(14 265 148)" />
      </g>

      {/* Main Photoreal Watermelon Slice - Back Cut Half */}
      <g transform="translate(152 88) rotate(-24)" filter="url(#fc2-shadow)">
        {/* 3D Rind underside thickness */}
        <path d="M-84 8 A84 84 0 0 0 84 8 L84 0 A84 84 0 0 1 -84 0 Z" fill="#062611" />
        <path d="M-84 0 A84 84 0 0 0 84 0 Z" fill="url(#fc2-rind)" />
        <path d="M-84 0 A84 84 0 0 0 84 0 Z" fill="url(#fc2-rind-stripes)" />
        {/* Crisp pale pith ring */}
        <path d="M-74 0 A74 74 0 0 0 74 0 Z" fill="url(#fc2-pith)" />
        {/* Juicy textured flesh */}
        <path d="M-67 0 A67 67 0 0 0 67 0 Z" fill="url(#fc2-flesh)" filter="url(#fc2-pulp-tex)" />
        {/* Fibrous vascular lines */}
        <g stroke="#fda4af" strokeWidth="1.2" opacity="0.32" fill="none">
          <path d="M0 4 Q-22 22 -42 36" />
          <path d="M0 4 Q-6 28 -12 52" />
          <path d="M0 4 Q16 26 28 48" />
          <path d="M0 4 Q32 18 52 28" />
        </g>
        {/* Top wet specular gloss */}
        <path d="M-62 3 Q0 12 62 3" fill="none" stroke="#ffffff" strokeWidth="3.5" opacity="0.48" strokeLinecap="round" />
        <ellipse cx="-24" cy="18" rx="22" ry="6" fill="#ffc2d1" opacity="0.36" />
        {/* Seeds with recessed cavities & specular dots */}
        {[
          [-38, 22, -24],
          [-18, 38, -10],
          [4, 42, 4],
          [26, 36, 18],
          [44, 20, 32],
          [-4, 20, -2],
          [16, 18, 12],
        ].map(([x, y, rot], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}>
            <ellipse cx="0" cy="0" rx="4.2" ry="6.2" fill="#4c0519" opacity="0.55" />
            <path d="M0 -5 C2.8 -1 3 3.2 0 4.5 C-3 3.2 -2.8 -1 0 -5 Z" fill="url(#fc2-seed)" />
            <ellipse cx="-0.9" cy="-1" rx="0.9" ry="1.8" fill="#ffffff" opacity="0.55" />
          </g>
        ))}
      </g>

      {/* Sliced Orange Half with Realistic Pulp Vesicles */}
      <g transform="translate(278 144) rotate(14)" filter="url(#fc2-shadow)">
        <ellipse cx="0" cy="10" rx="52" ry="48" fill="#5c1d07" />
        <circle cx="0" cy="0" r="52" fill="url(#fc2-orange-rind)" />
        {/* Pith ring */}
        <circle cx="0" cy="0" r="45" fill="#fff7e6" />
        <circle cx="0" cy="0" r="41" fill="url(#fc2-orange-pulp)" />
        {/* Radial segments */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((ang) => (
          <g key={ang} transform={`rotate(${ang})`}>
            <line x1="0" y1="-41" x2="0" y2="41" stroke="#fff7e6" strokeWidth="2.8" />
            <path d="M4 -35 Q12 -28 16 -14 L6 -6 Z" fill="#fef08a" opacity="0.28" />
            <ellipse cx="14" cy="-19" rx="2.2" ry="4.5" fill="#fffbeb" opacity="0.4" transform="rotate(24 14 -19)" />
            <ellipse cx="22" cy="-11" rx="2" ry="4" fill="#ea580c" opacity="0.45" transform="rotate(34 22 -11)" />
          </g>
        ))}
        {/* Center pith star */}
        <circle cx="0" cy="0" r="6.5" fill="#fff7e6" />
        {/* Wet citrus specular arc */}
        <path
          d="M-30 -24 A38 38 0 0 1 24 -30"
          fill="none"
          stroke="#ffffff"
          strokeWidth="4.5"
          strokeLinecap="round"
          opacity="0.58"
        />
      </g>

      {/* Lower Detached Watermelon Wedge */}
      <g transform="translate(116 176) rotate(12)" filter="url(#fc2-shadow)">
        <path d="M-52 0 A52 52 0 0 0 52 0 Z" fill="url(#fc2-rind)" />
        <path d="M-45 0 A45 45 0 0 0 45 0 Z" fill="url(#fc2-pith)" />
        <path d="M-40 0 A40 40 0 0 0 40 0 Z" fill="url(#fc2-flesh)" filter="url(#fc2-pulp-tex)" />
        <line x1="-40" y1="1.5" x2="40" y2="1.5" stroke="#ffffff" strokeWidth="2.2" opacity="0.55" />
        {[
          [-16, 16, -12],
          [2, 23, 0],
          [20, 14, 14],
        ].map(([x, y, rot], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}>
            <path d="M0 -4 C2.2 -1 2.4 2.5 0 3.6 C-2.4 2.5 -2.2 -1 0 -4 Z" fill="url(#fc2-seed)" />
            <ellipse cx="-0.7" cy="-0.8" rx="0.7" ry="1.3" fill="#ffffff" opacity="0.5" />
          </g>
        ))}
      </g>

      {/* Juice Droplets & Splash Arcs with Glassy 3D Reflections */}
      <g filter="url(#fc2-shadow)">
        <path d="M180 112 Q128 54 90 28 Q134 52 192 98 Z" fill="url(#fc2-drop)" opacity="0.88" />
        <path d="M214 102 Q264 52 316 32 Q272 68 228 112 Z" fill="url(#fc2-drop-or)" opacity="0.88" />
        {[
          [78, 62, 10, 'r'],
          [112, 42, 6, 'r'],
          [148, 30, 4.5, 'r'],
          [326, 98, 7.5, 'o'],
          [344, 142, 5.5, 'o'],
          [242, 198, 8.5, 'o'],
          [184, 198, 6, 'r'],
          [66, 144, 5, 'r'],
        ].map(([cx, cy, r, type], i) => (
          <g key={i}>
            <circle
              cx={cx as number}
              cy={cy as number}
              r={r as number}
              fill={type === 'r' ? 'url(#fc2-drop)' : 'url(#fc2-drop-or)'}
            />
            <circle
              cx={(cx as number) - (r as number) * 0.32}
              cy={(cy as number) - (r as number) * 0.34}
              r={(r as number) * 0.28}
              fill="#ffffff"
              opacity="0.88"
            />
          </g>
        ))}
      </g>

      {/* Forged Steel Blade Swoosh */}
      <g>
        <path d="M8 198 Q186 98 394 18 Q210 118 22 214 Z" fill="url(#fc2-swoosh)" />
        {/* Sharp metallic steel tip streaking across */}
        <path
          d="M126 144 Q256 76 382 22 L374 36 Q254 90 132 152 Z"
          fill="url(#fc2-steel)"
          opacity="0.92"
        />
        <path
          d="M28 196 Q192 104 378 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path d="M214 78 L218 89 L229 93 L218 97 L214 108 L210 97 L199 93 L210 89 Z" fill="#ffffff" />
      </g>

      {/* Vignette */}
      <rect width="400" height="240" fill="url(#fc2-vig)" />
    </svg>
  );
}

export function LudoKheloArt() {
  return (
    <svg
      viewBox="0 0 400 240"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="ld2-bg" cx="48%" cy="32%" r="76%">
          <stop offset="0%" stopColor="#1ca87d" />
          <stop offset="48%" stopColor="#0a5240" />
          <stop offset="100%" stopColor="#041916" />
        </radialGradient>
        <radialGradient id="ld2-lamp" cx="50%" cy="22%" r="58%">
          <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ld2-vig" cx="50%" cy="50%" r="68%">
          <stop offset="56%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#020c0b" stopOpacity="0.65" />
        </radialGradient>

        {/* Walnut Wood Grain */}
        <linearGradient id="ld2-wood" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d99a4e" />
          <stop offset="45%" stopColor="#8c501b" />
          <stop offset="100%" stopColor="#402008" />
        </linearGradient>
        <filter id="ld2-grain" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04 0.35" numOctaves="2" seed="11" result="g" />
          <feColorMatrix type="matrix" values="0.6 0 0 0 0  0 0.35 0 0 0  0 0 0.12 0 0  0 0 0 0.32 0" in="g" result="tg" />
          <feComposite in="tg" in2="SourceGraphic" operator="atop" />
        </filter>
        <filter id="ld2-felt" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="3" result="f" />
          <feColorMatrix type="matrix" values="0 0 0 0 0  0 0.25 0 0 0  0 0 0.2 0 0  0 0 0 0.14 0" in="f" result="tf" />
          <feComposite in="tf" in2="SourceGraphic" operator="atop" />
        </filter>

        {/* Glossy 3D Pawn Materials */}
        <radialGradient id="ld2-p-red" cx="32%" cy="22%" r="74%">
          <stop offset="0%" stopColor="#ff99aa" />
          <stop offset="32%" stopColor="#e11d48" />
          <stop offset="76%" stopColor="#9f1239" />
          <stop offset="100%" stopColor="#4c0519" />
        </radialGradient>
        <radialGradient id="ld2-p-blue" cx="32%" cy="22%" r="74%">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="32%" stopColor="#2563eb" />
          <stop offset="76%" stopColor="#1e3a8a" />
          <stop offset="100%" stopColor="#0f172a" />
        </radialGradient>
        <radialGradient id="ld2-p-green" cx="32%" cy="22%" r="74%">
          <stop offset="0%" stopColor="#86efac" />
          <stop offset="32%" stopColor="#16a34a" />
          <stop offset="76%" stopColor="#14532d" />
          <stop offset="100%" stopColor="#052e16" />
        </radialGradient>
        <radialGradient id="ld2-p-gold" cx="32%" cy="22%" r="74%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="32%" stopColor="#f59e0b" />
          <stop offset="76%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#451a03" />
        </radialGradient>

        {/* Ivory Dice Shading */}
        <linearGradient id="ld2-ivory-top" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="65%" stopColor="#f5f0e1" />
          <stop offset="100%" stopColor="#dfd4ba" />
        </linearGradient>
        <linearGradient id="ld2-ivory-left" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#e8dfc8" />
          <stop offset="100%" stopColor="#9e9278" />
        </linearGradient>
        <linearGradient id="ld2-ivory-right" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#cfc5ab" />
          <stop offset="100%" stopColor="#726853" />
        </linearGradient>

        <filter id="ld2-shadow" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="12" stdDeviation="8" floodColor="#021712" floodOpacity="0.68" />
        </filter>
      </defs>

      {/* Tabletop Felt Backdrop */}
      <rect width="400" height="240" fill="url(#ld2-bg)" filter="url(#ld2-felt)" />
      <ellipse cx="200" cy="84" rx="220" ry="120" fill="url(#ld2-lamp)" />

      {/* Ground Ambient Occlusion Under Board */}
      <ellipse cx="188" cy="158" rx="166" ry="72" fill="#01120e" opacity="0.68" />

      {/* 3D Perspective Bevelled Wooden Board */}
      <g transform="translate(184 128)" filter="url(#ld2-shadow)">
        <g transform="scale(1 0.56) rotate(36)">
          {/* Thick extruded wooden slab */}
          <rect x="-116" y="-116" width="232" height="232" rx="18" fill="#321807" transform="translate(18 18)" />
          <rect x="-116" y="-116" width="232" height="232" rx="18" fill="url(#ld2-wood)" filter="url(#ld2-grain)" />
          {/* Inner brass trim */}
          <rect x="-104" y="-104" width="208" height="208" rx="10" fill="none" stroke="#fde68a" strokeWidth="2.5" opacity="0.7" />
          {/* Ivory lacquered play surface */}
          <rect x="-100" y="-100" width="200" height="200" rx="8" fill="#faf5e8" />

          {/* 4 Bevelled Corner Home Yards */}
          <rect x="-94" y="-94" width="74" height="74" rx="7" fill="#be123c" />
          <rect x="-90" y="-90" width="66" height="66" rx="5" fill="#e11d48" />
          <rect x="-78" y="-78" width="42" height="42" rx="6" fill="#fff1f2" />
          <circle cx="-67" cy="-67" r="7" fill="#9f1239" />
          <circle cx="-47" cy="-67" r="7" fill="#9f1239" />
          <circle cx="-67" cy="-47" r="7" fill="#9f1239" />
          <circle cx="-47" cy="-47" r="7" fill="#9f1239" />

          <rect x="20" y="-94" width="74" height="74" rx="7" fill="#15803d" />
          <rect x="24" y="-90" width="66" height="66" rx="5" fill="#22c55e" />
          <rect x="36" y="-78" width="42" height="42" rx="6" fill="#f0fdf4" />
          <circle cx="47" cy="-67" r="7" fill="#15803d" />
          <circle cx="67" cy="-67" r="7" fill="#15803d" />
          <circle cx="47" cy="-47" r="7" fill="#15803d" />
          <circle cx="67" cy="-47" r="7" fill="#15803d" />

          <rect x="-94" y="20" width="74" height="74" rx="7" fill="#1d4ed8" />
          <rect x="-90" y="24" width="66" height="66" rx="5" fill="#3b82f6" />
          <rect x="-78" y="36" width="42" height="42" rx="6" fill="#eff6ff" />
          <circle cx="-67" cy="47" r="7" fill="#1e3a8a" />
          <circle cx="-47" cy="47" r="7" fill="#1e3a8a" />
          <circle cx="-67" cy="67" r="7" fill="#1e3a8a" />
          <circle cx="-47" cy="67" r="7" fill="#1e3a8a" />

          <rect x="20" y="20" width="74" height="74" rx="7" fill="#b45309" />
          <rect x="24" y="24" width="66" height="66" rx="5" fill="#f59e0b" />
          <rect x="36" y="36" width="42" height="42" rx="6" fill="#fefce8" />
          <circle cx="47" cy="47" r="7" fill="#b45309" />
          <circle cx="67" cy="47" r="7" fill="#b45309" />
          <circle cx="47" cy="67" r="7" fill="#b45309" />
          <circle cx="67" cy="67" r="7" fill="#b45309" />

          {/* Home Run Bevelled Paths */}
          <rect x="-80" y="-7" width="60" height="14" rx="2" fill="#e11d48" />
          <rect x="-7" y="-80" width="14" height="60" rx="2" fill="#22c55e" />
          <rect x="20" y="-7" width="60" height="14" rx="2" fill="#f59e0b" />
          <rect x="-7" y="20" width="14" height="60" rx="2" fill="#3b82f6" />

          {/* Grid divisions */}
          <g stroke="#cbd5e1" strokeWidth="1.2" opacity="0.85">
            {[-80, -66, -52, -38, 38, 52, 66, 80].map((v) => (
              <g key={v}>
                <line x1={v} y1="-20" x2={v} y2="20" />
                <line x1="-20" y1={v} x2="20" y2={v} />
              </g>
            ))}
          </g>

          {/* Center Crown Star */}
          <polygon points="0,0 -20,-20 -20,20" fill="#e11d48" />
          <polygon points="0,0 -20,-20 20,-20" fill="#22c55e" />
          <polygon points="0,0 20,-20 20,20" fill="#f59e0b" />
          <polygon points="0,0 -20,20 20,20" fill="#3b82f6" />
          <circle cx="0" cy="0" r="7" fill="#fef08a" stroke="#ffffff" strokeWidth="1.5" />

          {/* Board Glass Lacquer Sheen */}
          <polygon points="-100,-100 30,-100 -100,40" fill="#ffffff" opacity="0.16" />
        </g>
      </g>

      {/* Realistic 3D Glossy Pawns with Contact Shadows & Rim Light */}
      {[
        { x: 112, y: 92, fill: 'url(#ld2-p-red)', scale: 1 },
        { x: 222, y: 66, fill: 'url(#ld2-p-green)', scale: 0.92 },
        { x: 156, y: 162, fill: 'url(#ld2-p-blue)', scale: 1.06 },
        { x: 222, y: 144, fill: 'url(#ld2-p-gold)', scale: 0.94 },
      ].map((p, i) => (
        <g key={i} transform={`translate(${p.x} ${p.y}) scale(${p.scale})`} filter="url(#ld2-shadow)">
          <ellipse cx="3" cy="24" rx="15" ry="6" fill="#031510" opacity="0.58" />
          {/* Sculpted lathe-turned pedestal base */}
          <ellipse cx="0" cy="20" rx="13" ry="5" fill={p.fill} />
          <path d="M-12 20 C-9 6 -5 -3 0 -3 C5 -3 9 6 12 20 Z" fill={p.fill} />
          {/* Collar ring */}
          <ellipse cx="0" cy="1" rx="6.5" ry="2.2" fill="#ffffff" opacity="0.28" />
          {/* Spherical glossy head */}
          <circle cx="0" cy="-9" r="10.5" fill={p.fill} />
          <ellipse cx="-3.6" cy="-13" rx="3.4" ry="2.2" fill="#ffffff" opacity="0.82" transform="rotate(-26 -3.6 -13)" />
          <path d="M-7 15 C-5 8 -3 4 -2 2" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" opacity="0.38" fill="none" />
        </g>
      ))}

      {/* Heavy 3D Bevelled Ivory Dice */}
      <g transform="translate(314 134) rotate(-8)" filter="url(#ld2-shadow)">
        <ellipse cx="6" cy="48" rx="44" ry="13" fill="#02130f" opacity="0.65" />
        {/* Rounded bevel polygon faces */}
        <polygon points="0,-40 42,-19 0,2 -42,-19" fill="url(#ld2-ivory-top)" stroke="#ffffff" strokeWidth="1.5" />
        <polygon points="-42,-19 0,2 0,46 -42,25" fill="url(#ld2-ivory-left)" />
        <polygon points="42,-19 0,2 0,46 42,25" fill="url(#ld2-ivory-right)" />
        {/* Soft bevel edge specular */}
        <line x1="-40" y1="-19" x2="0" y2="2" stroke="#ffffff" strokeWidth="2" opacity="0.7" />
        <line x1="0" y1="2" x2="0" y2="44" stroke="#ffffff" strokeWidth="1.6" opacity="0.4" />
        {/* Deeply recessed glossy pips on Top (5) */}
        {[
          [0, -19],
          [-17, -19],
          [17, -19],
          [0, -28.5],
          [0, -9.5],
        ].map(([cx, cy], idx) => (
          <g key={idx}>
            <ellipse cx={cx} cy={cy} rx="5" ry="3.2" fill="#7f1d1d" />
            <ellipse cx={cx} cy={cy + 0.8} rx="4.2" ry="2.4" fill="#e11d48" />
            <ellipse cx={cx - 1.2} cy={cy - 0.6} rx="1.4" ry="0.8" fill="#fecdd3" opacity="0.6" />
          </g>
        ))}
        {/* Recessed pips on Left (3) */}
        {[
          [-30, -2],
          [-20.5, 13],
          [-11, 28],
        ].map(([cx, cy], idx) => (
          <g key={idx} transform={`rotate(24 ${cx} ${cy})`}>
            <ellipse cx={cx} cy={cy} rx="3.4" ry="4.4" fill="#0f172a" />
            <ellipse cx={cx + 0.6} cy={cy + 0.6} rx="2.6" ry="3.4" fill="#334155" />
          </g>
        ))}
        {/* Recessed pips on Right (2) */}
        {[
          [14, 15],
          [28, 12],
        ].map(([cx, cy], idx) => (
          <g key={idx} transform={`rotate(-24 ${cx} ${cy})`}>
            <ellipse cx={cx} cy={cy} rx="3.4" ry="4.4" fill="#0f172a" />
            <ellipse cx={cx - 0.6} cy={cy + 0.6} rx="2.6" ry="3.4" fill="#334155" />
          </g>
        ))}
      </g>

      <rect width="400" height="240" fill="url(#ld2-vig)" />
    </svg>
  );
}

export function SheepBattleArt() {
  return (
    <svg
      viewBox="0 0 400 240"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sb2-sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1d5cb8" />
          <stop offset="44%" stopColor="#49a7f5" />
          <stop offset="76%" stopColor="#bae6fd" />
          <stop offset="100%" stopColor="#fed7aa" />
        </linearGradient>
        <radialGradient id="sb2-sun" cx="50%" cy="30%" r="36%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="28%" stopColor="#fef08a" stopOpacity="0.7" />
          <stop offset="68%" stopColor="#fdba74" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#fb923c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sb2-hill-far" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4ade80" />
          <stop offset="100%" stopColor="#166534" />
        </linearGradient>
        <linearGradient id="sb2-hill-near" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#84cc16" />
          <stop offset="38%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#0f3d1e" />
        </linearGradient>
        <radialGradient id="sb2-wool-light" cx="35%" cy="25%" r="72%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="56%" stopColor="#f1ece1" />
          <stop offset="88%" stopColor="#c7bfb0" />
          <stop offset="100%" stopColor="#8c8376" />
        </radialGradient>
        <radialGradient id="sb2-wool-dark" cx="34%" cy="24%" r="74%">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="48%" stopColor="#475569" />
          <stop offset="86%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#0f172a" />
        </radialGradient>
        <linearGradient id="sb2-wood" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#c88d55" />
          <stop offset="50%" stopColor="#7c4a1d" />
          <stop offset="100%" stopColor="#3b1d07" />
        </linearGradient>
        <radialGradient id="sb2-vig" cx="50%" cy="50%" r="68%">
          <stop offset="60%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#091f10" stopOpacity="0.48" />
        </radialGradient>

        <filter id="sb2-grass-tex" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.65 0.14" numOctaves="2" seed="14" result="n" />
          <feColorMatrix type="matrix" values="0.2 0 0 0 0  0 0.6 0 0 0  0 0 0.15 0 0  0 0 0 0.28 0" in="n" result="tn" />
          <feComposite in="tn" in2="SourceGraphic" operator="atop" />
        </filter>
        <filter id="sb2-wood-tex" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.06 0.45" numOctaves="2" seed="5" result="w" />
          <feColorMatrix type="matrix" values="0.45 0 0 0 0  0 0.24 0 0 0  0 0 0.08 0 0  0 0 0 0.35 0" in="w" result="tw" />
          <feComposite in="tw" in2="SourceGraphic" operator="atop" />
        </filter>
        <filter id="sb2-dof" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
        <filter id="sb2-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="9" stdDeviation="6" floodColor="#092912" floodOpacity="0.58" />
        </filter>
      </defs>

      {/* Sky & Atmospheric Sun Glow */}
      <rect width="400" height="240" fill="url(#sb2-sky)" />
      <circle cx="200" cy="70" r="145" fill="url(#sb2-sun)" />

      {/* Volumetric Soft Layered Clouds */}
      <g filter="url(#sb2-dof)" opacity="0.92">
        <path d="M22 60 Q28 40 52 40 Q66 22 92 28 Q112 28 118 46 Q134 46 130 64 Z" fill="#ffffff" />
        <path d="M262 52 Q268 34 288 34 Q304 16 328 24 Q346 22 354 38 Q368 42 364 56 Z" fill="#fff7ed" />
      </g>

      {/* Distant Atmospheric Ridge (DoF haze) */}
      <path d="M0 132 Q80 96 168 122 T400 108 L400 240 L0 240 Z" fill="#4ade80" opacity="0.48" />
      <path d="M0 146 Q112 96 220 134 T400 118 L400 240 L0 240 Z" fill="url(#sb2-hill-far)" />

      {/* Weathered Textured Ranch Fence */}
      <g fill="url(#sb2-wood)" filter="url(#sb2-wood-tex)">
        <rect x="0" y="132" width="400" height="7" />
        <rect x="0" y="148" width="400" height="7" />
        {[24, 90, 152, 246, 308, 372].map((x) => (
          <g key={x}>
            <rect x={x} y="122" width="11" height="44" rx="2" />
            <rect x={x} y="122" width="3" height="44" fill="#fde68a" opacity="0.28" />
          </g>
        ))}
      </g>

      {/* Rich Textured Foreground Meadow */}
      <path d="M0 156 Q200 120 400 160 L400 240 L0 240 Z" fill="url(#sb2-hill-near)" filter="url(#sb2-grass-tex)" />
      <path d="M0 156 Q200 120 400 160" fill="none" stroke="#d9f99d" strokeWidth="2.8" opacity="0.52" />

      {/* Dust Impact Cloud & Golden Clash Glow */}
      <g transform="translate(200 142)">
        <circle cx="0" cy="0" r="36" fill="#fef08a" opacity="0.42" filter="url(#sb2-dof)" />
        <path
          d="M0 -30 L7 -10 L28 -16 L13 2 L24 22 L4 11 L-9 28 L-9 8 L-28 2 L-11 -9 Z"
          fill="#fef9c3"
          opacity="0.92"
        />
        <circle cx="-12" cy="18" r="10" fill="#fef3c7" opacity="0.55" filter="url(#sb2-dof)" />
        <circle cx="14" cy="20" r="11" fill="#fef3c7" opacity="0.55" filter="url(#sb2-dof)" />
      </g>

      {/* Detailed White Hero Sheep (Left) */}
      <g transform="translate(116 144) rotate(-4)" filter="url(#sb2-shadow)">
        <ellipse cx="4" cy="40" rx="50" ry="11" fill="#072811" opacity="0.55" />
        {/* Anatomically shaded legs & cloven hooves */}
        <path d="M-28 14 L-32 34 L-23 35 L-19 16 Z" fill="#1e293b" />
        <path d="M-12 18 L-10 39 L-2 39 L-2 18 Z" fill="#334155" />
        <path d="M12 14 L18 38 L26 36 L21 14 Z" fill="#1e293b" />
        {/* Layered curled wool fleece */}
        <g fill="url(#sb2-wool-light)">
          <circle cx="-30" cy="4" r="19" />
          <circle cx="-18" cy="-12" r="18" />
          <circle cx="0" cy="-16" r="20" />
          <circle cx="16" cy="-6" r="18" />
          <circle cx="-14" cy="8" r="19" />
          <circle cx="4" cy="12" r="19" />
          <circle cx="20" cy="8" r="15" />
          {/* Secondary micro-curl rim highlights */}
          <circle cx="-24" cy="-6" r="10" />
          <circle cx="-4" cy="-2" r="11" />
          <circle cx="10" cy="-12" r="9" />
        </g>
        {/* Sculpted Head with Ear & Eye */}
        <g transform="translate(37 -4)">
          <path d="M-18 -8 Q-2 -18 16 -6 Q24 4 14 14 Q-4 20 -16 8 Z" fill="#1e293b" />
          <ellipse cx="-14" cy="-5" rx="10" ry="4.5" fill="#334155" transform="rotate(-34 -14 -5)" />
          <ellipse cx="14" cy="4" rx="5" ry="3" fill="#475569" opacity="0.55" />
          {/* Eye with iris glint */}
          <circle cx="6" cy="-1" r="4.6" fill="#f8fafc" />
          <circle cx="7.4" cy="-0.8" r="2.4" fill="#0f172a" />
          <circle cx="6.8" cy="-2.2" r="1" fill="#ffffff" />
          <line x1="1" y1="-7.5" x2="11" y2="-4.2" stroke="#f8fafc" strokeWidth="2.5" strokeLinecap="round" />
          {/* Forehead wool tuft */}
          <circle cx="-4" cy="-12" r="9" fill="url(#sb2-wool-light)" />
          <circle cx="5" cy="-10" r="6.5" fill="#ffffff" />
        </g>
      </g>

      {/* Detailed Dark Rival Sheep (Right) */}
      <g transform="translate(286 144) rotate(4)" filter="url(#sb2-shadow)">
        <ellipse cx="-4" cy="40" rx="50" ry="11" fill="#072811" opacity="0.55" />
        <path d="M28 14 L32 34 L23 35 L19 16 Z" fill="#0f172a" />
        <path d="M12 18 L10 39 L2 39 L2 18 Z" fill="#1e293b" />
        <path d="M-12 14 L-18 38 L-26 36 L-21 14 Z" fill="#0f172a" />
        <g fill="url(#sb2-wool-dark)">
          <circle cx="30" cy="4" r="19" />
          <circle cx="18" cy="-12" r="18" />
          <circle cx="0" cy="-16" r="20" />
          <circle cx="-16" cy="-6" r="18" />
          <circle cx="14" cy="8" r="19" />
          <circle cx="-4" cy="12" r="19" />
          <circle cx="-20" cy="8" r="15" />
          <circle cx="24" cy="-6" r="10" />
          <circle cx="4" cy="-2" r="11" />
          <circle cx="-10" cy="-12" r="9" />
        </g>
        <g transform="translate(-37 -4)">
          <path d="M18 -8 Q2 -18 -16 -6 Q-24 4 -14 14 Q4 20 16 8 Z" fill="#0f172a" />
          <ellipse cx="14" cy="-5" rx="10" ry="4.5" fill="#1e293b" transform="rotate(34 14 -5)" />
          <circle cx="-6" cy="-1" r="4.6" fill="#fef08a" />
          <circle cx="-7.4" cy="-0.8" r="2.4" fill="#0f172a" />
          <circle cx="-6.8" cy="-2.2" r="1" fill="#ffffff" />
          <line x1="-1" y1="-7.5" x2="-11" y2="-4.2" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="4" cy="-12" r="9" fill="url(#sb2-wool-dark)" />
          <circle cx="-5" cy="-10" r="6.5" fill="#64748b" />
        </g>
      </g>

      {/* Foreground Individual Grass Blades */}
      <g fill="#15803d" opacity="0.9">
        {[12, 34, 62, 148, 224, 342, 368, 388].map((x) => (
          <path key={x} d={`M${x} 240 Q${x - 4} 222 ${x - 8} 214 Q${x - 1} 224 ${x + 4} 240 Z`} />
        ))}
        {[24, 82, 186, 266, 356].map((x) => (
          <path key={x} d={`M${x} 240 Q${x + 5} 218 ${x + 10} 210 Q${x + 2} 224 ${x - 3} 240 Z`} fill="#4ade80" opacity="0.65" />
        ))}
      </g>

      <rect width="400" height="240" fill="url(#sb2-vig)" />
    </svg>
  );
}

export function CricketArt() {
  return (
    <svg
      viewBox="0 0 400 240"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cr2-sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#050d24" />
          <stop offset="52%" stopColor="#0a3359" />
          <stop offset="100%" stopColor="#0d5b5b" />
        </linearGradient>
        <linearGradient id="cr2-turf" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1f9e48" />
          <stop offset="60%" stopColor="#0f6b32" />
          <stop offset="100%" stopColor="#062e18" />
        </linearGradient>
        <linearGradient id="cr2-pitch" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f5dfb0" />
          <stop offset="55%" stopColor="#c79e61" />
          <stop offset="100%" stopColor="#7a562c" />
        </linearGradient>
        <radialGradient id="cr2-flare-l" cx="12%" cy="14%" r="28%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
          <stop offset="22%" stopColor="#fef08a" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="cr2-flare-r" cx="88%" cy="14%" r="28%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
          <stop offset="22%" stopColor="#fef08a" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cr2-beam-l" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef9c3" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#fef9c3" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="cr2-beam-r" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fef9c3" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#fef9c3" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="cr2-bat" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="45%" stopColor="#d99a4e" />
          <stop offset="88%" stopColor="#854d0e" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
        <radialGradient id="cr2-ball" cx="32%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#ff8fa3" />
          <stop offset="28%" stopColor="#dc2626" />
          <stop offset="72%" stopColor="#881337" />
          <stop offset="100%" stopColor="#3b0712" />
        </radialGradient>
        <linearGradient id="cr2-trail" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#f59e0b" stopOpacity="0" />
          <stop offset="55%" stopColor="#fde047" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.98" />
        </linearGradient>
        <radialGradient id="cr2-vig" cx="50%" cy="50%" r="70%">
          <stop offset="58%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#020a14" stopOpacity="0.6" />
        </radialGradient>

        <filter id="cr2-pitch-tex" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.8 0.3" numOctaves="2" seed="21" result="n" />
          <feColorMatrix type="matrix" values="0.3 0 0 0 0  0 0.22 0 0 0  0 0 0.1 0 0  0 0 0 0.25 0" in="n" result="tn" />
          <feComposite in="tn" in2="SourceGraphic" operator="atop" />
        </filter>
        <filter id="cr2-wood-tex" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.28 0.04" numOctaves="2" seed="8" result="w" />
          <feColorMatrix type="matrix" values="0.5 0 0 0 0  0 0.25 0 0 0  0 0 0.08 0 0  0 0 0 0.28 0" in="w" result="tw" />
          <feComposite in="tw" in2="SourceGraphic" operator="atop" />
        </filter>
        <filter id="cr2-bokeh" x="-15%" y="-15%" width="130%" height="130%">
          <feGaussianBlur stdDeviation="2.6" />
        </filter>
        <filter id="cr2-shadow" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="10" stdDeviation="7" floodColor="#03140e" floodOpacity="0.68" />
        </filter>
      </defs>

      {/* Night Stadium Sky */}
      <rect width="400" height="240" fill="url(#cr2-sky)" />

      {/* Volumetric Floodlight Cones */}
      <polygon points="48,34 250,175 96,204" fill="url(#cr2-beam-l)" />
      <polygon points="352,34 150,175 304,204" fill="url(#cr2-beam-r)" />

      {/* Stadium Bowl & Blurred Crowd Bokeh */}
      <path d="M0 108 Q200 72 400 108 L400 154 L0 154 Z" fill="#081a36" />
      <g filter="url(#cr2-bokeh)" opacity="0.72">
        {[
          [26, 118, 4, '#f8fafc'],
          [54, 114, 3.5, '#38bdf8'],
          [82, 110, 4.5, '#fef08a'],
          [116, 106, 3.5, '#fb7185'],
          [148, 102, 4, '#ffffff'],
          [184, 100, 3.5, '#facc15'],
          [216, 100, 4, '#38bdf8'],
          [252, 104, 3.5, '#fef08a'],
          [286, 108, 4, '#ffffff'],
          [322, 112, 3.5, '#fb7185'],
          [356, 116, 4.5, '#38bdf8'],
          [380, 120, 3.5, '#fef08a'],
        ].map(([cx, cy, r, fill], i) => (
          <circle key={i} cx={cx as number} cy={cy as number} r={r as number} fill={fill as string} />
        ))}
      </g>

      {/* Floodlight Towers + Lens Flare Glows */}
      <rect width="400" height="240" fill="url(#cr2-flare-l)" />
      <rect width="400" height="240" fill="url(#cr2-flare-r)" />
      <g>
        <line x1="48" y1="36" x2="36" y2="112" stroke="#64748b" strokeWidth="4.5" />
        <rect x="28" y="20" width="40" height="20" rx="4" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.2" />
        <line x1="352" y1="36" x2="364" y2="112" stroke="#64748b" strokeWidth="4.5" />
        <rect x="332" y="20" width="40" height="20" rx="4" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.2" />
        <g fill="#ffffff">
          <circle cx="38" cy="27" r="3" />
          <circle cx="48" cy="27" r="3" />
          <circle cx="58" cy="27" r="3" />
          <circle cx="342" cy="27" r="3" />
          <circle cx="352" cy="27" r="3" />
          <circle cx="362" cy="27" r="3" />
        </g>
        {/* Anamorphic horizontal flare streaks */}
        <line x1="0" y1="28" x2="132" y2="28" stroke="#fef9c3" strokeWidth="2.5" opacity="0.55" />
        <line x1="268" y1="28" x2="400" y2="28" stroke="#fef9c3" strokeWidth="2.5" opacity="0.55" />
      </g>

      {/* Striped Stadium Turf Field */}
      <path d="M0 138 Q200 112 400 138 L400 240 L0 240 Z" fill="url(#cr2-turf)" />
      <g opacity="0.16" fill="#bef264">
        <polygon points="0,158 400,158 400,178 0,178" />
        <polygon points="0,198 400,198 400,222 0,222" />
      </g>

      {/* Textured Perspective Clay Pitch */}
      <polygon points="154,136 246,136 298,240 102,240" fill="url(#cr2-pitch)" filter="url(#cr2-pitch-tex)" />
      <line x1="138" y1="166" x2="262" y2="166" stroke="#ffffff" strokeWidth="2.5" opacity="0.88" />
      <line x1="116" y1="214" x2="284" y2="214" stroke="#ffffff" strokeWidth="3" opacity="0.88" />

      {/* 3D Turned Ash Wickets & Bails */}
      <g transform="translate(200 164)" filter="url(#cr2-shadow)">
        {[-15, -2.5, 10].map((x) => (
          <g key={x}>
            <rect x={x} y="-38" width="5.5" height="44" rx="2.5" fill="#fde047" />
            <rect x={x + 1} y="-38" width="1.6" height="44" fill="#ffffff" opacity="0.55" />
          </g>
        ))}
        <rect x="-14" y="-42" width="12" height="4" rx="2" fill="#d97706" />
        <rect x="2" y="-42" width="12" height="4" rx="2" fill="#d97706" />
      </g>

      {/* Blazing Comet Ball Trail */}
      <path d="M168 156 Q234 114 316 58" fill="none" stroke="url(#cr2-trail)" strokeWidth="14" strokeLinecap="round" />

      {/* Willow Cricket Bat with Wood Grain & Grip Ribs */}
      <g transform="translate(132 146) rotate(-32)" filter="url(#cr2-shadow)">
        <rect x="-6.5" y="-76" width="13" height="46" rx="5" fill="#0f172a" />
        {[-68, -60, -52, -44].map((y) => (
          <line key={y} x1="-6.5" y1={y} x2="6.5" y2={y} stroke="#22c55e" strokeWidth="2.4" opacity="0.85" />
        ))}
        {/* Bevelled willow blade */}
        <rect x="-17" y="-32" width="34" height="94" rx="6" fill="url(#cr2-bat)" filter="url(#cr2-wood-tex)" stroke="#78350f" strokeWidth="1.5" />
        {/* Raised spine ridge highlight */}
        <polygon points="-2,-30 2,-30 4,58 -4,58" fill="#fffbeb" opacity="0.32" />
      </g>

      {/* Sweet-Spot Impact Burst */}
      <g transform="translate(174 150)">
        <circle cx="0" cy="0" r="22" fill="#fef08a" opacity="0.5" filter="url(#cr2-bokeh)" />
        <path d="M0 -18 L4 -5 L18 -4 L6 4 L10 18 L0 9 L-10 18 L-6 4 L-18 -4 L-4 -5 Z" fill="#fef9c3" />
      </g>

      {/* Glossy Leather Cricket Ball with Raised Stitched Seam */}
      <g transform="translate(316 58)" filter="url(#cr2-shadow)">
        <circle cx="0" cy="0" r="24" fill="url(#cr2-ball)" />
        <path d="M-18 -12 Q0 2 18 14" fill="none" stroke="#4c0519" strokeWidth="4.2" opacity="0.6" />
        <path d="M-18 -12 Q0 2 18 14" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeDasharray="3.2 2.4" />
        <path d="M-15 -16 Q2 -2 20 10" fill="none" stroke="#fecdd3" strokeWidth="1.4" strokeDasharray="2.8 2.8" opacity="0.85" />
        <ellipse cx="-8" cy="-10" rx="8" ry="4.5" fill="#ffffff" opacity="0.68" transform="rotate(-26 -8 -10)" />
        <circle cx="10" cy="14" r="2.5" fill="#fca5a5" opacity="0.28" />
      </g>

      <rect width="400" height="240" fill="url(#cr2-vig)" />
    </svg>
  );
}
