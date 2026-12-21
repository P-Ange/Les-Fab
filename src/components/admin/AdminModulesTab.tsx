import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { slugifyItemId, type SiteContent } from '../../shared/siteContent';

interface AdminModulesTabProps {
  draft: SiteContent;
  onChange: (next: SiteContent) => void;
}

export function AdminModulesTab({ draft, onChange }: AdminModulesTabProps) {
  const [newModTitle, setNewModTitle] = useState('');
  const [newSuiteTitle, setNewSuiteTitle] = useState('');

  const addFormationModule = () => {
    const title = newModTitle.trim();
    if (!title) return;
    const nextNum = draft.formationModules.length + 1;
    const baseId = slugifyItemId(title, 'module');
    const uniqueId = draft.formationModules.some((m) => m.id === baseId)
      ? `${baseId}-${Date.now().toString().slice(-3)}`
      : baseId;

    onChange({
      ...draft,
      formationModules: [
        ...draft.formationModules,
        {
          id: uniqueId,
          index: `Module ${String(nextNum).padStart(2, '0')}`,
          title,
          duration: '',
          summary: '',
          details: '',
          deliverable: '',
        },
      ],
    });
    setNewModTitle('');
  };

  const addSuiteItem = () => {
    const title = newSuiteTitle.trim();
    if (!title) return;
    onChange({
      ...draft,
      suiteFormationItems: [...draft.suiteFormationItems, title],
    });
    setNewSuiteTitle('');
  };

  return (
    <div className="space-y-6">
      {/* Step 09: Formation Inspyr modules */}
      <section className="pop-box-lg rounded-2xl bg-[#FDF7F4] text-[#1A1111] overflow-hidden">
        <div className="bg-[#F1D1C8] text-[#1A1111] px-4 sm:px-6 py-3 border-b-2 border-[#1A1111]">
          <h2 className="font-extrabold uppercase text-[13px] tracking-[0.06em] text-[#1A1111]">
            Étape 09 · Modules Formation Inspyr
          </h2>
        </div>
        <div className="p-4 sm:p-6 space-y-3">
          {draft.formationModules.map((mod, idx) => (
            <div
              key={mod.id}
              className="grid grid-cols-1 sm:grid-cols-[140px_1fr_auto] gap-2.5 items-center bg-white text-[#1A1111] border-2 border-[#1A1111] rounded-xl p-3"
            >
              <input
                type="text"
                aria-label={`Numéro du module ${idx + 1}`}
                value={mod.index}
                onChange={(e) =>
                  onChange({
                    ...draft,
                    formationModules: draft.formationModules.map((m) =>
                      m.id === mod.id ? { ...m, index: e.target.value } : m
                    ),
                  })
                }
                className="px-3 min-h-[40px] bg-[#FDF7F4] text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[12.5px] font-extrabold uppercase outline-none"
              />
              <input
                type="text"
                aria-label={`Titre du module ${idx + 1}`}
                value={mod.title}
                onChange={(e) =>
                  onChange({
                    ...draft,
                    formationModules: draft.formationModules.map((m) =>
                      m.id === mod.id ? { ...m, title: e.target.value } : m
                    ),
                  })
                }
                className="px-3 min-h-[40px] bg-white text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13.5px] font-semibold outline-none"
              />
              <button
                type="button"
                disabled={draft.formationModules.length <= 1}
                onClick={() =>
                  onChange({
                    ...draft,
                    formationModules: draft.formationModules.filter((m) => m.id !== mod.id),
                  })
                }
                aria-label={`Supprimer ${mod.title}`}
                className="pop-btn bg-[#F1D1C8] text-[#1A1111] disabled:opacity-40 w-10 h-10 rounded-lg inline-flex items-center justify-center cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}

          <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
            <input
              type="text"
              value={newModTitle}
              onChange={(e) => setNewModTitle(e.target.value)}
              placeholder="Nouveau nom de module…"
              className="flex-1 px-3.5 min-h-[42px] bg-white text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13.5px] font-semibold outline-none"
            />
            <button
              type="button"
              onClick={addFormationModule}
              className="pop-btn bg-[#3E2A2A] text-[#FDF7F4] px-4 min-h-[42px] rounded-lg text-[11.5px] font-extrabold uppercase inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Ajouter un module
            </button>
          </div>
        </div>
      </section>

      {/* Step 11: Suite formation */}
      <section className="pop-box-lg rounded-2xl bg-[#FDF7F4] text-[#1A1111] overflow-hidden">
        <div className="bg-[#F1D1C8] text-[#1A1111] px-4 sm:px-6 py-3 border-b-2 border-[#1A1111]">
          <h2 className="font-extrabold uppercase text-[13px] tracking-[0.06em] text-[#1A1111]">
            Étape 11 · Suite formation
          </h2>
        </div>
        <div className="p-4 sm:p-6 space-y-3">
          {draft.suiteFormationItems.map((item, idx) => (
            <div
              key={`${idx}-${draft.suiteFormationItems.length}`}
              className="grid grid-cols-[1fr_auto] gap-2.5 items-center bg-white text-[#1A1111] border-2 border-[#1A1111] rounded-xl p-3"
            >
              <input
                type="text"
                aria-label={`Intitulé suite formation ${idx + 1}`}
                value={item}
                onChange={(e) =>
                  onChange({
                    ...draft,
                    suiteFormationItems: draft.suiteFormationItems.map((val, i) =>
                      i === idx ? e.target.value : val
                    ),
                  })
                }
                className="px-3 min-h-[40px] bg-white text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13.5px] font-semibold outline-none"
              />
              <button
                type="button"
                disabled={draft.suiteFormationItems.length <= 1}
                onClick={() =>
                  onChange({
                    ...draft,
                    suiteFormationItems: draft.suiteFormationItems.filter((_, i) => i !== idx),
                  })
                }
                aria-label={`Supprimer ${item}`}
                className="pop-btn bg-[#F1D1C8] text-[#1A1111] disabled:opacity-40 w-10 h-10 rounded-lg inline-flex items-center justify-center cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}

          <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
            <input
              type="text"
              value={newSuiteTitle}
              onChange={(e) => setNewSuiteTitle(e.target.value)}
              placeholder="Ajouter une étape Suite formation…"
              className="flex-1 px-3.5 min-h-[42px] bg-white text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13.5px] font-semibold outline-none"
            />
            <button
              type="button"
              onClick={addSuiteItem}
              className="pop-btn bg-[#3E2A2A] text-[#FDF7F4] px-4 min-h-[42px] rounded-lg text-[11.5px] font-extrabold uppercase inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Ajouter
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
