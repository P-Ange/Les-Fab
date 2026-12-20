import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { SiteContent } from '../../shared/siteContent';

interface AdminStepsTabProps {
  draft: SiteContent;
  onChange: (next: SiteContent) => void;
}

export function AdminStepsTab({ draft, onChange }: AdminStepsTabProps) {
  const [openStepId, setOpenStepId] = useState<number | null>(2);

  const updateStep = (
    stepId: number,
    patch: Partial<SiteContent['steps'][number]>
  ) => {
    onChange({
      ...draft,
      steps: draft.steps.map((s) =>
        s.id === stepId ? { ...s, ...patch } : s
      ),
    });
  };

  return (
    <div className="space-y-4">
      {draft.steps.map((step) => {
        const isOpen = openStepId === step.id;
        return (
          <section
            key={step.id}
            className="pop-box rounded-2xl bg-[#FDF7F4] text-[#1A1111] overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setOpenStepId(isOpen ? null : step.id)}
              aria-expanded={isOpen}
              className={`w-full bg-[#F1D1C8] text-[#1A1111] px-4 sm:px-6 py-3 flex items-center justify-between gap-3 text-left cursor-pointer ${
                isOpen ? 'border-b-2 border-[#1A1111]' : ''
              }`}
            >
              <span className="font-extrabold uppercase text-[12.5px] sm:text-[13px] tracking-[0.05em]">
                Étape {step.code} · {step.title}
              </span>
              {isOpen ? (
                <ChevronUp className="w-4 h-4 stroke-[2.5] shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 stroke-[2.5] shrink-0" />
              )}
            </button>

            {isOpen && (
              <div className="p-4 sm:p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label htmlFor={`step-code-${step.id}`} className="text-[11px] font-extrabold uppercase">
                      Numéro affiché
                    </label>
                    <input
                      id={`step-code-${step.id}`}
                      type="text"
                      value={step.code}
                      onChange={(e) => updateStep(step.id, { code: e.target.value })}
                      className="w-full px-3 min-h-[42px] bg-white text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13.5px] font-semibold outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor={`step-phase-${step.id}`} className="text-[11px] font-extrabold uppercase">
                      Catégorie / Phase
                    </label>
                    <input
                      id={`step-phase-${step.id}`}
                      type="text"
                      value={step.phaseLabel}
                      onChange={(e) => updateStep(step.id, { phaseLabel: e.target.value })}
                      className="w-full px-3 min-h-[42px] bg-white text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13.5px] font-medium outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor={`step-time-${step.id}`} className="text-[11px] font-extrabold uppercase">
                      Durée estimée
                    </label>
                    <input
                      id={`step-time-${step.id}`}
                      type="text"
                      value={step.estimatedTime}
                      onChange={(e) => updateStep(step.id, { estimatedTime: e.target.value })}
                      className="w-full px-3 min-h-[42px] bg-white text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13.5px] font-medium outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label htmlFor={`step-title-${step.id}`} className="text-[11px] font-extrabold uppercase">
                      Titre de l’étape
                    </label>
                    <input
                      id={`step-title-${step.id}`}
                      type="text"
                      value={step.title}
                      onChange={(e) => updateStep(step.id, { title: e.target.value })}
                      className="w-full px-3 min-h-[42px] bg-white text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13.5px] font-semibold outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor={`step-sub-${step.id}`} className="text-[11px] font-extrabold uppercase">
                      Sous-titre
                    </label>
                    <input
                      id={`step-sub-${step.id}`}
                      type="text"
                      value={step.subtitle}
                      onChange={(e) => updateStep(step.id, { subtitle: e.target.value })}
                      className="w-full px-3 min-h-[42px] bg-white text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13.5px] font-medium outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label htmlFor={`step-btn-${step.id}`} className="text-[11px] font-extrabold uppercase">
                      Libellé du bouton d’action
                    </label>
                    <input
                      id={`step-btn-${step.id}`}
                      type="text"
                      value={step.actionLabel ?? ''}
                      onChange={(e) => updateStep(step.id, { actionLabel: e.target.value })}
                      placeholder="Ex. Rejoindre le Groupe"
                      className="w-full px-3 min-h-[42px] bg-white text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13.5px] font-semibold outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor={`step-hint-${step.id}`} className="text-[11px] font-extrabold uppercase">
                      Astuce / indication
                    </label>
                    <input
                      id={`step-hint-${step.id}`}
                      type="text"
                      value={step.actionHint ?? ''}
                      onChange={(e) => updateStep(step.id, { actionHint: e.target.value })}
                      className="w-full px-3 min-h-[42px] bg-white text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13.5px] font-medium outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label htmlFor={`step-desc-${step.id}`} className="text-[11px] font-extrabold uppercase">
                    Description principale
                  </label>
                  <textarea
                    id={`step-desc-${step.id}`}
                    rows={3}
                    value={step.description}
                    onChange={(e) => updateStep(step.id, { description: e.target.value })}
                    className="w-full px-3 py-2 bg-white text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13.5px] font-medium outline-none resize-y"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor={`step-ext-${step.id}`} className="text-[11px] font-extrabold uppercase">
                    Explications détaillées (bloc dépliable)
                  </label>
                  <textarea
                    id={`step-ext-${step.id}`}
                    rows={3}
                    value={step.extendedExplanation}
                    onChange={(e) =>
                      updateStep(step.id, { extendedExplanation: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-white text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13.5px] font-medium outline-none resize-y"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor={`step-pts-${step.id}`} className="text-[11px] font-extrabold uppercase">
                    Points clés (1 par ligne)
                  </label>
                  <textarea
                    id={`step-pts-${step.id}`}
                    rows={3}
                    value={step.keyPoints.join('\n')}
                    onChange={(e) =>
                      updateStep(step.id, { keyPoints: e.target.value.split('\n') })
                    }
                    className="w-full px-3 py-2 bg-white text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13.5px] font-medium outline-none resize-y"
                  />
                </div>

                {step.actionType === 'template' && (
                  <div className="space-y-1">
                    <label htmlFor={`step-tpl-${step.id}`} className="text-[11px] font-extrabold uppercase">
                      Message prêt à copier
                    </label>
                    <textarea
                      id={`step-tpl-${step.id}`}
                      rows={3}
                      value={step.templateText ?? ''}
                      onChange={(e) =>
                        updateStep(step.id, { templateText: e.target.value })
                      }
                      className="w-full px-3 py-2 bg-white text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13.5px] font-medium outline-none resize-y"
                    />
                  </div>
                )}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
