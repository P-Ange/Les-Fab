import assert from 'node:assert/strict';
import test from 'node:test';
import {
  createDefaultSiteContent,
  detectImageMimeFromBuffer,
  isSafeExternalUrl,
  isSafeImageSrc,
  mergeWithDefaultContent,
  resolveStepActionUrl,
  slugifyItemId,
} from './siteContent.ts';

test('isSafeExternalUrl accepts http/https and rejects dangerous schemes', () => {
  assert.equal(isSafeExternalUrl('https://t.me/lesfabs'), true);
  assert.equal(isSafeExternalUrl('http://example.com/path'), true);
  assert.equal(isSafeExternalUrl('javascript:alert(1)'), false);
  assert.equal(isSafeExternalUrl('data:text/html,<h1>hi</h1>'), false);
  assert.equal(isSafeExternalUrl('not-a-url'), false);
  assert.equal(isSafeExternalUrl(''), false);
});

test('isSafeImageSrc allows local assets, uploaded API images, and safe URLs', () => {
  assert.equal(isSafeImageSrc('/assets/aistudio/logo_les_fab_transparent.png'), true);
  assert.equal(isSafeImageSrc('/api/images/img-1234-abcd'), true);
  assert.equal(isSafeImageSrc('https://cdn.example.com/photo.jpg'), true);
  assert.equal(isSafeImageSrc('/assets/../../etc/passwd'), false);
  assert.equal(isSafeImageSrc('javascript:alert(1)'), false);
  assert.equal(isSafeImageSrc('data:image/svg+xml;base64,PHN2Zz4='), false);
});

test('detectImageMimeFromBuffer validates PNG, JPEG, WebP and rejects SVG/text', () => {
  const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
  const jpg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 0, 0, 0, 0, 0, 0, 0]);
  const webp = new Uint8Array([
    0x52, 0x49, 0x46, 0x46, 0x00, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50,
  ]);
  const svg = new TextEncoder().encode('<svg xmlns="http://www.w3.org/2000/svg"></svg>');

  assert.equal(detectImageMimeFromBuffer(png), 'image/png');
  assert.equal(detectImageMimeFromBuffer(jpg), 'image/jpeg');
  assert.equal(detectImageMimeFromBuffer(webp), 'image/webp');
  assert.equal(detectImageMimeFromBuffer(svg), null);
});

test('mergeWithDefaultContent preserves defaults when receiving partial or unsafe overrides', () => {
  const merged = mergeWithDefaultContent({
    branding: {
      ...createDefaultSiteContent().branding,
      heroTitleHighlight: 'La Team F.A.B.',
    },
    links: {
      telegramYoutubeUrl: 'javascript:alert(1)',
      telegramDownloadUrl: 'https://telegram.org/apps',
      inspyrAppDownloadUrl: 'https://inspyr.app/download',
      zoomReplayUrl: '',
      facebookTrueEssenceUrl: 'javascript:alert(1)',
      facebookInspyrUrl: 'https://www.facebook.com/groups/inspyr',
      bloomAppUrl: '',
    },
    images: {
      logoLight: '/assets/aistudio/logo_les_fab_transparent.png',
      logoInk: 'data:text/html,bad',
      ecosystemPhoto: 'https://example.com/trio.webp',
    },
  });

  assert.equal(merged.branding.heroTitleHighlight, 'La Team F.A.B.');
  assert.equal(merged.links.telegramYoutubeUrl, '');
  assert.equal(merged.links.inspyrAppDownloadUrl, 'https://inspyr.app/download');
  assert.equal(merged.links.facebookTrueEssenceUrl, '');
  assert.equal(merged.links.facebookInspyrUrl, 'https://www.facebook.com/groups/inspyr');
  assert.equal(merged.links.bloomAppUrl, 'https://olfactif-kiosque.ai.studio/');
  assert.equal(merged.images.logoInk, '/assets/aistudio/logo_les_fab_ink.png');
  assert.equal(merged.images.ecosystemPhoto, 'https://example.com/trio.webp');
  assert.equal(merged.steps.length, 15);
  assert.equal(merged.steps[0].id, 15);
  assert.equal(merged.steps[0].code, '01');
});

