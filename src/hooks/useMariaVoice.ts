import { useCallback, useEffect, useRef, useState } from 'react';
import { MARIA_COPY } from '../i18n/mariaTranslations';
import type { LanguageCode } from '../i18n/translations';

interface UseMariaVoiceReturn {
  isSupported: boolean;
  isVoiceEnabled: boolean;
  isSpeaking: boolean;
  isLoadingAudio: boolean;
  activeMessageId: string | null;
  audioError: string | null;
  toggleVoice: () => void;
  speak: (text: string, messageId?: string, force?: boolean) => void;
  stop: () => void;
}

function cleanTextForSpeech(text: string): string {
  return text
    .replace(/[•*#_~`]/g, '')
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
    .replace(/\bR\$\s*(\d+),(\d{2})\b/g, '$1 reais e $2 centavos')
    .replace(/\s+/g, ' ')
    .trim();
}

export function useMariaVoice(language: LanguageCode): UseMariaVoiceReturn {
  const isSupported =
    typeof window !== 'undefined' && typeof window.Audio !== 'undefined';

  const [isVoiceEnabled, setIsVoiceEnabled] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [activeMessageId, setActiveMessageId] = useState<string | null>(null);
  const [audioError, setAudioError] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const requestSeqRef = useRef(0);
  const cacheRef = useRef<Map<string, string>>(new Map());
  const languageRef = useRef<LanguageCode>(language);
  const enabledRef = useRef<boolean>(isVoiceEnabled);

  useEffect(() => {
    languageRef.current = language;
  }, [language]);

  useEffect(() => {
    enabledRef.current = isVoiceEnabled;
  }, [isVoiceEnabled]);

  const stop = useCallback(() => {
    requestSeqRef.current += 1;
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    if (audioRef.current) {
      try {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      } catch {
        // Ignore pause errors
      }
      audioRef.current.onplay = null;
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current = null;
    }
    setIsSpeaking(false);
    setIsLoadingAudio(false);
    setActiveMessageId(null);
  }, []);

  useEffect(() => {
    // Stop any previous-language audio immediately on language switch
    stop();
    setAudioError(null);
  }, [language, stop]);

  useEffect(() => {
    const cache = cacheRef.current;
    return () => {
      stop();
      cache.forEach((url) => URL.revokeObjectURL(url));
      cache.clear();
    };
  }, [stop]);

  const playObjectUrl = useCallback(
    (objectUrl: string, messageId: string | undefined, seq: number) => {
      if (requestSeqRef.current !== seq) return;

      const audio = new Audio(objectUrl);
      audio.preload = 'auto';
      audioRef.current = audio;

      audio.onplay = () => {
        if (requestSeqRef.current !== seq) return;
        setIsLoadingAudio(false);
        setIsSpeaking(true);
        setAudioError(null);
        setActiveMessageId(messageId ?? null);
      };

      audio.onended = () => {
        if (requestSeqRef.current !== seq) return;
        setIsSpeaking(false);
        setIsLoadingAudio(false);
        setActiveMessageId(null);
        audioRef.current = null;
      };

      audio.onerror = () => {
        if (requestSeqRef.current !== seq) return;
        setIsSpeaking(false);
        setIsLoadingAudio(false);
        setActiveMessageId(null);
        setAudioError(MARIA_COPY[languageRef.current].audioErrorLabel);
        audioRef.current = null;
      };

      audio.play().catch((playErr: unknown) => {
        if (requestSeqRef.current !== seq) return;
        setIsSpeaking(false);
        setIsLoadingAudio(false);
        setActiveMessageId(null);
        audioRef.current = null;
        const isNotAllowed =
          playErr instanceof DOMException && playErr.name === 'NotAllowedError';
        if (isNotAllowed) {
          setAudioError(MARIA_COPY[languageRef.current].audioTapToPlayHint);
        } else {
          setAudioError(MARIA_COPY[languageRef.current].audioErrorLabel);
        }
      });
    },
    []
  );

  const speak = useCallback(
    (text: string, messageId?: string, force = false) => {
      if (!isSupported) return;
      if (!force && !enabledRef.current) return;

      const cleaned = cleanTextForSpeech(text);
      if (!cleaned) return;

      stop();
      const seq = requestSeqRef.current;
      const lang = languageRef.current;
      const cacheKey = `${lang}:${cleaned}`;

      setAudioError(null);
      setActiveMessageId(messageId ?? null);

      const cachedUrl = cacheRef.current.get(cacheKey);
      if (cachedUrl) {
        playObjectUrl(cachedUrl, messageId, seq);
        return;
      }

      setIsLoadingAudio(true);
      const controller = new AbortController();
      abortRef.current = controller;

      fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: cleaned, language: lang }),
        signal: controller.signal,
      })
        .then(async (res) => {
          if (!res.ok) {
            let serverMsg = '';
            try {
              const body = (await res.json()) as { error?: string };
              serverMsg = body?.error ?? '';
            } catch {
              serverMsg = '';
            }
            throw new Error(serverMsg || `HTTP ${res.status}`);
          }
          return res.blob();
        })
        .then((blob) => {
          if (requestSeqRef.current !== seq) return;
          abortRef.current = null;
          if (!blob || blob.size === 0) {
            throw new Error('Empty audio blob');
          }
          const wavBlob =
            blob.type && blob.type.startsWith('audio/')
              ? blob
              : new Blob([blob], { type: 'audio/wav' });
          const objectUrl = URL.createObjectURL(wavBlob);
          cacheRef.current.set(cacheKey, objectUrl);
          playObjectUrl(objectUrl, messageId, seq);
        })
        .catch((err: unknown) => {
          if (controller.signal.aborted || requestSeqRef.current !== seq) {
            return;
          }
          abortRef.current = null;
          setIsLoadingAudio(false);
          setIsSpeaking(false);
          setActiveMessageId(null);
          const fallback = MARIA_COPY[lang].audioErrorLabel;
          setAudioError(
            err instanceof Error && err.message && !err.message.startsWith('HTTP ')
              ? err.message
              : fallback
          );
        });
    },
    [isSupported, playObjectUrl, stop]
  );

  const toggleVoice = useCallback(() => {
    setIsVoiceEnabled((prev) => {
      const next = !prev;
      if (!next) {
        stop();
        setAudioError(null);
      }
      return next;
    });
  }, [stop]);

  return {
    isSupported,
    isVoiceEnabled,
    isSpeaking,
    isLoadingAudio,
    activeMessageId,
    audioError,
    toggleVoice,
    speak,
    stop,
  };
}
