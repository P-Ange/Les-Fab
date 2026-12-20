import {
  CIRCLES,
  FORMATION_MODULES,
  MEDIA_ASSETS,
  ONBOARDING_STEPS,
  PRINT_CHECKLIST_ITEMS,
  QUICK_ACCESS_ITEMS,
  TELEGRAM_YOUTUBE_URL,
  type CirclePresentation,
  type FormationModule,
  type OnboardingStep,
  type QuickAccessItem,
} from '../data/onboardingData.ts';

export interface SiteBrandingTexts {
  brandName: string;
  pageTitle: string;
  heroEyebrow: string;
  heroTitlePrefix: string;
  heroTitleHighlight: string;
  heroSubtitle: string;
  ecosystemSectionTitle: string;
  ecosystemFooterNote: string;
  formationSectionTitle: string;
  visioTitle: string;
  visioNotesLabel: string;
  visioNotesPlaceholder: string;
  dnaEyebrow: string;
  dnaTitle: string;
  dnaSubtitle: string;
  footerDescription: string;
}

export interface SiteUiTexts {
  // Header & navigation
  navEquipesLabel: string;
  navParcoursLabel: string;
  navFormationLabel: string;
  navVisioLabel: string;
  headerToolsButton: string;
  headerLinksButton: string;

  // Step 01 (Ecosystem)
  step01HeaderLabel: string;
  step01ButtonTodo: string;
  step01ButtonDone: string;

  // Step 02 (Telegram)
  step02HeaderLabel: string;
  step02ButtonTodo: string;
  step02ButtonDone: string;
  step02VideoButton: string;
  step02DownloadButton: string;

  // Steps 03-07
  stepPrefix: string;
  stepButtonTodo: string;
  stepButtonDone: string;
  stepShowDetailsLabel: string;
  stepHideDetailsLabel: string;
  stepCopyTemplateLabel: string;
  stepCopiedTemplateLabel: string;
  stepChecklistButtonLabel: string;

  // Step 08 (Formation Inspyr)
  step08HeaderLabel: string;
  step08ButtonTodo: string;
  step08ButtonDone: string;

  // Step 09 (Zoom)
  step09HeaderLabel: string;
  step09ButtonTodo: string;
  step09ButtonDone: string;
  step09ReplayButton: string;

  // Step 10 (Visio)
  step10HeaderLabel: string;
  step10ButtonTodo: string;
  step10ButtonDone: string;
  visioAutosaveHint: string;

  // Step 11 (Suite formation)
  step11HeaderLabel: string;
  step11ButtonTodo: string;
  step11ButtonDone: string;
  suiteModulePrefix: string;

  // Bottom summary cards
  toolsCardTitle: string;
  linksCardTitle: string;

  // Footer
  footerNavHeading: string;
  footerNavEquipes: string;
  footerNavParcours: string;
  footerNavFormation: string;
  footerNavVisio: string;
  footerQuickHeading: string;
  footerQuickTools: string;
  footerQuickLinks: string;
  footerProgressPrefix: string;
  footerProgressSuffix: string;
  footerAdminButton: string;
  footerResetButton: string;

  // Quick access drawer
  drawerEyebrow: string;
  drawerToolsTitle: string;
  drawerLinksTitle: string;
  drawerToolsSearchPlaceholder: string;
  drawerLinksSearchPlaceholder: string;
  drawerEmptyResultPrefix: string;
  drawerActiveLinkLabel: string;
  drawerOpenLinkButton: string;
  drawerConfigureLinkButton: string;
  drawerModifyLinkButton: string;
  drawerGuideHeading: string;
  drawerExpandBoardsPrefix: string;
  drawerExpandBoardsSuffix: string;
  drawerCollapseBoardsPrefix: string;
  drawerCollapseBoardsSuffix: string;

  // Telegram video modal
  telegramModalEyebrow: string;
  telegramModalTitle: string;
  telegramModalYoutubeButton: string;
  telegramModalEmptyTitle: string;
  telegramModalEmptyText: string;

