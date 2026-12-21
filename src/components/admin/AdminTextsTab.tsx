import { useState, type ReactNode } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { SiteContent, SiteUiTexts } from '../../shared/siteContent';

interface AdminTextsTabProps {
  draft: SiteContent;
  onChange: (next: SiteContent) => void;
}

type SectionKey =
  | 'header'
  | 'hero'
  | 'circles'
  | 'steps-ui'
  | 'footer'
  | 'drawer'
  | 'modals';

interface AccordionSectionProps {
  title: string;
  subtitle: string;
  isOpen: boolean;
  onToggle: () => void;
  children: ReactNode;
}

function AccordionSection({
  title,
  subtitle,
  isOpen,
  onToggle,
  children,
}: AccordionSectionProps) {
  return (
    <section className="pop-box-lg rounded-2xl bg-[#FDF7F4] text-[#1A1111] overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className={`w-full bg-[#F1D1C8] text-[#1A1111] px-4 sm:px-6 py-3 flex items-center justify-between gap-3 text-left cursor-pointer ${
          isOpen ? 'border-b-2 border-[#1A1111]' : ''
        }`}
      >
        <div className="min-w-0">
          <h2 className="font-extrabold uppercase text-[13px] tracking-[0.06em]">
            {title}
          </h2>
          <p className="text-[11.5px] font-semibold text-[#3E2A2A] truncate">
            {subtitle}
          </p>
        </div>
        {isOpen ? (
          <ChevronUp className="w-4 h-4 stroke-[2.5] shrink-0" />
        ) : (
          <ChevronDown className="w-4 h-4 stroke-[2.5] shrink-0" />
        )}
      </button>

      {isOpen && <div className="p-4 sm:p-6">{children}</div>}
    </section>
  );
}

interface TextFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  rows?: number;
  fullWidth?: boolean;
}

function TextField({
  id,
  label,
  value,
  onChange,
  multiline = false,
  rows = 2,
  fullWidth = false,
}: TextFieldProps) {
  return (
    <div className={`space-y-1 ${fullWidth ? 'md:col-span-2' : ''}`}>
      <label
        htmlFor={id}
        className="text-[11px] font-extrabold uppercase tracking-[0.04em] text-[#1A1111]"
      >
        {label}
      </label>
      {multiline ? (
        <textarea
          id={id}
          rows={rows}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-2 bg-white text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13.5px] font-medium outline-none resize-y"
        />
      ) : (
        <input
          id={id}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 min-h-[42px] bg-white text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13.5px] font-semibold outline-none"
        />
      )}
    </div>
  );
}

export function AdminTextsTab({ draft, onChange }: AdminTextsTabProps) {
  const [openSections, setOpenSections] = useState<SectionKey[]>(['hero']);

  const toggleSection = (key: SectionKey) => {
    setOpenSections((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const updateBranding = (
    key: keyof SiteContent['branding'],
    value: string
  ) => {
    onChange({
      ...draft,
      branding: { ...draft.branding, [key]: value },
    });
  };

  const updateUi = (key: keyof SiteUiTexts, value: string) => {
    onChange({
      ...draft,
      uiTexts: { ...draft.uiTexts, [key]: value },
    });
  };

  const updateCircle = (
    circleId: 'fabs' | 'true-essence' | 'inspyr',
    patch: Partial<SiteContent['circles'][number]>
  ) => {
    onChange({
      ...draft,
      circles: draft.circles.map((c) =>
        c.id === circleId ? { ...c, ...patch } : c
      ),
    });
  };

  return (
    <div className="space-y-4">
      <p className="text-[12.5px] font-semibold text-[#E8C5B8] px-1">
        Modifiez ci-dessous l’ensemble des textes du portail (en-tête, accueil, cercles,
        étapes, boutons, tiroir, fenêtres et pied de page). Pour les titres et textes
        détaillés des étapes 01 à 15, ouvrez l’onglet <strong className="text-[#FDF7F4]">Étapes</strong>.
      </p>

      {/* 1. Header, navigation & browser tab title */}
      <AccordionSection
        title="En-tête, navigation & onglet navigateur"
        subtitle="Nom d’équipe, titre de la page, liens du menu haut et boutons Outils / Liens"
        isOpen={openSections.includes('header')}
        onToggle={() => toggleSection('header')}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            id="txt-brand"
            label="Nom d’équipe (en-tête & admin)"
            value={draft.branding.brandName}
            onChange={(v) => updateBranding('brandName', v)}
          />
          <TextField
            id="txt-page-title"
            label="Titre de l’onglet du navigateur"
            value={draft.branding.pageTitle}
            onChange={(v) => updateBranding('pageTitle', v)}
          />
          <TextField
            id="ui-nav-equipes"
            label="Menu 1 (ancre Équipes)"
            value={draft.uiTexts.navEquipesLabel}
            onChange={(v) => updateUi('navEquipesLabel', v)}
          />
          <TextField
            id="ui-nav-parcours"
            label="Menu 2 (ancre Parcours)"
            value={draft.uiTexts.navParcoursLabel}
            onChange={(v) => updateUi('navParcoursLabel', v)}
          />
          <TextField
            id="ui-nav-formation"
            label="Menu 3 (ancre Formation)"
            value={draft.uiTexts.navFormationLabel}
            onChange={(v) => updateUi('navFormationLabel', v)}
          />
          <TextField
            id="ui-nav-visio"
            label="Menu 4 (ancre Visio)"
            value={draft.uiTexts.navVisioLabel}
            onChange={(v) => updateUi('navVisioLabel', v)}
          />
          <TextField
            id="ui-header-install"
            label="Bouton Installer App (en-tête)"
            value={draft.uiTexts.headerInstallButton}
            onChange={(v) => updateUi('headerInstallButton', v)}
          />
          <TextField
            id="ui-header-tools"
            label="Bouton Outils (en-tête)"
            value={draft.uiTexts.headerToolsButton}
            onChange={(v) => updateUi('headerToolsButton', v)}
          />
          <TextField
            id="ui-header-links"
            label="Bouton Liens (en-tête)"
            value={draft.uiTexts.headerLinksButton}
            onChange={(v) => updateUi('headerLinksButton', v)}
          />
        </div>
      </AccordionSection>

      {/* 2. Hero & DNA */}
      <AccordionSection
        title="Accueil (Hero) & bandeau ADN"
        subtitle="Sur-titre, titre principal, phrase d’introduction et bandeau Notre ADN"
        isOpen={openSections.includes('hero')}
        onToggle={() => toggleSection('hero')}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            id="txt-hero-eyebrow"
            label="Sur-titre d’accueil"
            value={draft.branding.heroEyebrow}
            onChange={(v) => updateBranding('heroEyebrow', v)}
            fullWidth
          />
          <TextField
            id="txt-hero-prefix"
            label="Titre principal (début)"
            value={draft.branding.heroTitlePrefix}
            onChange={(v) => updateBranding('heroTitlePrefix', v)}
          />
          <TextField
            id="txt-hero-highlight"
            label="Titre principal (mis en valeur)"
            value={draft.branding.heroTitleHighlight}
            onChange={(v) => updateBranding('heroTitleHighlight', v)}
          />
          <TextField
            id="txt-hero-sub"
            label="Phrase d’introduction"
            value={draft.branding.heroSubtitle}
            onChange={(v) => updateBranding('heroSubtitle', v)}
            multiline
            fullWidth
          />
          <TextField
            id="txt-dna-eyebrow"
            label="Sur-titre bandeau ADN"
            value={draft.branding.dnaEyebrow}
            onChange={(v) => updateBranding('dnaEyebrow', v)}
          />
          <TextField
            id="txt-dna-title"
            label="Titre bandeau ADN"
            value={draft.branding.dnaTitle}
            onChange={(v) => updateBranding('dnaTitle', v)}
          />
          <TextField
            id="txt-dna-sub"
            label="Texte bandeau ADN"
            value={draft.branding.dnaSubtitle}
            onChange={(v) => updateBranding('dnaSubtitle', v)}
            multiline
            fullWidth
          />
        </div>
      </AccordionSection>

      {/* 3. Step 02 & 3 circles */}
      <AccordionSection
        title="Étape 02 · Présentation des 3 cercles"
        subtitle="En-tête, titre, note de bas de carte et fiches Les F.A.B., True Essence & Inspyr"
        isOpen={openSections.includes('circles')}
        onToggle={() => toggleSection('circles')}
      >
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <TextField
              id="ui-step01-header"
              label="Libellé bandeau Étape 02"
              value={draft.uiTexts.step01HeaderLabel}
              onChange={(v) => updateUi('step01HeaderLabel', v)}
              fullWidth
            />
            <TextField
              id="ui-step01-todo"
              label="Bouton à faire (Étape 02)"
              value={draft.uiTexts.step01ButtonTodo}
              onChange={(v) => updateUi('step01ButtonTodo', v)}
            />
            <TextField
              id="ui-step01-done"
              label="Bouton validé (Étape 02)"
              value={draft.uiTexts.step01ButtonDone}
              onChange={(v) => updateUi('step01ButtonDone', v)}
            />
            <TextField
              id="txt-eco-title"
              label="Titre section cercles (Étape 02)"
              value={draft.branding.ecosystemSectionTitle}
              onChange={(v) => updateBranding('ecosystemSectionTitle', v)}
              multiline
              rows={2}
              fullWidth
            />
            <TextField
              id="txt-eco-note"
              label="Note en bas de la carte Étape 02"
              value={draft.branding.ecosystemFooterNote}
              onChange={(v) => updateBranding('ecosystemFooterNote', v)}
              fullWidth
            />
          </div>

          <div className="space-y-4">
            {draft.circles.map((circle) => (
              <div key={circle.id} className="pop-box rounded-xl bg-white p-4 space-y-3">
                <p className="text-[12px] font-extrabold uppercase tracking-[0.08em] text-[#3E2A2A]">
                  {circle.index}. {circle.name}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <TextField
                    id={`circle-index-${circle.id}`}
                    label="Numéro"
                    value={circle.index}
                    onChange={(v) => updateCircle(circle.id, { index: v })}
                  />
                  <TextField
                    id={`circle-name-${circle.id}`}
                    label="Nom"
                    value={circle.name}
                    onChange={(v) => updateCircle(circle.id, { name: v })}
                  />
                  <TextField
                    id={`circle-role-${circle.id}`}
                    label="Rôle"
                    value={circle.role}
                    onChange={(v) => updateCircle(circle.id, { role: v })}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <TextField
                    id={`circle-tag-${circle.id}`}
                    label="Accroche"
                    value={circle.tagline}
                    onChange={(v) => updateCircle(circle.id, { tagline: v })}
                    fullWidth
                  />
                  <TextField
                    id={`circle-desc-${circle.id}`}
                    label="Description"
                    value={circle.description}
                    onChange={(v) => updateCircle(circle.id, { description: v })}
                    multiline
                    rows={3}
                    fullWidth
                  />
                  <TextField
                    id={`circle-points-${circle.id}`}
                    label="Points clés (1 par ligne)"
                    value={circle.whatYouFind.join('\n')}
                    onChange={(v) => updateCircle(circle.id, { whatYouFind: v.split('\n') })}
                    multiline
                    rows={3}
                    fullWidth
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </AccordionSection>

      {/* 4. Steps labels, buttons & bottom cards */}
      <AccordionSection
        title="Libellés des étapes, boutons & cartes du bas"
        subtitle="Bandeaux Étapes 01 & 03–15, boutons Valider / Détails, bloc notes et titres Liens / Outils"
        isOpen={openSections.includes('steps-ui')}
        onToggle={() => toggleSection('steps-ui')}
      >
        <div className="space-y-6">
          <div className="space-y-3">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#3E2A2A]">
              Étape 01 · Installer l’application
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <TextField
                id="ui-install-header"
                label="Libellé bandeau Étape 01"
                value={draft.uiTexts.installStepHeaderLabel}
                onChange={(v) => updateUi('installStepHeaderLabel', v)}
                fullWidth
              />
              <TextField
                id="ui-install-action"
                label="Bouton Installer App (Étape 01)"
                value={draft.uiTexts.installStepActionButton}
                onChange={(v) => updateUi('installStepActionButton', v)}
                fullWidth
              />
              <TextField
                id="ui-install-todo"
                label="Bouton à faire"
                value={draft.uiTexts.installStepButtonTodo}
                onChange={(v) => updateUi('installStepButtonTodo', v)}
              />
              <TextField
                id="ui-install-done"
                label="Bouton validé"
                value={draft.uiTexts.installStepButtonDone}
                onChange={(v) => updateUi('installStepButtonDone', v)}
              />
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t-2 border-[#1A1111]/12">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#3E2A2A]">
              Étape 03 · Telegram
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <TextField
                id="ui-s2-header"
                label="Libellé bandeau Étape 03"
                value={draft.uiTexts.step02HeaderLabel}
                onChange={(v) => updateUi('step02HeaderLabel', v)}
                fullWidth
              />
              <TextField
                id="ui-s2-todo"
                label="Bouton à faire"
                value={draft.uiTexts.step02ButtonTodo}
                onChange={(v) => updateUi('step02ButtonTodo', v)}
              />
              <TextField
                id="ui-s2-done"
                label="Bouton validé"
                value={draft.uiTexts.step02ButtonDone}
                onChange={(v) => updateUi('step02ButtonDone', v)}
              />
              <TextField
                id="ui-s2-video"
                label="Bouton vidéo tutoriel"
                value={draft.uiTexts.step02VideoButton}
                onChange={(v) => updateUi('step02VideoButton', v)}
              />
              <TextField
                id="ui-s2-download"
                label="Bouton téléchargement"
                value={draft.uiTexts.step02DownloadButton}
                onChange={(v) => updateUi('step02DownloadButton', v)}
              />
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t-2 border-[#1A1111]/12">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#3E2A2A]">
              Étapes 04 à 08 · Libellés communs
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <TextField
                id="ui-step-prefix"
                label="Préfixe (ex. Étape)"
                value={draft.uiTexts.stepPrefix}
                onChange={(v) => updateUi('stepPrefix', v)}
              />
              <TextField
                id="ui-step-todo"
                label="Bouton valider"
                value={draft.uiTexts.stepButtonTodo}
                onChange={(v) => updateUi('stepButtonTodo', v)}
              />
              <TextField
                id="ui-step-done"
                label="Bouton validé"
                value={draft.uiTexts.stepButtonDone}
                onChange={(v) => updateUi('stepButtonDone', v)}
              />
              <TextField
                id="ui-step-show"
                label="Bouton afficher détails"
                value={draft.uiTexts.stepShowDetailsLabel}
                onChange={(v) => updateUi('stepShowDetailsLabel', v)}
              />
              <TextField
                id="ui-step-hide"
                label="Bouton masquer détails"
                value={draft.uiTexts.stepHideDetailsLabel}
                onChange={(v) => updateUi('stepHideDetailsLabel', v)}
              />
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t-2 border-[#1A1111]/12">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#3E2A2A]">
              Étapes 09 à 15 · Formation, Zoom, Suite, Visio, Lives, Bloom &amp; Plateforme
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <TextField
                id="txt-form-title"
                label="Titre section formation (Étape 09)"
                value={draft.branding.formationSectionTitle}
                onChange={(v) => updateBranding('formationSectionTitle', v)}
                fullWidth
              />
              <TextField
                id="ui-s8-header"
                label="Libellé bandeau Étape 09"
                value={draft.uiTexts.step08HeaderLabel}
                onChange={(v) => updateUi('step08HeaderLabel', v)}
                fullWidth
              />
              <TextField
                id="ui-s8-todo"
                label="Bouton à faire (Étape 09)"
                value={draft.uiTexts.step08ButtonTodo}
                onChange={(v) => updateUi('step08ButtonTodo', v)}
              />
              <TextField
                id="ui-s8-done"
                label="Bouton validé (Étape 09)"
                value={draft.uiTexts.step08ButtonDone}
                onChange={(v) => updateUi('step08ButtonDone', v)}
              />
              <TextField
                id="ui-s9-header"
                label="Libellé bandeau Étape 10"
                value={draft.uiTexts.step09HeaderLabel}
                onChange={(v) => updateUi('step09HeaderLabel', v)}
              />
              <TextField
                id="ui-s9-replay"
                label="Bouton replay Zoom"
                value={draft.uiTexts.step09ReplayButton}
                onChange={(v) => updateUi('step09ReplayButton', v)}
              />
              <TextField
                id="ui-s9-todo"
                label="Bouton à voir (Étape 10)"
                value={draft.uiTexts.step09ButtonTodo}
                onChange={(v) => updateUi('step09ButtonTodo', v)}
              />
              <TextField
                id="ui-s9-done"
                label="Bouton vu (Étape 10)"
                value={draft.uiTexts.step09ButtonDone}
                onChange={(v) => updateUi('step09ButtonDone', v)}
              />
              <TextField
                id="ui-s11-header"
                label="Libellé bandeau Étape 11 (Suite formation)"
                value={draft.uiTexts.step11HeaderLabel}
                onChange={(v) => updateUi('step11HeaderLabel', v)}
              />
              <TextField
                id="ui-suite-prefix"
                label="Préfixe des éléments (ex. Module)"
                value={draft.uiTexts.suiteModulePrefix}
                onChange={(v) => updateUi('suiteModulePrefix', v)}
              />
              <TextField
                id="ui-s11-todo"
                label="Bouton à faire (Suite formation)"
                value={draft.uiTexts.step11ButtonTodo}
                onChange={(v) => updateUi('step11ButtonTodo', v)}
              />
              <TextField
                id="ui-s11-done"
                label="Bouton validé (Suite formation)"
                value={draft.uiTexts.step11ButtonDone}
                onChange={(v) => updateUi('step11ButtonDone', v)}
              />
              <TextField
                id="ui-s10-header"
                label="Libellé bandeau Étape 12 (Visio manager)"
                value={draft.uiTexts.step10HeaderLabel}
                onChange={(v) => updateUi('step10HeaderLabel', v)}
                fullWidth
              />
              <TextField
                id="txt-visio-title"
                label="Titre Visio manager"
                value={draft.branding.visioTitle}
                onChange={(v) => updateBranding('visioTitle', v)}
              />
              <TextField
                id="txt-visio-label"
                label="Intitulé prise de notes"
                value={draft.branding.visioNotesLabel}
                onChange={(v) => updateBranding('visioNotesLabel', v)}
              />
              <TextField
                id="ui-s10-todo"
                label="Bouton à faire (Visio manager)"
                value={draft.uiTexts.step10ButtonTodo}
                onChange={(v) => updateUi('step10ButtonTodo', v)}
              />
              <TextField
                id="ui-s10-done"
                label="Bouton validé (Visio manager)"
                value={draft.uiTexts.step10ButtonDone}
                onChange={(v) => updateUi('step10ButtonDone', v)}
              />
              <TextField
                id="txt-visio-placeholder"
                label="Texte indicatif (notes visio)"
                value={draft.branding.visioNotesPlaceholder}
                onChange={(v) => updateBranding('visioNotesPlaceholder', v)}
                fullWidth
              />
              <TextField
                id="ui-visio-hint"
                label="Mention d’enregistrement local (notes)"
                value={draft.uiTexts.visioAutosaveHint}
                onChange={(v) => updateUi('visioAutosaveHint', v)}
                fullWidth
              />
              <TextField
                id="ui-s12-header"
                label="Libellé bandeau Étape 13 (Liens Facebook)"
                value={draft.uiTexts.step12HeaderLabel}
                onChange={(v) => updateUi('step12HeaderLabel', v)}
                fullWidth
              />
              <TextField
                id="ui-s12-te"
                label="Bouton Liens FB True Essence"
                value={draft.uiTexts.step12TrueEssenceButton}
                onChange={(v) => updateUi('step12TrueEssenceButton', v)}
              />
              <TextField
                id="ui-s12-inspyr"
                label="Bouton Lien FB Inspyr"
                value={draft.uiTexts.step12InspyrButton}
                onChange={(v) => updateUi('step12InspyrButton', v)}
              />
              <TextField
                id="ui-s12-todo"
                label="Bouton à faire (Étape 13)"
                value={draft.uiTexts.step12ButtonTodo}
                onChange={(v) => updateUi('step12ButtonTodo', v)}
              />
              <TextField
                id="ui-s12-done"
                label="Bouton validé (Étape 13)"
                value={draft.uiTexts.step12ButtonDone}
                onChange={(v) => updateUi('step12ButtonDone', v)}
              />
              <TextField
                id="ui-s13-header"
                label="Libellé bandeau Étape 14 (Bloom)"
                value={draft.uiTexts.step13HeaderLabel}
                onChange={(v) => updateUi('step13HeaderLabel', v)}
              />
              <TextField
                id="ui-s13-open"
                label="Bouton ouvrir Bloom"
                value={draft.uiTexts.step13OpenButton}
                onChange={(v) => updateUi('step13OpenButton', v)}
              />
              <TextField
                id="ui-s13-todo"
                label="Bouton à faire (Étape 14)"
                value={draft.uiTexts.step13ButtonTodo}
                onChange={(v) => updateUi('step13ButtonTodo', v)}
              />
              <TextField
                id="ui-s13-done"
                label="Bouton validé (Étape 14)"
                value={draft.uiTexts.step13ButtonDone}
                onChange={(v) => updateUi('step13ButtonDone', v)}
              />
              <TextField
                id="ui-s14-header"
                label="Libellé bandeau Étape 15 (Plateforme)"
                value={draft.uiTexts.step14HeaderLabel}
                onChange={(v) => updateUi('step14HeaderLabel', v)}
                fullWidth
              />
              <TextField
                id="ui-s14-todo"
                label="Bouton à faire (Étape 15)"
                value={draft.uiTexts.step14ButtonTodo}
                onChange={(v) => updateUi('step14ButtonTodo', v)}
              />
              <TextField
                id="ui-s14-done"
                label="Bouton validé (Étape 15)"
                value={draft.uiTexts.step14ButtonDone}
                onChange={(v) => updateUi('step14ButtonDone', v)}
              />
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t-2 border-[#1A1111]/12">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#3E2A2A]">
              Cartes du bas (Liens &amp; Outils)
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <TextField
                id="ui-links-card-title"
                label="Titre carte gauche (Liens)"
                value={draft.uiTexts.linksCardTitle}
                onChange={(v) => updateUi('linksCardTitle', v)}
              />
              <TextField
                id="ui-tools-card-title"
                label="Titre carte droite (Outils)"
                value={draft.uiTexts.toolsCardTitle}
                onChange={(v) => updateUi('toolsCardTitle', v)}
              />
            </div>
          </div>
        </div>
      </AccordionSection>

      {/* 5. Footer */}
      <AccordionSection
        title="Pied de page"
        subtitle="Description, titres des colonnes, liens de navigation, progression et boutons"
        isOpen={openSections.includes('footer')}
        onToggle={() => toggleSection('footer')}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            id="txt-footer"
            label="Description pied de page"
            value={draft.branding.footerDescription}
            onChange={(v) => updateBranding('footerDescription', v)}
            multiline
            fullWidth
          />
          <TextField
            id="ui-f-nav-h"
            label="Titre colonne 1"
            value={draft.uiTexts.footerNavHeading}
            onChange={(v) => updateUi('footerNavHeading', v)}
          />
          <TextField
            id="ui-f-quick-h"
            label="Titre colonne 2"
            value={draft.uiTexts.footerQuickHeading}
            onChange={(v) => updateUi('footerQuickHeading', v)}
          />
          <TextField
            id="ui-f-eq"
            label="Lien 1 (Équipes)"
            value={draft.uiTexts.footerNavEquipes}
            onChange={(v) => updateUi('footerNavEquipes', v)}
          />
          <TextField
            id="ui-f-par"
            label="Lien 2 (Parcours)"
            value={draft.uiTexts.footerNavParcours}
            onChange={(v) => updateUi('footerNavParcours', v)}
          />
          <TextField
            id="ui-f-form"
            label="Lien 3 (Formation)"
            value={draft.uiTexts.footerNavFormation}
            onChange={(v) => updateUi('footerNavFormation', v)}
          />
          <TextField
            id="ui-f-vis"
            label="Lien 4 (Visio)"
            value={draft.uiTexts.footerNavVisio}
            onChange={(v) => updateUi('footerNavVisio', v)}
          />
          <TextField
            id="ui-f-tools"
            label="Lien rapide Outils"
            value={draft.uiTexts.footerQuickTools}
            onChange={(v) => updateUi('footerQuickTools', v)}
          />
          <TextField
            id="ui-f-links"
            label="Lien rapide Liens"
            value={draft.uiTexts.footerQuickLinks}
            onChange={(v) => updateUi('footerQuickLinks', v)}
          />
          <TextField
            id="ui-f-prog-pre"
            label="Texte progression (avant compteur)"
            value={draft.uiTexts.footerProgressPrefix}
            onChange={(v) => updateUi('footerProgressPrefix', v)}
          />
          <TextField
            id="ui-f-prog-suf"
            label="Texte progression (après compteur)"
            value={draft.uiTexts.footerProgressSuffix}
            onChange={(v) => updateUi('footerProgressSuffix', v)}
          />
          <TextField
            id="ui-f-admin"
            label="Bouton Administration"
            value={draft.uiTexts.footerAdminButton}
            onChange={(v) => updateUi('footerAdminButton', v)}
          />
          <TextField
            id="ui-f-reset"
            label="Bouton Réinitialiser"
            value={draft.uiTexts.footerResetButton}
            onChange={(v) => updateUi('footerResetButton', v)}
          />
        </div>
      </AccordionSection>

      {/* 6. Drawer Outils / Liens */}
      <AccordionSection
        title="Panneau d’accès rapide (Outils / Liens)"
        subtitle="Titres du tiroir, champs de recherche, boutons et dépliage des boards"
        isOpen={openSections.includes('drawer')}
        onToggle={() => toggleSection('drawer')}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            id="ui-d-eyebrow"
            label="Sur-titre du panneau"
            value={draft.uiTexts.drawerEyebrow}
            onChange={(v) => updateUi('drawerEyebrow', v)}
            fullWidth
          />
          <TextField
            id="ui-d-tools"
            label="Titre onglet Outils"
            value={draft.uiTexts.drawerToolsTitle}
            onChange={(v) => updateUi('drawerToolsTitle', v)}
          />
          <TextField
            id="ui-d-links"
            label="Titre onglet Liens"
            value={draft.uiTexts.drawerLinksTitle}
            onChange={(v) => updateUi('drawerLinksTitle', v)}
          />
          <TextField
            id="ui-d-ptools"
            label="Placeholder recherche (Outils)"
            value={draft.uiTexts.drawerToolsSearchPlaceholder}
            onChange={(v) => updateUi('drawerToolsSearchPlaceholder', v)}
          />
          <TextField
            id="ui-d-plinks"
            label="Placeholder recherche (Liens)"
            value={draft.uiTexts.drawerLinksSearchPlaceholder}
            onChange={(v) => updateUi('drawerLinksSearchPlaceholder', v)}
          />
          <TextField
            id="ui-d-empty"
            label="Texte aucun résultat (préfixe)"
            value={draft.uiTexts.drawerEmptyResultPrefix}
            onChange={(v) => updateUi('drawerEmptyResultPrefix', v)}
          />
          <TextField
            id="ui-d-active"
            label="Étiquette lien actif"
            value={draft.uiTexts.drawerActiveLinkLabel}
            onChange={(v) => updateUi('drawerActiveLinkLabel', v)}
          />
          <TextField
            id="ui-d-open"
            label="Bouton ouvrir le lien"
            value={draft.uiTexts.drawerOpenLinkButton}
            onChange={(v) => updateUi('drawerOpenLinkButton', v)}
          />
          <TextField
            id="ui-d-cfg"
            label="Bouton configurer ce lien"
            value={draft.uiTexts.drawerConfigureLinkButton}
            onChange={(v) => updateUi('drawerConfigureLinkButton', v)}
          />
          <TextField
            id="ui-d-mod"
            label="Bouton modifier"
            value={draft.uiTexts.drawerModifyLinkButton}
            onChange={(v) => updateUi('drawerModifyLinkButton', v)}
          />
          <TextField
            id="ui-d-guide"
            label="Titre encadré Mode d’emploi"
            value={draft.uiTexts.drawerGuideHeading}
            onChange={(v) => updateUi('drawerGuideHeading', v)}
          />
          <TextField
            id="ui-d-exp-pre"
            label="Bouton déplier boards (début)"
            value={draft.uiTexts.drawerExpandBoardsPrefix}
            onChange={(v) => updateUi('drawerExpandBoardsPrefix', v)}
          />
          <TextField
            id="ui-d-exp-suf"
            label="Bouton déplier boards (fin)"
            value={draft.uiTexts.drawerExpandBoardsSuffix}
            onChange={(v) => updateUi('drawerExpandBoardsSuffix', v)}
          />
          <TextField
            id="ui-d-col-pre"
            label="Bouton masquer boards (début)"
            value={draft.uiTexts.drawerCollapseBoardsPrefix}
            onChange={(v) => updateUi('drawerCollapseBoardsPrefix', v)}
          />
          <TextField
            id="ui-d-col-suf"
            label="Bouton masquer boards (fin)"
            value={draft.uiTexts.drawerCollapseBoardsSuffix}
            onChange={(v) => updateUi('drawerCollapseBoardsSuffix', v)}
          />
        </div>
      </AccordionSection>

      {/* 7. Modals & offline */}
      <AccordionSection
        title="Fenêtres & bandeau hors ligne"
        subtitle="Fenêtre vidéo Telegram, guide d’installation mobile et alerte hors connexion"
        isOpen={openSections.includes('modals')}
        onToggle={() => toggleSection('modals')}
      >
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <TextField
              id="ui-tg-eyebrow"
              label="Vidéo Telegram · Sur-titre"
              value={draft.uiTexts.telegramModalEyebrow}
              onChange={(v) => updateUi('telegramModalEyebrow', v)}
            />
            <TextField
              id="ui-tg-title"
              label="Vidéo Telegram · Titre"
              value={draft.uiTexts.telegramModalTitle}
              onChange={(v) => updateUi('telegramModalTitle', v)}
            />
            <TextField
              id="ui-tg-yt"
              label="Vidéo Telegram · Bouton YouTube"
              value={draft.uiTexts.telegramModalYoutubeButton}
              onChange={(v) => updateUi('telegramModalYoutubeButton', v)}
            />
            <TextField
              id="ui-tg-empty-title"
              label="Vidéo absente · Titre"
              value={draft.uiTexts.telegramModalEmptyTitle}
              onChange={(v) => updateUi('telegramModalEmptyTitle', v)}
            />
            <TextField
              id="ui-tg-empty-text"
              label="Vidéo absente · Message"
              value={draft.uiTexts.telegramModalEmptyText}
              onChange={(v) => updateUi('telegramModalEmptyText', v)}
              multiline
              fullWidth
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-4 border-t-2 border-[#1A1111]/12">
            <TextField
              id="ui-pwa-eyebrow"
              label="Installation appli · Sur-titre"
              value={draft.uiTexts.pwaModalEyebrow}
              onChange={(v) => updateUi('pwaModalEyebrow', v)}
            />
            <TextField
              id="ui-pwa-title"
              label="Installation appli · Titre"
              value={draft.uiTexts.pwaModalTitle}
              onChange={(v) => updateUi('pwaModalTitle', v)}
            />
            <TextField
              id="ui-pwa-desc"
              label="Installation appli · Description"
              value={draft.uiTexts.pwaModalDescription}
              onChange={(v) => updateUi('pwaModalDescription', v)}
              multiline
              fullWidth
            />
            <TextField
              id="ui-pwa-close"
              label="Installation appli · Bouton fermer"
              value={draft.uiTexts.pwaModalCloseButton}
              onChange={(v) => updateUi('pwaModalCloseButton', v)}
            />
            <TextField
              id="ui-offline"
              label="Bandeau hors ligne"
              value={draft.uiTexts.offlineBannerText}
              onChange={(v) => updateUi('offlineBannerText', v)}
            />
          </div>
        </div>
      </AccordionSection>
    </div>
  );
}