test('resolveStepActionUrl prefers centralized admin URLs over legacy fallbacks', () => {
  const content = createDefaultSiteContent();
  content.links.inspyrAppDownloadUrl = 'https://apps.apple.com/app/inspyr';
  content.steps = content.steps.map((s) =>
    s.id === 3 ? { ...s, resourceUrl: 'https://t.me/lesfabs' } : s
  );

  assert.equal(resolveStepActionUrl(content, 7), 'https://apps.apple.com/app/inspyr');
  assert.equal(resolveStepActionUrl(content, 3), 'https://t.me/lesfabs');
  assert.equal(
    resolveStepActionUrl(content, 4, { 'step-4': 'https://t.me/pointinfo' }),
    'https://t.me/pointinfo'
  );
  assert.equal(resolveStepActionUrl(content, 5), '');
});

test('slugifyItemId removes accents and punctuation cleanly', () => {
  assert.equal(slugifyItemId('Boutique Équipe & Co!'), 'boutique-equipe-co');
});

test('boards quick access item includes all 17 safe subLinks and filters unsafe URLs', () => {
  const defaults = createDefaultSiteContent();
  const boards = defaults.quickAccessItems.find((i) => i.id === 'boards');
  assert.ok(boards?.subLinks);
  assert.equal(boards.subLinks.length, 17);
  assert.ok(boards.subLinks.every((s) => isSafeExternalUrl(s.url)));

  const merged = mergeWithDefaultContent({
    quickAccessItems: [
      {
        ...boards,
        subLinks: [
          { label: 'Valide', url: 'https://boards.com/a/valid' },
          { label: 'Invalide', url: 'javascript:alert(1)' },
        ],
      },
    ],
  });
  const mergedBoards = merged.quickAccessItems.find((i) => i.id === 'boards');
  assert.equal(mergedBoards?.subLinks?.length, 1);
  assert.equal(mergedBoards?.subLinks?.[0].label, 'Valide');
});

test('mergeWithDefaultContent merges partial uiTexts while preserving all remaining defaults', () => {
  const defaults = createDefaultSiteContent();
  const merged = mergeWithDefaultContent({
    branding: {
      ...defaults.branding,
      pageTitle: 'Mon Portail F.A.B.',
    },
    uiTexts: {
      ...defaults.uiTexts,
      headerToolsButton: 'Équipements',
      footerAdminButton: 'Espace Admin',
    },
  });

  assert.equal(merged.branding.pageTitle, 'Mon Portail F.A.B.');
  assert.equal(merged.uiTexts.headerToolsButton, 'Équipements');
  assert.equal(merged.uiTexts.footerAdminButton, 'Espace Admin');
  assert.equal(merged.uiTexts.headerLinksButton, defaults.uiTexts.headerLinksButton);
  assert.equal(merged.uiTexts.step02VideoButton, defaults.uiTexts.step02VideoButton);

  // Older DB payloads without uiTexts or pageTitle still hydrate cleanly
  const legacy = mergeWithDefaultContent({
    branding: {
      ...defaults.branding,
      pageTitle: undefined as unknown as string,
    },
  });
  assert.equal(legacy.uiTexts.toolsCardTitle, 'Outils & Équipements');
  assert.equal(legacy.uiTexts.linksCardTitle, 'Liens Inspyr');
});

