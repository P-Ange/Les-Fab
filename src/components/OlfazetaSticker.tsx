interface OlfazetaStickerProps {
  className?: string;
}

/**
 * Crisp neo-pop sticker illustration of the white Olfazeta Extrait de Parfum bottle
 * with marbled rose-blush cap, copper metallic collar, thick cream sticker contour,
 * bold ink outline, and gold/blush comic starbursts — faithful to the attached charter.
 */
export function OlfazetaSticker({ className = '' }: OlfazetaStickerProps) {
  return (
    <div className={`relative select-none w-full max-w-[146px] sm:max-w-[230px] md:max-w-[290px] ${className}`} aria-hidden="true">
      {/* Decorative halftone gold glow behind the starburst */}
      <div
        className="absolute -left-3 sm:-left-6 top-4 sm:top-8 w-24 h-28 sm:w-36 sm:h-48 halftone-gold opacity-75 pointer-events-none rounded-full"
        style={{
          maskImage: 'radial-gradient(circle, black 35%, transparent 74%)',
          WebkitMaskImage: 'radial-gradient(circle, black 35%, transparent 74%)',
        }}
      />

      {/* Left large nude starburst */}
      <svg
        viewBox="0 0 180 180"
        className="absolute -left-5 sm:-left-10 top-6 sm:top-12 w-20 h-20 sm:w-36 sm:h-36 md:w-48 md:h-48 pointer-events-none"
      >
        <path
          d="M90 6L108 58L164 42L126 88L172 128L114 122L98 174L72 124L16 144L52 96L10 56L68 62L90 6Z"
          fill="#D3A192"
          stroke="#1A1111"
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </svg>

      {/* Right soft blush starburst */}
      <svg
        viewBox="0 0 160 160"
        className="absolute -right-3 sm:-right-7 top-1 sm:top-4 w-16 h-16 sm:w-28 sm:h-28 md:w-36 md:h-36 pointer-events-none"
      >
        <path
          d="M80 6L95 50L138 28L111 67L154 92L108 100L122 146L80 114L38 144L54 96L8 76L53 59L40 18L68 49L80 6Z"
          fill="#E8C5B8"
          stroke="#1A1111"
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </svg>

      {/* Lower right blush sparkle burst */}
      <svg
        viewBox="0 0 140 140"
        className="absolute -right-2 sm:-right-5 bottom-2 sm:bottom-6 w-14 h-14 sm:w-24 sm:h-24 md:w-32 md:h-32 pointer-events-none"
      >
        <path
          d="M70 4L84 52L134 38L98 74L130 118L80 96L64 136L52 88L6 96L42 62L14 22L58 46L70 4Z"
          fill="#F1D1C8"
          stroke="#1A1111"
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </svg>

      {/* Four-point comic sparkles */}
      <svg
        viewBox="0 0 60 60"
        className="hidden sm:block absolute -left-10 bottom-20 w-9 h-9 md:w-12 md:h-12 pointer-events-none"
      >
        <path
          d="M30 4C32 22 38 28 56 30C38 32 32 38 30 56C28 38 22 32 4 30C22 28 28 22 30 4Z"
          fill="#E8C5B8"
          stroke="#1A1111"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
      </svg>
      <svg
        viewBox="0 0 48 48"
        className="absolute right-0 -top-1 sm:-top-2 w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 pointer-events-none"
      >
        <path
          d="M24 3C25.5 18 30 22.5 45 24C30 25.5 25.5 30 24 45C22.5 30 18 25.5 3 24C18 22.5 22.5 18 24 3Z"
          fill="#FDF7F4"
          stroke="#1A1111"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>

      {/* White Olfazeta Extrait de Parfum Bottle Sticker */}
      <svg
        viewBox="0 0 260 400"
        className="relative z-10 w-[112px] sm:w-[198px] md:w-[258px] mx-auto drop-shadow-[4px_4px_0px_#1A1111] animate-pop-float"
      >
        <defs>
          <linearGradient id="capMarble" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FBF3F0" />
            <stop offset="35%" stopColor="#EED5CF" />
            <stop offset="68%" stopColor="#F8E7E2" />
            <stop offset="100%" stopColor="#DFBEB7" />
          </linearGradient>
          <linearGradient id="bottleBody" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#E7ECEF" />
            <stop offset="22%" stopColor="#FFFFFF" />
            <stop offset="76%" stopColor="#F5F7F9" />
            <stop offset="100%" stopColor="#DCE2E7" />
          </linearGradient>
          <linearGradient id="copperNeck" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#A94A27" />
            <stop offset="45%" stopColor="#DE7E4F" />
            <stop offset="100%" stopColor="#9D4221" />
          </linearGradient>
          <linearGradient id="goldLabel" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#C48F55" />
            <stop offset="50%" stopColor="#E3BC84" />
            <stop offset="100%" stopColor="#B87E45" />
          </linearGradient>
        </defs>

        {/* Outer white sticker silhouette with bold ink border */}
        <path
          d="M52 24 C52 14, 208 14, 208 24 L196 106 L176 112 L176 130 L204 134 C216 136, 218 148, 216 164 L192 362 C190 376, 178 384, 160 384 L100 384 C82 384, 70 376, 68 362 L44 164 C42 148, 44 136, 56 134 L84 130 L84 112 L64 106 Z"
          fill="#FFFFFF"
          stroke="#1A1111"
          strokeWidth="6"
          strokeLinejoin="round"
        />

        {/* Marbled flared cap */}
        <path
          d="M64 32 L196 32 L182 100 L78 100 Z"
          fill="url(#capMarble)"
          stroke="#2A1B19"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Subtle marble veins */}
        <path
          d="M84 44 C102 60, 128 38, 152 62 C164 74, 176 70, 184 82"
          fill="none"
          stroke="#D7AFA6"
          strokeWidth="3"
          strokeOpacity="0.6"
        />
        <path
          d="M78 72 C96 58, 118 82, 146 66 C160 58, 170 50, 180 42"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="4"
          strokeOpacity="0.7"
        />
        {/* Metallic cap highlight lip */}
        <rect x="64" y="32" width="132" height="5" fill="#FFFFFF" fillOpacity="0.65" />

        {/* Copper metallic collar neck */}
        <rect
          x="96"
          y="102"
          width="68"
          height="32"
          rx="2"
          fill="url(#copperNeck)"
          stroke="#1A1111"
          strokeWidth="2.2"
        />
        <line x1="96" y1="112" x2="164" y2="112" stroke="#F8C7A8" strokeOpacity="0.6" strokeWidth="2" />

        {/* Glossy tapered bottle body */}
        <path
          d="M54 146 C54 138, 60 134, 70 134 L190 134 C200 134, 206 138, 206 146 L184 358 C182 368, 174 374, 162 374 L98 374 C86 374, 78 368, 76 358 Z"
          fill="url(#bottleBody)"
          stroke="#2A1B19"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* Glossy vertical glass specular strip */}
        <path
          d="M72 152 L88 152 L96 354 L84 354 Z"
          fill="#FFFFFF"
          fillOpacity="0.85"
        />
        <path
          d="M174 152 L188 152 L176 354 L166 354 Z"
          fill="#CFD7DE"
          fillOpacity="0.55"
        />

        {/* Recessed label plate */}
        <rect
          x="74"
          y="174"
          width="112"
          height="108"
          rx="4"
          fill="#F9FAFB"
          stroke="#DDE2E6"
          strokeWidth="1.5"
        />

        {/* Minimalist Z monogram mark */}
        <path
          d="M118 190 L142 190 L142 196 L126 212 L142 212 L142 218 L118 218 L118 212 L134 196 L118 196 Z"
          fill="url(#goldLabel)"
        />
        <text
          x="130"
          y="238"
          textAnchor="middle"
          fill="#B87E45"
          fontFamily="Cormorant Garamond, Georgia, serif"
          fontWeight="700"
          fontSize="20"
        >
          olfazeta
        </text>
        <text
          x="130"
          y="253"
          textAnchor="middle"
          fill="#B87E45"
          fontFamily="Cormorant Garamond, Georgia, serif"
          fontWeight="600"
          fontSize="10.5"
          letterSpacing="0.4"
        >
          Extrait De Parfum
        </text>
        <text
          x="84"
          y="272"
          fill="#B87E45"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="600"
          fontSize="8"
        >
          70mL e
        </text>
        <text
          x="176"
          y="272"
          textAnchor="end"
          fill="#B87E45"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="600"
          fontSize="8"
        >
          2,36 fl.oz.
        </text>
      </svg>
    </div>
  );
}