  // PWA install modal
  pwaModalEyebrow: string;
  pwaModalTitle: string;
  pwaModalDescription: string;
  pwaModalCloseButton: string;

  // Offline banner
  offlineBannerText: string;
}

export interface SiteImagesConfig {
  logoLight: string;
  logoInk: string;
  ecosystemPhoto: string;
}

export interface SiteLinksConfig {
  telegramYoutubeUrl: string;
  telegramDownloadUrl: string;
  inspyrAppDownloadUrl: string;
  zoomReplayUrl: string;
}

export interface SiteContent {
  branding: SiteBrandingTexts;
  uiTexts: SiteUiTexts;
  images: SiteImagesConfig;
  links: SiteLinksConfig;
  circles: CirclePresentation[];
  steps: OnboardingStep[];
  formationModules: FormationModule[];
  suiteFormationItems: string[];
  quickAccessItems: QuickAccessItem[];
}

export const DEFAULT_IMAGES: SiteImagesConfig = {
  logoLight: '/assets/aistudio/logo_les_fab_transparent.png',
  logoInk: '/assets/aistudio/logo_les_fab_ink.png',
  ecosystemPhoto: MEDIA_ASSETS.circleEssence,
};

export const DEFAULT_BRANDING: SiteBrandingTexts = {
  brandName: 'Les F.A.B.',
  pageTitle: 'Les F.A.B. — Portail d’intégration Chogan',
  heroEyebrow: 'Portail d’intégration · Univers Chogan',
  heroTitlePrefix: 'Bienvenue chez',
  heroTitleHighlight: 'Les F.A.B.',
  heroSubtitle:
    'Votre parcours commence ici.\nRejoignez l’équipe, installez Telegram et avancez étape par étape à votre rythme.',
  ecosystemSectionTitle: 'Les F.A.B.\nTrue Essence & Inspyr',
  ecosystemFooterNote:
    'Espace prêt à accueillir l’histoire personnelle de votre équipe et la présentation de vos référents.',
  formationSectionTitle: 'Formations & Stratégie Inspyr',
  visioTitle: 'J+7 / J+10 · Point stratégique',
  visioNotesLabel: 'Mes notes pour préparer ma visio',
  visioNotesPlaceholder:
    'Questions, premières idées, disponibilités hebdomadaires et objectifs du mois…',
  dnaEyebrow: 'Notre ADN · Les F.A.B.',
  dnaTitle: 'Focus. Audace. Bienveillance.',
  dnaSubtitle:
    'Retrouvez tous vos équipements recommandés et vos liens officiels à tout moment depuis les boutons Outils et Liens en haut de l’écran.',
  footerDescription:
    'Portail d’intégration des équipes Les F.A.B., du Cercle True Essence et de l’écosystème Inspyr dans l’univers Chogan.',
};

