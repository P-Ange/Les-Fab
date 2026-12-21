import { useState } from 'react';
import { ExternalLink, Link2, Plus, Trash2, Wrench } from 'lucide-react';
import type { QuickAccessItem } from '../../data/onboardingData';
import {
  isSafeExternalUrl,
  slugifyItemId,
  type SiteContent,
} from '../../shared/siteContent';

interface AdminLinksTabProps {
  draft: SiteContent;
  onChange: (next: SiteContent) => void;
}

const STEP_LINK_IDS = [
  { id: 3, label: 'Étape 04 · Groupe Telegram Les F.A.B.', placeholder: 'https://t.me/...' },
  { id: 4, label: 'Étape 05 · Canal Point Info (Inspyr)', placeholder: 'https://t.me/...' },
  { id: 5, label: 'Étape 06 · Cercle True Essence', placeholder: 'https://t.me/...' },
  { id: 6, label: 'Étape 07 · Google Drive Les F.A.B.', placeholder: 'https://drive.google.com/...' },
];

export function AdminLinksTab({ draft, onChange }: AdminLinksTabProps) {
  const [categoryFilter, setCategoryFilter] = useState<'outils' | 'liens'>('liens');
  const [newTitle, setNewTitle] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [newError, setNewError] = useState<string | null>(null);

  const updateCoreLink = (key: keyof SiteContent['links'], value: string) => {
    onChange({
      ...draft,
      links: { ...draft.links, [key]: value },
    });
  };

  const updateStepUrl = (stepId: number, value: string) => {
    onChange({
      ...draft,
      steps: draft.steps.map((s) =>
        s.id === stepId ? { ...s, resourceUrl: value } : s
      ),
    });
  };

  const updateQuickItem = (
    itemId: string,
    patch: Partial<QuickAccessItem>
  ) => {
    onChange({
      ...draft,
      quickAccessItems: draft.quickAccessItems.map((item) =>
        item.id === itemId ? { ...item, ...patch } : item
      ),
    });
  };

  const removeQuickItem = (itemId: string) => {
    onChange({
      ...draft,
      quickAccessItems: draft.quickAccessItems.filter((item) => item.id !== itemId),
    });
  };

  const addQuickItem = () => {
    const title = newTitle.trim();
    const url = newUrl.trim();
    if (!title) {
      setNewError('Saisissez un titre pour ajouter cet élément.');
      return;
    }
    if (url && !isSafeExternalUrl(url)) {
      setNewError('L’URL doit commencer par https:// ou http://');
      return;
    }
    const baseId = slugifyItemId(title, categoryFilter === 'outils' ? 'outil' : 'lien');
    const uniqueId = draft.quickAccessItems.some((i) => i.id === baseId)
      ? `${baseId}-${Date.now().toString().slice(-4)}`
      : baseId;

    const created: QuickAccessItem = {
      id: uniqueId,
      category: categoryFilter,
      title,
      subtitle: '',
      description: '',
      tag: categoryFilter === 'outils' ? 'Équipement' : 'Inspyr',
      url,
    };

    onChange({
      ...draft,
      quickAccessItems: [...draft.quickAccessItems, created],
    });
    setNewTitle('');
    setNewUrl('');
    setNewError(null);
  };

  const visibleItems = draft.quickAccessItems.filter(
    (item) => item.category === categoryFilter
  );

  const renderUrlWarning = (value: string, required = false) => {
    const trimmed = value.trim();
    if (!trimmed) {
      return required ? (
        <span className="text-[11px] font-bold text-[#7A1D0E]">
          Ce lien est obligatoire.
        </span>
      ) : null;
    }
    if (!isSafeExternalUrl(trimmed)) {
      return (
        <span className="text-[11px] font-bold text-[#7A1D0E]">
          Commencez par https:// ou http://
        </span>
      );
    }
    return (
      <a
        href={trimmed}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#1A1111] hover:text-[#3E2A2A] underline underline-offset-2"
      >
        Tester <ExternalLink className="w-3 h-3" />
      </a>
    );
  };

  return (
    <div className="space-y-6">
      {/* Core & Steps URLs */}
      <section className="pop-box-lg rounded-2xl bg-[#FDF7F4] text-[#1A1111] overflow-hidden">
        <div className="bg-[#F1D1C8] text-[#1A1111] px-4 sm:px-6 py-3 border-b-2 border-[#1A1111]">
          <h2 className="font-extrabold uppercase text-[13px] tracking-[0.06em] text-[#1A1111]">
            Liens principaux du parcours
          </h2>
        </div>

        <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="link-telegram-yt" className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-[#1A1111]">
                Vidéo tutoriel Telegram (YouTube)
              </label>
              {renderUrlWarning(draft.links.telegramYoutubeUrl)}
            </div>
            <input
              id="link-telegram-yt"
              type="url"
              value={draft.links.telegramYoutubeUrl}
              onChange={(e) => updateCoreLink('telegramYoutubeUrl', e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              className="w-full px-3.5 min-h-[44px] bg-white text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13.5px] font-semibold outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="link-telegram-app" className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-[#1A1111]">
                Téléchargement Telegram *
              </label>
              {renderUrlWarning(draft.links.telegramDownloadUrl, true)}
            </div>
            <input
              id="link-telegram-app"
              type="url"
              value={draft.links.telegramDownloadUrl}
              onChange={(e) => updateCoreLink('telegramDownloadUrl', e.target.value)}
              placeholder="https://telegram.org/apps"
              className="w-full px-3.5 min-h-[44px] bg-white text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13.5px] font-semibold outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="link-inspyr-app" className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-[#1A1111]">
                Étape 08 · Télécharger l’application Inspyr
              </label>
              {renderUrlWarning(draft.links.inspyrAppDownloadUrl)}
            </div>
            <input
              id="link-inspyr-app"
              type="url"
              value={draft.links.inspyrAppDownloadUrl}
              onChange={(e) => updateCoreLink('inspyrAppDownloadUrl', e.target.value)}
              placeholder="https://..."
              className="w-full px-3.5 min-h-[44px] bg-white text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13.5px] font-semibold outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="link-zoom-replay" className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-[#1A1111]">
                Étape 10 · Replay du Zoom de démarrage
              </label>
              {renderUrlWarning(draft.links.zoomReplayUrl)}
            </div>
            <input
              id="link-zoom-replay"
              type="url"
              value={draft.links.zoomReplayUrl}
              onChange={(e) => updateCoreLink('zoomReplayUrl', e.target.value)}
              placeholder="https://..."
              className="w-full px-3.5 min-h-[44px] bg-white text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13.5px] font-semibold outline-none"
            />
          </div>

          <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-xl bg-white border-2 border-[#1A1111]">
            <div className="space-y-2.5">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-[#3E2A2A]">
                Étape 13 · Bouton Facebook True Essence
              </p>
              <div className="space-y-1">
                <label
                  htmlFor="label-fb-true-essence"
                  className="text-[10.5px] font-extrabold uppercase tracking-[0.05em] text-[#1A1111]"
                >
                  Nom du bouton
                </label>
                <input
                  id="label-fb-true-essence"
                  type="text"
                  value={draft.uiTexts.step12TrueEssenceButton}
                  onChange={(e) =>
                    onChange({
                      ...draft,
                      uiTexts: {
                        ...draft.uiTexts,
                        step12TrueEssenceButton: e.target.value,
                      },
                    })
                  }
                  placeholder="Liens FB True Essence"
                  className="w-full px-3.5 min-h-[42px] bg-[#FDF7F4] text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13.5px] font-semibold outline-none"
                />
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="link-fb-true-essence"
                    className="text-[10.5px] font-extrabold uppercase tracking-[0.05em] text-[#1A1111]"
                  >
                    Lien URL
                  </label>
                  {renderUrlWarning(draft.links.facebookTrueEssenceUrl)}
                </div>
                <input
                  id="link-fb-true-essence"
                  type="url"
                  value={draft.links.facebookTrueEssenceUrl}
                  onChange={(e) => updateCoreLink('facebookTrueEssenceUrl', e.target.value)}
                  placeholder="https://www.facebook.com/groups/..."
                  className="w-full px-3.5 min-h-[42px] bg-white text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13.5px] font-semibold outline-none"
                />
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-[#3E2A2A]">
                Étape 13 · Bouton Facebook Inspyr
              </p>
              <div className="space-y-1">
                <label
                  htmlFor="label-fb-inspyr"
                  className="text-[10.5px] font-extrabold uppercase tracking-[0.05em] text-[#1A1111]"
                >
                  Nom du bouton
                </label>
                <input
                  id="label-fb-inspyr"
                  type="text"
                  value={draft.uiTexts.step12InspyrButton}
                  onChange={(e) =>
                    onChange({
                      ...draft,
                      uiTexts: {
                        ...draft.uiTexts,
                        step12InspyrButton: e.target.value,
                      },
                    })
                  }
                  placeholder="Lien FB Inspyr"
                  className="w-full px-3.5 min-h-[42px] bg-[#FDF7F4] text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13.5px] font-semibold outline-none"
                />
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="link-fb-inspyr"
                    className="text-[10.5px] font-extrabold uppercase tracking-[0.05em] text-[#1A1111]"
                  >
                    Lien URL
                  </label>
                  {renderUrlWarning(draft.links.facebookInspyrUrl)}
                </div>
                <input
                  id="link-fb-inspyr"
                  type="url"
                  value={draft.links.facebookInspyrUrl}
                  onChange={(e) => updateCoreLink('facebookInspyrUrl', e.target.value)}
                  placeholder="https://www.facebook.com/groups/..."
                  className="w-full px-3.5 min-h-[42px] bg-white text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13.5px] font-semibold outline-none"
                />
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="link-bloom-app" className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-[#1A1111]">
                Étape 14 · Application Bloom
              </label>
              {renderUrlWarning(draft.links.bloomAppUrl)}
            </div>
            <input
              id="link-bloom-app"
              type="url"
              value={draft.links.bloomAppUrl}
              onChange={(e) => updateCoreLink('bloomAppUrl', e.target.value)}
              placeholder="https://olfactif-kiosque.ai.studio/"
              className="w-full px-3.5 min-h-[44px] bg-white text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13.5px] font-semibold outline-none"
            />
          </div>

          {STEP_LINK_IDS.map((cfg) => {
            const step = draft.steps.find((s) => s.id === cfg.id);
            const value = step?.resourceUrl ?? '';
            return (
              <div key={cfg.id} className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor={`step-url-${cfg.id}`}
                    className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-[#1A1111]"
                  >
                    {cfg.label}
                  </label>
                  {renderUrlWarning(value)}
                </div>
                <input
                  id={`step-url-${cfg.id}`}
                  type="url"
                  value={value}
                  onChange={(e) => updateStepUrl(cfg.id, e.target.value)}
                  placeholder={cfg.placeholder}
                  className="w-full px-3.5 min-h-[44px] bg-white text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13.5px] font-semibold outline-none"
                />
              </div>
            );
          })}
        </div>
      </section>

      {/* Outils & Equipements / Liens Inspyr */}
      <section className="pop-box-lg rounded-2xl bg-[#FDF7F4] text-[#1A1111] overflow-hidden">
        <div className="bg-[#F1D1C8] text-[#1A1111] px-4 sm:px-6 py-3 border-b-2 border-[#1A1111] flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-extrabold uppercase text-[13px] tracking-[0.06em] text-[#1A1111]">
            Outils &amp; Équipements / Liens Inspyr
          </h2>
          <div className="inline-flex gap-2" role="tablist" aria-label="Filtrer par catégorie">
            <button
              type="button"
              role="tab"
              aria-selected={categoryFilter === 'outils'}
              onClick={() => setCategoryFilter('outils')}
              className={`pop-btn px-3 min-h-[38px] rounded-md text-[11px] font-extrabold uppercase inline-flex items-center gap-1.5 cursor-pointer ${
                categoryFilter === 'outils'
                  ? 'bg-[#3E2A2A] text-[#FDF7F4]'
                  : 'bg-[#FDF7F4] text-[#1A1111]'
              }`}
            >
              <Wrench className="w-3.5 h-3.5" />
              Outils ({draft.quickAccessItems.filter((i) => i.category === 'outils').length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={categoryFilter === 'liens'}
              onClick={() => setCategoryFilter('liens')}
              className={`pop-btn px-3 min-h-[38px] rounded-md text-[11px] font-extrabold uppercase inline-flex items-center gap-1.5 cursor-pointer ${
                categoryFilter === 'liens'
                  ? 'bg-[#3E2A2A] text-[#FDF7F4]'
                  : 'bg-[#FDF7F4] text-[#1A1111]'
              }`}
            >
              <Link2 className="w-3.5 h-3.5" />
              Liens ({draft.quickAccessItems.filter((i) => i.category === 'liens').length})
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6 space-y-4">
          {visibleItems.map((item) => (
            <div
              key={item.id}
              className="pop-box rounded-xl bg-white text-[#1A1111] p-4 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#1A1111]">
                  {item.title || 'Nouvel élément'}
                </span>
                <button
                  type="button"
                  onClick={() => removeQuickItem(item.id)}
                  aria-label={`Supprimer ${item.title}`}
                  className="text-[11px] font-extrabold uppercase text-[#7A1D0E] hover:text-[#1A1111] inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Supprimer
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label htmlFor={`qa-title-${item.id}`} className="text-[10.5px] font-extrabold uppercase text-[#1A1111]">
                    Titre
                  </label>
                  <input
                    id={`qa-title-${item.id}`}
                    type="text"
                    value={item.title}
                    onChange={(e) => updateQuickItem(item.id, { title: e.target.value })}
                    className="w-full px-3 min-h-[40px] bg-[#FDF7F4] text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13px] font-semibold outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor={`qa-tag-${item.id}`} className="text-[10.5px] font-extrabold uppercase text-[#1A1111]">
                    Étiquette
                  </label>
                  <input
                    id={`qa-tag-${item.id}`}
                    type="text"
                    value={item.tag}
                    onChange={(e) => updateQuickItem(item.id, { tag: e.target.value })}
                    className="w-full px-3 min-h-[40px] bg-[#FDF7F4] text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13px] font-semibold outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor={`qa-url-${item.id}`} className="text-[10.5px] font-extrabold uppercase text-[#1A1111]">
                      URL
                    </label>
                    {renderUrlWarning(item.url)}
                  </div>
                  <input
                    id={`qa-url-${item.id}`}
                    type="url"
                    value={item.url}
                    onChange={(e) => updateQuickItem(item.id, { url: e.target.value })}
                    placeholder="https://..."
                    className="w-full px-3 min-h-[40px] bg-white text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13px] font-semibold outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label htmlFor={`qa-sub-${item.id}`} className="text-[10.5px] font-extrabold uppercase text-[#1A1111]">
                    Sous-titre
                  </label>
                  <input
                    id={`qa-sub-${item.id}`}
                    type="text"
                    value={item.subtitle}
                    onChange={(e) => updateQuickItem(item.id, { subtitle: e.target.value })}
                    className="w-full px-3 min-h-[40px] bg-[#FDF7F4] text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13px] font-medium outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor={`qa-desc-${item.id}`} className="text-[10.5px] font-extrabold uppercase text-[#1A1111]">
                    Description
                  </label>
                  <textarea
                    id={`qa-desc-${item.id}`}
                    rows={2}
                    value={item.description}
                    onChange={(e) => updateQuickItem(item.id, { description: e.target.value })}
                    className="w-full px-3 py-2 bg-[#FDF7F4] text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13px] font-medium outline-none resize-y"
                  />
                </div>
              </div>

              {(item.id === 'skin-advisor' || (item.extraGuide && item.extraGuide.length > 0)) && (
                <div className="space-y-1">
                  <label htmlFor={`qa-guide-${item.id}`} className="text-[10.5px] font-extrabold uppercase text-[#1A1111]">
                    Mode d’emploi détaillé (1 étape par ligne)
                  </label>
                  <textarea
                    id={`qa-guide-${item.id}`}
                    rows={4}
                    value={(item.extraGuide ?? []).join('\n')}
                    onChange={(e) =>
                      updateQuickItem(item.id, {
                        extraGuide: e.target.value.split('\n'),
                      })
                    }
                    className="w-full px-3 py-2 bg-[#FDF7F4] text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13px] font-medium outline-none resize-y"
                  />
                </div>
              )}

              {(item.id === 'boards' || (item.subLinks && item.subLinks.length > 0)) && (
                <div className="pt-3 border-t-2 border-[#1A1111]/15 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[10.5px] font-extrabold uppercase tracking-[0.06em] text-[#3E2A2A]">
                      Sous-liens ({item.subLinks?.length ?? 0})
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuickItem(item.id, {
                          subLinks: [
                            ...(item.subLinks ?? []),
                            { label: 'Nouveau board', url: 'https://boards.com/' },
                          ],
                        })
                      }
                      className="pop-btn bg-[#FDF7F4] text-[#1A1111] px-2.5 py-1 rounded-md text-[10.5px] font-extrabold uppercase inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3 h-3 stroke-[2.5]" />
                      Ajouter un lien
                    </button>
                  </div>

                  <div className="space-y-2">
                    {(item.subLinks ?? []).map((sub, subIdx) => (
                      <div
                        key={`${item.id}-sub-${subIdx}`}
                        className="grid grid-cols-1 md:grid-cols-[1fr_1.4fr_auto] gap-2 items-center bg-[#FDF7F4]/55 border border-[#1A1111] rounded-lg p-2"
                      >
                        <input
                          type="text"
                          aria-label={`Nom du sous-lien ${subIdx + 1}`}
                          value={sub.label}
                          onChange={(e) => {
                            const next = (item.subLinks ?? []).map((s, i) =>
                              i === subIdx ? { ...s, label: e.target.value } : s
                            );
                            updateQuickItem(item.id, { subLinks: next });
                          }}
                          className="px-2.5 min-h-[36px] bg-white text-[#1A1111] placeholder:text-[#7A635E] border border-[#1A1111] rounded-md text-[12.5px] font-semibold outline-none"
                        />
                        <input
                          type="url"
                          aria-label={`URL du sous-lien ${subIdx + 1}`}
                          value={sub.url}
                          onChange={(e) => {
                            const next = (item.subLinks ?? []).map((s, i) =>
                              i === subIdx ? { ...s, url: e.target.value } : s
                            );
                            updateQuickItem(item.id, { subLinks: next });
                          }}
                          className="px-2.5 min-h-[36px] bg-white text-[#1A1111] placeholder:text-[#7A635E] border border-[#1A1111] rounded-md text-[12.5px] font-medium outline-none"
                        />
                        <button
                          type="button"
                          aria-label={`Supprimer ${sub.label}`}
                          onClick={() => {
                            const next = (item.subLinks ?? []).filter((_, i) => i !== subIdx);
                            updateQuickItem(item.id, { subLinks: next });
                          }}
                          className="pop-btn bg-[#F1D1C8] text-[#1A1111] w-9 h-9 rounded-md inline-flex items-center justify-center cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Add new item form */}
          <div className="pop-box rounded-xl bg-[#F1D1C8] text-[#1A1111] p-4 space-y-3">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-[#1A1111]">
              Ajouter un élément dans {categoryFilter === 'outils' ? 'Outils & Équipements' : 'Liens Inspyr'}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-2.5 items-end">
              <div className="space-y-1">
                <label htmlFor="new-qa-title" className="text-[10.5px] font-extrabold uppercase text-[#1A1111]">
                  Titre
                </label>
                <input
                  id="new-qa-title"
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Ex. Catalogue Parfums"
                  className="w-full px-3 min-h-[42px] bg-white text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13px] font-semibold outline-none"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="new-qa-url" className="text-[10.5px] font-extrabold uppercase text-[#1A1111]">
                  Lien URL (optionnel)
                </label>
                <input
                  id="new-qa-url"
                  type="url"
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3 min-h-[42px] bg-white text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13px] font-semibold outline-none"
                />
              </div>
              <button
                type="button"
                onClick={addQuickItem}
                className="pop-btn bg-[#3E2A2A] text-[#FDF7F4] px-4 min-h-[42px] rounded-lg text-[11.5px] font-extrabold uppercase inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4 stroke-[2.5]" />
                Ajouter
              </button>
            </div>
            {newError && (
              <p className="text-[12px] font-bold text-[#7A1D0E]">{newError}</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
