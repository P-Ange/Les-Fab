import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildPersonalizedMessage,
  calculateProgress,
  filterQuickAccessItems,
  filterStepsByPhaseAndStatus,
  isSafeHttpUrl,
  toggleNumberInList,
  toggleStringInList,
} from './onboardingLogic';

test('toggleNumberInList adds and removes sorted IDs', () => {
  assert.deepEqual(toggleNumberInList([1, 5], 3), [1, 3, 5]);
  assert.deepEqual(toggleNumberInList([1, 3, 5], 3), [1, 5]);
});

test('toggleStringInList toggles module IDs', () => {
  assert.deepEqual(toggleStringInList(['admin'], 'produit'), ['admin', 'produit']);
  assert.deepEqual(toggleStringInList(['admin', 'produit'], 'admin'), ['produit']);
});

test('calculateProgress computes unique valid percentage accurately', () => {
  assert.deepEqual(calculateProgress([1, 2, 3, 3, 99], 12), {
    completed: 3,
    total: 12,
    percent: 25,
  });
  assert.deepEqual(calculateProgress([], 12), {
    completed: 0,
    total: 12,
    percent: 0,
  });
});

test('filterStepsByPhaseAndStatus returns matching subsets', () => {
  const sample = [
    { id: 1, phase: 'fondations' },
    { id: 2, phase: 'acces' },
    { id: 3, phase: 'acces' },
  ];
  assert.deepEqual(
    filterStepsByPhaseAndStatus(sample, [2], 'acces', 'todo').map((s) => s.id),
    [3]
  );
  assert.deepEqual(
    filterStepsByPhaseAndStatus(sample, [2], 'all', 'done').map((s) => s.id),
    [2]
  );
});

test('filterQuickAccessItems searches across title, subtitle, description and tag', () => {
  const items = [
    {
      category: 'liens' as const,
      title: 'Skin Advisor',
      subtitle: 'Diagnostic peau',
      description: 'Conseils beauté personnalisés',
      tag: 'Outil beauté',
    },
    {
      category: 'outils' as const,
      title: 'Imprimante',
      subtitle: 'Édition autonome',
      description: 'Listes des parfums',
      tag: 'Impression',
    },
  ];
  assert.equal(filterQuickAccessItems(items, 'liens', 'peau').length, 1);
  assert.equal(filterQuickAccessItems(items, 'outils', 'peau').length, 0);
  assert.equal(filterQuickAccessItems(items, 'outils', 'parfums').length, 1);
});

test('buildPersonalizedMessage inserts newcomer and sponsor names', () => {
  const template = 'Bonjour équipe avec [Nom du parrain]. Merci !';
  const result = buildPersonalizedMessage(template, 'Camille', 'Julie');
  assert.match(result, /Julie/);
  assert.match(result, /Camille/);
  assert.doesNotMatch(result, /\[Nom du parrain\]/);
});

test('isSafeHttpUrl allows only http and https protocols', () => {
  assert.equal(isSafeHttpUrl('https://inspyr.example.com'), true);
  assert.equal(isSafeHttpUrl('http://localhost:3000'), true);
  assert.equal(isSafeHttpUrl('javascript:alert(1)'), false);
  assert.equal(isSafeHttpUrl('not-a-url'), false);
  assert.equal(isSafeHttpUrl(''), false);
});
