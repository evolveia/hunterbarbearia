import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BRAND_DESCRIPTION_PT,
  LANGUAGE_OPTIONS,
  TRANSLATIONS,
} from './translations';

test('supports exact 4 required languages (Brazil PT, Spain ES, USA EN, France FR)', () => {
  assert.deepEqual(
    LANGUAGE_OPTIONS.map((o) => o.code),
    ['pt', 'es', 'en', 'fr']
  );
});

test('Portuguese brand name and description match exact user brief', () => {
  assert.equal(TRANSLATIONS.pt.brandName, 'Hunter - Barbearia Premium');
  assert.equal(
    TRANSLATIONS.pt.brandDescription,
    'Barbearia Premium com atendimento inteligente, inclusão neurodivergente (TEA), franquia, diagnóstico capilar por IA, clube de assinatura de produtos Hunter.'
  );
  assert.equal(TRANSLATIONS.pt.hero.slides[0].description, BRAND_DESCRIPTION_PT);
});

test('all languages have matching slide count and no Number One / Embaixador remnants', () => {
  for (const { code } of LANGUAGE_OPTIONS) {
    const dict = TRANSLATIONS[code];
    assert.equal(dict.hero.slides.length, 4, `${code} must have 4 hero slides`);
    const serialized = JSON.stringify(dict);
    assert.equal(
      /number one|embaixador/i.test(serialized),
      false,
      `${code} must not contain old brand names`
    );
  }
});

test('all languages have identical top-level section keys', () => {
  const ptKeys = Object.keys(TRANSLATIONS.pt).sort();
  for (const { code } of LANGUAGE_OPTIONS) {
    assert.deepEqual(Object.keys(TRANSLATIONS[code]).sort(), ptKeys);
  }
});
