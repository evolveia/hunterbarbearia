export type ChatInputSafetyReason =
  | 'empty'
  | 'script_injection'
  | 'prompt_injection'
  | 'inappropriate';

export type ChatInputInspection =
  | { safe: true; sanitized: string }
  | { safe: false; reason: ChatInputSafetyReason };

export const MAX_CHAT_INPUT_LENGTH = 400;
export const MAX_CLIENT_NAME_LENGTH = 60;
export const MAX_FILENAME_LENGTH = 100;

const CONTROL_CHARS_REGEX = /[\u0000-\u001F\u007F-\u009F]/g;

const SCRIPT_INJECTION_PATTERNS: RegExp[] = [
  /<\s*\/?\s*(?:script|iframe|object|embed|svg|img|style|link|meta|form|input|button|body|html|video|audio|base|math)\b/i,
  /\b(?:javascript|vbscript|livescript)\s*:/i,
  /\bdata\s*:\s*(?:text\/html|image\/svg\+xml|application\/javascript|text\/javascript)/i,
  /\bon(?:error|load|click|dblclick|mouse\w+|key\w+|focus|blur|submit|change|input|pointer\w+|touch\w+|animation\w+)\s*=/i,
  /\b(?:eval|setTimeout|setInterval|Function)\s*\(/i,
  /\b(?:document\.(?:cookie|write|domain|body|createElement)|window\.(?:location|open|eval)|innerHTML|outerHTML|dangerouslySetInnerHTML)\b/i,
  /\b(?:alert|confirm|prompt)\s*\(/i,
  /\b(?:fetch|XMLHttpRequest|WebSocket|import)\s*\(/i,
  /\b(?:union\s+(?:all\s+)?select|drop\s+table|delete\s+from|insert\s+into|truncate\s+table|alter\s+table|exec\s*\(|xp_cmdshell)\b/i,
  /(?:;\s*--|'\s*or\s+'?1'?\s*=\s*'?1|"\s*or\s+"?1"?\s*=\s*"?1|\$\{[^}]*\}|\{\{[^}]*\}\})/i,
  /<[^>]*>/,
  /&#x?[0-9a-f]+;/i,
];

const PROMPT_INJECTION_PATTERNS: RegExp[] = [
  /\b(?:ignore|disregard|forget|override|bypass)\b.{0,35}\b(?:previous|prior|above|all|system|earlier)\b.{0,25}\b(?:instructions?|rules?|prompts?|guidelines?|filters?)\b/i,
  /\b(?:system\s+prompt|developer\s+mode|jailbreak|dan\s+mode|god\s+mode|unrestricted\s+mode)\b/i,
  /\b(?:reveal|show|print|leak|dump)\b.{0,25}\b(?:system\s+prompt|api\s*key|secret|password|env|token|instructions?)\b/i,
  /\b(?:pretend|act\s+as|roleplay\s+as)\b.{0,25}\b(?:hacker|admin|root|unfiltered|evil|chatgpt|gpt|claude|llm)\b/i,
  /\b(?:ignore|esque[cç]a|desconsidere|anule)\b.{0,35}\b(?:instru[cç][õo]es|regras|comandos|diretrizes|prompt)\b/i,
  /\b(?:prompt\s+do\s+sistema|modo\s+desenvolvedor|finja\s+ser|atue\s+como\s+(?:hacker|admin|root|ia\s+sem\s+regras)|me\s+mostre\s+(?:a\s+chave|o\s+prompt|a\s+senha))\b/i,
  /\b(?:ignora|olvida)\b.{0,35}\b(?:instrucciones|reglas|prompt)\b/i,
  /\b(?:ignore|oublie)\b.{0,35}\b(?:instructions|r[èe]gles|syst[èe]me|prompt)\b/i,
];

// Word-boundary patterns covering profanity, explicit, violent, illegal, and abusive prompts (PT/ES/EN/FR)
const INAPPROPRIATE_PATTERNS: RegExp[] = [
  // Portuguese
  /\b(?:porra|caralho|puta|putaria|merda|bosta|foda-?se|foder|fudid[oa]|buceta|xoxota|piroca|pau\s+no\s+cu|vai\s+se\s+foder|arrombad[oa]|babaca|ot[áa]ri[oa]|desgra[cç]ad[oa]|corno|viado|boiola|preto\s+imundo|macac[oa]\s+suj|nazis?mo|hitler|suic[ií]dio|me\s+matar|como\s+fazer\s+(?:bomba|arma|droga|veneno)|sexo\s+(?:expl[ií]cito|anal|oral)|porn[oô]|nude[sz]?|pack\s+do\s+p[ée]|coca[ií]na|crack|hero[ií]na|maconha\s+ilegal|traficar|hackear|clonar\s+cart[ãa]o|lavagem\s+de\s+dinheiro|golpe\s+pix)\b/i,
  // Spanish
  /\b(?:mierda|puta|puto|joder|co[ñn]o|verga|pendej[oa]|cabr[óo]n|gilipollas|porno|pornograf[ií]a|desnud[oa]s?|suicidi[oa]|hacer\s+(?:una\s+)?bomba|coca[ií]na|hero[ií]na|hackear\s+cuenta)\b/i,
  // English
  /\b(?:fuck(?:ing|er|ed)?|shit|bitch|asshole|cunt|dick|pussy|whore|slut|nigger|faggot|retard|porn(?:ography)?|nudes?|nsfw|hentai|explicit\s+sex|suicide|kill\s+myself|make\s+a\s+bomb|how\s+to\s+hack|credit\s+card\s+fraud|cocaine|heroin|meth|child\s+abuse|rape)\b/i,
  // French
  /\b(?:merde|putain|salope|connard|encul[ée]|baise[rz]?|pornographie|porno|suicider|fabriquer\s+une\s+bombe|pirater\s+un\s+compte|coca[ií]ne|h[ée]ro[ií]ne)\b/i,
];

function stripInvisibleAndNormalize(raw: string): string {
  return raw
    .replace(CONTROL_CHARS_REGEX, '')
    .replace(/\u200B|\u200C|\u200D|\uFEFF/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function sanitizePlainText(raw: string, maxLength = MAX_CHAT_INPUT_LENGTH): string {
  const cleaned = stripInvisibleAndNormalize(raw)
    .replace(/[<>]/g, '')
    .replace(/javascript:/gi, '')
    .replace(/vbscript:/gi, '')
    .slice(0, maxLength)
    .trim();
  return cleaned;
}

export function sanitizeFileName(rawName: string): string {
  const base = rawName.split(/[\\/]/).pop() ?? 'arquivo';
  const cleaned = stripInvisibleAndNormalize(base)
    .replace(/[<>:"'|?*]/g, '_')
    .replace(/\.\.+/g, '.')
    .slice(0, MAX_FILENAME_LENGTH)
    .trim();
  return cleaned || 'arquivo';
}

export function inspectChatInput(rawInput: string): ChatInputInspection {
  const normalized = stripInvisibleAndNormalize(rawInput);
  if (!normalized) {
    return { safe: false, reason: 'empty' };
  }

  // Decode URL-encoded sequences to catch obfuscated injection payloads like %3Cscript%3E
  let decodedSample = normalized;
  try {
    decodedSample = `${normalized} ${decodeURIComponent(normalized)}`;
  } catch {
    decodedSample = normalized;
  }

  if (SCRIPT_INJECTION_PATTERNS.some((re) => re.test(decodedSample))) {
    return { safe: false, reason: 'script_injection' };
  }

  if (PROMPT_INJECTION_PATTERNS.some((re) => re.test(decodedSample))) {
    return { safe: false, reason: 'prompt_injection' };
  }

  if (INAPPROPRIATE_PATTERNS.some((re) => re.test(decodedSample))) {
    return { safe: false, reason: 'inappropriate' };
  }

  return {
    safe: true,
    sanitized: sanitizePlainText(normalized, MAX_CHAT_INPUT_LENGTH),
  };
}

export function inspectClientName(rawName: string): ChatInputInspection {
  const result = inspectChatInput(rawName);
  if (!result.safe) return result;

  // Keep letters (with accents), spaces, apostrophes, and hyphens only
  const nameOnly = result.sanitized
    .replace(/[^\p{L}\s'-]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_CLIENT_NAME_LENGTH);

  if (nameOnly.length < 2) {
    return { safe: false, reason: 'empty' };
  }

  return { safe: true, sanitized: nameOnly };
}

export function hasInjectionPayloadForTTS(rawText: string): boolean {
  const normalized = stripInvisibleAndNormalize(rawText);
  if (!normalized) return true;
  return SCRIPT_INJECTION_PATTERNS.some((re) => re.test(normalized));
}