export const DEFAULT_UI_TEXTS: SiteUiTexts = {
  navEquipesLabel: 'Équipes',
  navParcoursLabel: 'Parcours',
  navFormationLabel: 'Formation',
  navVisioLabel: 'Visio',
  headerToolsButton: 'Outils',
  headerLinksButton: 'Liens',

  step01HeaderLabel: 'Étape 01 · Présentation des cercles',
  step01ButtonTodo: 'Marquer lue',
  step01ButtonDone: 'Validée',

  step02HeaderLabel: 'Étape 02 · Telegram',
  step02ButtonTodo: 'Marquer fait',
  step02ButtonDone: 'Installé',
  step02VideoButton: 'Voir la vidéo tutoriel',
  step02DownloadButton: 'Télécharger Télégram',

  stepPrefix: 'Étape',
  stepButtonTodo: 'Valider',
  stepButtonDone: 'Fait',
  stepShowDetailsLabel: 'Voir les explications',
  stepHideDetailsLabel: 'Masquer les détails',
  stepCopyTemplateLabel: 'Copier le message',
  stepCopiedTemplateLabel: 'Message copié !',
  stepChecklistButtonLabel: 'Ouvrir les Documents Inspyr',

  step08HeaderLabel: 'Étape 08 · Formation Inspyr',
  step08ButtonTodo: 'Valider l’étape',
  step08ButtonDone: 'Validée',

  step09HeaderLabel: 'Étape 09 · Zoom',
  step09ButtonTodo: 'Marquer vu',
  step09ButtonDone: 'Visionné',
  step09ReplayButton: 'Ouvrir le replay Zoom',

  step10HeaderLabel: 'Étape 10 · Visio manager',
  step10ButtonTodo: 'Valider',
  step10ButtonDone: 'Visio validée',
  visioAutosaveHint: 'Enregistrées automatiquement dans votre navigateur',

  step11HeaderLabel: 'Étape 11 · Suite formation',
  step11ButtonTodo: 'Valider l’étape',
  step11ButtonDone: 'Validée',
  suiteModulePrefix: 'Module',

  toolsCardTitle: 'Outils & Équipements',
  linksCardTitle: 'Liens Inspyr',

  footerNavHeading: 'Navigation',
  footerNavEquipes: 'Nos cercles',
  footerNavParcours: 'Accès & Telegram',
  footerNavFormation: 'Formation Inspyr',
  footerNavVisio: 'Visio J+7 / J+10',
  footerQuickHeading: 'Accès rapide',
  footerQuickTools: 'Outils & équipements',
  footerQuickLinks: 'Liens Inspyr & Skin Advisor',
  footerProgressPrefix: 'Progression locale :',
  footerProgressSuffix: 'étapes validées.',
  footerAdminButton: 'Administration',
  footerResetButton: 'Réinitialiser',

  drawerEyebrow: 'Accès rapide',
  drawerToolsTitle: 'Outils',
  drawerLinksTitle: 'Liens',
  drawerToolsSearchPlaceholder: 'Imprimante, TPE, NFC, flyer…',
  drawerLinksSearchPlaceholder: 'Skin Advisor, boards, boutique…',
  drawerEmptyResultPrefix: 'Aucun résultat pour',
  drawerActiveLinkLabel: 'Lien actif',
  drawerOpenLinkButton: 'Ouvrir le lien',
  drawerConfigureLinkButton: 'Configurer ce lien',
  drawerModifyLinkButton: 'Modifier',
  drawerGuideHeading: 'Mode d’emploi Skin Advisor',
  drawerExpandBoardsPrefix: 'Déplier les',
  drawerExpandBoardsSuffix: 'boards',
  drawerCollapseBoardsPrefix: 'Masquer les',
  drawerCollapseBoardsSuffix: 'liens',

  telegramModalEyebrow: 'Étape 02 · Tutoriel Telegram',
  telegramModalTitle: 'Installer & configurer Telegram',
  telegramModalYoutubeButton: 'Ouvrir sur YouTube',
  telegramModalEmptyTitle: 'Vidéo YouTube à configurer',
  telegramModalEmptyText:
    'Ajoutez votre lien YouTube depuis l’espace Administration → Liens en bas de page pour afficher la vidéo directement ici.',

  pwaModalEyebrow: 'Application mobile',
  pwaModalTitle: 'Installer Les F.A.B.',
  pwaModalDescription:
    'Ajoutez le portail sur votre écran d’accueil pour l’ouvrir en mode plein écran comme une véritable application.',
  pwaModalCloseButton: 'Compris',

  offlineBannerText: 'Hors ligne — version enregistrée affichée',
};

export const DEFAULT_LINKS: SiteLinksConfig = {
  telegramYoutubeUrl: TELEGRAM_YOUTUBE_URL,
  telegramDownloadUrl: 'https://telegram.org/apps',
  inspyrAppDownloadUrl: '',
  zoomReplayUrl: '',
};

