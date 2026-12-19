import { MARIA_COPY } from '../i18n/mariaTranslations';
import type { LanguageCode } from '../i18n/translations';
import type { ServiceItem } from '../types';
import {
  MAX_CLIENT_NAME_LENGTH,
  sanitizeFileName,
  sanitizePlainText,
} from './mariaSecurity';

export interface MariaCatalogProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
}

export interface MariaSummaryTotals {
  selectedServices: ServiceItem[];
  selectedProducts: Array<{ product: MariaCatalogProduct; quantity: number; subtotal: number }>;
  serviceTotal: number;
  productTotal: number;
  grandTotal: number;
}

export interface MariaSummaryInput {
  language: LanguageCode;
  clientName: string;
  selectedServices: ServiceItem[];
  selectedProducts: Array<{ product: MariaCatalogProduct; quantity: number; subtotal: number }>;
  selectedUnit?: string;
  selectedDay: string;
  selectedTime: string;
  teaAdapted: boolean;
  notes?: string;
  attachmentNames?: string[];
  grandTotal: number;
}

export type MariaIntent =
  | 'schedule'
  | 'products'
  | 'tea'
  | 'franchise'
  | 'hours'
  | 'unknown';

const NAME_PREFIX_REGEX =
  /^(?:ol[áa][,!\s]*)?(?:tudo bem[?,!\s]*)?(?:meu nome [ée]|me chamo|eu sou o|eu sou a|eu sou|sou o|sou a|sou|mi nombre es|me llamo|soy|my name is|i am|i'm|call me|je m'appelle|mon nom est|je suis)\s+/i;

export function extractClientName(rawInput: string): string {
  const safe = sanitizePlainText(rawInput, MAX_CLIENT_NAME_LENGTH);
  const trimmed = safe.replace(/[.!?]+$/g, '');
  if (!trimmed) return '';
  const stripped = trimmed.replace(NAME_PREFIX_REGEX, '').trim();
  const base = stripped || trimmed;
  // Capitalize first letter while preserving user's remaining casing
  return base.charAt(0).toUpperCase() + base.slice(1);
}

export function detectMariaIntent(text: string): MariaIntent {
  const lower = text.toLowerCase();

  if (
    /franquia|franchise|franquead|investir|invertir|invest/.test(lower)
  ) {
    return 'franchise';
  }
  if (
    /tea|tsa|asd|autis|neuro|sensori|inclus/.test(lower)
  ) {
    return 'tea';
  }
  if (
    /produto|producto|product|produit|pomada|pomade|óleo|oleo|aceite|oil|huile|balm|shampoo|champú|kit|coffret|elixir|comprar|buy|acheter|box|clube|club|assinatura|suscripci|subscription|abonnement/.test(
      lower
    )
  ) {
    return 'products';
  }
  if (
    /agend|marcar|reserv|book|horario|horário|hora|corte|barba|haircut|beard|coupe|combo|visag|servi[cç]o|servicio|service|preco|preço|precio|price|prix|quanto|custa/.test(
      lower
    )
  ) {
    return 'schedule';
  }
  if (
    /onde|fica|endere[cç]o|direcci[oó]n|address|adresse|abre|fecha|open|hours|horaire|funcionamento|local/.test(
      lower
    )
  ) {
    return 'hours';
  }
  return 'unknown';
}

export function calculateMariaTotals(
  selectedServiceIds: string[],
  productQuantities: Record<string, number>,
  services: ServiceItem[],
  products: MariaCatalogProduct[]
): MariaSummaryTotals {
  const selectedServices = services.filter((s) =>
    selectedServiceIds.includes(s.id)
  );
  const serviceTotal = selectedServices.reduce((sum, s) => sum + s.price, 0);

  const selectedProducts: Array<{
    product: MariaCatalogProduct;
    quantity: number;
    subtotal: number;
  }> = [];

  for (const product of products) {
    const qty = productQuantities[product.id] ?? 0;
    if (qty > 0) {
      selectedProducts.push({
        product,
        quantity: qty,
        subtotal: product.price * qty,
      });
    }
  }

  const productTotal = selectedProducts.reduce(
    (sum, item) => sum + item.subtotal,
    0
  );

  return {
    selectedServices,
    selectedProducts,
    serviceTotal,
    productTotal,
    grandTotal: serviceTotal + productTotal,
  };
}

export function formatCurrencyBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function formatWhatsAppSummaryMessage(input: MariaSummaryInput): string {
  const copy = MARIA_COPY[input.language];
  const lines: string[] = [copy.whatsappHeader, ''];
  const safeClientName = sanitizePlainText(
    input.clientName,
    MAX_CLIENT_NAME_LENGTH
  );

  lines.push(`👤 *${copy.summaryClientLabel}:* ${safeClientName}`);

  if (input.selectedServices.length > 0) {
    lines.push('');
    lines.push(`✂️ *${copy.summaryServicesLabel}:*`);
    for (const s of input.selectedServices) {
      lines.push(`  • ${s.name} (${s.duration}) — ${formatCurrencyBRL(s.price)}`);
    }
  }

  if (input.selectedUnit) {
    lines.push(`📍 *${copy.summaryUnitLabel}:* ${input.selectedUnit}`);
  }
  if (input.selectedDay) {
    lines.push(`📅 *${copy.summaryDayLabel}:* ${input.selectedDay}`);
  }
  if (input.selectedTime) {
    lines.push(`⏰ *${copy.summaryTimeLabel}:* ${input.selectedTime}`);
  }
  if (input.teaAdapted) {
    lines.push(`🧩 *${copy.summaryTeaLabel}:* ${copy.summaryTeaValue}`);
  }

  if (input.selectedProducts.length > 0) {
    lines.push('');
    lines.push(`🧴 *${copy.summaryProductsLabel}:*`);
    for (const item of input.selectedProducts) {
      lines.push(
        `  • ${item.quantity}x ${item.product.name} — ${formatCurrencyBRL(item.subtotal)}`
      );
    }
  }

  if (input.notes && input.notes.trim()) {
    const safeNotes = sanitizePlainText(input.notes);
    if (safeNotes) {
      lines.push('');
      lines.push(`📝 *${copy.summaryNotesLabel}:* ${safeNotes}`);
    }
  }

  if (input.attachmentNames && input.attachmentNames.length > 0) {
    const safeNames = input.attachmentNames.map((n) => sanitizeFileName(n));
    lines.push('');
    lines.push(
      `📎 *${copy.summaryAttachmentsLabel}:* ${safeNames.join(', ')} (${copy.summaryAttachmentsHint})`
    );
  }

  lines.push('');
  lines.push(`💰 *${copy.summaryTotalLabel}:* ${formatCurrencyBRL(input.grandTotal)}`);
  lines.push('');
  lines.push(`✅ ${copy.whatsappFooter}`);

  return lines.join('\n');
}

