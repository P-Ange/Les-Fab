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
  assert.equal(merged.images.logoInk, '/assets/aistudio/logo_les_fab_ink.png');
  assert.equal(merged.images.ecosystemPhoto, 'https://example.com/trio.webp');
  assert.equal(merged.steps.length, 11);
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
