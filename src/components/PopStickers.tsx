interface StickerProps {
  className?: string;
}

/** Paper-plane Telegram circular sticker badge */
export function TelegramSticker({ className = '' }: StickerProps) {
  return (
    <svg viewBox="0 0 88 88" className={className} aria-hidden="true">
      <circle
        cx="44"
        cy="44"
        r="39"
        fill="#FDF7F4"
        stroke="#1A1111"
        strokeWidth="3"
      />
      <circle
        cx="44"
        cy="44"
        r="32"
        fill="#3E2A2A"
        stroke="#1A1111"
        strokeWidth="2.5"
      />
      <path
        d="M24 44L61 28L54 61L41 51L35 58L34 48L24 44Z"
        fill="#FDF7F4"
        stroke="#1A1111"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M41 51L56 33L34 48" fill="#D3A192" stroke="#1A1111" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

/** Vintage nude key sticker badge (Code Sponsor & Accès) */
export function KeySticker({ className = '' }: StickerProps) {
  return (
    <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
      <path
        d="M28 16L31 24L39 27L31 30L28 38L25 30L17 27L25 24L28 16Z"
        fill="#FDF7F4"
        stroke="#1A1111"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M78 58L80 63L85 65L80 67L78 72L76 67L71 65L76 63L78 58Z"
        fill="#E8C5B8"
        stroke="#1A1111"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <g transform="rotate(-40 48 48)">
        <path
          d="M24 48C24 37 33 28 44 28C53 28 60 34 63 42L88 42L88 54L80 54L80 62L70 62L70 54L63 54C60 62 53 68 44 68C33 68 24 59 24 48Z"
          fill="#D3A192"
          stroke="#1A1111"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <circle cx="42" cy="48" r="8" fill="#FDF7F4" stroke="#1A1111" strokeWidth="2.5" />
      </g>
    </svg>
  );
}

/** Calendar + video camera sticker badge (Visio J+7 / J+10) */
export function CalendarVideoSticker({ className = '' }: StickerProps) {
  return (
    <svg viewBox="0 0 100 96" className={className} aria-hidden="true">
      <g transform="rotate(-6 44 46)">
        <rect
          x="10"
          y="16"
          width="60"
          height="58"
          rx="6"
          fill="#FDF7F4"
          stroke="#1A1111"
          strokeWidth="3"
        />
        <path
          d="M10 22C10 18.7 12.7 16 16 16H64C67.3 16 70 18.7 70 22V32H10V22Z"
          fill="#D3A192"
          stroke="#1A1111"
          strokeWidth="3"
        />
        <rect x="22" y="8" width="7" height="14" rx="3" fill="#E8C5B8" stroke="#1A1111" strokeWidth="2.5" />
        <rect x="51" y="8" width="7" height="14" rx="3" fill="#E8C5B8" stroke="#1A1111" strokeWidth="2.5" />
        <rect x="20" y="40" width="9" height="9" fill="#D3A192" />
        <rect x="35" y="40" width="9" height="9" fill="#E8C5B8" />
        <rect x="50" y="40" width="9" height="9" fill="#F1D1C8" />
        <rect x="20" y="54" width="9" height="9" fill="#E8C5B8" />
        <rect x="35" y="54" width="9" height="9" fill="#F1D1C8" />
      </g>
      <path
        d="M44 42H88C91.3 42 94 44.7 94 48V74C94 77.3 91.3 80 88 80H62L50 89V80H44C40.7 80 38 77.3 38 74V48C38 44.7 40.7 42 44 42Z"
        fill="#FDF7F4"
        stroke="#1A1111"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <rect x="47" y="52" width="24" height="18" rx="3" fill="#D3A192" stroke="#1A1111" strokeWidth="2.5" />
      <path d="M71 58L85 52V70L71 64V58Z" fill="#E8C5B8" stroke="#1A1111" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}

/** Open book with bookmark & blush star sticker badge (Formation Inspyr) */
export function BookStarSticker({ className = '' }: StickerProps) {
  return (
    <svg viewBox="0 0 100 94" className={className} aria-hidden="true">
      <path
        d="M74 6L79 20L94 21L82 30L86 45L74 36L62 45L66 30L54 21L69 20L74 6Z"
        fill="#D3A192"
        stroke="#1A1111"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M28 16L31 23L38 26L31 29L28 36L25 29L18 26L25 23L28 16Z"
        fill="#FDF7F4"
        stroke="#1A1111"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <g transform="rotate(-8 48 58)">
        <path
          d="M12 40L48 48V82L12 74V40Z"
          fill="#FDF7F4"
          stroke="#1A1111"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M84 40L48 48V82L84 74V40Z"
          fill="#F1D1C8"
          stroke="#1A1111"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M26 43V62L31 58L36 62V45" fill="#D3A192" stroke="#1A1111" strokeWidth="2.2" strokeLinejoin="round" />
        <line x1="56" y1="56" x2="76" y2="52" stroke="#1A1111" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="56" y1="64" x2="76" y2="60" stroke="#1A1111" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="56" y1="72" x2="72" y2="69" stroke="#1A1111" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </svg>
  );
}
