import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import type { CirclePresentation } from '../data/onboardingData';

interface EcosystemSectionProps {
  scrollProgress: number;
  isStepCompleted: boolean;
  circles: CirclePresentation[];
  title: string;
  footerNote: string;
  photoSrc: string;
  isMediaReady?: boolean;
  headerLabel: string;
  buttonTodo: string;
  buttonDone: string;
  onToggleStep: () => void;
}

export function EcosystemSection({
  isStepCompleted,
  circles,
  title,
  footerNote,
  photoSrc,
  isMediaReady = true,
  headerLabel,
  buttonTodo,
  buttonDone,
  onToggleStep,
}: EcosystemSectionProps) {
  const [activeId, setActiveId] = useState<'fabs' | 'true-essence' | 'inspyr'>('fabs');
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const activeCircle = circles.find((c) => c.id === activeId) ?? circles[0];
  const isImageVisible = isMediaReady && loadedSrc === photoSrc;

  useEffect(() => {
    if (isMediaReady && imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoadedSrc(photoSrc);
    }
  }, [isMediaReady, photoSrc]);

  return (
    <section
      id="equipes"
      className="relative bg-[#3E2A2A] pt-4 sm:pt-6 pb-8 md:pb-14 overflow-hidden scroll-mt-16 md:scroll-mt-20"
    >
      {/* Subtle decorative halftone cluster */}
      <div
        aria-hidden="true"
        className="absolute right-0 top-10 w-36 sm:w-44 h-56 sm:h-64 halftone-coral-lg opacity-35 pointer-events-none"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-3.5 sm:px-6 md:px-10">
        {/* Step 01 Card: #F1D1C8 Header + #FDF7F4 Body */}
        <article className="pop-box-lg rounded-2xl bg-[#FDF7F4] text-[#1A1111] overflow-hidden">
          <div className="bg-[#F1D1C8] px-4 sm:px-7 py-2.5 sm:py-3 border-b-2 border-[#1A1111] flex flex-wrap items-center justify-between gap-2.5">
            <span className="text-[11.5px] sm:text-[13px] font-extrabold uppercase tracking-[0.06em] text-[#1A1111]">
              {headerLabel}
            </span>
            <button
              type="button"
              onClick={onToggleStep}
              aria-pressed={isStepCompleted}
              className={`pop-btn px-3.5 min-h-[38px] sm:min-h-0 sm:py-1.5 rounded-lg text-[11px] font-extrabold uppercase inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                isStepCompleted
                  ? 'bg-[#D3A192] text-[#1A1111]'
                  : 'bg-[#FDF7F4] text-[#1A1111]'
              }`}
            >
              <Check className="w-3.5 h-3.5 stroke-[3]" />
              {isStepCompleted ? buttonDone : buttonTodo}
            </button>
          </div>

          <div className="p-4 sm:p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-stretch">
            {/* Left: Stepped Trio Photo framed with exact image rules */}
            <div className="lg:col-span-5">
              <div className="pop-image overflow-hidden bg-[#F1D1C8]/45 h-full aspect-[16/10] lg:aspect-auto lg:min-h-[280px] relative">
                {!isImageVisible && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#F1D1C8]/50 animate-pulse"
                  />
                )}
                {isMediaReady && (
                  <img
                    ref={imgRef}
                    src={photoSrc}
                    alt="Trois flacons Olfazeta sur des socles travertin symbolisant Les F.A.B., True Essence et Inspyr"
                    referrerPolicy="no-referrer"
                    onLoad={() => setLoadedSrc(photoSrc)}
                    onError={() => setLoadedSrc(photoSrc)}
                    className={`relative w-full h-full object-cover transition-opacity duration-200 ${
                      isImageVisible ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                )}
              </div>
            </div>

            {/* Right: Interactive 3-Circle Switcher + Explanatory Copy */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <h2 className="font-extrabold uppercase text-[1.45rem] sm:text-3xl md:text-4xl leading-[1.08] tracking-[-0.02em] mb-4 sm:mb-5 text-[#1A1111] whitespace-pre-line">
                  {title.replace(/Les F\.A\.B\.,[ \t]+/i, 'Les F.A.B.\n')}
                </h2>

                {/* Interactive Tabs */}
                <div
                  role="tablist"
                  aria-label="Choisir un cercle à découvrir"
                  className="grid grid-cols-1 sm:flex sm:flex-wrap gap-2 sm:gap-2.5 mb-4 sm:mb-6"
                >
                  {circles.map((circle) => {
                    const selected = circle.id === activeId;
                    return (
                      <button
                        key={circle.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveId(circle.id)}
                        className={`pop-btn px-3.5 sm:px-4 min-h-[44px] sm:min-h-0 sm:py-2 rounded-lg text-[12px] font-extrabold uppercase tracking-[0.04em] text-left sm:text-center whitespace-nowrap cursor-pointer ${
                          selected
                            ? 'bg-[#D3A192] text-[#1A1111]'
                            : 'bg-[#FDF7F4] text-[#1A1111]'
                        }`}
                      >
                        {circle.index}. {circle.name}
                      </button>
                    );
                  })}
                </div>

                {/* Tab Panel */}
                <div
                  role="tabpanel"
                  className="pop-box rounded-xl bg-[#F1D1C8]/45 p-4 sm:p-6 space-y-2.5 sm:space-y-3"
                >
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#3E2A2A]">
                    {activeCircle.role}
                  </p>
                  <h3 className="text-[19px] sm:text-[21px] font-extrabold leading-snug text-[#1A1111]">
                    {activeCircle.tagline}
                  </h3>
                  <p className="text-[14px] sm:text-[15px] leading-[1.65] font-medium text-[#3E2A2A]">
                    {activeCircle.description}
                  </p>
                  <ul className="pt-2 space-y-2">
                    {activeCircle.whatYouFind.map((point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-[13px] sm:text-[14px] font-semibold text-[#1A1111]"
                      >
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#D3A192] border border-[#1A1111] text-[10px] font-extrabold text-[#1A1111] shrink-0 mt-0.5 tabular-nums">
                          {idx + 1}
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="mt-5 text-[12px] font-semibold text-[#3E2A2A]">
                {footerNote}
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
