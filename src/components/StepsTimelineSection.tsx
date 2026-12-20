import { useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  ExternalLink,
  Play,
} from 'lucide-react';
import {
  type OnboardingStep,
} from '../data/onboardingData';
import {
  isSafeExternalUrl,
  resolveStepActionUrl,
  type SiteContent,
} from '../shared/siteContent';
import { KeySticker, TelegramSticker } from './PopStickers';

interface StepsTimelineSectionProps {
  content: SiteContent;
  completedSteps: number[];
  customLinks: Record<string, string>;
  onToggleStep: (stepId: number) => void;
  onOpenTelegramVideo: () => void;
  onOpenQuickAccess: (tab?: 'outils' | 'liens') => void;
}

export function StepsTimelineSection({
  content,
  completedSteps,
  customLinks,
  onToggleStep,
  onOpenTelegramVideo,
  onOpenQuickAccess,
}: StepsTimelineSectionProps) {
  const [expandedIds, setExpandedIds] = useState<number[]>([]);
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [linkNoticeId, setLinkNoticeId] = useState<number | null>(null);

  const accessSteps = content.steps.filter((step) => step.id >= 2 && step.id <= 7);

  const toggleExpanded = (id: number) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopyTemplate = async (step: OnboardingStep) => {
    if (!step.templateText) return;
    try {
      await navigator.clipboard.writeText(step.templateText);
    } catch {
      // Fallback ignored cleanly
    }
    setCopiedId(step.id);
    window.setTimeout(() => setCopiedId(null), 2600);
  };

  const handleStepLinkAction = (step: OnboardingStep) => {
    const resolved = resolveStepActionUrl(content, step.id, customLinks);
    if (isSafeExternalUrl(resolved)) {
      window.open(resolved, '_blank', 'noopener,noreferrer');
      return;
    }
    setLinkNoticeId((prev) => (prev === step.id ? null : step.id));
  };

  const telegramStep = content.steps.find((s) => s.id === 2) ?? content.steps[0];
  const telegramDone = completedSteps.includes(2);
  const listSteps = accessSteps.filter((s) => s.id !== 2);

  return (
    <section
      id="parcours"
      className="relative bg-[#3E2A2A] py-8 md:py-16 overflow-hidden scroll-mt-16 md:scroll-mt-20"
    >
      {/* Decorative diagonal vertical connector running down center on desktop */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-5 candy-stripe z-0"
      />
      {/* Subtle mobile connector spine */}
      <div
        aria-hidden="true"
        className="lg:hidden absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-3 candy-stripe opacity-65 z-0"
      />
      {/* Corner halftone accents */}
      <div
        aria-hidden="true"
        className="absolute right-0 top-24 w-36 sm:w-48 h-60 sm:h-72 halftone-coral-lg opacity-35 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute left-0 bottom-16 w-32 sm:w-44 h-56 sm:h-64 halftone-coral opacity-25 pointer-events-none"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-3.5 sm:px-6 md:px-10">
        {/* SPOTLIGHT STEP 02: TELEGRAM */}
        <article className="relative pop-box-lg rounded-2xl bg-[#FDF7F4] text-[#1A1111] mb-7 sm:mb-12 overflow-visible">
            {/* Overlapping Telegram Paper-Plane Sticker */}
            <TelegramSticker className="hidden sm:block absolute -top-8 -right-6 w-24 h-24 z-20 drop-shadow-[3px_3px_0_#1A1111]" />

            <div className="bg-[#F1D1C8] text-[#1A1111] px-4 sm:px-7 py-2.5 sm:py-3 rounded-t-[14px] border-b-2 border-[#1A1111] flex flex-wrap items-center justify-between gap-2.5 sm:pr-24">
              <span className="text-[11.5px] sm:text-[13px] font-extrabold uppercase tracking-[0.06em]">
                {content.uiTexts.step02HeaderLabel}
              </span>
              <button
                type="button"
                onClick={() => onToggleStep(2)}
                aria-pressed={telegramDone}
                className={`pop-btn px-3.5 min-h-[38px] sm:min-h-0 sm:py-1.5 rounded-lg text-[11px] font-extrabold uppercase inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                  telegramDone
                    ? 'bg-[#D3A192] text-[#1A1111]'
                    : 'bg-[#FDF7F4] text-[#1A1111]'
                }`}
              >
                <Check className="w-3.5 h-3.5 stroke-[3]" />
                {telegramDone ? content.uiTexts.step02ButtonDone : content.uiTexts.step02ButtonTodo}
              </button>
            </div>

            <div className="p-4 sm:p-8 space-y-3.5 sm:space-y-4">
              <h3 className="font-extrabold uppercase text-[1.6rem] sm:text-4xl leading-[1.06] text-[#1A1111]">
                {telegramStep.title}
              </h3>
              <p className="max-w-3xl text-[14px] sm:text-[15px] leading-[1.6] font-medium text-[#3E2A2A]">
                {telegramStep.description}
              </p>
              <p className="max-w-3xl text-[13px] sm:text-[13.5px] leading-[1.6] text-[#3E2A2A]/90">
                {telegramStep.extendedExplanation}
              </p>

              <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-2.5 sm:gap-3 pt-1 sm:pt-2">
                <button
                  type="button"
                  onClick={onOpenTelegramVideo}
                  className="pop-btn bg-[#FDF7F4] text-[#1A1111] px-4 sm:px-5 min-h-[46px] rounded-lg text-[12px] font-extrabold uppercase inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-[#1A1111]" />
                  {content.uiTexts.step02VideoButton}
                </button>
                <a
                  href={content.links.telegramDownloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pop-btn bg-[#D3A192] text-[#1A1111] px-4 sm:px-5 min-h-[46px] rounded-lg text-[12px] font-extrabold uppercase inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <Download className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                  {content.uiTexts.step02DownloadButton}
                </a>
              </div>
            </div>
          </article>

        {/* Alternating Zig-Zag Editorial Grid for Steps 03 to 07 */}
        {listSteps.length === 0 ? (
          <div className="pop-box rounded-xl bg-[#FDF7F4] text-[#1A1111] p-8 sm:p-10 text-center font-bold">
            Aucune étape ne correspond à ce filtre.
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8 lg:gap-10 items-start">
            {listSteps.map((step, index) => {
              const isDone = completedSteps.includes(step.id);
              const isExpanded = expandedIds.includes(step.id);
              const isOffsetRight = index % 2 !== 0;
              const isCodeSponsor = step.id === 7;

              return (
                <article
                  key={step.id}
                  className={`relative pop-box-lg rounded-2xl bg-[#FDF7F4] text-[#1A1111] overflow-visible ${
                    isOffsetRight ? 'lg:mt-10' : ''
                  } ${isCodeSponsor ? 'lg:col-span-2' : ''}`}
                >
                  {/* Golden Key Sticker badge on Step 07 (Code Sponsor!) */}
                  {isCodeSponsor && (
                    <KeySticker className="hidden sm:block absolute -top-9 -right-7 w-24 h-24 z-20 drop-shadow-[3px_3px_0_#1A1111]" />
                  )}

                  {/* Rose Poudré Header */}
                  <div
                    className={`bg-[#F1D1C8] text-[#1A1111] px-4 sm:px-5 py-2.5 rounded-t-[14px] border-b-2 border-[#1A1111] flex items-center justify-between gap-2.5 ${
                      isCodeSponsor ? 'sm:pr-20' : ''
                    }`}
                  >
                    <span className="text-[11.5px] sm:text-[12px] font-extrabold uppercase tracking-[0.05em] tabular-nums">
                      {content.uiTexts.stepPrefix} {step.code}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleStep(step.id)}
                      aria-pressed={isDone}
                      aria-label={`Marquer l'étape ${step.code} comme ${
                        isDone ? 'à faire' : 'terminée'
                      }`}
                      className={`pop-btn px-3 min-h-[36px] sm:min-h-0 sm:py-1 rounded-lg text-[11px] font-extrabold uppercase inline-flex items-center gap-1 whitespace-nowrap cursor-pointer ${
                        isDone
                          ? 'bg-[#D3A192] text-[#1A1111]'
                          : 'bg-[#FDF7F4] text-[#1A1111]'
                      }`}
                    >
                      <Check className="w-3 h-3 stroke-[3]" />
                      {isDone ? content.uiTexts.stepButtonDone : content.uiTexts.stepButtonTodo}
                    </button>
                  </div>

                  {/* Card Body */}
                  <div className="p-4 sm:p-6 space-y-3.5 sm:space-y-4">
                    <div>
                      <h3 className="font-extrabold uppercase text-[1.28rem] sm:text-2xl leading-[1.1] mb-2 text-[#1A1111]">
                        {step.title}
                      </h3>
                      <p className="text-[13.5px] sm:text-[14px] leading-[1.6] font-medium text-[#3E2A2A]">
                        {step.description}
                      </p>
                    </div>

                    {/* Card actions row */}
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => toggleExpanded(step.id)}
                        aria-expanded={isExpanded}
                        className="pop-btn bg-[#FDF7F4] text-[#1A1111] px-4 min-h-[42px] sm:min-h-0 sm:py-2 rounded-lg text-[11px] font-extrabold uppercase inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        {isExpanded ? (
                          <>
                            {content.uiTexts.stepHideDetailsLabel}{' '}
                            <ChevronUp className="w-3.5 h-3.5 stroke-[2.5]" />
                          </>
                        ) : (
                          <>
                            {content.uiTexts.stepShowDetailsLabel}{' '}
                            <ChevronDown className="w-3.5 h-3.5 stroke-[2.5]" />
                          </>
                        )}
                      </button>

                      {(step.id === 3 ||
                        step.id === 4 ||
                        step.id === 5 ||
                        step.id === 6 ||
                        step.id === 7) && (
                        <button
                          type="button"
                          onClick={() => handleStepLinkAction(step)}
                          aria-label={
                            step.actionLabel?.trim() ||
                            (step.id === 3
                              ? 'Rejoindre le Groupe Les F.A.B.'
                              : step.id === 4
                                ? 'Rejoindre le Point Info Inspyr'
                                : step.id === 5
                                  ? 'Rejoindre le Cercle True Essence'
                                  : step.id === 6
                                    ? 'Accéder au Drive Les F.A.B.'
                                    : 'Télécharger l’application Inspyr')
                          }
                          className="pop-btn bg-[#D3A192] text-[#1A1111] px-4 min-h-[42px] sm:min-h-0 sm:py-2 rounded-lg text-[11px] font-extrabold uppercase inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                        >
                          {step.id === 7 ? (
                            <Download className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                          ) : (
                            <ExternalLink className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                          )}
                          {step.actionLabel?.trim() ||
                            (step.id === 3
                              ? 'Rejoindre le Groupe'
                              : step.id === 6
                                ? 'Accéder au Drive'
                                : step.id === 7
                                  ? 'Télécharger l’application'
                                  : 'Rejoindre')}
                        </button>
                      )}
                    </div>

                    {(step.id === 3 ||
                      step.id === 4 ||
                      step.id === 5 ||
                      step.id === 6 ||
                      step.id === 7) &&
                      linkNoticeId === step.id && (
                        <p className="text-[12px] font-bold text-[#3E2A2A]">
                          {step.id === 6
                            ? 'Lien d’accès non configuré — ajoutez votre lien Google Drive dans '
                            : step.id === 7
                              ? 'Lien de téléchargement non configuré — ajoutez votre lien Inspyr dans '
                              : 'Lien d’invitation non configuré — ajoutez votre lien Telegram dans '}
                          <span className="underline">Administration → Liens</span> (étape {step.code}).
                        </p>
                      )}

                    {isExpanded && (
                      <div className="pop-box rounded-xl bg-[#F1D1C8]/40 text-[#1A1111] p-3.5 sm:p-5 space-y-3">
                        <p className="text-[13px] sm:text-[13.5px] leading-[1.6] font-medium text-[#3E2A2A]">
                          {step.extendedExplanation}
                        </p>
                        <ul className="space-y-1.5">
                          {step.keyPoints.map((pt, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2 text-[13px] font-semibold text-[#1A1111]"
                            >
                              <span className="text-[#3E2A2A] font-extrabold shrink-0">★</span>
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>

                        {step.actionType === 'template' && step.templateText && (
                          <div className="pt-3 border-t-2 border-[#1A1111]/15 space-y-2.5">
                            <p className="text-[12px] font-semibold text-[#3E2A2A] italic">
                              « {step.templateText} »
                            </p>
                            <button
                              type="button"
                              onClick={() => handleCopyTemplate(step)}
                              className="pop-btn bg-[#D3A192] text-[#1A1111] px-4 py-2 rounded-lg text-[11px] font-extrabold uppercase inline-flex items-center gap-1.5 cursor-pointer"
                            >
                              <Copy className="w-3.5 h-3.5 stroke-[2.5]" />
                              {copiedId === step.id
                                ? content.uiTexts.stepCopiedTemplateLabel
                                : content.uiTexts.stepCopyTemplateLabel}
                            </button>
                          </div>
                        )}

                        {step.actionType === 'link' &&
                          step.id !== 4 &&
                          step.id !== 5 &&
                          step.id !== 6 && (
                          <div className="pt-3 border-t-2 border-[#1A1111]/15 space-y-2">
                            <button
                              type="button"
                              onClick={() => handleStepLinkAction(step)}
                              className="pop-btn bg-[#D3A192] text-[#1A1111] px-4 py-2 rounded-lg text-[11px] font-extrabold uppercase inline-flex items-center gap-1.5 cursor-pointer"
                            >
                              <ExternalLink className="w-3.5 h-3.5 stroke-[2.5]" />
                              {step.actionLabel}
                            </button>
                            {linkNoticeId === step.id && (
                              <p className="text-[12px] font-semibold text-[#3E2A2A]">
                                Lien non configuré — renseignez votre URL depuis l’espace
                                Administration → Liens en bas de page.
                              </p>
                            )}
                          </div>
                        )}

                        {step.actionType === 'checklist' && (
                          <div className="pt-3 border-t-2 border-[#1A1111]/15">
                            <button
                              type="button"
                              onClick={() => onOpenQuickAccess('liens')}
                              className="pop-btn bg-[#D3A192] text-[#1A1111] px-4 py-2 rounded-lg text-[11px] font-extrabold uppercase cursor-pointer"
                            >
                              {content.uiTexts.stepChecklistButtonLabel}
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
