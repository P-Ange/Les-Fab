import { useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  FileText,
  Play,
  QrCode,
  Radio,
  Sparkles,
} from 'lucide-react';
import { isSafeExternalUrl, type SiteContent } from '../shared/siteContent';
import { BookStarSticker, CalendarVideoSticker } from './PopStickers';

interface FormationAndLaunchSectionProps {
  content: SiteContent;
  scrollProgress: number;
  completedSteps: number[];
  completedModules: string[];
  completedPrintItems: string[];
  visioNotes: string;
  onToggleStep: (stepId: number) => void;
  onToggleModule: (moduleId: string) => void;
  onTogglePrintItem: (item: string) => void;
  onChangeVisioNotes: (notes: string) => void;
  onOpenQuickAccess: (tab: 'outils' | 'liens') => void;
}

export function FormationAndLaunchSection({
  content,
  completedSteps,
  completedModules,
  completedPrintItems,
  visioNotes,
  onToggleStep,
  onToggleModule,
  onTogglePrintItem,
  onChangeVisioNotes,
  onOpenQuickAccess,
}: FormationAndLaunchSectionProps) {
  const [replayNotice, setReplayNotice] = useState(false);
  const [fbNotice, setFbNotice] = useState<'true-essence' | 'inspyr' | null>(null);
  const [bloomDetailsOpen, setBloomDetailsOpen] = useState(false);
  const [expandedLinkIds, setExpandedLinkIds] = useState<string[]>([]);

  const toggleLinkSubList = (itemId: string) => {
    setExpandedLinkIds((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    );
  };

  const step8 = content.steps.find((s) => s.id === 8) ?? content.steps[0];
  const step9 = content.steps.find((s) => s.id === 9) ?? content.steps[0];
  const step10 = content.steps.find((s) => s.id === 10) ?? content.steps[0];
  const step11 = content.steps.find((s) => s.id === 11) ?? content.steps[0];
  const step12 = content.steps.find((s) => s.id === 12);
  const step13 = content.steps.find((s) => s.id === 13);
  const step14 = content.steps.find((s) => s.id === 14);

  const toolsSummary = content.quickAccessItems.filter((i) => i.category === 'outils');
  const linksSummary = content.quickAccessItems.filter((i) => i.category === 'liens');

  const handleOpenZoomReplay = () => {
    const url = content.links.zoomReplayUrl || step9.resourceUrl || '';
    if (isSafeExternalUrl(url)) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    setReplayNotice((prev) => !prev);
  };

  const handleOpenFacebookLive = (target: 'true-essence' | 'inspyr') => {
    const url =
      target === 'true-essence'
        ? content.links.facebookTrueEssenceUrl
        : content.links.facebookInspyrUrl;
    if (url && isSafeExternalUrl(url)) {
      setFbNotice(null);
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    setFbNotice((prev) => (prev === target ? null : target));
  };

  const bloomUrl =
    (content.links.bloomAppUrl && isSafeExternalUrl(content.links.bloomAppUrl)
      ? content.links.bloomAppUrl
      : '') ||
    (step13?.resourceUrl && isSafeExternalUrl(step13.resourceUrl)
      ? step13.resourceUrl
      : 'https://olfactif-kiosque.ai.studio/');

  return (
    <section
      id="formation"
      className="relative bg-[#3E2A2A] pt-6 sm:pt-8 pb-10 sm:pb-16 md:pb-20 overflow-hidden scroll-mt-16 md:scroll-mt-20"
    >
      {/* Halftone corner clusters */}
      <div
        aria-hidden="true"
        className="absolute left-0 top-32 w-36 sm:w-48 h-56 sm:h-72 halftone-coral opacity-25 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute right-0 bottom-20 w-40 sm:w-52 h-64 sm:h-80 halftone-coral-lg opacity-35 pointer-events-none"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-3.5 sm:px-6 md:px-10 space-y-7 sm:space-y-12">
        {/* STEP 08: FORMATION INSPYR */}
        <article className="relative pop-box-lg rounded-2xl bg-[#FDF7F4] text-[#1A1111] overflow-visible">
          <BookStarSticker className="hidden sm:block absolute -top-10 -right-6 w-28 h-24 z-20 drop-shadow-[3px_3px_0_#1A1111]" />

          <div className="bg-[#F1D1C8] text-[#1A1111] px-4 sm:px-7 py-2.5 sm:py-3 rounded-t-[14px] border-b-2 border-[#1A1111] flex flex-wrap items-center justify-between gap-2.5 sm:pr-28">
            <span className="text-[11.5px] sm:text-[13px] font-extrabold uppercase tracking-[0.06em]">
              {content.uiTexts.step08HeaderLabel} · {completedModules.length}/{content.formationModules.length}
            </span>
            <button
              type="button"
              onClick={() => onToggleStep(8)}
              aria-pressed={completedSteps.includes(8)}
              className={`pop-btn px-3.5 min-h-[38px] sm:min-h-0 sm:py-1.5 rounded-lg text-[11px] font-extrabold uppercase inline-flex items-center gap-1.5 cursor-pointer ${
                completedSteps.includes(8)
                  ? 'bg-[#D3A192] text-[#1A1111]'
                  : 'bg-[#FDF7F4] text-[#1A1111]'
              }`}
            >
              <Check className="w-3.5 h-3.5 stroke-[3]" />
              {completedSteps.includes(8)
                ? content.uiTexts.step08ButtonDone
                : content.uiTexts.step08ButtonTodo}
            </button>
          </div>

          <div className="p-4 sm:p-8 md:p-10">
            <div className="max-w-2xl mb-5 sm:mb-7">
              <h2 className="font-extrabold uppercase text-[1.5rem] sm:text-4xl leading-[1.06] mb-2.5 sm:mb-3 text-[#1A1111]">
                {content.branding.formationSectionTitle}
              </h2>
              <p className="text-[14px] sm:text-[15px] leading-[1.6] font-medium text-[#3E2A2A]">
                {step8.description}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:gap-3">
              {content.formationModules.map((mod) => {
                const checked = completedModules.includes(mod.id);
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => onToggleModule(mod.id)}
                    aria-pressed={checked}
                    aria-label={`Marquer le module « ${mod.title} » comme ${
                      checked ? 'non terminé' : 'terminé'
                    }`}
                    className={`pop-btn w-full rounded-lg p-3.5 sm:p-4 text-left flex items-center gap-3.5 transition-colors cursor-pointer ${
                      checked ? 'bg-[#F1D1C8] text-[#1A1111]' : 'bg-[#FDF7F4] text-[#1A1111]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-8 h-8 sm:w-7 sm:h-7 rounded-md border-2 border-[#1A1111] flex items-center justify-center shrink-0 transition-colors ${
                        checked ? 'bg-[#D3A192] text-[#1A1111]' : 'bg-white text-transparent'
                      }`}
                    >
                      <Check className="w-4 h-4 stroke-[3]" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-[#3E2A2A] tabular-nums">
                        {mod.index}
                      </span>
                      <span className="block text-[16px] sm:text-[18px] font-extrabold leading-snug text-[#1A1111]">
                        {mod.title}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </article>

        {/* STEP 09: ZOOM DE DÉMARRAGE EN REPLAY */}
        <article className="pop-box-lg rounded-2xl bg-[#FDF7F4] text-[#1A1111] overflow-hidden">
          <div className="bg-[#F1D1C8] px-4 sm:px-7 py-2.5 border-b-2 border-[#1A1111] flex flex-wrap items-center justify-between gap-2.5">
            <span className="text-[11.5px] sm:text-[12px] font-extrabold uppercase tracking-[0.06em] tabular-nums">
              {content.uiTexts.step09HeaderLabel}
            </span>
            <button
              type="button"
              onClick={() => onToggleStep(9)}
              aria-pressed={completedSteps.includes(9)}
              className={`pop-btn px-3.5 min-h-[38px] sm:min-h-0 sm:py-1 rounded-lg text-[11px] font-extrabold uppercase inline-flex items-center gap-1 cursor-pointer ${
                completedSteps.includes(9)
                  ? 'bg-[#D3A192] text-[#1A1111]'
                  : 'bg-[#FDF7F4] text-[#1A1111]'
              }`}
            >
              <Check className="w-3.5 h-3.5 stroke-[3]" />
              {completedSteps.includes(9)
                ? content.uiTexts.step09ButtonDone
                : content.uiTexts.step09ButtonTodo}
            </button>
          </div>
          <div className="p-4 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-6">
            <div className="max-w-2xl space-y-2">
              <h3 className="font-extrabold uppercase text-[1.4rem] sm:text-3xl leading-tight text-[#1A1111]">
                {step9.title}
              </h3>
              <p className="text-[14px] sm:text-[14.5px] font-semibold leading-[1.6] text-[#3E2A2A]">
                {step9.description}
              </p>
              <p className="text-[13px] font-medium text-[#3E2A2A]/90">
                {step9.extendedExplanation}
              </p>
              {replayNotice && (
                <p className="pt-2 text-[12.5px] font-extrabold text-[#1A1111]">
                  Lien du replay non configuré — renseignez-le dans Administration → Liens.
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={handleOpenZoomReplay}
              className="pop-btn bg-[#D3A192] text-[#1A1111] px-5 sm:px-6 min-h-[46px] rounded-lg text-[12.5px] sm:text-[13px] font-extrabold uppercase inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-[#1A1111]" />
              {content.uiTexts.step09ReplayButton}
            </button>
          </div>
        </article>

        {/* SUITE FORMATION (ex-étape 11, placée avant la visio manager en Étape 10) */}
        <article className="pop-box-lg rounded-2xl bg-[#FDF7F4] text-[#1A1111] overflow-hidden">
          <div className="bg-[#F1D1C8] text-[#1A1111] px-4 sm:px-7 py-2.5 sm:py-3 border-b-2 border-[#1A1111] flex flex-wrap items-center justify-between gap-2.5">
            <span className="text-[11.5px] sm:text-[13px] font-extrabold uppercase tracking-[0.06em]">
              {content.uiTexts.step11HeaderLabel} ·{' '}
              {content.suiteFormationItems.filter((item) => completedPrintItems.includes(item)).length}/
              {content.suiteFormationItems.length}
            </span>
            <button
              type="button"
              onClick={() => onToggleStep(11)}
              aria-pressed={completedSteps.includes(11)}
              className={`pop-btn px-3.5 min-h-[38px] sm:min-h-0 sm:py-1.5 rounded-lg text-[11px] font-extrabold uppercase inline-flex items-center gap-1.5 cursor-pointer ${
                completedSteps.includes(11)
                  ? 'bg-[#D3A192] text-[#1A1111]'
                  : 'bg-[#FDF7F4] text-[#1A1111]'
              }`}
            >
              <Check className="w-3.5 h-3.5 stroke-[3]" />
              {completedSteps.includes(11)
                ? content.uiTexts.step11ButtonDone
                : content.uiTexts.step11ButtonTodo}
            </button>
          </div>

          <div className="p-4 sm:p-8 md:p-10">
            <div className="max-w-2xl mb-5 sm:mb-7">
              <h2 className="font-extrabold uppercase text-[1.5rem] sm:text-4xl leading-[1.06] mb-2.5 sm:mb-3 text-[#1A1111]">
                {step11.title}
              </h2>
              <p className="text-[14px] sm:text-[15px] leading-[1.6] font-medium text-[#3E2A2A]">
                {step11.description}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:gap-3">
              {content.suiteFormationItems.map((item, idx) => {
                const done = completedPrintItems.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => onTogglePrintItem(item)}
                    aria-pressed={done}
                    className={`pop-btn w-full rounded-lg p-3.5 sm:p-4 text-left flex items-center gap-3.5 transition-colors cursor-pointer ${
                      done ? 'bg-[#F1D1C8] text-[#1A1111]' : 'bg-[#FDF7F4] text-[#1A1111]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-8 h-8 sm:w-7 sm:h-7 rounded-md border-2 border-[#1A1111] flex items-center justify-center shrink-0 transition-colors ${
                        done ? 'bg-[#D3A192] text-[#1A1111]' : 'bg-white text-transparent'
                      }`}
                    >
                      <Check className="w-4 h-4 stroke-[3]" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-[#3E2A2A] tabular-nums">
                        {content.uiTexts.suiteModulePrefix} {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="block text-[16px] sm:text-[18px] font-extrabold leading-snug text-[#1A1111]">
                        {item}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </article>

        {/* J+7 / J+10 VISIO MANAGER (ex-étape 10, affichée après Suite formation en Étape 11) */}
        <article
          id="visio"
          className="relative pop-box-lg rounded-2xl bg-[#FDF7F4] text-[#1A1111] overflow-visible scroll-mt-20 md:scroll-mt-24"
        >
          <CalendarVideoSticker className="hidden sm:block absolute -top-10 -right-5 w-24 h-24 z-20 drop-shadow-[3px_3px_0_#1A1111]" />

          <div className="bg-[#F1D1C8] px-4 sm:px-7 py-2.5 sm:py-3 rounded-t-[14px] border-b-2 border-[#1A1111] flex flex-wrap items-center justify-between gap-2.5 sm:pr-24">
            <span className="text-[11.5px] sm:text-[13px] font-extrabold uppercase tracking-[0.06em]">
              {content.uiTexts.step10HeaderLabel}
            </span>
            <button
              type="button"
              onClick={() => onToggleStep(10)}
              aria-pressed={completedSteps.includes(10)}
              className={`pop-btn px-3.5 min-h-[38px] sm:min-h-0 sm:py-1.5 rounded-lg text-[11px] font-extrabold uppercase inline-flex items-center gap-1.5 cursor-pointer ${
                completedSteps.includes(10)
                  ? 'bg-[#D3A192] text-[#1A1111]'
                  : 'bg-[#FDF7F4] text-[#1A1111]'
              }`}
            >
              <Check className="w-3.5 h-3.5 stroke-[3]" />
              {completedSteps.includes(10)
                ? content.uiTexts.step10ButtonDone
                : content.uiTexts.step10ButtonTodo}
            </button>
          </div>

          <div className="p-4 sm:p-8 md:p-10 space-y-5 sm:space-y-6">
            <div className="max-w-3xl space-y-2.5 sm:space-y-3">
              <h2 className="font-extrabold uppercase text-[1.45rem] sm:text-4xl leading-[1.06] text-[#1A1111]">
                {content.branding.visioTitle}
              </h2>
              <p className="text-[15px] leading-[1.65] font-semibold text-[#3E2A2A]">
                {step10.description}
              </p>
              <p className="text-[13.5px] leading-[1.65] font-medium text-[#3E2A2A]/90">
                {step10.extendedExplanation}
              </p>
            </div>

            <div className="pop-box rounded-xl bg-[#F1D1C8]/40 p-4 sm:p-6 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="visio-notes"
                  className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#3E2A2A]"
                >
                  {content.branding.visioNotesLabel}
                </label>
                <span className="text-[11px] font-bold text-[#3E2A2A]/80">
                  {content.uiTexts.visioAutosaveHint}
                </span>
              </div>
              <textarea
                id="visio-notes"
                rows={8}
                value={visioNotes}
                onChange={(e) => onChangeVisioNotes(e.target.value)}
                placeholder={content.branding.visioNotesPlaceholder}
                className="w-full min-h-[210px] p-3.5 sm:p-4 bg-white border-2 border-[#1A1111] rounded-lg text-[14px] leading-relaxed font-medium text-[#1A1111] placeholder:text-[#7A625D] outline-none resize-y"
              />
            </div>
          </div>
        </article>

        {/* STEP 12: LIVES ÉQUIPE FACEBOOK (TRUE ESSENCE & INSPYR) */}
        {step12 && (
          <article className="pop-box-lg rounded-2xl bg-[#FDF7F4] text-[#1A1111] overflow-hidden">
            <div className="bg-[#F1D1C8] text-[#1A1111] px-4 sm:px-7 py-2.5 sm:py-3 border-b-2 border-[#1A1111] flex flex-wrap items-center justify-between gap-2.5">
              <span className="text-[11.5px] sm:text-[13px] font-extrabold uppercase tracking-[0.06em]">
                {content.uiTexts.step12HeaderLabel}
              </span>
              <button
                type="button"
                onClick={() => onToggleStep(12)}
                aria-pressed={completedSteps.includes(12)}
                className={`pop-btn px-3.5 min-h-[38px] sm:min-h-0 sm:py-1.5 rounded-lg text-[11px] font-extrabold uppercase inline-flex items-center gap-1.5 cursor-pointer ${
                  completedSteps.includes(12)
                    ? 'bg-[#D3A192] text-[#1A1111]'
                    : 'bg-[#FDF7F4] text-[#1A1111]'
                }`}
              >
                <Check className="w-3.5 h-3.5 stroke-[3]" />
                {completedSteps.includes(12)
                  ? content.uiTexts.step12ButtonDone
                  : content.uiTexts.step12ButtonTodo}
              </button>
            </div>

            <div className="p-4 sm:p-8 md:p-10 space-y-5">
              <div className="max-w-3xl space-y-2.5">
                <h2 className="font-extrabold uppercase text-[1.45rem] sm:text-4xl leading-[1.06] text-[#1A1111]">
                  {step12.title}
                </h2>
                <p className="text-[14px] sm:text-[15px] leading-[1.6] font-semibold text-[#3E2A2A]">
                  {step12.description}
                </p>
                {step12.extendedExplanation && (
                  <p className="text-[13px] sm:text-[13.5px] leading-[1.6] font-medium text-[#3E2A2A]/90">
                    {step12.extendedExplanation}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="pop-box rounded-xl bg-[#F1D1C8]/35 p-4 flex flex-col justify-between gap-3">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#3E2A2A]">
                      <Radio className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                      Cercle True Essence
                    </div>
                    <p className="text-[13px] font-medium text-[#3E2A2A] leading-relaxed">
                      Lives d’équipe, dynamiques communes et partages terrain.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleOpenFacebookLive('true-essence')}
                    className="pop-btn bg-[#D3A192] text-[#1A1111] px-4 min-h-[44px] rounded-lg text-[11.5px] font-extrabold uppercase inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                    {content.uiTexts.step12TrueEssenceButton}
                  </button>
                </div>

                <div className="pop-box rounded-xl bg-[#F1D1C8]/35 p-4 flex flex-col justify-between gap-3">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#3E2A2A]">
                      <Radio className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                      Écosystème Inspyr
                    </div>
                    <p className="text-[13px] font-medium text-[#3E2A2A] leading-relaxed">
                      Lives officiels, lancements produit et grands rendez-vous.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleOpenFacebookLive('inspyr')}
                    className="pop-btn bg-[#D3A192] text-[#1A1111] px-4 min-h-[44px] rounded-lg text-[11.5px] font-extrabold uppercase inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                    {content.uiTexts.step12InspyrButton}
                  </button>
                </div>
              </div>

              {fbNotice && (
                <p className="text-[12.5px] font-extrabold text-[#1A1111]">
                  Lien Facebook {fbNotice === 'true-essence' ? 'True Essence' : 'Inspyr'} non
                  configuré — ajoutez-le dans{' '}
                  <span className="underline">Administration → Liens</span> (étape {step12.code}).
                </p>
              )}
            </div>
          </article>
        )}

        {/* STEP 13: APPLICATION BLOOM (DIAGNOSTIC OLFACTIF) */}
        {step13 && (
          <article className="pop-box-lg rounded-2xl bg-[#FDF7F4] text-[#1A1111] overflow-hidden">
            <div className="bg-[#F1D1C8] text-[#1A1111] px-4 sm:px-7 py-2.5 sm:py-3 border-b-2 border-[#1A1111] flex flex-wrap items-center justify-between gap-2.5">
              <span className="text-[11.5px] sm:text-[13px] font-extrabold uppercase tracking-[0.06em]">
                {content.uiTexts.step13HeaderLabel}
              </span>
              <button
                type="button"
                onClick={() => onToggleStep(13)}
                aria-pressed={completedSteps.includes(13)}
                className={`pop-btn px-3.5 min-h-[38px] sm:min-h-0 sm:py-1.5 rounded-lg text-[11px] font-extrabold uppercase inline-flex items-center gap-1.5 cursor-pointer ${
                  completedSteps.includes(13)
                    ? 'bg-[#D3A192] text-[#1A1111]'
                    : 'bg-[#FDF7F4] text-[#1A1111]'
                }`}
              >
                <Check className="w-3.5 h-3.5 stroke-[3]" />
                {completedSteps.includes(13)
                  ? content.uiTexts.step13ButtonDone
                  : content.uiTexts.step13ButtonTodo}
              </button>
            </div>

            <div className="p-4 sm:p-8 md:p-10 space-y-5">
              <div className="max-w-3xl space-y-2.5">
                <p className="inline-flex items-center gap-1.5 text-[11.5px] font-extrabold uppercase tracking-[0.08em] text-[#3E2A2A]">
                  <Sparkles className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                  Exclusivité réservée à notre équipe Les F.A.B.
                </p>
                <h2 className="font-extrabold uppercase text-[1.45rem] sm:text-4xl leading-[1.06] text-[#1A1111]">
                  {step13.title}
                </h2>
                <p className="text-[14px] sm:text-[15px] leading-[1.6] font-semibold text-[#3E2A2A]">
                  {step13.description}
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="pop-box rounded-xl bg-white p-3.5 space-y-1">
                  <Sparkles className="w-4 h-4 stroke-[2.5] text-[#3E2A2A]" aria-hidden="true" />
                  <p className="text-[13px] font-extrabold text-[#1A1111]">15 ou 5 cartes</p>
                  <p className="text-[11.5px] font-medium text-[#3E2A2A]">Complet ou Express</p>
                </div>
                <div className="pop-box rounded-xl bg-white p-3.5 space-y-1">
                  <Sparkles className="w-4 h-4 stroke-[2.5] text-[#3E2A2A]" aria-hidden="true" />
                  <p className="text-[13px] font-extrabold text-[#1A1111]">30% d’extrait</p>
                  <p className="text-[11.5px] font-medium text-[#3E2A2A]">3 coups de cœur</p>
                </div>
                <div className="pop-box rounded-xl bg-white p-3.5 space-y-1">
                  <QrCode className="w-4 h-4 stroke-[2.5] text-[#3E2A2A]" aria-hidden="true" />
                  <p className="text-[13px] font-extrabold text-[#1A1111]">Mode Groupe</p>
                  <p className="text-[11.5px] font-medium text-[#3E2A2A]">Accès par QR Code</p>
                </div>
                <div className="pop-box rounded-xl bg-white p-3.5 space-y-1">
                  <FileText className="w-4 h-4 stroke-[2.5] text-[#3E2A2A]" aria-hidden="true" />
                  <p className="text-[13px] font-extrabold text-[#1A1111]">Fiche PDF</p>
                  <p className="text-[11.5px] font-medium text-[#3E2A2A]">Générée en direct</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={bloomUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pop-btn bg-[#D3A192] text-[#1A1111] px-5 min-h-[46px] rounded-lg text-[12px] font-extrabold uppercase inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ExternalLink className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                  {content.uiTexts.step13OpenButton}
                </a>
                <button
                  type="button"
                  onClick={() => setBloomDetailsOpen((prev) => !prev)}
                  aria-expanded={bloomDetailsOpen}
                  className="pop-btn bg-[#FDF7F4] text-[#1A1111] px-4 min-h-[46px] rounded-lg text-[11.5px] font-extrabold uppercase inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {bloomDetailsOpen ? (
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
              </div>

              {bloomDetailsOpen && (
                <div className="pop-box rounded-xl bg-[#F1D1C8]/40 text-[#1A1111] p-4 sm:p-5 space-y-3">
                  {step13.extendedExplanation && (
                    <p className="text-[13.5px] leading-[1.6] font-medium text-[#3E2A2A]">
                      {step13.extendedExplanation}
                    </p>
                  )}
                  {step13.keyPoints.length > 0 && (
                    <ul className="space-y-1.5">
                      {step13.keyPoints.map((pt, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-[13px] font-semibold text-[#1A1111]"
                        >
                          <span className="text-[#3E2A2A] font-extrabold shrink-0">★</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          </article>
        )}

        {/* STEP 14: PLATEFORME DE FORMATION (WORK IN PROGRESS) */}
        {step14 && (
          <article className="pop-box-lg rounded-2xl bg-[#FDF7F4] text-[#1A1111] overflow-hidden">
            <div className="bg-[#F1D1C8] text-[#1A1111] px-4 sm:px-7 py-2.5 sm:py-3 border-b-2 border-[#1A1111] flex flex-wrap items-center justify-between gap-2.5">
              <span className="text-[11.5px] sm:text-[13px] font-extrabold uppercase tracking-[0.06em]">
                {content.uiTexts.step14HeaderLabel}
              </span>
              <button
                type="button"
                onClick={() => onToggleStep(14)}
                aria-pressed={completedSteps.includes(14)}
                className={`pop-btn px-3.5 min-h-[38px] sm:min-h-0 sm:py-1.5 rounded-lg text-[11px] font-extrabold uppercase inline-flex items-center gap-1.5 cursor-pointer ${
                  completedSteps.includes(14)
                    ? 'bg-[#D3A192] text-[#1A1111]'
                    : 'bg-[#FDF7F4] text-[#1A1111]'
                }`}
              >
                <Check className="w-3.5 h-3.5 stroke-[3]" />
                {completedSteps.includes(14)
                  ? content.uiTexts.step14ButtonDone
                  : content.uiTexts.step14ButtonTodo}
              </button>
            </div>

            <div className="p-4 sm:p-8 md:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="max-w-2xl space-y-2">
                <h2 className="font-extrabold uppercase text-[1.45rem] sm:text-4xl leading-[1.06] text-[#1A1111]">
                  {step14.title}
                </h2>
                <p className="text-[15px] sm:text-[16px] leading-[1.6] font-semibold text-[#3E2A2A]">
                  {step14.description}
                </p>
                {step14.extendedExplanation && (
                  <p className="text-[13px] sm:text-[13.5px] leading-[1.6] font-medium text-[#3E2A2A]/90">
                    {step14.extendedExplanation}
                  </p>
                )}
              </div>
              <div className="pop-box rounded-xl bg-[#F1D1C8] text-[#1A1111] px-5 py-4 flex items-center gap-2.5 shrink-0">
                <Clock className="w-5 h-5 stroke-[2.5]" aria-hidden="true" />
                <span className="font-extrabold uppercase text-[12.5px] tracking-[0.06em] whitespace-nowrap">
                  {step14.subtitle || 'Work In Progress ;)'}
                </span>
              </div>
            </div>
          </article>
        )}

        {/* SIGNATURE BOTTOM SECTION: NOTRE ADN + TWO DISTINCT CARDS */}
        <div className="space-y-5 sm:space-y-6 pt-2 sm:pt-4">
          <div className="pop-box-lg rounded-2xl bg-[#F1D1C8] text-[#1A1111] p-5 sm:p-6 md:p-7 space-y-2.5">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#3E2A2A]">
              {content.branding.dnaEyebrow}
            </p>
            <h3 className="font-extrabold uppercase text-[1.45rem] sm:text-3xl leading-[1.08]">
              {content.branding.dnaTitle}
            </h3>
            <p className="max-w-2xl text-[13.5px] sm:text-[14.5px] font-semibold leading-relaxed text-[#3E2A2A]">
              {content.branding.dnaSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7 items-stretch">
            {/* Card 1 (Left): Liens Inspyr */}
            <article className="pop-box-lg rounded-2xl bg-[#FDF7F4] text-[#1A1111] overflow-hidden flex flex-col">
              <div className="bg-[#F1D1C8] px-4 sm:px-6 py-2.5 sm:py-3 border-b-2 border-[#1A1111] relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute right-4 top-0 bottom-0 w-28 halftone-coral opacity-35 pointer-events-none"
                />
                <h3 className="relative z-10 text-[12px] sm:text-[13px] font-extrabold uppercase tracking-[0.06em]">
                  {content.uiTexts.linksCardTitle}
                </h3>
              </div>

              <div className="p-4 sm:p-6 flex-1 relative">
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute right-0 bottom-0 w-24 h-20 halftone-gold opacity-35 pointer-events-none"
                />
                <ul className="relative z-10 space-y-2 text-[14px] font-bold text-[#1A1111]">
                  {linksSummary.map((link) => {
                    const hasSubs = Boolean(link.subLinks && link.subLinks.length > 0);
                    const isOpen = expandedLinkIds.includes(link.id);
                    return (
                      <li key={link.id}>
                        {hasSubs ? (
                          <div className="space-y-2">
                            <button
                              type="button"
                              onClick={() => toggleLinkSubList(link.id)}
                              aria-expanded={isOpen}
                              className="w-full flex items-center justify-between gap-2 hover:text-[#3E2A2A] transition-colors text-left cursor-pointer"
                            >
                              <span>
                                ▪ {link.title}{' '}
                                <span className="text-[11px] font-extrabold uppercase text-[#3E2A2A]">
                                  ({link.subLinks!.length})
                                </span>
                              </span>
                              {isOpen ? (
                                <ChevronUp className="w-4 h-4 stroke-[2.5] shrink-0" aria-hidden="true" />
                              ) : (
                                <ChevronDown className="w-4 h-4 stroke-[2.5] shrink-0" aria-hidden="true" />
                              )}
                            </button>

                            {isOpen && (
                              <ul className="pl-3 ml-1 border-l-2 border-[#1A1111]/25 space-y-1.5 py-1">
                                {link.subLinks!
                                  .filter((sub) => isSafeExternalUrl(sub.url))
                                  .map((sub, idx) => (
                                    <li key={`${sub.label}-${idx}`}>
                                      <a
                                        href={sub.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-white border-[1.5px] border-[#1A1111] text-[12.5px] font-bold text-[#1A1111] hover:bg-[#F1D1C8] transition-colors"
                                      >
                                        <span className="truncate">{sub.label}</span>
                                        <ExternalLink
                                          className="w-3.5 h-3.5 stroke-[2.5] text-[#3E2A2A] shrink-0"
                                          aria-hidden="true"
                                        />
                                      </a>
                                    </li>
                                  ))}
                              </ul>
                            )}
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onOpenQuickAccess('liens')}
                            className="hover:text-[#3E2A2A] hover:underline transition-colors text-left cursor-pointer"
                          >
                            ▪ {link.title}
                          </button>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </article>

            {/* Card 2 (Right): Outils & Équipements */}
            <article className="pop-box-lg rounded-2xl bg-[#FDF7F4] text-[#1A1111] overflow-hidden flex flex-col">
              <div className="bg-[#F1D1C8] px-4 sm:px-6 py-2.5 sm:py-3 border-b-2 border-[#1A1111] relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute right-4 top-0 bottom-0 w-28 halftone-coral opacity-35 pointer-events-none"
                />
                <h3 className="relative z-10 text-[12px] sm:text-[13px] font-extrabold uppercase tracking-[0.06em]">
                  {content.uiTexts.toolsCardTitle}
                </h3>
              </div>

              <div className="p-4 sm:p-6 flex-1 relative">
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute right-0 bottom-0 w-24 h-20 halftone-gold opacity-35 pointer-events-none"
                />
                <ul className="relative z-10 space-y-2 text-[14px] font-bold text-[#1A1111]">
                  {toolsSummary.map((tool) => (
                    <li key={tool.id}>
                      <button
                        type="button"
                        onClick={() => onOpenQuickAccess('outils')}
                        className="hover:text-[#3E2A2A] hover:underline transition-colors text-left cursor-pointer"
                      >
                        ▪ {tool.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
