import { z } from 'zod';
import { isSafeExternalUrl, isSafeImageSrc } from './siteContent.ts';

const optionalExternalUrl = z
  .string()
  .max(2048)
  .refine((val) => !val.trim() || isSafeExternalUrl(val), {
    message: 'L’URL doit commencer par https:// ou http://',
  });

const requiredExternalUrl = z
  .string()
  .max(2048)
  .refine((val) => isSafeExternalUrl(val), {
    message: 'L’URL doit être valide et commencer par https:// ou http://',
  });

const safeImageSchema = z
  .string()
  .max(2048)
  .refine((val) => isSafeImageSrc(val), {
    message: 'Le chemin ou lien d’image est invalide.',
  });

export const siteContentPayloadSchema = z.object({
  branding: z.object({
    brandName: z.string().trim().min(1).max(80),
    pageTitle: z.string().trim().max(160).optional(),
    heroEyebrow: z.string().trim().max(160),
    heroTitlePrefix: z.string().trim().max(100),
    heroTitleHighlight: z.string().trim().max(100),
    heroSubtitle: z.string().trim().max(600),
    ecosystemSectionTitle: z.string().trim().min(1).max(160),
    ecosystemFooterNote: z.string().trim().max(400),
    formationSectionTitle: z.string().trim().min(1).max(160),
    visioTitle: z.string().trim().min(1).max(160),
    visioNotesLabel: z.string().trim().max(160),
    visioNotesPlaceholder: z.string().trim().max(300),
    dnaEyebrow: z.string().trim().max(120),
    dnaTitle: z.string().trim().max(160),
    dnaSubtitle: z.string().trim().max(500),
    footerDescription: z.string().trim().max(500),
  }),
  uiTexts: z
    .object({
      navEquipesLabel: z.string().trim().max(40).optional(),
      navParcoursLabel: z.string().trim().max(40).optional(),
      navFormationLabel: z.string().trim().max(40).optional(),
      navVisioLabel: z.string().trim().max(40).optional(),
      headerToolsButton: z.string().trim().max(40).optional(),
      headerLinksButton: z.string().trim().max(40).optional(),
      headerInstallButton: z.string().trim().max(40).optional(),

      installStepHeaderLabel: z.string().trim().max(120).optional(),
      installStepButtonTodo: z.string().trim().max(50).optional(),
      installStepButtonDone: z.string().trim().max(50).optional(),
      installStepActionButton: z.string().trim().max(60).optional(),

      step01HeaderLabel: z.string().trim().max(120).optional(),
      step01ButtonTodo: z.string().trim().max(50).optional(),
      step01ButtonDone: z.string().trim().max(50).optional(),

      step02HeaderLabel: z.string().trim().max(120).optional(),
      step02ButtonTodo: z.string().trim().max(50).optional(),
      step02ButtonDone: z.string().trim().max(50).optional(),
      step02VideoButton: z.string().trim().max(80).optional(),
      step02DownloadButton: z.string().trim().max(80).optional(),

      stepPrefix: z.string().trim().max(40).optional(),
      stepButtonTodo: z.string().trim().max(50).optional(),
      stepButtonDone: z.string().trim().max(50).optional(),
      stepShowDetailsLabel: z.string().trim().max(80).optional(),
      stepHideDetailsLabel: z.string().trim().max(80).optional(),
      stepCopyTemplateLabel: z.string().trim().max(80).optional(),
      stepCopiedTemplateLabel: z.string().trim().max(80).optional(),
      stepChecklistButtonLabel: z.string().trim().max(100).optional(),

      step08HeaderLabel: z.string().trim().max(120).optional(),
      step08ButtonTodo: z.string().trim().max(50).optional(),
      step08ButtonDone: z.string().trim().max(50).optional(),

      step09HeaderLabel: z.string().trim().max(120).optional(),
      step09ButtonTodo: z.string().trim().max(50).optional(),
      step09ButtonDone: z.string().trim().max(50).optional(),
      step09ReplayButton: z.string().trim().max(80).optional(),

      step10HeaderLabel: z.string().trim().max(120).optional(),
      step10ButtonTodo: z.string().trim().max(50).optional(),
      step10ButtonDone: z.string().trim().max(50).optional(),
      visioAutosaveHint: z.string().trim().max(160).optional(),

      step11HeaderLabel: z.string().trim().max(120).optional(),
      step11ButtonTodo: z.string().trim().max(50).optional(),
      step11ButtonDone: z.string().trim().max(50).optional(),
      suiteModulePrefix: z.string().trim().max(40).optional(),

      step12HeaderLabel: z.string().trim().max(120).optional(),
      step12ButtonTodo: z.string().trim().max(50).optional(),
      step12ButtonDone: z.string().trim().max(50).optional(),
      step12TrueEssenceButton: z.string().trim().max(80).optional(),
      step12InspyrButton: z.string().trim().max(80).optional(),

      step13HeaderLabel: z.string().trim().max(120).optional(),
      step13ButtonTodo: z.string().trim().max(50).optional(),
      step13ButtonDone: z.string().trim().max(50).optional(),
      step13OpenButton: z.string().trim().max(80).optional(),

      step14HeaderLabel: z.string().trim().max(120).optional(),
      step14ButtonTodo: z.string().trim().max(50).optional(),
      step14ButtonDone: z.string().trim().max(50).optional(),

      toolsCardTitle: z.string().trim().max(100).optional(),
      linksCardTitle: z.string().trim().max(100).optional(),

      footerNavHeading: z.string().trim().max(60).optional(),
      footerNavEquipes: z.string().trim().max(60).optional(),
      footerNavParcours: z.string().trim().max(60).optional(),
      footerNavFormation: z.string().trim().max(60).optional(),
      footerNavVisio: z.string().trim().max(60).optional(),
      footerQuickHeading: z.string().trim().max(60).optional(),
      footerQuickTools: z.string().trim().max(80).optional(),
      footerQuickLinks: z.string().trim().max(80).optional(),
      footerProgressPrefix: z.string().trim().max(80).optional(),
      footerProgressSuffix: z.string().trim().max(80).optional(),
      footerAdminButton: z.string().trim().max(50).optional(),
      footerResetButton: z.string().trim().max(50).optional(),

      drawerEyebrow: z.string().trim().max(60).optional(),
      drawerToolsTitle: z.string().trim().max(60).optional(),
      drawerLinksTitle: z.string().trim().max(60).optional(),
      drawerToolsSearchPlaceholder: z.string().trim().max(120).optional(),
      drawerLinksSearchPlaceholder: z.string().trim().max(120).optional(),
      drawerEmptyResultPrefix: z.string().trim().max(80).optional(),
      drawerActiveLinkLabel: z.string().trim().max(50).optional(),
      drawerOpenLinkButton: z.string().trim().max(60).optional(),
      drawerConfigureLinkButton: z.string().trim().max(60).optional(),
      drawerModifyLinkButton: z.string().trim().max(50).optional(),
      drawerGuideHeading: z.string().trim().max(100).optional(),
      drawerExpandBoardsPrefix: z.string().trim().max(60).optional(),
      drawerExpandBoardsSuffix: z.string().trim().max(60).optional(),
      drawerCollapseBoardsPrefix: z.string().trim().max(60).optional(),
      drawerCollapseBoardsSuffix: z.string().trim().max(60).optional(),

      telegramModalEyebrow: z.string().trim().max(100).optional(),
      telegramModalTitle: z.string().trim().max(140).optional(),
      telegramModalYoutubeButton: z.string().trim().max(80).optional(),
      telegramModalEmptyTitle: z.string().trim().max(120).optional(),
      telegramModalEmptyText: z.string().trim().max(400).optional(),

      pwaModalEyebrow: z.string().trim().max(80).optional(),
      pwaModalTitle: z.string().trim().max(100).optional(),
      pwaModalDescription: z.string().trim().max(400).optional(),
      pwaModalCloseButton: z.string().trim().max(40).optional(),

      offlineBannerText: z.string().trim().max(160).optional(),
    })
    .optional(),
  images: z.object({
    logoLight: safeImageSchema,
    logoInk: safeImageSchema,
    ecosystemPhoto: safeImageSchema,
  }),
  links: z.object({
    telegramYoutubeUrl: optionalExternalUrl,
    telegramDownloadUrl: requiredExternalUrl,
    inspyrAppDownloadUrl: optionalExternalUrl,
    zoomReplayUrl: optionalExternalUrl,
    facebookTrueEssenceUrl: optionalExternalUrl.optional(),
    facebookInspyrUrl: optionalExternalUrl.optional(),
    bloomAppUrl: optionalExternalUrl.optional(),
  }),
  circles: z
    .array(
      z.object({
        id: z.enum(['fabs', 'true-essence', 'inspyr']),
        index: z.string().trim().min(1).max(10),
        name: z.string().trim().min(1).max(80),
        role: z.string().trim().max(160),
        tagline: z.string().trim().max(260),
        description: z.string().trim().max(1200),
        whatYouFind: z.array(z.string().trim().max(300)).max(8),
      })
    )
    .min(1)
    .max(3),
  steps: z
    .array(
      z.object({
        id: z.number().int().min(1).max(50),
        code: z.string().trim().min(1).max(10),
        phase: z.enum(['fondations', 'acces', 'formation']),
        phaseLabel: z.string().trim().max(80),
        title: z.string().trim().min(1).max(180),
        subtitle: z.string().trim().max(260),
        estimatedTime: z.string().trim().max(40),
        description: z.string().trim().max(1500),
        extendedExplanation: z.string().trim().max(2500),
        keyPoints: z.array(z.string().trim().max(360)).max(12),
        actionLabel: z.string().trim().max(120).optional(),
        actionType: z.enum(['video', 'template', 'link', 'scroll-notes', 'checklist']).optional(),
        actionHint: z.string().trim().max(300).optional(),
        resourceUrl: optionalExternalUrl.optional(),
        templateText: z.string().trim().max(1500).optional(),
        image: safeImageSchema.optional(),
        imageAlt: z.string().trim().max(240).optional(),
      })
    )
    .min(1)
    .max(20),
  formationModules: z
    .array(
      z.object({
        id: z.string().trim().min(1).max(60),
        index: z.string().trim().min(1).max(30),
        title: z.string().trim().min(1).max(180),
        duration: z.string().trim().max(40),
        summary: z.string().trim().max(400),
        details: z.string().trim().max(1500),
        deliverable: z.string().trim().max(300),
      })
    )
    .min(1)
    .max(20),
  suiteFormationItems: z.array(z.string().trim().min(1).max(200)).min(1).max(20),
  quickAccessItems: z
    .array(
      z.object({
        id: z.string().trim().min(1).max(80),
        category: z.enum(['outils', 'liens']),
        title: z.string().trim().min(1).max(120),
        subtitle: z.string().trim().max(200),
        description: z.string().trim().max(1200),
        tag: z.string().trim().min(1).max(50),
        url: optionalExternalUrl,
        extraGuide: z.array(z.string().trim().max(400)).max(10).optional(),
        subLinks: z
          .array(
            z.object({
              label: z.string().trim().min(1).max(120),
              url: requiredExternalUrl,
            })
          )
          .max(50)
          .optional(),
      })
    )
    .min(1)
    .max(60),
});

export const imageUploadSchema = z.object({
  slot: z.enum(['logoLight', 'logoInk', 'ecosystemPhoto']),
  fileName: z.string().trim().min(1).max(160),
  dataBase64: z.string().min(16).max(3_000_000),
});
