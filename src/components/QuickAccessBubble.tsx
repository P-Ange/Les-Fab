import { useEffect, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Link2,
  Search,
  Wrench,
  X,
} from 'lucide-react';
import type { QuickAccessItem } from '../data/onboardingData';
import { filterQuickAccessItems, isSafeHttpUrl } from '../utils/onboardingLogic';

import type { SiteUiTexts } from '../shared/siteContent';

interface QuickAccessBubbleProps {
  isOpen: boolean;
  activeTab: 'outils' | 'liens';
  items: QuickAccessItem[];
  customLinks: Record<string, string>;
  uiTexts: SiteUiTexts;
  onClose: () => void;
  onChangeTab: (tab: 'outils' | 'liens') => void;
  onSaveCustomLink: (itemId: string, url: string) => void;
}

export function QuickAccessBubble({
  isOpen,
  activeTab,
  items,
  customLinks,
  uiTexts,
  onClose,
  onChangeTab,
  onSaveCustomLink,
}: QuickAccessBubbleProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedItemId, setExpandedItemId] = useState<string | null>('boards');
  const [expandedSubListIds, setExpandedSubListIds] = useState<string[]>([]);
  const [editingLinkId, setEditingLinkId] = useState<string | null>(null);
  const [draftUrl, setDraftUrl] = useState('');
  const [urlError, setUrlError] = useState<string | null>(null);

  const toggleSubList = (itemId: string) => {
    setExpandedSubListIds((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    );
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const filteredItems = filterQuickAccessItems(items, activeTab, searchQuery);
  const toolsCount = items.filter((i) => i.category === 'outils').length;
  const linksCount = items.filter((i) => i.category === 'liens').length;

  const startEditingLink = (itemId: string, currentUrl: string) => {
    setEditingLinkId(itemId);
    setDraftUrl(currentUrl);
    setUrlError(null);
  };

  const handleSaveUrl = (itemId: string) => {
    const trimmed = draftUrl.trim();
    if (!trimmed) {
      onSaveCustomLink(itemId, '');
      setEditingLinkId(null);
      setUrlError(null);
      return;
    }
    if (!isSafeHttpUrl(trimmed)) {
      setUrlError('Entrez une adresse valide commençant par https:// ou http://');
      return;
    }
    onSaveCustomLink(itemId, trimmed);
    setEditingLinkId(null);
    setUrlError(null);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-stretch justify-end bg-[#1A1111]/65 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <aside
        id="quick-access-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-access-title"
        className="w-full h-[88dvh] sm:h-full sm:max-w-[460px] rounded-t-2xl sm:rounded-none bg-[#FDF7F4] border-t-2 border-x-2 sm:border-t-0 sm:border-r-0 sm:border-l-2 border-[#1A1111] text-[#1A1111] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#F1D1C8] px-4 sm:px-6 py-4 sm:py-5 border-b-2 border-[#1A1111] flex items-start justify-between gap-4">
          <div>
            <p className="text-[10.5px] sm:text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#3E2A2A] mb-0.5">
              {uiTexts.drawerEyebrow}
            </p>
            <h2
              id="quick-access-title"
              className="font-extrabold uppercase text-xl sm:text-2xl leading-none"
            >
              {activeTab === 'outils' ? uiTexts.drawerToolsTitle : uiTexts.drawerLinksTitle}
            </h2>
          </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer le panneau d’accès rapide"
                className="pop-btn w-10 h-10 rounded-lg bg-[#FDF7F4] text-[#1A1111] flex items-center justify-center cursor-pointer shrink-0"
              >
                <X className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>

            {/* Tabs & Search */}
            <div className="px-4 sm:px-6 pt-4 pb-3.5 space-y-3 border-b-2 border-[#1A1111] bg-[#E8C5B8]/55">
              <div
                role="tablist"
                aria-label="Catégories d’accès rapide"
                className="grid grid-cols-2 gap-2"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'liens'}
                  onClick={() => onChangeTab('liens')}
                  className={`pop-btn min-h-[44px] px-3 rounded-lg text-[12px] font-extrabold uppercase inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer ${
                    activeTab === 'liens'
                      ? 'bg-[#D3A192] text-[#1A1111]'
                      : 'bg-[#FDF7F4] text-[#1A1111]'
                  }`}
                >
                  <Link2 className="w-3.5 h-3.5" />
                  {uiTexts.drawerLinksTitle} ({linksCount})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'outils'}
                  onClick={() => onChangeTab('outils')}
                  className={`pop-btn min-h-[44px] px-3 rounded-lg text-[12px] font-extrabold uppercase inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer ${
                    activeTab === 'outils'
                      ? 'bg-[#D3A192] text-[#1A1111]'
                      : 'bg-[#FDF7F4] text-[#1A1111]'
                  }`}
                >
                  <Wrench className="w-3.5 h-3.5" />
                  {uiTexts.drawerToolsTitle} ({toolsCount})
                </button>
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-[#3E2A2A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <label htmlFor="quick-access-search" className="sr-only">
                  Rechercher un outil ou un lien
                </label>
                <input
                  id="quick-access-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    activeTab === 'outils'
                      ? uiTexts.drawerToolsSearchPlaceholder
                      : uiTexts.drawerLinksSearchPlaceholder
                  }
                  className="w-full pl-10 pr-4 min-h-[44px] bg-white border-2 border-[#1A1111] rounded-lg text-[13.5px] font-semibold text-[#1A1111] placeholder:text-[#7A625D] outline-none"
                />
              </div>
            </div>

            {/* Scrollable items */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-6 pt-4 pb-8 space-y-3 bg-[#FDF7F4]">
              {filteredItems.length === 0 ? (
                <p className="py-12 text-center text-[14px] font-bold text-[#3E2A2A]">
                  {uiTexts.drawerEmptyResultPrefix} « {searchQuery} ».
                </p>
              ) : (
                filteredItems.map((item) => {
                  const isExpanded = expandedItemId === item.id;
                  const savedUrl = item.url || customLinks[item.id] || '';
                  const hasValidUrl = isSafeHttpUrl(savedUrl);
                  const isEditing = editingLinkId === item.id;

                  return (
                    <div
                      key={item.id}
                      className="pop-box rounded-xl bg-white p-4"
                    >
                      <button
                        type="button"
                        onClick={() => setExpandedItemId(isExpanded ? null : item.id)}
                        aria-expanded={isExpanded}
                        className="w-full text-left flex items-start justify-between gap-3 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#3E2A2A] mb-0.5">
                            <span>{item.tag}</span>
                            {item.subLinks && item.subLinks.length > 0 ? (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-[#1A1111]">
                                  {item.subLinks.length} liens
                                </span>
                              </>
                            ) : (
                              hasValidUrl && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="text-[#1A1111]">
                                    {uiTexts.drawerActiveLinkLabel}
                                  </span>
                                </>
                              )
                            )}
                          </div>
                          <h3 className="text-[15px] font-extrabold text-[#1A1111] leading-snug">
                            {item.title}
                          </h3>
                          <p className="text-[12px] font-semibold text-[#3E2A2A]/85 mt-0.5">
                            {item.subtitle}
                          </p>
                        </div>
                        <span className="mt-1 text-[#1A1111] shrink-0">
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4 stroke-[2.5]" />
                          ) : (
                            <ChevronDown className="w-4 h-4 stroke-[2.5]" />
                          )}
                        </span>
                      </button>

                      {isExpanded && (
                        <div className="mt-3 pt-3 border-t-2 border-[#1A1111]/12 space-y-3">
                          <p className="text-[13px] leading-relaxed font-medium text-[#3E2A2A]">
                            {item.description}
                          </p>

                          {item.extraGuide && item.extraGuide.length > 0 && (
                            <div className="p-3.5 rounded-lg bg-[#F1D1C8] border-2 border-[#1A1111] space-y-1.5">
                              <p className="text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#1A1111]">
                                {uiTexts.drawerGuideHeading}
                              </p>
                              <ul className="space-y-1.5 text-[12px] leading-relaxed font-semibold text-[#1A1111]">
                                {item.extraGuide.map((line, i) => (
                                  <li key={i} className="flex items-start gap-2">
                                    <span className="font-extrabold tabular-nums shrink-0">
                                      {i + 1}.
                                    </span>
                                    <span>{line}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {item.subLinks && item.subLinks.length > 0 && (
                            <div className="rounded-lg border-2 border-[#1A1111] bg-[#FDF7F4] overflow-hidden">
                              <button
                                type="button"
                                onClick={() => toggleSubList(item.id)}
                                aria-expanded={expandedSubListIds.includes(item.id)}
                                className="w-full px-3.5 py-2.5 bg-[#D3A192] flex items-center justify-between gap-2 text-[11px] font-extrabold uppercase tracking-[0.05em] text-[#1A1111] cursor-pointer"
                              >
                                <span>
                                  {expandedSubListIds.includes(item.id)
                                    ? `${uiTexts.drawerCollapseBoardsPrefix} ${item.subLinks.length} ${uiTexts.drawerCollapseBoardsSuffix}`
                                    : `${uiTexts.drawerExpandBoardsPrefix} ${item.subLinks.length} ${uiTexts.drawerExpandBoardsSuffix}`}
                                </span>
                                {expandedSubListIds.includes(item.id) ? (
                                  <ChevronUp className="w-4 h-4 stroke-[2.5] shrink-0" />
                                ) : (
                                  <ChevronDown className="w-4 h-4 stroke-[2.5] shrink-0" />
                                )}
                              </button>

                              {expandedSubListIds.includes(item.id) && (
                                <ul className="p-2.5 space-y-1.5 border-t-2 border-[#1A1111]">
                                  {item.subLinks
                                    .filter((sub) => isSafeHttpUrl(sub.url))
                                    .map((sub, idx) => (
                                      <li key={`${sub.label}-${idx}`}>
                                        <a
                                          href={sub.url}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-white border-[1.5px] border-[#1A1111] text-[12.5px] font-bold text-[#1A1111] hover:bg-[#F1D1C8] transition-colors"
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
                          )}

                          {item.subLinks && item.subLinks.length > 0 ? null : isEditing ? (
                            <div className="space-y-2">
                              <label
                                htmlFor={`url-${item.id}`}
                                className="block text-[11px] font-extrabold uppercase"
                              >
                                URL officielle ({item.title})
                              </label>
                              <input
                                id={`url-${item.id}`}
                                type="url"
                                value={draftUrl}
                                onChange={(e) => setDraftUrl(e.target.value)}
                                placeholder="https://..."
                                className="w-full px-3 py-2 bg-white text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13px] font-semibold outline-none"
                              />
                              {urlError && (
                                <p className="text-[12px] font-bold text-[#7A1D0E]">{urlError}</p>
                              )}
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleSaveUrl(item.id)}
                                  className="pop-btn px-3.5 py-1.5 rounded-lg bg-[#D3A192] text-[#1A1111] text-[11px] font-extrabold uppercase cursor-pointer"
                                >
                                  Enregistrer
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingLinkId(null);
                                    setUrlError(null);
                                  }}
                                  className="px-3 py-1.5 text-[11px] font-extrabold uppercase text-[#3E2A2A] cursor-pointer"
                                >
                                  Annuler
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="flex flex-wrap items-center gap-3 pt-1">
                              {hasValidUrl ? (
                                <a
                                  href={savedUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="pop-btn px-3.5 py-1.5 rounded-lg bg-[#D3A192] text-[#1A1111] text-[11px] font-extrabold uppercase inline-flex items-center gap-1.5"
                                >
                                  {uiTexts.drawerOpenLinkButton}
                                  <ExternalLink className="w-3.5 h-3.5 stroke-[2.5]" />
                                </a>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => startEditingLink(item.id, savedUrl)}
                                  className="pop-btn px-3.5 py-1.5 rounded-lg bg-[#D3A192] text-[#1A1111] text-[11px] font-extrabold uppercase inline-flex items-center gap-1.5 cursor-pointer"
                                >
                                  <Link2 className="w-3.5 h-3.5 stroke-[2.5]" />
                                  {uiTexts.drawerConfigureLinkButton}
                                </button>
                              )}
                              {hasValidUrl && (
                                <button
                                  type="button"
                                  onClick={() => startEditingLink(item.id, savedUrl)}
                                  className="text-[11px] font-extrabold uppercase text-[#3E2A2A] hover:text-[#1A1111] cursor-pointer"
                                >
                                  {uiTexts.drawerModifyLinkButton}
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
        </div>
      </aside>
    </div>
  );
}
