import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import { hasInjectionPayloadForTTS } from './src/utils/mariaSecurity.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Audio TTS requires v1beta (@google/genai >= 3.0.0 defaults to v1 where TTS returns 404).
export const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

type SupportedLang = 'pt' | 'es' | 'en' | 'fr';

const SPEECH_CONFIG_BY_LANG: Record<
  SupportedLang,
  { language: string; style: string }
> = {
  pt: {
    language: 'pt-BR',
    style:
      'Voz feminina humana brasileira natural, gentil, acolhedora, clara e sorridente, como uma concierge de barbearia premium conversando com calma e simpatia.',
  },
  es: {
    language: 'es-ES',
    style:
      'Voz femenina humana natural, amable, cálida, clara y acogedora, como una concierge de barbería premium hablando con serenidad.',
  },
  en: {
    language: 'en-US',
    style:
      'Natural warm, gentle, clear, friendly human female concierge voice at a calm, welcoming conversational pace.',
  },
  fr: {
    language: 'fr-FR',
    style:
      'Voix féminine humaine naturelle, douce, chaleureuse, claire et accueillante, comme une concierge de barbier haut de gamme parlant calmement.',
  },
};

const MAX_TEXT_LENGTH = 900;
const MAX_CACHE_ENTRIES = 100;
const ttsCache = new Map<string, Buffer>();

function sanitizeSpeechText(raw: string): string {
  return raw
    .replace(/[\u0000-\u001F\u007F-\u009F]/g, '')
    .replace(/<[^>]*>/g, '')
    .replace(/[<>•*#_~`]/g, '')
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
    .replace(/\bR\$\s*(\d+),(\d{2})\b/g, '$1 reais e $2 centavos')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_TEXT_LENGTH);
}

function getCachedAudio(key: string): Buffer | undefined {
  const hit = ttsCache.get(key);
  if (!hit) return undefined;
  // Refresh insertion order for simple LRU behavior
  ttsCache.delete(key);
  ttsCache.set(key, hit);
  return hit;
}

function setCachedAudio(key: string, audio: Buffer): void {
  if (ttsCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = ttsCache.keys().next().value;
    if (oldestKey) ttsCache.delete(oldestKey);
  }
  ttsCache.set(key, audio);
}

function extractApiError(err: unknown): { status: number; message: string } {
  if (err && typeof err === 'object') {
    const maybe = err as { status?: number; message?: string; code?: number };
    const status =
      typeof maybe.status === 'number' && maybe.status >= 400 && maybe.status < 600
        ? maybe.status
        : typeof maybe.code === 'number' && maybe.code >= 400 && maybe.code < 600
          ? maybe.code
          : 502;
    const message =
      typeof maybe.message === 'string' && maybe.message.trim()
        ? maybe.message.trim()
        : 'Não foi possível gerar o áudio da MarIA no momento.';
    return { status, message };
  }
  return {
    status: 502,
    message: 'Não foi possível gerar o áudio da MarIA no momento.',
  };
}

async function createApp() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.post('/api/tts', async (req: Request, res: Response) => {
    const rawText = typeof req.body?.text === 'string' ? req.body.text : '';
    const rawLang = typeof req.body?.language === 'string' ? req.body.language : 'pt';
    const language: SupportedLang =
      rawLang === 'pt' || rawLang === 'es' || rawLang === 'en' || rawLang === 'fr'
        ? rawLang
        : 'pt';

    if (hasInjectionPayloadForTTS(rawText)) {
      res.status(400).json({ error: 'Conteúdo não permitido para síntese de voz.' });
      return;
    }

    const cleanedText = sanitizeSpeechText(rawText);
    if (!cleanedText) {
      res.status(400).json({ error: 'Texto vazio para síntese de voz.' });
      return;
    }

    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'Serviço de voz neural temporariamente indisponível.',
      });
      return;
    }

    const cacheKey = `${language}:${cleanedText}`;
    const cached = getCachedAudio(cacheKey);
    if (cached) {
      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Cache-Control', 'private, max-age=3600');
      res.setHeader('X-TTS-Cache', 'HIT');
      res.status(200).send(cached);
      return;
    }

    try {
      const cfg = SPEECH_CONFIG_BY_LANG[language];
      const interaction = await audioAi.interactions.create({
        model: 'gemini-3.8-flash-lite-tts',
        input: [
          {
            type: 'text',
            text: cleanedText,
            annotations: [
              {
                type: 'speech_metadata',
                style: cfg.style,
              },
            ],
          },
        ],
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: [
            {
              language: cfg.language,
              voice: 'Kore',
            },
          ],
        },
        store: false,
      });

      const audioData = interaction.output_audio?.data;
      if (!audioData) {
        res.status(502).json({
          error: 'Resposta de áudio vazia do serviço de voz.',
        });
        return;
      }

      // Unary default from Gemini 3.8 TTS is already a complete WAV file (RIFF header, 24kHz mono 16-bit).
      const wavBuffer = Buffer.from(audioData, 'base64');
      setCachedAudio(cacheKey, wavBuffer);

      res.setHeader('Content-Type', interaction.output_audio?.mime_type || 'audio/wav');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Cache-Control', 'private, max-age=3600');
      res.setHeader('X-TTS-Cache', 'MISS');
      res.status(200).send(wavBuffer);
    } catch (err) {
      const { status, message } = extractApiError(err);
      console.error('[api/tts] TTS generation failed:', status, message);
      res.status(status).json({ error: message });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.use((req, res, next) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      const indexHtml = path.join(distPath, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Hunter - Barbearia Premium server listening on http://localhost:${port}`);
  });
}

createApp().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