export function createDefaultSiteContent(): SiteContent {
  return {
    branding: { ...DEFAULT_BRANDING },
    uiTexts: { ...DEFAULT_UI_TEXTS },
    images: { ...DEFAULT_IMAGES },
    links: { ...DEFAULT_LINKS },
    circles: CIRCLES.map((c) => ({ ...c, whatYouFind: [...c.whatYouFind] })),
    steps: ONBOARDING_STEPS.map((s) => ({ ...s, keyPoints: [...s.keyPoints] })),
    formationModules: FORMATION_MODULES.map((m) => ({ ...m })),
    suiteFormationItems: [...PRINT_CHECKLIST_ITEMS],
    quickAccessItems: QUICK_ACCESS_ITEMS.map((item) => ({
      ...item,
      extraGuide: item.extraGuide ? [...item.extraGuide] : undefined,
      subLinks: item.subLinks ? item.subLinks.map((sub) => ({ ...sub })) : undefined,
    })),
  };
}

/**
 * Accepts only safe http/https URLs (or empty string when optional).
 */
export function isSafeExternalUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * Accepts safe external https/http URLs OR trusted local app asset/image paths.
 */
export function isSafeImageSrc(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  if (
    trimmed.startsWith('/assets/') ||
    trimmed.startsWith('/src/assets/images/') ||
    trimmed.startsWith('/api/images/')
  ) {
    return !trimmed.includes('..') && !/[<>"'\s]/.test(trimmed);
  }
  return isSafeExternalUrl(trimmed);
}

/**
 * Normalizes a partial or persisted payload against defaults so missing fields
 * never break the UI after future additions.
 */
export function mergeWithDefaultContent(partial: Partial<SiteContent> | null | undefined): SiteContent {
  const base = createDefaultSiteContent();
  if (!partial || typeof partial !== 'object') return base;

  const branding: SiteBrandingTexts = {
    ...base.branding,
    ...(partial.branding && typeof partial.branding === 'object' ? partial.branding : {}),
  };

  const incomingUiTexts =
    partial.uiTexts && typeof partial.uiTexts === 'object' ? partial.uiTexts : undefined;
  const uiTexts: SiteUiTexts = { ...base.uiTexts };
  if (incomingUiTexts) {
    for (const key of Object.keys(base.uiTexts) as (keyof SiteUiTexts)[]) {
      const value = incomingUiTexts[key];
      if (typeof value === 'string') {
        uiTexts[key] = value;
      }
    }
  }

  const incomingImages =
    partial.images && typeof partial.images === 'object' ? partial.images : undefined;
  const images: SiteImagesConfig = {
    logoLight:
      incomingImages?.logoLight && isSafeImageSrc(incomingImages.logoLight)
        ? incomingImages.logoLight.trim()
        : base.images.logoLight,
    logoInk:
      incomingImages?.logoInk && isSafeImageSrc(incomingImages.logoInk)
        ? incomingImages.logoInk.trim()
        : base.images.logoInk,
    ecosystemPhoto:
      incomingImages?.ecosystemPhoto && isSafeImageSrc(incomingImages.ecosystemPhoto)
        ? incomingImages.ecosystemPhoto.trim()
        : base.images.ecosystemPhoto,
  };

  const incomingLinks =
    partial.links && typeof partial.links === 'object' ? partial.links : undefined;
  const links: SiteLinksConfig = {
    telegramYoutubeUrl:
      typeof incomingLinks?.telegramYoutubeUrl === 'string' &&
      (!incomingLinks.telegramYoutubeUrl.trim() || isSafeExternalUrl(incomingLinks.telegramYoutubeUrl))
        ? incomingLinks.telegramYoutubeUrl.trim()
        : base.links.telegramYoutubeUrl,
    telegramDownloadUrl:
      typeof incomingLinks?.telegramDownloadUrl === 'string' &&
      isSafeExternalUrl(incomingLinks.telegramDownloadUrl)
        ? incomingLinks.telegramDownloadUrl.trim()
        : base.links.telegramDownloadUrl,
    inspyrAppDownloadUrl:
      typeof incomingLinks?.inspyrAppDownloadUrl === 'string' &&
      (!incomingLinks.inspyrAppDownloadUrl.trim() || isSafeExternalUrl(incomingLinks.inspyrAppDownloadUrl))
        ? incomingLinks.inspyrAppDownloadUrl.trim()
        : base.links.inspyrAppDownloadUrl,
    zoomReplayUrl:
      typeof incomingLinks?.zoomReplayUrl === 'string' &&
      (!incomingLinks.zoomReplayUrl.trim() || isSafeExternalUrl(incomingLinks.zoomReplayUrl))
        ? incomingLinks.zoomReplayUrl.trim()
        : base.links.zoomReplayUrl,
  };

  const circles =
    Array.isArray(partial.circles) && partial.circles.length > 0
      ? partial.circles.map((c, idx) => {
          const fallback = base.circles[idx] ?? base.circles[0];
          return {
            id: c.id === 'fabs' || c.id === 'true-essence' || c.id === 'inspyr' ? c.id : fallback.id,
            index: typeof c.index === 'string' ? c.index : fallback.index,
            name: typeof c.name === 'string' ? c.name : fallback.name,
            role: typeof c.role === 'string' ? c.role : fallback.role,
            tagline: typeof c.tagline === 'string' ? c.tagline : fallback.tagline,
            description: typeof c.description === 'string' ? c.description : fallback.description,
            whatYouFind: Array.isArray(c.whatYouFind)
              ? c.whatYouFind.filter((item): item is string => typeof item === 'string')
              : fallback.whatYouFind,
          };
        })
      : base.circles;

  const steps =
    Array.isArray(partial.steps) && partial.steps.length > 0
      ? base.steps.map((fallbackStep) => {
          const override = partial.steps?.find((s) => s.id === fallbackStep.id);
          if (!override) return fallbackStep;
          return {
            ...fallbackStep,
            code: typeof override.code === 'string' && override.code.trim() ? override.code.trim() : fallbackStep.code,
            phaseLabel:
              typeof override.phaseLabel === 'string' ? override.phaseLabel : fallbackStep.phaseLabel,
            estimatedTime:
              typeof override.estimatedTime === 'string' ? override.estimatedTime : fallbackStep.estimatedTime,
            title: typeof override.title === 'string' ? override.title : fallbackStep.title,
            subtitle:
              typeof override.subtitle === 'string' ? override.subtitle : fallbackStep.subtitle,
            description:
              typeof override.description === 'string'
                ? override.description
                : fallbackStep.description,
            extendedExplanation:
              typeof override.extendedExplanation === 'string'
                ? override.extendedExplanation
                : fallbackStep.extendedExplanation,
            keyPoints: Array.isArray(override.keyPoints)
              ? override.keyPoints.filter((pt): pt is string => typeof pt === 'string')
              : fallbackStep.keyPoints,
            actionLabel:
              typeof override.actionLabel === 'string'
                ? override.actionLabel
                : fallbackStep.actionLabel,
            actionHint:
              typeof override.actionHint === 'string'
                ? override.actionHint
                : fallbackStep.actionHint,
            templateText:
              typeof override.templateText === 'string'
                ? override.templateText
                : fallbackStep.templateText,
            resourceUrl:
              typeof override.resourceUrl === 'string' &&
              (!override.resourceUrl.trim() || isSafeExternalUrl(override.resourceUrl))
                ? override.resourceUrl.trim()
                : fallbackStep.resourceUrl,
          };
        })
      : base.steps;

  const formationModules =
    Array.isArray(partial.formationModules) && partial.formationModules.length > 0
      ? partial.formationModules
          .filter((m) => m && typeof m.id === 'string' && typeof m.title === 'string')
          .map((m, idx) => ({
            id: m.id.trim() || `module-${idx + 1}`,
            index: typeof m.index === 'string' && m.index.trim() ? m.index.trim() : `Module ${String(idx + 1).padStart(2, '0')}`,
            title: m.title.trim(),
            duration: typeof m.duration === 'string' ? m.duration : '',
            summary: typeof m.summary === 'string' ? m.summary : '',
            details: typeof m.details === 'string' ? m.details : '',
            deliverable: typeof m.deliverable === 'string' ? m.deliverable : '',
          }))
      : base.formationModules;

  const suiteFormationItems =
    Array.isArray(partial.suiteFormationItems) && partial.suiteFormationItems.length > 0
      ? partial.suiteFormationItems
          .filter((item): item is string => typeof item === 'string')
          .map((item) => item.trim())
          .filter(Boolean)
      : base.suiteFormationItems;

  const quickAccessItems =
    Array.isArray(partial.quickAccessItems) && partial.quickAccessItems.length > 0
      ? partial.quickAccessItems
          .filter(
            (item) =>
              item &&
              typeof item.id === 'string' &&
              (item.category === 'outils' || item.category === 'liens') &&
              typeof item.title === 'string'
          )
          .map((item) => {
            const defaultMatch = base.quickAccessItems.find((b) => b.id === item.id);
            const resolvedSubLinks = Array.isArray(item.subLinks)
              ? item.subLinks
                  .filter(
                    (sub) =>
                      sub &&
                      typeof sub.label === 'string' &&
                      typeof sub.url === 'string' &&
                      sub.label.trim().length > 0 &&
                      isSafeExternalUrl(sub.url)
                  )
                  .map((sub) => ({
                    label: sub.label.trim(),
                    url: sub.url.trim(),
                  }))
              : defaultMatch?.subLinks;

            return {
              id: item.id.trim(),
              category: item.category,
              title: item.title.trim(),
              subtitle: typeof item.subtitle === 'string' ? item.subtitle.trim() : '',
              description: typeof item.description === 'string' ? item.description.trim() : '',
              tag: typeof item.tag === 'string' && item.tag.trim() ? item.tag.trim() : 'Ressource',
              url:
                typeof item.url === 'string' && (!item.url.trim() || isSafeExternalUrl(item.url))
                  ? item.url.trim()
                  : '',
              extraGuide: Array.isArray(item.extraGuide)
                ? item.extraGuide
                    .filter((line): line is string => typeof line === 'string')
                    .map((line) => line.trim())
                    .filter(Boolean)
                : undefined,
              subLinks: resolvedSubLinks,
            };
          })
      : base.quickAccessItems;

  return {
    branding,
    uiTexts,
    images,
    links,
    circles,
    steps,
    formationModules,
    suiteFormationItems,
    quickAccessItems,
  };
}

/**
 * Resolves the effective URL for a step action button (preferring DB config,
 * with local customLinks kept as optional legacy fallback).
 */
export function resolveStepActionUrl(
  content: SiteContent,
  stepId: number,
  customLinks?: Record<string, string>
): string {
  const step = content.steps.find((s) => s.id === stepId);
  const central =
    stepId === 7
      ? content.links.inspyrAppDownloadUrl
      : stepId === 9
        ? content.links.zoomReplayUrl
        : step?.resourceUrl ?? '';
  if (central && isSafeExternalUrl(central)) return central;
  const legacyStep = step?.resourceUrl ?? '';
  if (legacyStep && isSafeExternalUrl(legacyStep)) return legacyStep;
  const local = customLinks?.[`step-${stepId}`] ?? '';
  if (local && isSafeExternalUrl(local)) return local;
  return '';
}

/**
 * Verifies image file magic bytes for PNG, JPEG, or WebP.
 * Blocks SVG and non-image payloads to eliminate stored XSS risks.
 */
export function detectImageMimeFromBuffer(bytes: Uint8Array): 'image/png' | 'image/jpeg' | 'image/webp' | null {
  if (bytes.length < 12) return null;
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return 'image/png';
  }
  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return 'image/jpeg';
  }
  // WebP: RIFF....WEBP
  if (
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return 'image/webp';
  }
  return null;
}

export function slugifyItemId(raw: string, fallbackPrefix = 'item'): string {
  const cleaned = raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return cleaned || `${fallbackPrefix}-${Date.now()}`;
}
