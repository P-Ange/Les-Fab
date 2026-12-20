const LES_FAB_LOGO_LIGHT = '/assets/aistudio/logo_les_fab_transparent.png';
const LES_FAB_LOGO_INK = '/assets/aistudio/logo_les_fab_ink.png';

interface BrandMarkProps {
  className?: string;
  size?: number;
  variant?: 'icon' | 'crest' | 'header';
  logoLightSrc?: string;
  logoInkSrc?: string;
}

/**
 * Official Les F.A.B. logo transparently extracted from the uploaded master
 * artwork so it blends seamlessly into espresso, chocolate, and coral surfaces
 * with no box, border, or sticker container.
 */
export function BrandMark({
  className = '',
  size = 44,
  variant = 'icon',
  logoLightSrc,
  logoInkSrc,
}: BrandMarkProps) {
  const lightSrc = logoLightSrc || LES_FAB_LOGO_LIGHT;
  const inkSrc = logoInkSrc || LES_FAB_LOGO_INK;

  if (variant === 'crest') {
    return (
      <img
        src={lightSrc}
        alt="Logo officiel Les F.A.B. — Focus, Audace, Bienveillance"
        referrerPolicy="no-referrer"
        className={`w-[144px] sm:w-[184px] md:w-[218px] h-auto object-contain select-none ${className}`}
      />
    );
  }

  if (variant === 'header') {
    return (
      <img
        src={inkSrc}
        alt="Logo Les F.A.B."
        referrerPolicy="no-referrer"
        className={`h-9 sm:h-10 w-auto object-contain select-none shrink-0 ${className}`}
      />
    );
  }

  return (
    <img
      src={lightSrc}
      alt="Logo Les F.A.B."
      referrerPolicy="no-referrer"
      width={size}
      height={size}
      className={`object-contain select-none shrink-0 ${className}`}
      style={{ width: size, height: 'auto' }}
    />
  );
}