export interface MinimalVoice {
  name: string;
  lang: string;
  localService?: boolean;
  default?: boolean;
}

const FEMALE_VOICE_HINTS: Record<LanguageCode, string[]> = {
  pt: [
    'francisca',
    'thalita',
    'fernanda',
    'luciana',
    'maria',
    'vitória',
    'vitoria',
    'raquel',
    'camila',
    'beatriz',
    'heloisa',
    'leticia',
    'google português do brasil',
    'google portugues do brasil',
    'female',
    'feminina',
    'woman',
  ],
  es: [
    'paulina',
    'monica',
    'mónica',
    'helena',
    'elvira',
    'dalia',
    'paloma',
    'sabina',
    'sofia',
    'lucia',
    'google español',
    'female',
    'mujer',
  ],
  en: [
    'ava',
    'aria',
    'jenny',
    'samantha',
    'allison',
    'susan',
    'victoria',
    'emma',
    'sonia',
    'karen',
    'google us english',
    'female',
    'woman',
  ],
  fr: [
    'amélie',
    'amelie',
    'denise',
    'audrey',
    'celine',
    'céline',
    'julie',
    'charlotte',
    'hortense',
    'lea',
    'léa',
    'google français',
    'female',
    'femme',
  ],
};

const MALE_VOICE_PENALTY = [
  'daniel',
  'ricardo',
  'felipe',
  'antonio',
  'antónio',
  'fabio',
  'fábio',
  'jorge',
  'diego',
  'carlos',
  'alvaro',
  'álvaro',
  'alex',
  'david',
  'mark',
  'thomas',
  'nicolas',
  'henri',
  'paul',
  'male',
];

export function selectPreferredVoice<T extends MinimalVoice>(
  voices: T[],
  language: LanguageCode
): T | null {
  if (voices.length === 0) return null;

  const targetFull = MARIA_COPY[language].speechLang.toLowerCase();
  const targetPrefix = targetFull.split('-')[0];
  const femaleHints = FEMALE_VOICE_HINTS[language];

  let bestVoice: T | null = null;
  let bestScore = -Infinity;

  for (const voice of voices) {
    const vLang = (voice.lang || '').toLowerCase().replace('_', '-');
    const vName = (voice.name || '').toLowerCase();

    if (!vLang.startsWith(targetPrefix)) continue;

    let score = 0;
    if (vLang === targetFull) score += 40;
    else score += 20;

    if (/natural|neural|wavenet|enhanced|premium/.test(vName)) score += 35;
    if (vName.includes('google')) score += 20;
    if (vName.includes('microsoft')) score += 15;
    if (!voice.localService) score += 5;

    if (femaleHints.some((hint) => vName.includes(hint))) {
      score += 45;
    }
    if (
      MALE_VOICE_PENALTY.some((hint) => new RegExp(`\\b${hint}\\b`).test(vName))
    ) {
      score -= 35;
    }

    if (score > bestScore) {
      bestScore = score;
      bestVoice = voice;
    }
  }

  return bestVoice;
}

export function isSundayDayOption(day: string): boolean {
  return /domingo|sunday|dimanche/i.test(day);
}

export function formatReadableDate(isoDate: string, locale: string): string {
  if (!isoDate) return '';
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return isoDate;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return date.toLocaleDateString(locale, {
    weekday: 'long',
    day: '2-digit',
    month: '2-digit',
  });
}

export const MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024; // 10 MB

export type AttachmentValidationResult =
  | { ok: true; kind: 'image' | 'pdf' }
  | { ok: false; reason: 'unsupported' | 'too_large' };

const IMAGE_EXT_REGEX = /\.(png|jpe?g|webp|gif|bmp)$/i;
const PDF_EXT_REGEX = /\.pdf$/i;

export function classifyChatAttachment(file: {
  name: string;
  type: string;
  size: number;
}): AttachmentValidationResult {
  if (file.size > MAX_ATTACHMENT_BYTES) {
    return { ok: false, reason: 'too_large' };
  }
  const mime = (file.type || '').toLowerCase();
  const name = file.name || '';
  if (mime === 'application/pdf' || PDF_EXT_REGEX.test(name)) {
    return { ok: true, kind: 'pdf' };
  }
  if (mime.startsWith('image/') || IMAGE_EXT_REGEX.test(name)) {
    return { ok: true, kind: 'image' };
  }
  return { ok: false, reason: 'unsupported' };
}

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}
