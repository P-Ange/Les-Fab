import { Check, MoreVertical, Share, Smartphone } from 'lucide-react';
import type { OnboardingStep } from '../data/onboardingData';
import type { SiteUiTexts } from '../shared/siteContent';

interface InstallAppSectionProps {
  step: OnboardingStep;
  uiTexts: SiteUiTexts;
  isStepCompleted: boolean;
  isInstalled: boolean;
  onTriggerInstall: () => void;
  onToggleStep: () => void;
}

export function InstallAppSection({
  step,
  uiTexts,
  isStepCompleted,
  isInstalled,
  onTriggerInstall,
  onToggleStep,
}: InstallAppSectionProps) {
  return (
    <section
      id="installer"
      className="relative bg-[#3E2A2A] pt-4 sm:pt-6 pb-4 sm:pb-5 overflow-hidden scroll-mt-16 md:scroll-mt-20"
    >
      <div className="relative z-10 max-w-[1200px] mx-auto px-3.5 sm:px-6 md:px-10">
        <article className="pop-box-lg rounded-2xl bg-[#FDF7F4] text-[#1A1111] overflow-hidden">
          <div className="bg-[#F1D1C8] px-4 sm:px-7 py-2.5 sm:py-3 border-b-2 border-[#1A1111] flex flex-wrap items-center justify-between gap-2.5">
            <span className="text-[11.5px] sm:text-[13px] font-extrabold uppercase tracking-[0.06em] text-[#1A1111]">
              {uiTexts.installStepHeaderLabel}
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
              {isStepCompleted ? uiTexts.installStepButtonDone : uiTexts.installStepButtonTodo}
            </button>
          </div>

          <div className="p-4 sm:p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-center">
            {/* Left: Heading, explanation & direct action */}
            <div className="lg:col-span-7 space-y-3.5 sm:space-y-4">
              <h2 className="font-extrabold uppercase text-[1.45rem] sm:text-3xl md:text-4xl leading-[1.08] tracking-[-0.02em] text-[#1A1111]">
                {step.title}
              </h2>
              <p className="text-[14px] sm:text-[15px] leading-[1.6] font-medium text-[#3E2A2A]">
                {step.description}
              </p>
              {step.extendedExplanation && (
                <p className="text-[13px] sm:text-[13.5px] leading-[1.6] text-[#3E2A2A]/90">
                  {step.extendedExplanation}
                </p>
              )}

              <div className="pt-1 flex flex-wrap items-center gap-3">
                {isInstalled ? (
                  <p className="pop-box rounded-xl bg-[#F1D1C8]/60 text-[#1A1111] px-4 py-2.5 text-[12.5px] font-extrabold inline-flex items-center gap-2">
                    <Check className="w-4 h-4 stroke-[3]" aria-hidden="true" />
                    Application déjà installée sur cet appareil
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={onTriggerInstall}
                    className="pop-btn bg-[#D3A192] text-[#1A1111] px-5 min-h-[46px] rounded-lg text-[12px] font-extrabold uppercase inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Smartphone className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                    {uiTexts.installStepActionButton}
                  </button>
                )}
              </div>
            </div>

            {/* Right: Crisp iPhone / Android quick steps */}
            <div className="lg:col-span-5 space-y-3">
              <div className="pop-box rounded-xl bg-white p-4 space-y-1.5">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#3E2A2A]">
                  iPhone / iPad · Safari
                </p>
                <p className="text-[13px] font-semibold text-[#1A1111] leading-snug">
                  Touchez{' '}
                  <strong className="inline-flex items-center gap-1 font-extrabold">
                    Partager <Share className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                  </strong>{' '}
                  en bas de l’écran, puis{' '}
                  <strong className="font-extrabold">Sur l’écran d’accueil</strong>.
                </p>
              </div>

              <div className="pop-box rounded-xl bg-white p-4 space-y-1.5">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#3E2A2A]">
                  Android · Chrome
                </p>
                <p className="text-[13px] font-semibold text-[#1A1111] leading-snug">
                  Touchez le menu{' '}
                  <MoreVertical
                    className="w-3.5 h-3.5 inline stroke-[2.5] -mt-0.5"
                    aria-hidden="true"
                  />{' '}
                  en haut à droite, puis{' '}
                  <strong className="font-extrabold">Installer l’application</strong>.
                </p>
              </div>

              <p className="text-[11.5px] font-bold text-[#3E2A2A] px-1">
                Plein écran · Accès rapide · Disponible hors ligne
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