test('step 3 drops template copy, step 11 precedes step 10, and legacy headers/codes migrate cleanly', () => {
  const defaults = createDefaultSiteContent();
  const step3 = defaults.steps.find((s) => s.id === 3);
  assert.equal(step3?.actionType, 'link');
  assert.equal(step3?.templateText, undefined);

  const idx11 = defaults.steps.findIndex((s) => s.id === 11);
  const idx10 = defaults.steps.findIndex((s) => s.id === 10);
  assert.ok(idx11 > -1 && idx10 > -1 && idx11 < idx10);
  assert.equal(defaults.steps[idx11].code, '11');
  assert.equal(defaults.steps[idx10].code, '12');

  const migrated = mergeWithDefaultContent({
    uiTexts: {
      ...defaults.uiTexts,
      step01HeaderLabel: 'Étape 01 · Présentation des cercles',
      step02HeaderLabel: 'Étape 02 · Telegram',
      step08HeaderLabel: 'Étape 08 · Formation Inspyr',
      step09HeaderLabel: 'Étape 09 · Zoom',
      step10HeaderLabel: 'Étape 10 · Visio manager',
      step11HeaderLabel: 'Étape 11 · Suite formation',
      step12HeaderLabel: 'Étape 12 · Lives Facebook',
      step12TrueEssenceButton: 'Live True Essence',
      step12InspyrButton: 'Live Inspyr',
      step13HeaderLabel: 'Étape 13 · Application Bloom',
      step14HeaderLabel: 'Étape 14 · Plateforme de Formation',
      telegramModalEyebrow: 'Étape 02 · Tutoriel Telegram',
    },
    steps: [
      { ...defaults.steps[1], id: 1, code: '01' },
      { ...defaults.steps[2], id: 2, code: '02' },
      {
        ...defaults.steps[3],
        id: 3,
        code: '03',
        templateText: 'Ancien texte à copier',
        extendedExplanation:
          'Intro. Utilisez le modèle de message ci-dessous pour vous présenter chaleureusement auprès de votre référent.',
      },
      { ...defaults.steps[idx10], id: 10, code: '10' },
      { ...defaults.steps[idx11], id: 11, code: '11' },
      {
        ...defaults.steps[12],
        id: 12,
        code: '12',
        title: 'Lives équipe sur Facebook',
      },
      {
        ...defaults.steps[13],
        id: 13,
        code: '13',
        description:
          'Bloom est l’application interactive de diagnostic olfactif dédiée à l’univers Chogan & Olfazeta. Suite.',
      },
      {
        ...defaults.steps[14],
        id: 14,
        code: '14',
        description: 'Work In Progress ;) — Votre future plateforme est en cours.',
        extendedExplanation: 'Voir les modules de l’étape 08.',
      },
    ],
  });

  assert.equal(migrated.uiTexts.headerInstallButton, 'Installer App');
  assert.equal(migrated.uiTexts.step01HeaderLabel, 'Étape 02 · Présentation des cercles');
  assert.equal(migrated.uiTexts.step02HeaderLabel, 'Étape 03 · Telegram');
  assert.equal(migrated.uiTexts.step08HeaderLabel, 'Étape 09 · Formation Inspyr');
  assert.equal(migrated.uiTexts.step09HeaderLabel, 'Étape 10 · Zoom');
  assert.equal(migrated.uiTexts.step11HeaderLabel, 'Étape 11 · Suite formation');
  assert.equal(migrated.uiTexts.step10HeaderLabel, 'Étape 12 · Visio manager');
  assert.equal(migrated.uiTexts.step12HeaderLabel, 'Étape 13 · Liens Facebook');
  assert.equal(migrated.uiTexts.step12TrueEssenceButton, 'Liens FB True Essence');
  assert.equal(migrated.uiTexts.step12InspyrButton, 'Lien FB Inspyr');
  assert.equal(migrated.uiTexts.step13HeaderLabel, 'Étape 14 · Application Bloom');
  assert.equal(migrated.uiTexts.step14HeaderLabel, 'Étape 15 · Plateforme de Formation');
  assert.equal(migrated.uiTexts.telegramModalEyebrow, 'Étape 03 · Tutoriel Telegram');
  assert.equal(migrated.steps.find((s) => s.id === 15)?.code, '01');
  assert.equal(migrated.steps.find((s) => s.id === 1)?.code, '02');
  assert.equal(migrated.steps.find((s) => s.id === 2)?.code, '03');
  assert.equal(migrated.steps.find((s) => s.id === 3)?.code, '04');
  assert.equal(migrated.steps.find((s) => s.id === 3)?.templateText, undefined);
  assert.doesNotMatch(
    migrated.steps.find((s) => s.id === 3)?.extendedExplanation ?? '',
    /modèle de message ci-dessous/i
  );
  assert.equal(migrated.steps.find((s) => s.id === 11)?.code, '11');
  assert.equal(migrated.steps.find((s) => s.id === 10)?.code, '12');
  assert.equal(migrated.steps.find((s) => s.id === 14)?.code, '15');
  assert.equal(
    migrated.steps.find((s) => s.id === 14)?.description,
    'Votre future plateforme est en cours.'
  );
  assert.doesNotMatch(
    defaults.steps.find((s) => s.id === 14)?.description ?? '',
    /^Work In Progress/i
  );
  assert.match(migrated.steps.find((s) => s.id === 14)?.extendedExplanation ?? '', /étape 09/i);
  assert.equal(migrated.steps.find((s) => s.id === 12)?.title, 'Liens Équipe sur Facebook');
  assert.match(
    migrated.steps.find((s) => s.id === 13)?.description ?? '',
    /exclusivité pour notre équipe Les F\.A\.B\./i
  );
  assert.equal(resolveStepActionUrl(migrated, 13), 'https://olfactif-kiosque.ai.studio/');
  assert.match(migrated.steps.find((s) => s.id === 14)?.subtitle ?? '', /Work In Progress/i);
});
