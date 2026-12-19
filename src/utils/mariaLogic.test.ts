import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MAX_ATTACHMENT_BYTES,
  calculateMariaTotals,
  classifyChatAttachment,
  detectMariaIntent,
  extractClientName,
  formatFileSize,
  formatWhatsAppSummaryMessage,
  isSundayDayOption,
  selectPreferredVoice,
} from './mariaLogic';
import type { ServiceItem } from '../types';

const SAMPLE_SERVICES: ServiceItem[] = [
  {
    id: 'corte',
    index: '01',
    name: 'Corte Masculino Signature',
    duration: '45 min',
    price: 45,
    image: '',
    description: 'Corte completo',
    highlights: [],
    teaReady: true,
  },
  {
    id: 'barba',
    index: '02',
    name: 'Barba Terapia',
    duration: '40 min',
    price: 40,
    image: '',
    description: 'Toalha quente',
    highlights: [],
    teaReady: true,
  },
];

const SAMPLE_PRODUCTS = [
  {
    id: 'pomada',
    name: 'Pomada Modeladora Matte Hunter',
    description: 'Efeito seco natural',
    price: 54.9,
    category: 'Produtos Hunter',
  },
];

test('extractClientName removes multilingual greeting prefixes and capitalizes', () => {
  assert.equal(extractClientName('meu nome é carlos'), 'Carlos');
  assert.equal(extractClientName('Me chamo Ana Paula!'), 'Ana Paula');
  assert.equal(extractClientName("I'm john"), 'John');
  assert.equal(extractClientName("Je m'appelle lucas."), 'Lucas');
  assert.equal(extractClientName('  pedro  '), 'Pedro');
});

test('detectMariaIntent routes schedule, products, TEA, franchise, and hours across languages', () => {
  assert.equal(detectMariaIntent('quero agendar um corte'), 'schedule');
  assert.equal(detectMariaIntent('book a beard trim'), 'schedule');
  assert.equal(detectMariaIntent('quero comprar pomada'), 'products');
  assert.equal(detectMariaIntent('Hunter products'), 'products');
  assert.equal(detectMariaIntent('atendimento TEA'), 'tea');
  assert.equal(detectMariaIntent('info sobre franquia'), 'franchise');
  assert.equal(detectMariaIntent('qual o endereço?'), 'hours');
});

test('calculateMariaTotals sums selected services and product quantities accurately', () => {
  const totals = calculateMariaTotals(
    ['corte', 'barba'],
    { pomada: 2 },
    SAMPLE_SERVICES,
    SAMPLE_PRODUCTS
  );
  assert.equal(totals.serviceTotal, 85);
  assert.ok(Math.abs(totals.productTotal - 109.8) < 0.001);
  assert.ok(Math.abs(totals.grandTotal - 194.8) < 0.001);
});

test('formatWhatsAppSummaryMessage includes icons, client, service, product, day, time, and total', () => {
  const totals = calculateMariaTotals(
    ['corte'],
    { pomada: 1 },
    SAMPLE_SERVICES,
    SAMPLE_PRODUCTS
  );
  const msg = formatWhatsAppSummaryMessage({
    language: 'pt',
    clientName: 'Carlos',
    selectedServices: totals.selectedServices,
    selectedProducts: totals.selectedProducts,
    selectedUnit: 'Shopping Metrópole Ananindeua',
    selectedDay: 'Sábado',
    selectedTime: '10:00',
    teaAdapted: true,
    notes: 'Prefere tesoura',
    attachmentNames: ['referencia.jpg', 'receita.pdf'],
    grandTotal: totals.grandTotal,
  });

  assert.match(msg, /MarIA/);
  assert.match(msg, /👤 \*Cliente:\* Carlos/);
  assert.match(msg, /✂️ \*Serviços:\*/);
  assert.match(msg, /📍 \*Unidade:\* Shopping Metrópole Ananindeua/);
  assert.match(msg, /📅 \*Dia:\* Sábado/);
  assert.match(msg, /⏰ \*Horário:\* 10:00/);
  assert.match(msg, /🧩 \*Protocolo:\*/);
  assert.match(msg, /🧴 \*Produtos Hunter:\*/);
  assert.match(msg, /📝 \*Observação \/ Correção:\* Prefere tesoura/);
  assert.match(msg, /📎 \*Anexos:\* referencia\.jpg, receita\.pdf/);
  assert.match(msg, /💰 \*Valor total estimado:\*/);
  assert.match(msg, /99,90/);
});

test('selectPreferredVoice chooses natural gentle female voice for chosen language', () => {
  const voices = [
    { name: 'Daniel', lang: 'en-GB', localService: true },
    { name: 'Microsoft Daniel Desktop - Portuguese (Brazil)', lang: 'pt-BR', localService: true },
    { name: 'Microsoft Francisca Online (Natural) - Portuguese (Brazil)', lang: 'pt-BR', localService: false },
    { name: 'Google português do Brasil', lang: 'pt-BR', localService: false },
    { name: 'Samantha', lang: 'en-US', localService: true },
  ];

  const ptVoice = selectPreferredVoice(voices, 'pt');
  assert.equal(ptVoice?.name, 'Microsoft Francisca Online (Natural) - Portuguese (Brazil)');

  const enVoice = selectPreferredVoice(voices, 'en');
  assert.equal(enVoice?.name, 'Samantha');

  assert.equal(isSundayDayOption('Domingo'), true);
  assert.equal(isSundayDayOption('Sunday'), true);
  assert.equal(isSundayDayOption('Dimanche'), true);
  assert.equal(isSundayDayOption('Sábado'), false);
});

test('classifyChatAttachment accepts images and PDFs up to 10 MB and rejects other types', () => {
  assert.deepEqual(
    classifyChatAttachment({ name: 'corte.png', type: 'image/png', size: 12000 }),
    { ok: true, kind: 'image' }
  );
  assert.deepEqual(
    classifyChatAttachment({ name: 'ficha.pdf', type: 'application/pdf', size: 50000 }),
    { ok: true, kind: 'pdf' }
  );
  assert.deepEqual(
    classifyChatAttachment({ name: 'foto.WEBP', type: '', size: 4000 }),
    { ok: true, kind: 'image' }
  );
  assert.deepEqual(
    classifyChatAttachment({ name: 'audio.mp3', type: 'audio/mpeg', size: 1000 }),
    { ok: false, reason: 'unsupported' }
  );
  assert.deepEqual(
    classifyChatAttachment({ name: 'grande.pdf', type: 'application/pdf', size: MAX_ATTACHMENT_BYTES + 1 }),
    { ok: false, reason: 'too_large' }
  );
  assert.equal(formatFileSize(512), '512 B');
  assert.equal(formatFileSize(2048), '2 KB');
  assert.equal(formatFileSize(1572864), '1.5 MB');
});
