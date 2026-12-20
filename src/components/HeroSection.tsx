import type { SiteBrandingTexts } from '../shared/siteContent';
import { BrandMark } from './BrandMark';
import { OlfazetaSticker } from './OlfazetaSticker';

interface HeroSectionProps {
  scrollY: number;
  branding: SiteBrandingTexts;
  logoLightSrc?: string;
}

export function HeroSection({ scrollY, branding, logoLightSrc }: HeroSectionProps) {
  const clamped = Math.min(scrollY, 700);
  const bottleShift = clamped * 0.12;
  const halftoneShift = clamped * -0.07;

  return (
    <section
      id="accueil"
      className="relative bg-[#3E2A2A] text-[#FDF7F4] overflow-hidden pt-5 sm:pt-10 md:pt-14 pb-6 sm:pb-8 md:pb-10"
    >
      {/* Right diagonal rose poudré & ivory editorial poster backdrop slice */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute top-0 bottom-0 right-0 w-[30%] bg-[#F1D1C8] border-l-2 border-[#1A1111]"
        style={{
          clipPath: 'polygon(22% 0, 100% 0, 100% 100%, 0% 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="hidden md:block absolute top-0 bottom-0 right-[26%] w-[24px] bg-[#FDF7F4] border-x-2 border-[#1A1111]"
        style={{
          transform: 'skewX(-9deg)',
        }}
      />

      {/* Right halftone dot matrix */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute right-0 top-12 w-56 h-72 halftone-ink opacity-25 pointer-events-none"
        style={{
          transform: `translate3d(0, ${halftoneShift}px, 0)`,
          willChange: 'transform',
        }}
      />

      {/* Subtle rose dot accent left */}
      <div
        aria-hidden="true"
        className="absolute -left-16 bottom-8 w-44 h-44 sm:w-52 sm:h-52 halftone-coral opacity-35 pointer-events-none rounded-full"
        style={{
          maskImage: 'radial-gradient(circle, black 32%, transparent 72%)',
          WebkitMaskImage: 'radial-gradient(circle, black 32%, transparent 72%)',
        }}
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-3.5 sm:px-6 md:px-10">
        {/* Main Hero Split */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-center">
          {/* Left column (full width on mobile, 7 cols on desktop) */}
          <div className="md:col-span-7 space-y-3.5 sm:space-y-5">
            {/* Mobile top showcase: Official Logo + Olfazeta Sticker side-by-side */}
            <div className="flex items-center justify-between gap-4 md:block">
              <div className="shrink-0">
                <BrandMark variant="crest" logoLightSrc={logoLightSrc} />
              </div>

              <div className="md:hidden flex-1 flex justify-end pr-2">
                <OlfazetaSticker />
              </div>
            </div>

            <p className="text-[11.5px] sm:text-[13px] md:text-[15px] font-extrabold tracking-[0.12em] uppercase text-[#E8C5B8] pt-1">
              {branding.heroEyebrow}
            </p>

            <h1
              className="font-extrabold uppercase text-[#FDF7F4] leading-[1.0] tracking-[-0.02em]"
              style={{
                fontSize: 'clamp(1.95rem, 5.2vw, 4.35rem)',
                textWrap: 'balance',
              }}
            >
              {branding.heroTitlePrefix}{' '}
              <span className="text-[#E8C5B8]">{branding.heroTitleHighlight}</span>
            </h1>

            <p className="text-[14px] sm:text-[16px] md:text-[18px] font-medium leading-[1.55] sm:leading-[1.6] text-[#FDF7F4]/90 max-w-lg whitespace-pre-line">
              {branding.heroSubtitle.replace(/commence ici\.[ \t]+/i, 'commence ici.\n')}
            </p>
          </div>

          {/* Desktop Right: Crisp White Olfazeta Bottle Sticker over Gold Starbursts */}
          <div
            className="hidden md:flex md:col-span-5 justify-end"
            style={{
              transform: `translate3d(0, ${bottleShift}px, 0)`,
              willChange: 'transform',
            }}
          >
            <OlfazetaSticker />
          </div>
        </div>
      </div>
    </section>
  );
}
