import React, { useId } from 'react';

interface GraphicProps {
  className?: string;
}

/**
 * Clean, spacious, executive-grade vector graphic for the Home Page hero panel.
 * Highlights the JEE CBT exam workflow alongside Physics, Chemistry, and Mathematics.
 */
export function HomeHeroGraphic({ className = '' }: GraphicProps) {
  const uid = useId().replace(/:/g, '');

  return (
    <div
      className={`relative w-full h-full min-h-[260px] overflow-hidden select-none bg-[#F3F8FD] dark:bg-[#121A24] ${className}`}
      role="img"
      aria-label="Clean illustration of the JEE CBT exam interface with Physics, Chemistry, and Mathematics"
    >
      {/* Full-bleed subtle adaptive backdrop */}
      <svg
        viewBox="0 0 600 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full block pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${uid}-bg-l`} x1="0" y1="0" x2="600" y2="400" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F7FAFE" />
            <stop offset="100%" stopColor="#E6F0FA" />
          </linearGradient>
          <linearGradient id={`${uid}-bg-d`} x1="0" y1="0" x2="600" y2="400" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#131B26" />
            <stop offset="100%" stopColor="#0E151E" />
          </linearGradient>
          <radialGradient id={`${uid}-glow`} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(300 200) scale(260 190)">
            <stop offset="0%" stopColor="#0F6CBD" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#0F6CBD" stopOpacity="0" />
          </radialGradient>
          <pattern id={`${uid}-dots`} width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="12" cy="12" r="1" fill="currentColor" />
          </pattern>
        </defs>

        <rect width="600" height="400" fill={`url(#${uid}-bg-l)`} className="dark:hidden" />
        <rect width="600" height="400" fill={`url(#${uid}-bg-d)`} className="hidden dark:block" />
        <rect width="600" height="400" fill={`url(#${uid}-glow)`} />
        <rect
          width="600"
          height="400"
          fill={`url(#${uid}-dots)`}
          className="text-[#0F6CBD]/[0.12] dark:text-[#62ABF5]/[0.12]"
        />
      </svg>

      {/* Safe-framed clean foreground composition */}
      <svg
        viewBox="0 0 600 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
        className="relative w-full h-full block"
      >
        <defs>
          <filter id={`${uid}-card-shadow`} x="-12%" y="-12%" width="124%" height="130%">
            <feDropShadow dx="0" dy="12" stdDeviation="14" floodColor="#0B2545" floodOpacity="0.1" />
          </filter>
          <filter id={`${uid}-chip-shadow`} x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#0B2545" floodOpacity="0.09" />
          </filter>
        </defs>

        {/* Subtle Architectural Orbit Rings */}
        <circle
          cx="300"
          cy="202"
          r="164"
          className="stroke-[#0F6CBD]/[0.1] dark:stroke-[#62ABF5]/[0.12]"
          strokeWidth="1.2"
          strokeDasharray="6 6"
        />

        {/* CENTERPIECE: Clean Minimalist CBT Exam Card */}
        <g transform="translate(110, 82)" filter={`url(#${uid}-card-shadow)`}>
          <rect
            x="0"
            y="0"
            width="380"
            height="236"
            rx="14"
            className="fill-white dark:fill-[#1A2432] stroke-[#D2E1F0] dark:stroke-[#2D3E52]"
            strokeWidth="1.25"
          />

          {/* Clean Top Bar: Subject Tabs + Timer */}
          <g transform="translate(22, 20)">
            <text x="0" y="13" className="fill-[#0F6CBD] dark:fill-[#62ABF5] font-sans text-[12px] font-bold">
              Physics
            </text>
            <rect x="0" y="21" width="46" height="2.5" rx="1.25" className="fill-[#0F6CBD] dark:fill-[#62ABF5]" />

            <text x="64" y="13" className="fill-[#64748B] dark:fill-[#94A3B8] font-sans text-[12px] font-medium">
              Chemistry
            </text>
            <text x="142" y="13" className="fill-[#64748B] dark:fill-[#94A3B8] font-sans text-[12px] font-medium">
              Maths
            </text>

            {/* Crisp Exam Timer */}
            <rect
              x="252"
              y="-3"
              width="84"
              height="24"
              rx="6"
              className="fill-[#EEF5FC] dark:fill-[#132B45]"
            />
            <text
              x="294"
              y="13"
              textAnchor="middle"
              className="fill-[#0F6CBD] dark:fill-[#62ABF5] font-mono text-[11.5px] font-bold"
            >
              02:45:00
            </text>
          </g>

          <line x1="0" y1="54" x2="380" y2="54" className="stroke-[#E6EEF6] dark:stroke-[#29384B]" strokeWidth="1" />

          {/* Clean Question Prompt Placeholder Lines */}
          <g transform="translate(22, 72)">
            <rect x="0" y="0" width="230" height="8" rx="4" className="fill-[#CBD8E6] dark:fill-[#33465C]" />
            <rect x="0" y="15" width="168" height="7" rx="3.5" className="fill-[#E2EBF4] dark:fill-[#273649]" />

            {/* 2x2 Clean Option Rows with Option (B) Selected */}
            <g transform="translate(0, 38)">
              {/* Option A */}
              <rect x="0" y="0" width="160" height="32" rx="7" className="fill-[#F8FAFC] dark:fill-[#1F2C3D] stroke-[#E2EAF2] dark:stroke-[#304258]" strokeWidth="1" />
              <circle cx="18" cy="16" r="7" className="stroke-[#94A3B8] dark:stroke-[#64748B]" strokeWidth="1.4" fill="none" />
              <rect x="34" y="12.5" width="84" height="7" rx="3.5" className="fill-[#CBD8E6] dark:fill-[#3B4F66]" />

              {/* Option B — Selected */}
              <rect x="176" y="0" width="160" height="32" rx="7" className="fill-[#EBF4FD] dark:fill-[#122D4A] stroke-[#0F6CBD] dark:stroke-[#479EF5]" strokeWidth="1.5" />
              <circle cx="194" cy="16" r="7.5" className="fill-[#0F6CBD] dark:fill-[#479EF5]" />
              <path d="M 190.5 16 L 193 18.5 L 197.8 13.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="210" y="12.5" width="96" height="7" rx="3.5" className="fill-[#0F6CBD]/65 dark:fill-[#62ABF5]/80" />

              {/* Option C */}
              <rect x="0" y="42" width="160" height="32" rx="7" className="fill-[#F8FAFC] dark:fill-[#1F2C3D] stroke-[#E2EAF2] dark:stroke-[#304258]" strokeWidth="1" />
              <circle cx="18" cy="58" r="7" className="stroke-[#94A3B8] dark:stroke-[#64748B]" strokeWidth="1.4" fill="none" />
              <rect x="34" y="54.5" width="72" height="7" rx="3.5" className="fill-[#CBD8E6] dark:fill-[#3B4F66]" />

              {/* Option D */}
              <rect x="176" y="42" width="160" height="32" rx="7" className="fill-[#F8FAFC] dark:fill-[#1F2C3D] stroke-[#E2EAF2] dark:stroke-[#304258]" strokeWidth="1" />
              <circle cx="194" cy="58" r="7" className="stroke-[#94A3B8] dark:stroke-[#64748B]" strokeWidth="1.4" fill="none" />
              <rect x="210" y="54.5" width="88" height="7" rx="3.5" className="fill-[#CBD8E6] dark:fill-[#3B4F66]" />
            </g>
          </g>

          {/* Clean Bottom CBT Palette Strip */}
          <line x1="22" y1="196" x2="358" y2="196" className="stroke-[#E6EEF6] dark:stroke-[#29384B]" strokeWidth="1" />
          <g transform="translate(22, 207)">
            <rect x="0" y="0" width="18" height="14" rx="3.5" className="fill-[#107C10] dark:fill-[#2B8A3E]" />
            <rect x="24" y="0" width="18" height="14" rx="3.5" className="fill-[#107C10] dark:fill-[#2B8A3E]" />
            <rect x="48" y="0" width="18" height="14" rx="3.5" className="fill-[#0F6CBD] dark:fill-[#479EF5]" />
            <rect x="72" y="0" width="18" height="14" rx="3.5" className="fill-[#6B46C1] dark:fill-[#7C53D6]" />
            <rect x="96" y="0" width="18" height="14" rx="3.5" className="fill-[#DCE7F3] dark:fill-[#2D3E52]" />
            <rect x="120" y="0" width="18" height="14" rx="3.5" className="fill-[#DCE7F3] dark:fill-[#2D3E52]" />

            <text
              x="336"
              y="11"
              textAnchor="end"
              className="fill-[#107C10] dark:fill-[#54B054] font-mono text-[11px] font-bold"
            >
              +4 / -1 · CBT
            </text>
          </g>
        </g>

        {/* FLOATING SUBJECT ANCHOR 1: Physics (Top-Left) */}
        <g transform="translate(36, 24)" filter={`url(#${uid}-chip-shadow)`}>
          <rect
            x="0"
            y="0"
            width="132"
            height="44"
            rx="10"
            className="fill-white dark:fill-[#1D2838] stroke-[#D2E1F0] dark:stroke-[#2F4156]"
            strokeWidth="1.15"
          />
          <circle cx="24" cy="22" r="13" className="fill-[#EBF4FD] dark:fill-[#122D4A]" />
          {/* Crisp Atom Icon */}
          <ellipse cx="24" cy="22" rx="9" ry="3.8" transform="rotate(-32 24 22)" className="stroke-[#0F6CBD] dark:stroke-[#62ABF5]" strokeWidth="1.3" fill="none" />
          <ellipse cx="24" cy="22" rx="9" ry="3.8" transform="rotate(32 24 22)" className="stroke-[#0F6CBD] dark:stroke-[#62ABF5]" strokeWidth="1.3" fill="none" />
          <circle cx="24" cy="22" r="2.2" className="fill-[#0F6CBD] dark:fill-[#62ABF5]" />
          <text x="46" y="26" className="fill-[#1E293B] dark:fill-white font-sans text-[12.5px] font-semibold">
            Physics
          </text>
        </g>

        {/* FLOATING SUBJECT ANCHOR 2: Mathematics (Top-Right) */}
        <g transform="translate(422, 24)" filter={`url(#${uid}-chip-shadow)`}>
          <rect
            x="0"
            y="0"
            width="142"
            height="44"
            rx="10"
            className="fill-white dark:fill-[#1D2838] stroke-[#D2E1F0] dark:stroke-[#2F4156]"
            strokeWidth="1.15"
          />
          <circle cx="24" cy="22" r="13" className="fill-[#EEF2FF] dark:fill-[#222B4C]" />
          <text x="24" y="27.5" textAnchor="middle" className="fill-[#3730A3] dark:fill-[#A5B4FC] font-mono text-[16px] font-bold">
            ∫
          </text>
          <text x="46" y="26" className="fill-[#1E293B] dark:fill-white font-sans text-[12.5px] font-semibold">
            Mathematics
          </text>
        </g>

        {/* FLOATING SUBJECT ANCHOR 3: Chemistry (Bottom-Left) */}
        <g transform="translate(46, 332)" filter={`url(#${uid}-chip-shadow)`}>
          <rect
            x="0"
            y="0"
            width="138"
            height="44"
            rx="10"
            className="fill-white dark:fill-[#1D2838] stroke-[#D2E1F0] dark:stroke-[#2F4156]"
            strokeWidth="1.15"
          />
          <circle cx="24" cy="22" r="13" className="fill-[#EFF8F1] dark:fill-[#142F1E]" />
          {/* Crisp Benzene Ring Icon */}
          <polygon points="24,13 31.8,17.5 31.8,26.5 24,31 16.2,26.5 16.2,17.5" className="stroke-[#107C10] dark:stroke-[#54B054]" strokeWidth="1.4" fill="none" />
          <circle cx="24" cy="22" r="3.6" className="stroke-[#107C10] dark:stroke-[#54B054]" strokeWidth="1.1" fill="none" />
          <text x="46" y="26" className="fill-[#1E293B] dark:fill-white font-sans text-[12.5px] font-semibold">
            Chemistry
          </text>
        </g>

        {/* FLOATING ANCHOR 4: Precision Accuracy Ring (Bottom-Right) */}
        <g transform="translate(408, 332)" filter={`url(#${uid}-chip-shadow)`}>
          <rect
            x="0"
            y="0"
            width="156"
            height="44"
            rx="10"
            className="fill-white dark:fill-[#1D2838] stroke-[#D2E1F0] dark:stroke-[#2F4156]"
            strokeWidth="1.15"
          />
          <g transform="translate(24, 22)">
            <circle cx="0" cy="0" r="11" className="stroke-[#E2EBF4] dark:stroke-[#2B3B4E]" strokeWidth="3.2" fill="none" />
            <circle
              cx="0"
              cy="0"
              r="11"
              className="stroke-[#107C10] dark:stroke-[#54B054]"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeDasharray="52 70"
              transform="rotate(-90)"
              fill="none"
            />
          </g>
          <text x="46" y="26" className="fill-[#1E293B] dark:fill-white font-sans text-[12.5px] font-semibold">
            Score Analytics
          </text>
        </g>
      </svg>
    </div>
  );
}

interface ExamCardGraphicProps {
  examId: string;
  examName: string;
  className?: string;
  compact?: boolean;
}

/**
 * Simple, clear, executive-grade editorial vector graphics for JEE Main, JEE Advanced, and BITSAT cards.
 * Each track has generous whitespace, crisp typography, and a single focused visual anchor.
 */
export function ExamCardGraphic({
  examId,
  examName,
  className = '',
  compact = false,
}: ExamCardGraphicProps) {
  const uid = useId().replace(/:/g, '');
  const isBitsat = examId === 'bitsat';
  const isAdvanced = examId === 'jee-advanced';

  if (compact) {
    const bgClass = isBitsat
      ? 'bg-gradient-to-br from-[#F4FCFB] to-[#E1F3F1] dark:from-[#121F21] dark:to-[#172D2F]'
      : isAdvanced
      ? 'bg-gradient-to-br from-[#F7F8FC] to-[#E9ECF8] dark:from-[#141826] dark:to-[#1B2136]'
      : 'bg-gradient-to-br from-[#F7FAFE] to-[#E5F0FA] dark:from-[#131C27] dark:to-[#182536]';

    const eyebrow = isBitsat
      ? 'BITS PILANI · GOA · HYD'
      : isAdvanced
      ? 'IIT ENTRANCE'
      : 'NTA · B.E. / B.TECH';
    const title = isBitsat ? 'BITSAT' : isAdvanced ? 'JEE Advanced' : 'JEE Main';
    const meta = isBitsat
      ? '130 Qs · 390 Marks · +3/−1'
      : isAdvanced
      ? 'Paper 1 & 2 · PCM · Multi-Correct'
      : '75 Qs · 300 Marks · +4/−1';
    const accentFill = isBitsat
      ? 'fill-[#038387] dark:fill-[#4FB0B3]'
      : isAdvanced
      ? 'fill-[#B45309] dark:fill-[#F59E0B]'
      : 'fill-[#0F6CBD] dark:fill-[#479EF5]';
    const eyebrowFill = isBitsat
      ? 'fill-[#038387] dark:fill-[#4FB0B3]'
      : isAdvanced
      ? 'fill-[#B45309] dark:fill-[#FBBF24]'
      : 'fill-[#0F6CBD] dark:fill-[#62ABF5]';
    const cardSurface = isBitsat
      ? 'fill-white/95 dark:fill-[#1A2A2D]/95 stroke-[#C8E4E2] dark:stroke-[#2D4B4E]'
      : isAdvanced
      ? 'fill-white/95 dark:fill-[#1D2338]/95 stroke-[#D5DBF0] dark:stroke-[#313B5E]'
      : 'fill-white/95 dark:fill-[#1A2534]/95 stroke-[#CFE0F2] dark:stroke-[#2D4159]';
    const glowColor = isBitsat ? '#038387' : isAdvanced ? '#4338CA' : '#0F6CBD';
    const captionFill = isBitsat
      ? 'fill-[#038387] dark:fill-[#4FB0B3]'
      : isAdvanced
      ? 'fill-[#3730A3] dark:fill-[#A5B4FC]'
      : 'fill-[#0F6CBD] dark:fill-[#62ABF5]';

    return (
      <div
        className={`relative w-full h-full overflow-hidden select-none ${bgClass} ${className}`}
        role="img"
        aria-label={`${examName} clean editorial graphic`}
      >
        <svg
          viewBox="0 0 640 176"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-full block"
        >
          <defs>
            <radialGradient
              id={`${uid}-cmp-glow`}
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(534 88) scale(160 110)"
            >
              <stop offset="0%" stopColor={glowColor} stopOpacity="0.14" />
              <stop offset="100%" stopColor={glowColor} stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="640" height="176" fill={`url(#${uid}-cmp-glow)`} />

          {/* Left Editorial Identity */}
          <rect x="36" y="26" width="32" height="3.5" rx="1.75" className={accentFill} />
          <text
            x="36"
            y="54"
            className={`${eyebrowFill} font-mono text-[13px] font-bold tracking-widest`}
          >
            {eyebrow}
          </text>
          <text
            x="36"
            y="99"
            className="fill-[#1E293B] dark:fill-white font-sans text-[38px] font-extrabold tracking-tight"
          >
            {title}
          </text>
          <text
            x="36"
            y="136"
            className="fill-[#526074] dark:fill-[#9FAEC4] font-mono text-[15px] font-semibold"
          >
            {meta}
          </text>

          {/* Right Compact Emblem Tile */}
          <g transform="translate(464, 20)">
            <rect
              x="0"
              y="0"
              width="140"
              height="136"
              rx="14"
              className={cardSurface}
              strokeWidth="1.25"
            />
            {isBitsat ? (
              <>
                <g transform="translate(70, 56)">
                  <circle
                    cx="0"
                    cy="0"
                    r="34"
                    className="stroke-[#038387]/25 dark:stroke-[#4FB0B3]/30"
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                  />
                  <polygon
                    points="0,-30 28,-9 18,24 -18,24 -28,-9"
                    className="fill-[#038387]/15 dark:fill-[#4FB0B3]/20 stroke-[#038387] dark:stroke-[#4FB0B3]"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <circle cx="0" cy="-30" r="3" className="fill-[#038387] dark:fill-[#4FB0B3]" />
                  <circle cx="28" cy="-9" r="3" className="fill-[#038387] dark:fill-[#4FB0B3]" />
                  <circle cx="18" cy="24" r="3" className="fill-[#038387] dark:fill-[#4FB0B3]" />
                  <circle cx="-18" cy="24" r="3" className="fill-[#038387] dark:fill-[#4FB0B3]" />
                  <circle cx="-28" cy="-9" r="3" className="fill-[#038387] dark:fill-[#4FB0B3]" />
                </g>
                <text
                  x="70"
                  y="114"
                  textAnchor="middle"
                  className={`${captionFill} font-sans text-[12px] font-semibold`}
                >
                  5 Sections · 3h
                </text>
              </>
            ) : isAdvanced ? (
              <>
                <g transform="translate(70, 56)">
                  <ellipse
                    cx="0"
                    cy="0"
                    rx="42"
                    ry="15"
                    transform="rotate(-22)"
                    className="stroke-[#B45309]/50 dark:stroke-[#F59E0B]/55"
                    strokeWidth="1.4"
                    fill="none"
                  />
                  <polygon
                    points="0,-26 23,-13 23,13 0,26 -23,13 -23,-13"
                    className="fill-[#EEF2FF] dark:fill-[#252D4E] stroke-[#3730A3] dark:stroke-[#818CF8]"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <polygon
                    points="0,-26 23,-13 0,0 -23,-13"
                    className="fill-[#4338CA]/18 dark:fill-[#818CF8]/24"
                  />
                  <line x1="0" y1="0" x2="0" y2="26" className="stroke-[#3730A3] dark:stroke-[#818CF8]" strokeWidth="1.6" />
                  <line x1="0" y1="0" x2="23" y2="-13" className="stroke-[#3730A3] dark:stroke-[#818CF8]" strokeWidth="1.6" />
                  <line x1="0" y1="0" x2="-23" y2="-13" className="stroke-[#3730A3] dark:stroke-[#818CF8]" strokeWidth="1.6" />
                  <circle cx="0" cy="-26" r="3.2" className="fill-[#B45309] dark:fill-[#F59E0B]" />
                </g>
                <text
                  x="70"
                  y="114"
                  textAnchor="middle"
                  className={`${captionFill} font-sans text-[12px] font-semibold`}
                >
                  IIT Standard · 6h
                </text>
              </>
            ) : (
              <>
                <g transform="translate(18, 22)">
                  <circle cx="12" cy="12" r="10" className="fill-[#EBF4FD] dark:fill-[#122D4A]" />
                  <text x="12" y="16" textAnchor="middle" className="fill-[#0F6CBD] dark:fill-[#62ABF5] font-sans text-[11px] font-bold">P</text>
                  <text x="30" y="16" className="fill-[#1E293B] dark:fill-white font-sans text-[12px] font-semibold">Physics · 25Q</text>
                </g>
                <g transform="translate(18, 56)">
                  <circle cx="12" cy="12" r="10" className="fill-[#EFF8F1] dark:fill-[#142F1E]" />
                  <text x="12" y="16" textAnchor="middle" className="fill-[#107C10] dark:fill-[#54B054] font-sans text-[11px] font-bold">C</text>
                  <text x="30" y="16" className="fill-[#1E293B] dark:fill-white font-sans text-[12px] font-semibold">Chem · 25Q</text>
                </g>
                <g transform="translate(18, 90)">
                  <circle cx="12" cy="12" r="10" className="fill-[#EEF2FF] dark:fill-[#222B4C]" />
                  <text x="12" y="16" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-sans text-[11px] font-bold">M</text>
                  <text x="30" y="16" className="fill-[#1E293B] dark:fill-white font-sans text-[12px] font-semibold">Maths · 25Q</text>
                </g>
              </>
            )}
          </g>
        </svg>
      </div>
    );
  }


  if (isBitsat) {
    return (
      <div
        className={`relative w-full h-full overflow-hidden select-none bg-[#F1FAF9] dark:bg-[#112021] ${className}`}
        role="img"
        aria-label={`${examName} clean editorial graphic`}
      >
        <svg
          viewBox="0 0 640 360"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full block"
        >
          <defs>
            <linearGradient id={`${uid}-bit-l`} x1="0" y1="0" x2="640" y2="360" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F4FCFB" />
              <stop offset="100%" stopColor="#E1F3F1" />
            </linearGradient>
            <linearGradient id={`${uid}-bit-d`} x1="0" y1="0" x2="640" y2="360" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#121F21" />
              <stop offset="100%" stopColor="#172D2F" />
            </linearGradient>
            <radialGradient id={`${uid}-bit-glow`} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(495 180) scale(210 170)">
              <stop offset="0%" stopColor="#038387" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#038387" stopOpacity="0" />
            </radialGradient>
            <filter id={`${uid}-bit-sh`} x="-15%" y="-15%" width="130%" height="140%">
              <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#083B3D" floodOpacity="0.09" />
            </filter>
          </defs>

          <rect width="640" height="360" fill={`url(#${uid}-bit-l)`} className="dark:hidden" />
          <rect width="640" height="360" fill={`url(#${uid}-bit-d)`} className="hidden dark:block" />
          <rect width="640" height="360" fill={`url(#${uid}-bit-glow)`} />

          {/* Subtle Left Accent Stripe */}
          <rect x="44" y="64" width="36" height="4" rx="2" className="fill-[#038387] dark:fill-[#4FB0B3]" />

          {/* LEFT: Crisp Editorial Identity & Official Exam Stats */}
          <g transform="translate(44, 92)">
            <text
              x="0"
              y="0"
              className="fill-[#038387] dark:fill-[#4FB0B3] font-mono text-[12px] font-bold tracking-widest"
            >
              BITS PILANI · GOA · HYD
            </text>
            <text
              x="0"
              y="44"
              className="fill-[#1E293B] dark:fill-white font-sans text-[36px] font-extrabold tracking-tight"
            >
              BITSAT
            </text>
            <text
              x="0"
              y="74"
              className="fill-[#526074] dark:fill-[#9FAEC4] font-sans text-[14px] font-medium"
            >
              Speed &amp; accuracy CBT examination
            </text>

            {/* Clean 3-Metric Row */}
            <g transform="translate(0, 124)">
              <text x="0" y="16" className="fill-[#1E293B] dark:fill-white font-mono text-[18px] font-bold">
                130 Qs
              </text>
              <text x="0" y="36" className="fill-[#64748B] dark:fill-[#94A3B8] font-sans text-[12px]">
                PCM + Eng &amp; LR
              </text>

              <line x1="120" y1="2" x2="120" y2="38" className="stroke-[#CBD5E1] dark:stroke-[#334155]" strokeWidth="1.2" />

              <text x="140" y="16" className="fill-[#038387] dark:fill-[#4FB0B3] font-mono text-[18px] font-bold">
                390
              </text>
              <text x="140" y="36" className="fill-[#64748B] dark:fill-[#94A3B8] font-sans text-[12px]">
                Max Marks
              </text>

              <line x1="220" y1="2" x2="220" y2="38" className="stroke-[#CBD5E1] dark:stroke-[#334155]" strokeWidth="1.2" />

              <text x="238" y="16" className="fill-[#107C10] dark:fill-[#54B054] font-mono text-[18px] font-bold">
                +3/−1
              </text>
              <text x="238" y="36" className="fill-[#64748B] dark:fill-[#94A3B8] font-sans text-[12px]">
                3 Hours
              </text>
            </g>
          </g>

          {/* RIGHT: Clean Precision Emblem Card (5-Section Radar/Ring) */}
          <g transform="translate(388, 62)" filter={`url(#${uid}-bit-sh)`}>
            <rect
              x="0"
              y="0"
              width="208"
              height="236"
              rx="16"
              className="fill-white/95 dark:fill-[#1A2A2D]/95 stroke-[#C8E4E2] dark:stroke-[#2D4B4E]"
              strokeWidth="1.25"
            />
            <g transform="translate(104, 102)">
              <circle cx="0" cy="0" r="62" className="stroke-[#038387]/20 dark:stroke-[#4FB0B3]/25" strokeWidth="1.2" strokeDasharray="4 4" />
              <circle cx="0" cy="0" r="44" className="stroke-[#038387]/30 dark:stroke-[#4FB0B3]/35" strokeWidth="1.2" />
              {/* Pentagon representing 5 BITSAT sections */}
              <polygon
                points="0,-54 51,-17 32,44 -32,44 -51,-17"
                className="fill-[#038387]/14 dark:fill-[#4FB0B3]/18 stroke-[#038387] dark:stroke-[#4FB0B3]"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <circle cx="0" cy="-54" r="4" className="fill-[#038387] dark:fill-[#4FB0B3]" />
              <circle cx="51" cy="-17" r="4" className="fill-[#038387] dark:fill-[#4FB0B3]" />
              <circle cx="32" cy="44" r="4" className="fill-[#038387] dark:fill-[#4FB0B3]" />
              <circle cx="-32" cy="44" r="4" className="fill-[#038387] dark:fill-[#4FB0B3]" />
              <circle cx="-51" cy="-17" r="4" className="fill-[#038387] dark:fill-[#4FB0B3]" />
              <circle cx="0" cy="0" r="4.5" className="fill-white dark:fill-[#1A2A2D] stroke-[#038387] dark:stroke-[#4FB0B3]" strokeWidth="2" />
            </g>
            <line x1="22" y1="186" x2="186" y2="186" className="stroke-[#DCECEB] dark:stroke-[#2A4245]" strokeWidth="1" />
            <text
              x="104"
              y="214"
              textAnchor="middle"
              className="fill-[#038387] dark:fill-[#4FB0B3] font-sans text-[12px] font-semibold"
            >
              5 Sections · 180 Min
            </text>
          </g>
        </svg>
      </div>
    );
  }

  if (isAdvanced) {
    return (
      <div
        className={`relative w-full h-full overflow-hidden select-none bg-[#F4F5FB] dark:bg-[#141724] ${className}`}
        role="img"
        aria-label={`${examName} clean editorial graphic`}
      >
        <svg
          viewBox="0 0 640 360"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full block"
        >
          <defs>
            <linearGradient id={`${uid}-adv-l`} x1="0" y1="0" x2="640" y2="360" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F7F8FC" />
              <stop offset="100%" stopColor="#E9ECF8" />
            </linearGradient>
            <linearGradient id={`${uid}-adv-d`} x1="0" y1="0" x2="640" y2="360" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#141826" />
              <stop offset="100%" stopColor="#1B2136" />
            </linearGradient>
            <radialGradient id={`${uid}-adv-glow`} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(495 180) scale(210 170)">
              <stop offset="0%" stopColor="#4338CA" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#4338CA" stopOpacity="0" />
            </radialGradient>
            <filter id={`${uid}-adv-sh`} x="-15%" y="-15%" width="130%" height="140%">
              <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#1E1B4B" floodOpacity="0.09" />
            </filter>
          </defs>

          <rect width="640" height="360" fill={`url(#${uid}-adv-l)`} className="dark:hidden" />
          <rect width="640" height="360" fill={`url(#${uid}-adv-d)`} className="hidden dark:block" />
          <rect width="640" height="360" fill={`url(#${uid}-adv-glow)`} />

          {/* Subtle Left Accent Stripe */}
          <rect x="44" y="64" width="36" height="4" rx="2" className="fill-[#B45309] dark:fill-[#F59E0B]" />

          {/* LEFT: Crisp Editorial Identity & Key Exam Facts */}
          <g transform="translate(44, 92)">
            <text
              x="0"
              y="0"
              className="fill-[#B45309] dark:fill-[#FBBF24] font-mono text-[12px] font-bold tracking-widest"
            >
              IIT ENTRANCE
            </text>
            <text
              x="0"
              y="44"
              className="fill-[#1E293B] dark:fill-white font-sans text-[36px] font-extrabold tracking-tight"
            >
              JEE Advanced
            </text>
            <text
              x="0"
              y="74"
              className="fill-[#526074] dark:fill-[#9FAEC4] font-sans text-[14px] font-medium"
            >
              Multi-concept analytical assessment
            </text>

            {/* Clean 3-Metric Row */}
            <g transform="translate(0, 124)">
              <text x="0" y="16" className="fill-[#1E293B] dark:fill-white font-mono text-[18px] font-bold">
                Paper 1 &amp; 2
              </text>
              <text x="0" y="36" className="fill-[#64748B] dark:fill-[#94A3B8] font-sans text-[12px]">
                Dual 3-hour papers
              </text>

              <line x1="142" y1="2" x2="142" y2="38" className="stroke-[#CBD5E1] dark:stroke-[#334155]" strokeWidth="1.2" />

              <text x="162" y="16" className="fill-[#3730A3] dark:fill-[#A5B4FC] font-mono text-[18px] font-bold">
                PCM
              </text>
              <text x="162" y="36" className="fill-[#64748B] dark:fill-[#94A3B8] font-sans text-[12px]">
                Multi-correct &amp; Matrix
              </text>
            </g>
          </g>

          {/* RIGHT: Single Clean Precision Emblem Card (Isometric Geometry + Dual-Paper Indicator) */}
          <g transform="translate(388, 62)" filter={`url(#${uid}-adv-sh)`}>
            <rect
              x="0"
              y="0"
              width="208"
              height="236"
              rx="16"
              className="fill-white/95 dark:fill-[#1D2338]/95 stroke-[#D5DBF0] dark:stroke-[#313B5E]"
              strokeWidth="1.25"
            />

            {/* Clean Precision 3D Isometric Prism + Orbital Ring */}
            <g transform="translate(104, 102)">
              <circle cx="0" cy="0" r="64" className="stroke-[#4338CA]/18 dark:stroke-[#818CF8]/22" strokeWidth="1.2" strokeDasharray="4 4" />
              <ellipse
                cx="0"
                cy="0"
                rx="74"
                ry="26"
                transform="rotate(-24)"
                className="stroke-[#B45309]/45 dark:stroke-[#F59E0B]/50"
                strokeWidth="1.5"
                fill="none"
              />

              {/* Clean Isometric Cube */}
              <polygon
                points="0,-46 40,-23 40,23 0,46 -40,23 -40,-23"
                className="fill-[#EEF2FF] dark:fill-[#252D4E] stroke-[#3730A3] dark:stroke-[#818CF8]"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <polygon
                points="0,-46 40,-23 0,0 -40,-23"
                className="fill-[#4338CA]/18 dark:fill-[#818CF8]/24"
              />
              <line x1="0" y1="0" x2="0" y2="46" className="stroke-[#3730A3] dark:stroke-[#818CF8]" strokeWidth="2" />
              <line x1="0" y1="0" x2="40" y2="-23" className="stroke-[#3730A3] dark:stroke-[#818CF8]" strokeWidth="2" />
              <line x1="0" y1="0" x2="-40" y2="-23" className="stroke-[#3730A3] dark:stroke-[#818CF8]" strokeWidth="2" />

              {/* Amber Accent Vertex */}
              <circle cx="0" cy="-46" r="4.5" className="fill-[#B45309] dark:fill-[#F59E0B]" />
              <circle cx="0" cy="0" r="4" className="fill-white dark:fill-[#1D2338] stroke-[#3730A3] dark:stroke-[#818CF8]" strokeWidth="2" />
            </g>

            {/* Clean Footer Bar inside Card */}
            <line x1="22" y1="186" x2="186" y2="186" className="stroke-[#E6EAF5] dark:stroke-[#2D3759]" strokeWidth="1" />
            <text
              x="104"
              y="214"
              textAnchor="middle"
              className="fill-[#3730A3] dark:fill-[#A5B4FC] font-sans text-[12px] font-semibold"
            >
              IIT Standard · 6 Hours
            </text>
          </g>
        </svg>
      </div>
    );
  }

  // JEE MAIN — Clean, Authoritative Editorial Split
  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none bg-[#F1F7FD] dark:bg-[#121B26] ${className}`}
      role="img"
      aria-label={`${examName} clean editorial graphic`}
    >
      <svg
        viewBox="0 0 640 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block"
      >
        <defs>
          <linearGradient id={`${uid}-main-l`} x1="0" y1="0" x2="640" y2="360" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F7FAFE" />
            <stop offset="100%" stopColor="#E5F0FA" />
          </linearGradient>
          <linearGradient id={`${uid}-main-d`} x1="0" y1="0" x2="640" y2="360" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#131C27" />
            <stop offset="100%" stopColor="#182536" />
          </linearGradient>
          <radialGradient id={`${uid}-main-glow`} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(495 180) scale(210 170)">
            <stop offset="0%" stopColor="#0F6CBD" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#0F6CBD" stopOpacity="0" />
          </radialGradient>
          <filter id={`${uid}-main-sh`} x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#0B2545" floodOpacity="0.09" />
          </filter>
        </defs>

        <rect width="640" height="360" fill={`url(#${uid}-main-l)`} className="dark:hidden" />
        <rect width="640" height="360" fill={`url(#${uid}-main-d)`} className="hidden dark:block" />
        <rect width="640" height="360" fill={`url(#${uid}-main-glow)`} />

        {/* Subtle Left Accent Stripe */}
        <rect x="44" y="64" width="36" height="4" rx="2" className="fill-[#0F6CBD] dark:fill-[#479EF5]" />

        {/* LEFT: Crisp Editorial Identity & Official Exam Stats */}
        <g transform="translate(44, 92)">
          <text
            x="0"
            y="0"
            className="fill-[#0F6CBD] dark:fill-[#62ABF5] font-mono text-[12px] font-bold tracking-widest"
          >
            NTA · B.E. / B.TECH
          </text>
          <text
            x="0"
            y="44"
            className="fill-[#1E293B] dark:fill-white font-sans text-[36px] font-extrabold tracking-tight"
          >
            JEE Main
          </text>
          <text
            x="0"
            y="74"
            className="fill-[#526074] dark:fill-[#9FAEC4] font-sans text-[14px] font-medium"
          >
            Official NTA CBT exam pattern
          </text>

          {/* Clean 3-Metric Row */}
          <g transform="translate(0, 124)">
            <text x="0" y="16" className="fill-[#1E293B] dark:fill-white font-mono text-[18px] font-bold">
              75 Qs
            </text>
            <text x="0" y="36" className="fill-[#64748B] dark:fill-[#94A3B8] font-sans text-[12px]">
              MCQ &amp; Numerical
            </text>

            <line x1="118" y1="2" x2="118" y2="38" className="stroke-[#CBD5E1] dark:stroke-[#334155]" strokeWidth="1.2" />

            <text x="138" y="16" className="fill-[#0F6CBD] dark:fill-[#62ABF5] font-mono text-[18px] font-bold">
              300
            </text>
            <text x="138" y="36" className="fill-[#64748B] dark:fill-[#94A3B8] font-sans text-[12px]">
              Max Marks
            </text>

            <line x1="216" y1="2" x2="216" y2="38" className="stroke-[#CBD5E1] dark:stroke-[#334155]" strokeWidth="1.2" />

            <text x="234" y="16" className="fill-[#107C10] dark:fill-[#54B054] font-mono text-[18px] font-bold">
              3 Hrs
            </text>
            <text x="234" y="36" className="fill-[#64748B] dark:fill-[#94A3B8] font-sans text-[12px]">
              Timed CBT
            </text>
          </g>
        </g>

        {/* RIGHT: Single Clean Subject Structure Card (Physics · Chemistry · Maths) */}
        <g transform="translate(388, 62)" filter={`url(#${uid}-main-sh)`}>
          <rect
            x="0"
            y="0"
            width="208"
            height="236"
            rx="16"
            className="fill-white/95 dark:fill-[#1A2534]/95 stroke-[#CFE0F2] dark:stroke-[#2D4159]"
            strokeWidth="1.25"
          />

          {/* Physics Row */}
          <g transform="translate(20, 24)">
            <circle cx="18" cy="18" r="16" className="fill-[#EBF4FD] dark:fill-[#122D4A]" />
            <ellipse cx="18" cy="18" rx="10" ry="4.2" transform="rotate(-30 18 18)" className="stroke-[#0F6CBD] dark:stroke-[#62ABF5]" strokeWidth="1.3" fill="none" />
            <ellipse cx="18" cy="18" rx="10" ry="4.2" transform="rotate(30 18 18)" className="stroke-[#0F6CBD] dark:stroke-[#62ABF5]" strokeWidth="1.3" fill="none" />
            <circle cx="18" cy="18" r="2.2" className="fill-[#0F6CBD] dark:fill-[#62ABF5]" />
            <text x="46" y="16" className="fill-[#1E293B] dark:fill-white font-sans text-[13px] font-bold">Physics</text>
            <text x="46" y="31" className="fill-[#64748B] dark:fill-[#94A3B8] font-mono text-[11px]">25 Qs · 100M</text>
          </g>

          <line x1="20" y1="74" x2="188" y2="74" className="stroke-[#EDF2F7] dark:stroke-[#28384C]" strokeWidth="1" />

          {/* Chemistry Row */}
          <g transform="translate(20, 86)">
            <circle cx="18" cy="18" r="16" className="fill-[#EFF8F1] dark:fill-[#142F1E]" />
            <polygon points="18,8 26.5,13 26.5,23 18,28 9.5,23 9.5,13" className="stroke-[#107C10] dark:stroke-[#54B054]" strokeWidth="1.4" fill="none" />
            <circle cx="18" cy="18" r="4" className="stroke-[#107C10] dark:stroke-[#54B054]" strokeWidth="1.1" fill="none" />
            <text x="46" y="16" className="fill-[#1E293B] dark:fill-white font-sans text-[13px] font-bold">Chemistry</text>
            <text x="46" y="31" className="fill-[#64748B] dark:fill-[#94A3B8] font-mono text-[11px]">25 Qs · 100M</text>
          </g>

          <line x1="20" y1="136" x2="188" y2="136" className="stroke-[#EDF2F7] dark:stroke-[#28384C]" strokeWidth="1" />

          {/* Mathematics Row */}
          <g transform="translate(20, 148)">
            <circle cx="18" cy="18" r="16" className="fill-[#EEF2FF] dark:fill-[#222B4C]" />
            <text x="18" y="24" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[18px] font-bold">∫</text>
            <text x="46" y="16" className="fill-[#1E293B] dark:fill-white font-sans text-[13px] font-bold">Maths</text>
            <text x="46" y="31" className="fill-[#64748B] dark:fill-[#94A3B8] font-mono text-[11px]">25 Qs · 100M</text>
          </g>

          {/* Clean Bottom Marking Bar */}
          <line x1="20" y1="196" x2="188" y2="196" className="stroke-[#E6EEF6] dark:stroke-[#28384C]" strokeWidth="1" />
          <text
            x="104"
            y="219"
            textAnchor="middle"
            className="fill-[#0F6CBD] dark:fill-[#62ABF5] font-mono text-[11.5px] font-bold"
          >
            +4 Correct · -1 Wrong
          </text>
        </g>
      </svg>
    </div>
  );
}
