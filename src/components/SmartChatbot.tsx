import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Calendar,
  Check,
  Clock,
  Edit3,
  ExternalLink,
  FileText,
  Loader2,
  MapPin,
  MessageCircle,
  Minus,
  Paperclip,
  Plus,
  RotateCcw,
  Send,
  ShoppingBag,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  AMBASSADOR_LINE,
  BARBERSHOP_INFO,
  LOCATIONS,
  PRODUCTS,
  SERVICES,
  buildWhatsAppUrl,
} from '../data/barbershopData';
import { useMariaVoice } from '../hooks/useMariaVoice';
import { useLanguage } from '../i18n/LanguageContext';
import { MARIA_COPY } from '../i18n/mariaTranslations';
import type { ChatAttachment, ChatMessage, ChatStep } from '../types';
import {
  calculateMariaTotals,
  classifyChatAttachment,
  detectMariaIntent,
  extractClientName,
  formatCurrencyBRL,
  formatFileSize,
  formatReadableDate,
  formatWhatsAppSummaryMessage,
  isSundayDayOption,
  type MariaCatalogProduct,
} from '../utils/mariaLogic';
import {
  MAX_CHAT_INPUT_LENGTH,
  inspectChatInput,
  inspectClientName,
  sanitizeFileName,
} from '../utils/mariaSecurity';

function getTimeGreeting(copy: (typeof MARIA_COPY)['pt']): string {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return copy.greetingMorning;
  if (hour >= 12 && hour < 18) return copy.greetingAfternoon;
  return copy.greetingEvening;
}

function getTimeString(locale: string): string {
  return new Date().toLocaleTimeString(locale, {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function getTodayIso(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  const local = new Date(now.getTime() - offset * 60 * 1000);
  return local.toISOString().slice(0, 10);
}

export const SmartChatbot: React.FC = () => {
  const { language } = useLanguage();
  const copy = MARIA_COPY[language];
  const voice = useMariaVoice(language);

  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<ChatStep>('ask_name');
  const [clientName, setClientName] = useState('');
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);
  const [selectedUnitId, setSelectedUnitId] = useState<string>(LOCATIONS[0].id);
  const [selectedDay, setSelectedDay] = useState('');
  const [customDate, setCustomDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [teaAdapted, setTeaAdapted] = useState(false);
  const [productQuantities, setProductQuantities] = useState<
    Record<string, number>
  >({});
  const [correctionNotes, setCorrectionNotes] = useState('');
  const [inlineError, setInlineError] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [pendingAttachment, setPendingAttachment] =
    useState<ChatAttachment | null>(null);
  const [attachments, setAttachments] = useState<ChatAttachment[]>([]);
  const [attachmentError, setAttachmentError] = useState('');
  const [hasSpokenInitial, setHasSpokenInitial] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const attachmentUrlsRef = useRef<string[]>([]);
  const prevLanguageRef = useRef(language);

  const catalogProducts: MariaCatalogProduct[] = useMemo(
    () => [
      ...PRODUCTS.map((p) => ({
        id: p.id,
        name: p.name,
        description: p.description,
        price: p.price,
        category: p.category,
      })),
      ...AMBASSADOR_LINE.map((k) => ({
        id: k.id,
        name: k.name,
        description: k.description,
        price: k.price,
        category: k.category,
      })),
    ],
    []
  );

  const buildInitialMessage = (locCopy: (typeof MARIA_COPY)['pt']): ChatMessage => {
    const text = locCopy.initialPrompt(getTimeGreeting(locCopy));
    return {
      id: `init-${Date.now()}`,
      sender: 'bot',
      text,
      speechText: text,
      timestamp: getTimeString(locCopy.timeLocale),
    };
  };

  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    buildInitialMessage(copy),
  ]);

  const totals = useMemo(
    () =>
      calculateMariaTotals(
        selectedServiceIds,
        productQuantities,
        SERVICES,
        catalogProducts
      ),
    [selectedServiceIds, productQuantities, catalogProducts]
  );

  const revokeAllAttachmentUrls = () => {
    for (const url of attachmentUrlsRef.current) {
      URL.revokeObjectURL(url);
    }
    attachmentUrlsRef.current = [];
  };

  useEffect(() => {
    return () => {
      revokeAllAttachmentUrls();
    };
  }, []);

  const appendBotMessage = (
    text: string,
    opts?: { speak?: boolean; speechText?: string }
  ) => {
    const id = `bot-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const message: ChatMessage = {
      id,
      sender: 'bot',
      text,
      speechText: opts?.speechText ?? text,
      timestamp: getTimeString(copy.timeLocale),
    };
    setMessages((prev) => [...prev, message]);
    if (opts?.speak !== false) {
      voice.speak(message.speechText ?? text, id);
    }
  };

  const appendUserMessage = (text: string, attachment?: ChatAttachment) => {
    setMessages((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        sender: 'user',
        text,
        attachment,
        timestamp: getTimeString(copy.timeLocale),
      },
    ]);
  };

  // Update initial greeting automatically when user switches site language before typing name
  useEffect(() => {
    if (prevLanguageRef.current === language) return;
    prevLanguageRef.current = language;
    setAttachmentError('');

    if (step === 'ask_name' && !clientName) {
      const fresh = buildInitialMessage(MARIA_COPY[language]);
      setMessages([fresh]);
      if (isOpen) {
        voice.speak(fresh.speechText ?? fresh.text, fresh.id);
      } else {
        setHasSpokenInitial(false);
      }
    }
  }, [language, step, clientName, isOpen, voice.speak]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, step, isOpen, inlineError, attachmentError, pendingAttachment]);

  // Stop outgoing voice playback when chat closes
  useEffect(() => {
    if (!isOpen) {
      voice.stop();
    }
  }, [isOpen, voice.stop]);

  const handleToggleOpen = () => {
    const nextOpen = !isOpen;
    setIsOpen(nextOpen);
    if (nextOpen && !hasSpokenInitial && messages[0]) {
      setHasSpokenInitial(true);
      // Trigger greeting speech inside the click user-gesture so browsers allow audio immediately
      voice.speak(
        messages[0].speechText ?? messages[0].text,
        messages[0].id
      );
    }
  };

  const resetChat = () => {
    voice.stop();
    revokeAllAttachmentUrls();
    setStep('ask_name');
    setClientName('');
    setSelectedServiceIds([]);
    setSelectedUnitId(LOCATIONS[0].id);
    setSelectedDay('');
    setCustomDate('');
    setSelectedTime('');
    setTeaAdapted(false);
    setProductQuantities({});
    setCorrectionNotes('');
    setInlineError('');
    setInputValue('');
    setPendingAttachment(null);
    setAttachments([]);
    setAttachmentError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
    const fresh = buildInitialMessage(copy);
    setMessages([fresh]);
    setHasSpokenInitial(true);
    voice.speak(fresh.speechText ?? fresh.text, fresh.id);
  };

  const toggleService = (serviceId: string) => {
    setInlineError('');
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const updateProductQty = (productId: string, delta: number) => {
    setInlineError('');
    setProductQuantities((prev) => {
      const next = Math.max(0, (prev[productId] ?? 0) + delta);
      if (next === 0) {
        const clone = { ...prev };
        delete clone[productId];
        return clone;
      }
      return { ...prev, [productId]: next };
    });
  };

  const goToScheduleStep = (fromUserLabel?: string) => {
    setInlineError('');
    if (fromUserLabel) appendUserMessage(fromUserLabel);
    setStep('choose_services');
    appendBotMessage(copy.askServicesPrompt(clientName));
  };

  const goToProductsStep = (fromUserLabel?: string) => {
    setInlineError('');
    if (fromUserLabel) appendUserMessage(fromUserLabel);
    setStep('choose_products');
    appendBotMessage(copy.askProductsPrompt(clientName));
  };

  const goToDayTimeStep = () => {
    if (selectedServiceIds.length === 0) {
      setInlineError(copy.selectServiceError);
      return;
    }
    setInlineError('');
    const names = SERVICES.filter((s) => selectedServiceIds.includes(s.id))
      .map((s) => s.name)
      .join(', ');
    appendUserMessage(names);
    setStep('choose_day_time');
    appendBotMessage(copy.askDayTimePrompt(clientName));
  };

  const goToSummary = () => {
    const hasServices = selectedServiceIds.length > 0;
    const hasProducts = totals.selectedProducts.length > 0;

    if (step === 'choose_day_time' && (!selectedDay || !selectedTime)) {
      setInlineError(copy.selectDayError);
      return;
    }
    if (!hasServices && !hasProducts) {
      setInlineError(copy.selectProductError);
      return;
    }

    setInlineError('');
    if (step === 'choose_day_time') {
      appendUserMessage(`${selectedDay} · ${selectedTime}`);
    } else if (step === 'choose_products') {
      const summaryItems = totals.selectedProducts
        .map((p) => `${p.quantity}x ${p.product.name}`)
        .join(', ');
      appendUserMessage(summaryItems);
    }

    setStep('review_summary');
    appendBotMessage(copy.summaryPrompt(clientName));
  };

  const handleIntentShortcut = (
    intent: 'schedule' | 'products' | 'tea' | 'franchise' | 'hours',
    label: string
  ) => {
    appendUserMessage(label);
    if (intent === 'schedule') {
      setStep('choose_services');
      appendBotMessage(copy.askServicesPrompt(clientName));
      return;
    }
    if (intent === 'products') {
      setStep('choose_products');
      appendBotMessage(copy.askProductsPrompt(clientName));
      return;
    }
    if (intent === 'tea') {
      setTeaAdapted(true);
      appendBotMessage(copy.teaAnswer(clientName));
      return;
    }
    if (intent === 'franchise') {
      appendBotMessage(copy.franchiseAnswer(clientName));
      return;
    }
    appendBotMessage(copy.hoursAnswer(clientName));
  };

  const handleRequestCorrection = () => {
    setInlineError('');
    appendUserMessage(copy.requestCorrection);
    setStep('request_correction');
    appendBotMessage(copy.correctionPrompt(clientName));
  };

  const clearPendingAttachment = () => {
    if (pendingAttachment) {
      URL.revokeObjectURL(pendingAttachment.url);
      attachmentUrlsRef.current = attachmentUrlsRef.current.filter(
        (u) => u !== pendingAttachment.url
      );
    }
    setPendingAttachment(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const validation = classifyChatAttachment({
      name: file.name,
      type: file.type,
      size: file.size,
    });

    if (!validation.ok) {
      setAttachmentError(
        validation.reason === 'too_large'
          ? copy.attachmentTooLargeError
          : copy.attachmentUnsupportedError
      );
      return;
    }

    setAttachmentError('');
    const objectUrl = URL.createObjectURL(file);
    attachmentUrlsRef.current.push(objectUrl);

    const safeFileName = sanitizeFileName(file.name);
    const nextAttachment: ChatAttachment = {
      id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: safeFileName,
      mimeType:
        file.type ||
        (validation.kind === 'pdf' ? 'application/pdf' : 'image/png'),
      size: file.size,
      kind: validation.kind,
      url: objectUrl,
    };

    // If user attaches from the summary footer, send immediately so it attaches seamlessly
    if (step === 'review_summary') {
      setAttachments((prev) => [...prev, nextAttachment]);
      appendUserMessage(copy.sentAttachmentFallbackText, nextAttachment);
      appendBotMessage(copy.attachmentReceived(clientName, nextAttachment.name));
      return;
    }

    if (pendingAttachment) {
      URL.revokeObjectURL(pendingAttachment.url);
      attachmentUrlsRef.current = attachmentUrlsRef.current.filter(
        (u) => u !== pendingAttachment.url
      );
    }
    setPendingAttachment(nextAttachment);
  };

  const handleSendText = (e: React.FormEvent) => {
    e.preventDefault();
    const rawText = inputValue.trim();
    const outgoingAttachment = pendingAttachment ?? undefined;
    if (!rawText && !outgoingAttachment) return;

    setInputValue('');
    setInlineError('');
    setAttachmentError('');

    // Always screen typed input before storing, echoing, or passing to state/WhatsApp
    let safeText = '';
    if (rawText) {
      const inspection =
        step === 'ask_name'
          ? inspectClientName(rawText)
          : inspectChatInput(rawText);

      if (!inspection.safe) {
        if (outgoingAttachment) {
          URL.revokeObjectURL(outgoingAttachment.url);
          attachmentUrlsRef.current = attachmentUrlsRef.current.filter(
            (u) => u !== outgoingAttachment.url
          );
          setPendingAttachment(null);
        }
        if (inspection.reason === 'empty' && step === 'ask_name') {
          appendBotMessage(copy.guardrailInvalidName);
        } else {
          // Never echo script injection or inappropriate content back into the chat thread
          appendBotMessage(copy.guardrailBlocked(clientName));
        }
        return;
      }
      safeText = inspection.sanitized;
    }

    setPendingAttachment(null);

    if (outgoingAttachment) {
      setAttachments((prev) => [...prev, outgoingAttachment]);
    }

    if (step === 'ask_name') {
      if (!safeText && outgoingAttachment) {
        appendUserMessage('', outgoingAttachment);
        appendBotMessage(
          copy.attachmentReceivedAskName(outgoingAttachment.name)
        );
        return;
      }
      const clean = extractClientName(safeText);
      if (!clean) {
        appendBotMessage(copy.guardrailInvalidName);
        return;
      }
      setClientName(clean);
      appendUserMessage(safeText, outgoingAttachment);
      setStep('ask_intent');
      appendBotMessage(copy.nameConfirmAndIntent(clean));
      return;
    }

    if (!safeText && outgoingAttachment) {
      appendUserMessage('', outgoingAttachment);
      appendBotMessage(
        copy.attachmentReceived(clientName, outgoingAttachment.name)
      );
      return;
    }

    if (step === 'ask_intent') {
      appendUserMessage(safeText, outgoingAttachment);
      const intent = detectMariaIntent(safeText);
      if (intent === 'schedule') {
        setStep('choose_services');
        appendBotMessage(copy.askServicesPrompt(clientName));
      } else if (intent === 'products') {
        setStep('choose_products');
        appendBotMessage(copy.askProductsPrompt(clientName));
      } else if (intent === 'tea') {
        setTeaAdapted(true);
        appendBotMessage(copy.teaAnswer(clientName));
      } else if (intent === 'franchise') {
        appendBotMessage(copy.franchiseAnswer(clientName));
      } else if (intent === 'hours') {
        appendBotMessage(copy.hoursAnswer(clientName));
      } else if (outgoingAttachment) {
        appendBotMessage(
          copy.attachmentReceived(clientName, outgoingAttachment.name)
        );
      } else {
        appendBotMessage(copy.fallbackAnswer(clientName));
      }
      return;
    }

    if (step === 'request_correction') {
      appendUserMessage(safeText, outgoingAttachment);
      setCorrectionNotes((prev) => (prev ? `${prev}; ${safeText}` : safeText));
      setStep('review_summary');
      appendBotMessage(copy.summaryPrompt(clientName));
      return;
    }

    // In selection steps, only jump on recognized Hunter intents; ignore off-topic chatter
    appendUserMessage(safeText, outgoingAttachment);
    const intent = detectMariaIntent(safeText);
    if (intent === 'products' && step !== 'choose_products') {
      setStep('choose_products');
      appendBotMessage(copy.askProductsPrompt(clientName));
    } else if (intent === 'schedule' && step !== 'choose_services') {
      setStep('choose_services');
      appendBotMessage(copy.askServicesPrompt(clientName));
    } else if (intent === 'tea') {
      setTeaAdapted(true);
      appendBotMessage(copy.teaAnswer(clientName));
    } else if (intent === 'franchise') {
      appendBotMessage(copy.franchiseAnswer(clientName));
    } else if (intent === 'hours') {
      appendBotMessage(copy.hoursAnswer(clientName));
    } else if (outgoingAttachment) {
      appendBotMessage(
        copy.attachmentReceived(clientName, outgoingAttachment.name)
      );
    } else {
      appendBotMessage(copy.fallbackAnswer(clientName));
    }
  };

  const selectedUnit =
    LOCATIONS.find((loc) => loc.id === selectedUnitId) ?? LOCATIONS[0];

  const attachmentNames = useMemo(
    () => attachments.map((att) => att.name),
    [attachments]
  );

  const summaryWhatsAppMessage = useMemo(
    () =>
      formatWhatsAppSummaryMessage({
        language,
        clientName,
        selectedServices: totals.selectedServices,
        selectedProducts: totals.selectedProducts,
        selectedUnit: selectedUnit.name,
        selectedDay,
        selectedTime,
        teaAdapted,
        notes: correctionNotes,
        attachmentNames,
        grandTotal: totals.grandTotal,
      }),
    [
      language,
      clientName,
      totals,
      selectedUnit.name,
      selectedDay,
      selectedTime,
      teaAdapted,
      correctionNotes,
      attachmentNames,
    ]
  );

  const summaryWhatsAppUrl = buildWhatsAppUrl(summaryWhatsAppMessage);

  const activeTimeSlots = isSundayDayOption(selectedDay)
    ? copy.sundaySlots
    : copy.weekdaySlots;

  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      {/* Chat Panel */}
      {isOpen && (
        <div
          role="dialog"
          aria-label={`MarIA — ${BARBERSHOP_INFO.name}`}
          className="mb-3 flex h-[min(600px,82vh)] w-[min(410px,calc(100vw-2rem))] flex-col overflow-hidden rounded-md border border-[#C5A869]/50 bg-[#141416] shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#0A0A0A] px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-sm border border-[#C5A869]/45 bg-[#141416] p-1">
                <img
                  src={BARBERSHOP_INFO.iconUrl}
                  alt="MarIA Hunter"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
                <span
                  aria-label="Online"
                  className="absolute -right-1 -bottom-1 h-2.5 w-2.5 rounded-full border border-[#0A0A0A] bg-emerald-500"
                />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-display text-sm font-semibold tracking-wide text-white">
                    MarIA
                  </p>
                  {voice.isLoadingAudio ? (
                    <span className="inline-flex items-center gap-1 rounded-sm bg-[#C5A869]/15 px-1.5 py-0.5 text-[10px] font-medium text-[#DFC486]">
                      <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
                      {copy.loadingAudioLabel}
                    </span>
                  ) : voice.isSpeaking ? (
                    <span className="inline-flex items-center gap-1 rounded-sm bg-[#C5A869]/20 px-1.5 py-0.5 text-[10px] font-medium text-[#DFC486]">
                      <Volume2 className="h-3 w-3 animate-pulse" aria-hidden="true" />
                      {copy.speakingLabel}
                    </span>
                  ) : null}
                </div>
                <p className="text-[11px] text-[#8DE0B9]">{copy.subtitle}</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {voice.isSupported && (
                <button
                  type="button"
                  onClick={voice.toggleVoice}
                  title={
                    voice.isVoiceEnabled ? copy.audioOnTitle : copy.audioOffTitle
                  }
                  aria-label={
                    voice.isVoiceEnabled ? copy.audioOnTitle : copy.audioOffTitle
                  }
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-sm transition-colors ${
                    voice.isVoiceEnabled
                      ? 'bg-[#C5A869]/15 text-[#DFC486] hover:bg-[#C5A869]/25'
                      : 'text-[#F4F4F0]/55 hover:bg-[#1E1E22] hover:text-white'
                  }`}
                >
                  {voice.isVoiceEnabled ? (
                    <Volume2 className="h-4 w-4" />
                  ) : (
                    <VolumeX className="h-4 w-4" />
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={resetChat}
                title={copy.resetTooltip}
                aria-label={copy.resetTooltip}
                className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-[#F4F4F0]/70 transition-colors hover:bg-[#1E1E22] hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={copy.closeLabel}
                className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-[#F4F4F0]/70 transition-colors hover:bg-[#1E1E22] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {voice.audioError && (
            <div
              role="status"
              className="border-b border-amber-400/25 bg-amber-950/35 px-4 py-2 text-[11px] leading-snug text-amber-200"
            >
              {voice.audioError}
            </div>
          )}

          {/* Messages Thread */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-[#0A0A0A]/70 p-3.5 sm:p-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[90%] rounded-sm px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                    msg.sender === 'user'
                      ? 'bg-[#C5A869] font-medium text-[#0A0A0A]'
                      : 'border border-white/10 bg-[#141416] text-[#F4F4F0]'
                  }`}
                >
                  {msg.attachment && (
                    <div className={msg.text ? 'mb-2' : ''}>
                      {msg.attachment.kind === 'image' ? (
                        <a
                          href={msg.attachment.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block overflow-hidden rounded-sm border border-black/20"
                          title={copy.openFileLabel}
                        >
                          <img
                            src={msg.attachment.url}
                            alt={msg.attachment.name}
                            className="max-h-44 w-full object-cover"
                          />
                          <div className="flex items-center justify-between gap-2 bg-black/15 px-2 py-1 text-[10px]">
                            <span className="truncate font-semibold">
                              {msg.attachment.name}
                            </span>
                            <span className="shrink-0 opacity-80">
                              {formatFileSize(msg.attachment.size)}
                            </span>
                          </div>
                        </a>
                      ) : (
                        <a
                          href={msg.attachment.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 rounded-sm border border-black/20 bg-black/10 px-2.5 py-2 transition-colors hover:bg-black/20"
                          title={copy.openFileLabel}
                        >
                          <FileText
                            className="h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[11px] font-semibold">
                              {msg.attachment.name}
                            </p>
                            <p className="text-[10px] opacity-80">
                              PDF · {formatFileSize(msg.attachment.size)}
                            </p>
                          </div>
                          <ExternalLink
                            className="h-3.5 w-3.5 shrink-0 opacity-75"
                            aria-hidden="true"
                          />
                        </a>
                      )}
                    </div>
                  )}
                  {msg.text}
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <span className="font-mono-tabular text-[10px] text-[#F4F4F0]/45">
                    {msg.timestamp}
                  </span>
                  {msg.sender === 'bot' && voice.isSupported && (
                    <button
                      type="button"
                      onClick={() => {
                        if (voice.isSpeaking && voice.activeMessageId === msg.id) {
                          voice.stop();
                        } else {
                          voice.speak(msg.speechText ?? msg.text, msg.id, true);
                        }
                      }}
                      aria-label={copy.listenMessageLabel}
                      title={copy.listenMessageLabel}
                      className="inline-flex items-center gap-1 rounded-sm px-1 py-0.5 text-[10px] text-[#C5A869] transition-colors hover:bg-[#C5A869]/15 hover:text-[#DFC486]"
                    >
                      {voice.isLoadingAudio && voice.activeMessageId === msg.id ? (
                        <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
                      ) : (
                        <Volume2 className="h-3 w-3" aria-hidden="true" />
                      )}
                    </button>
                  )}
                </div>
              </div>
            ))}

            {/* Step: Ask Intent Quick Options */}
            {step === 'ask_intent' && (
              <div className="space-y-2 rounded-sm border border-[#C5A869]/30 bg-[#141416] p-3">
                <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() =>
                      handleIntentShortcut('schedule', copy.intentScheduleBtn)
                    }
                    className="inline-flex items-center gap-2 rounded-sm border border-[#C5A869]/50 bg-[#C5A869]/12 px-3 py-2 text-left text-xs font-semibold text-[#DFC486] transition-colors hover:bg-[#C5A869]/22"
                  >
                    <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{copy.intentScheduleBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleIntentShortcut('products', copy.intentProductsBtn)
                    }
                    className="inline-flex items-center gap-2 rounded-sm border border-[#8DE0B9]/40 bg-[#0F2A22]/40 px-3 py-2 text-left text-xs font-semibold text-[#8DE0B9] transition-colors hover:bg-[#0F2A22]/70"
                  >
                    <ShoppingBag className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{copy.intentProductsBtn}</span>
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      handleIntentShortcut('tea', copy.intentTeaBtn)
                    }
                    className="rounded-sm border border-white/15 bg-[#0A0A0A] px-2.5 py-1.5 text-[11px] font-medium text-[#F4F4F0]/90 transition-colors hover:border-[#C5A869] hover:text-[#DFC486]"
                  >
                    {copy.intentTeaBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleIntentShortcut('franchise', copy.intentFranchiseBtn)
                    }
                    className="rounded-sm border border-white/15 bg-[#0A0A0A] px-2.5 py-1.5 text-[11px] font-medium text-[#F4F4F0]/90 transition-colors hover:border-[#C5A869] hover:text-[#DFC486]"
                  >
                    {copy.intentFranchiseBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleIntentShortcut('hours', copy.intentHoursBtn)
                    }
                    className="rounded-sm border border-white/15 bg-[#0A0A0A] px-2.5 py-1.5 text-[11px] font-medium text-[#F4F4F0]/90 transition-colors hover:border-[#C5A869] hover:text-[#DFC486]"
                  >
                    {copy.intentHoursBtn}
                  </button>
                </div>
              </div>
            )}

            {/* Step: Choose Services (checkable list with price & duration) */}
            {step === 'choose_services' && (
              <div className="space-y-2.5 rounded-sm border border-[#C5A869]/35 bg-[#141416] p-3">
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-[#DFC486] uppercase">
                    {copy.servicesHeading}
                  </p>
                  <p className="text-[11px] text-[#F4F4F0]/60">
                    {copy.servicesSub}
                  </p>
                </div>
                <div className="space-y-1.5">
                  {SERVICES.map((service) => {
                    const checked = selectedServiceIds.includes(service.id);
                    return (
                      <button
                        key={service.id}
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => toggleService(service.id)}
                        className={`flex w-full items-start gap-2.5 rounded-sm border p-2.5 text-left transition-colors ${
                          checked
                            ? 'border-[#DFC486] bg-[#C5A869]/15'
                            : 'border-white/10 bg-[#0A0A0A] hover:border-[#C5A869]/50'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] border ${
                            checked
                              ? 'border-[#DFC486] bg-[#DFC486] text-[#0A0A0A]'
                              : 'border-white/30 bg-transparent'
                          }`}
                        >
                          {checked && <Check className="h-3 w-3" aria-hidden="true" />}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-baseline justify-between gap-2">
                            <span className="text-xs font-semibold text-white">
                              {service.name}
                            </span>
                            <span className="shrink-0 font-mono-tabular text-[11px] font-semibold text-[#DFC486]">
                              {formatCurrencyBRL(service.price)}
                            </span>
                          </span>
                          <span className="mt-0.5 block text-[11px] leading-snug text-[#F4F4F0]/65">
                            {service.duration} · {service.description}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                {inlineError && (
                  <p role="alert" className="text-[11px] font-medium text-amber-300">
                    {inlineError}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5">
                  <button
                    type="button"
                    onClick={() => goToProductsStep()}
                    className="text-[11px] font-medium text-[#8DE0B9] hover:underline"
                  >
                    {copy.addProductsTooBtn}
                  </button>
                  <button
                    type="button"
                    onClick={goToDayTimeStep}
                    className="btn-gold-sheen inline-flex items-center gap-1.5 rounded-sm bg-gradient-to-r from-[#C5A869] to-[#DFC486] px-3.5 py-2 text-xs font-semibold text-[#0A0A0A]"
                  >
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {copy.continueToDateTime(selectedServiceIds.length)}
                    </span>
                  </button>
                </div>
              </div>
            )}

            {/* Step: Choose Day and Time */}
            {step === 'choose_day_time' && (
              <div className="space-y-3 rounded-sm border border-[#C5A869]/35 bg-[#141416] p-3">
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-[#DFC486] uppercase">
                    {copy.unitLabel}
                  </p>
                  <div className="mt-1.5 space-y-1.5">
                    {LOCATIONS.map((loc) => {
                      const active = selectedUnitId === loc.id;
                      return (
                        <button
                          key={loc.id}
                          type="button"
                          onClick={() => setSelectedUnitId(loc.id)}
                          className={`flex w-full items-center gap-2 rounded-sm border px-2.5 py-2 text-left text-[11px] transition-colors ${
                            active
                              ? 'border-[#DFC486] bg-[#C5A869]/20 font-semibold text-white'
                              : 'border-white/15 bg-[#0A0A0A] text-[#F4F4F0]/80 hover:border-[#C5A869]/60'
                          }`}
                        >
                          <MapPin
                            className={`h-3.5 w-3.5 shrink-0 ${
                              active ? 'text-[#DFC486]' : 'text-[#C5A869]/70'
                            }`}
                            aria-hidden="true"
                          />
                          <span className="truncate">{loc.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="border-t border-white/10 pt-2.5">
                  <p className="text-[11px] font-semibold tracking-wider text-[#DFC486] uppercase">
                    {copy.dayLabel}
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {copy.dayOptions.map((day) => {
                      const active = selectedDay === day;
                      return (
                        <button
                          key={day}
                          type="button"
                          onClick={() => {
                            setSelectedDay(day);
                            setCustomDate('');
                            setInlineError('');
                            if (
                              isSundayDayOption(day) &&
                              selectedTime &&
                              !copy.sundaySlots.includes(selectedTime)
                            ) {
                              setSelectedTime('');
                            }
                          }}
                          className={`rounded-sm border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                            active
                              ? 'border-[#DFC486] bg-[#C5A869] text-[#0A0A0A]'
                              : 'border-white/15 bg-[#0A0A0A] text-[#F4F4F0]/85 hover:border-[#C5A869]/60'
                          }`}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                  <label className="mt-2.5 block">
                    <span className="text-[10px] text-[#F4F4F0]/55">
                      {copy.customDateLabel}
                    </span>
                    <input
                      type="date"
                      min={getTodayIso()}
                      value={customDate}
                      onChange={(e) => {
                        const val = e.target.value;
                        setCustomDate(val);
                        setInlineError('');
                        if (val) {
                          setSelectedDay(formatReadableDate(val, copy.timeLocale));
                        }
                      }}
                      className="mt-1 w-full rounded-sm border border-white/15 bg-[#0A0A0A] px-2.5 py-1.5 text-xs text-white focus:border-[#C5A869] focus:outline-none"
                    />
                  </label>
                </div>

                <div className="border-t border-white/10 pt-2.5">
                  <p className="text-[11px] font-semibold tracking-wider text-[#DFC486] uppercase">
                    {copy.timeLabel}
                  </p>
                  {isSundayDayOption(selectedDay) && (
                    <p className="mt-0.5 text-[10px] text-[#8DE0B9]">
                      {copy.sundayHoursHint}
                    </p>
                  )}
                  <div className="mt-1.5 grid grid-cols-4 gap-1.5">
                    {activeTimeSlots.map((slot) => {
                      const active = selectedTime === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => {
                            setSelectedTime(slot);
                            setInlineError('');
                          }}
                          className={`rounded-sm border py-1.5 font-mono-tabular text-[11px] font-medium transition-colors ${
                            active
                              ? 'border-[#DFC486] bg-[#C5A869] text-[#0A0A0A]'
                              : 'border-white/15 bg-[#0A0A0A] text-[#F4F4F0]/85 hover:border-[#C5A869]/60'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* TEA toggle */}
                <button
                  type="button"
                  role="switch"
                  aria-checked={teaAdapted}
                  onClick={() => setTeaAdapted((prev) => !prev)}
                  className={`flex w-full items-start gap-2.5 rounded-sm border p-2.5 text-left transition-colors ${
                    teaAdapted
                      ? 'border-[#8DE0B9] bg-[#0F2A22]/55'
                      : 'border-white/10 bg-[#0A0A0A]'
                  }`}
                >
                  <Sparkles
                    className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                      teaAdapted ? 'text-[#8DE0B9]' : 'text-[#F4F4F0]/45'
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-[11px] font-semibold text-white">
                      {copy.teaToggleLabel}
                    </span>
                    <span className="block text-[10px] text-[#F4F4F0]/60">
                      {copy.teaToggleHint}
                    </span>
                  </span>
                </button>

                {inlineError && (
                  <p role="alert" className="text-[11px] font-medium text-amber-300">
                    {inlineError}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5">
                  <button
                    type="button"
                    onClick={() => goToProductsStep()}
                    className="text-[11px] font-medium text-[#8DE0B9] hover:underline"
                  >
                    {copy.addProductsTooBtn}
                  </button>
                  <button
                    type="button"
                    onClick={goToSummary}
                    className="btn-gold-sheen inline-flex items-center gap-1.5 rounded-sm bg-gradient-to-r from-[#C5A869] to-[#DFC486] px-3.5 py-2 text-xs font-semibold text-[#0A0A0A]"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.reviewSummaryBtn}</span>
                  </button>
                </div>
              </div>
            )}

            {/* Step: Choose Products (with name, description, and price) */}
            {step === 'choose_products' && (
              <div className="space-y-3 rounded-sm border border-[#8DE0B9]/35 bg-[#141416] p-3">
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-[#8DE0B9] uppercase">
                    {copy.productsHeading}
                  </p>
                  <p className="text-[11px] text-[#F4F4F0]/60">
                    {copy.productsSub}
                  </p>
                </div>

                <div className="space-y-2">
                  {catalogProducts.map((product) => {
                    const qty = productQuantities[product.id] ?? 0;
                    return (
                      <div
                        key={product.id}
                        className={`rounded-sm border p-2.5 transition-colors ${
                          qty > 0
                            ? 'border-[#8DE0B9] bg-[#0F2A22]/35'
                            : 'border-white/10 bg-[#0A0A0A]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-white">
                              {product.name}
                            </p>
                            <p className="mt-0.5 text-[11px] leading-snug text-[#F4F4F0]/65">
                              {product.description}
                            </p>
                          </div>
                          <span className="shrink-0 font-mono-tabular text-[11px] font-semibold text-[#DFC486]">
                            {formatCurrencyBRL(product.price)}
                          </span>
                        </div>
                        <div className="mt-2 flex items-center justify-between">
                          <span className="text-[10px] text-[#F4F4F0]/50">
                            {product.category}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              aria-label={`Remover ${product.name}`}
                              onClick={() => updateProductQty(product.id, -1)}
                              className="inline-flex h-6 w-6 items-center justify-center rounded-sm border border-white/15 bg-[#141416] text-white transition-colors hover:border-[#C5A869]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-5 text-center font-mono-tabular text-xs font-semibold text-white">
                              {qty}
                            </span>
                            <button
                              type="button"
                              aria-label={`Adicionar ${product.name}`}
                              onClick={() => updateProductQty(product.id, 1)}
                              className="inline-flex h-6 w-6 items-center justify-center rounded-sm border border-[#C5A869]/50 bg-[#C5A869]/15 text-[#DFC486] transition-colors hover:bg-[#C5A869]/30"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {inlineError && (
                  <p role="alert" className="text-[11px] font-medium text-amber-300">
                    {inlineError}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5">
                  <button
                    type="button"
                    onClick={() => goToScheduleStep()}
                    className="text-[11px] font-medium text-[#DFC486] hover:underline"
                  >
                    {copy.addScheduleTooBtn}
                  </button>
                  <button
                    type="button"
                    onClick={goToSummary}
                    className="btn-gold-sheen inline-flex items-center gap-1.5 rounded-sm bg-gradient-to-r from-[#C5A869] to-[#DFC486] px-3.5 py-2 text-xs font-semibold text-[#0A0A0A]"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {copy.reviewSummaryBtn} · {formatCurrencyBRL(totals.grandTotal)}
                    </span>
                  </button>
                </div>
              </div>
            )}

            {/* Step: Review Summary & Confirm or Request Correction */}
            {step === 'review_summary' && (
              <div className="space-y-3 rounded-sm border border-[#C5A869] bg-[#141416] p-4">
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-[#DFC486] uppercase">
                    {copy.summaryTitle}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#F4F4F0]/60">
                    {copy.summaryCheckHint}
                  </p>
                </div>

                <dl className="space-y-2 border-y border-white/10 py-3 text-xs">
                  <div className="flex items-start gap-2">
                    <dt className="shrink-0 text-[#F4F4F0]/65">
                      👤 {copy.summaryClientLabel}:
                    </dt>
                    <dd className="font-semibold text-white">{clientName}</dd>
                  </div>

                  {totals.selectedServices.length > 0 && (
                    <div>
                      <dt className="text-[#F4F4F0]/65">
                        ✂️ {copy.summaryServicesLabel}:
                      </dt>
                      <dd className="mt-1 space-y-1 pl-5">
                        {totals.selectedServices.map((s) => (
                          <div
                            key={s.id}
                            className="flex items-baseline justify-between gap-2 text-[#F4F4F0]/90"
                          >
                            <span>
                              {s.name} ({s.duration})
                            </span>
                            <span className="shrink-0 font-mono-tabular font-medium text-[#DFC486]">
                              {formatCurrencyBRL(s.price)}
                            </span>
                          </div>
                        ))}
                      </dd>
                    </div>
                  )}

                  {(selectedDay || selectedTime) && (
                    <div className="flex items-start gap-2">
                      <dt className="shrink-0 text-[#F4F4F0]/65">
                        📍 {copy.summaryUnitLabel}:
                      </dt>
                      <dd className="font-medium text-white">{selectedUnit.name}</dd>
                    </div>
                  )}

                  {selectedDay && (
                    <div className="flex items-center gap-2">
                      <dt className="text-[#F4F4F0]/65">
                        📅 {copy.summaryDayLabel}:
                      </dt>
                      <dd className="font-medium text-white">{selectedDay}</dd>
                    </div>
                  )}

                  {selectedTime && (
                    <div className="flex items-center gap-2">
                      <dt className="text-[#F4F4F0]/65">
                        ⏰ {copy.summaryTimeLabel}:
                      </dt>
                      <dd className="font-mono-tabular font-medium text-white">
                        {selectedTime}
                      </dd>
                    </div>
                  )}

                  {teaAdapted && (
                    <div className="flex items-center gap-2">
                      <dt className="text-[#F4F4F0]/65">
                        🧩 {copy.summaryTeaLabel}:
                      </dt>
                      <dd className="font-medium text-[#8DE0B9]">
                        {copy.summaryTeaValue}
                      </dd>
                    </div>
                  )}

                  {totals.selectedProducts.length > 0 && (
                    <div>
                      <dt className="text-[#F4F4F0]/65">
                        🧴 {copy.summaryProductsLabel}:
                      </dt>
                      <dd className="mt-1 space-y-1 pl-5">
                        {totals.selectedProducts.map((item) => (
                          <div
                            key={item.product.id}
                            className="flex items-baseline justify-between gap-2 text-[#F4F4F0]/90"
                          >
                            <span>
                              {item.quantity}x {item.product.name}
                            </span>
                            <span className="shrink-0 font-mono-tabular font-medium text-[#DFC486]">
                              {formatCurrencyBRL(item.subtotal)}
                            </span>
                          </div>
                        ))}
                      </dd>
                    </div>
                  )}

                  {correctionNotes && (
                    <div className="flex items-start gap-2">
                      <dt className="shrink-0 text-[#F4F4F0]/65">
                        📝 {copy.summaryNotesLabel}:
                      </dt>
                      <dd className="text-[#F4F4F0]/90">{correctionNotes}</dd>
                    </div>
                  )}

                  {attachments.length > 0 && (
                    <div className="flex items-start gap-2">
                      <dt className="shrink-0 text-[#F4F4F0]/65">
                        📎 {copy.summaryAttachmentsLabel}:
                      </dt>
                      <dd className="min-w-0 space-y-0.5 text-[#F4F4F0]/90">
                        {attachments.map((att) => (
                          <p key={att.id} className="truncate">
                            {att.name} ({formatFileSize(att.size)})
                          </p>
                        ))}
                        <p className="text-[10px] text-[#8DE0B9]">
                          {copy.summaryAttachmentsHint}
                        </p>
                      </dd>
                    </div>
                  )}

                  <div className="flex items-baseline justify-between border-t border-white/10 pt-2">
                    <dt className="font-semibold text-white">
                      💰 {copy.summaryTotalLabel}:
                    </dt>
                    <dd className="font-mono-tabular text-sm font-bold text-[#DFC486]">
                      {formatCurrencyBRL(totals.grandTotal)}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-col gap-2">
                  <a
                    href={summaryWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      appendBotMessage(copy.whatsappSentNote(clientName));
                    }}
                    className="btn-gold-sheen inline-flex w-full items-center justify-center gap-2 rounded-sm bg-gradient-to-r from-[#C5A869] to-[#DFC486] px-4 py-2.5 text-xs font-semibold text-[#0A0A0A]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{copy.confirmSendWhatsApp}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleRequestCorrection}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-white/20 bg-[#0A0A0A] px-4 py-2 text-xs font-medium text-[#F4F4F0] transition-colors hover:border-[#C5A869] hover:text-[#DFC486]"
                  >
                    <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.requestCorrection}</span>
                  </button>
                </div>
              </div>
            )}

            {/* Step: Request Correction Options */}
            {step === 'request_correction' && (
              <div className="space-y-2 rounded-sm border border-amber-400/40 bg-[#141416] p-3">
                <p className="text-[11px] font-semibold text-amber-300">
                  {copy.editSectionHint}
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setStep('ask_name');
                      appendBotMessage(
                        copy.initialPrompt(getTimeGreeting(copy))
                      );
                    }}
                    className="rounded-sm border border-white/15 bg-[#0A0A0A] px-2.5 py-2 text-left text-[11px] font-medium text-[#F4F4F0] hover:border-[#C5A869]"
                  >
                    {copy.fixNameBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => goToScheduleStep()}
                    className="rounded-sm border border-white/15 bg-[#0A0A0A] px-2.5 py-2 text-left text-[11px] font-medium text-[#F4F4F0] hover:border-[#C5A869]"
                  >
                    {copy.fixServicesBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setStep('choose_day_time');
                      appendBotMessage(copy.askDayTimePrompt(clientName));
                    }}
                    className="rounded-sm border border-white/15 bg-[#0A0A0A] px-2.5 py-2 text-left text-[11px] font-medium text-[#F4F4F0] hover:border-[#C5A869]"
                  >
                    {copy.fixDayTimeBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => goToProductsStep()}
                    className="rounded-sm border border-white/15 bg-[#0A0A0A] px-2.5 py-2 text-left text-[11px] font-medium text-[#F4F4F0] hover:border-[#C5A869]"
                  >
                    {copy.fixProductsBtn}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setStep('review_summary')}
                  className="mt-1 w-full rounded-sm border border-[#C5A869]/35 py-1.5 text-[11px] font-medium text-[#DFC486] hover:bg-[#C5A869]/10"
                >
                  {copy.backToSummary}
                </button>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Hidden File Input (Images & PDF only) */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,application/pdf,.pdf"
            onChange={handleFileChange}
            className="hidden"
            aria-label={copy.attachFileLabel}
          />

          {/* Input Bar */}
          {step !== 'review_summary' ? (
            <div className="border-t border-white/10 bg-[#141416]">
              {attachmentError && (
                <p
                  role="alert"
                  className="border-b border-amber-400/20 bg-amber-950/35 px-3 py-1.5 text-[11px] text-amber-200"
                >
                  {attachmentError}
                </p>
              )}

              {pendingAttachment && (
                <div className="flex items-center gap-2.5 border-b border-white/10 bg-[#0A0A0A]/80 px-3 py-2">
                  {pendingAttachment.kind === 'image' ? (
                    <img
                      src={pendingAttachment.url}
                      alt={pendingAttachment.name}
                      className="h-9 w-9 shrink-0 rounded-sm border border-[#C5A869]/40 object-cover"
                    />
                  ) : (
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#C5A869]/40 bg-[#C5A869]/15 text-[#DFC486]">
                      <FileText className="h-4 w-4" aria-hidden="true" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[11px] font-medium text-white">
                      {pendingAttachment.name}
                    </p>
                    <p className="text-[10px] text-[#F4F4F0]/55">
                      {pendingAttachment.kind === 'pdf' ? 'PDF · ' : ''}
                      {formatFileSize(pendingAttachment.size)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={clearPendingAttachment}
                    aria-label={copy.removeAttachmentLabel}
                    title={copy.removeAttachmentLabel}
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-sm text-[#F4F4F0]/65 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              <form
                onSubmit={handleSendText}
                className="flex items-center gap-1.5 p-3"
              >
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  aria-label={copy.attachFileLabel}
                  title={copy.attachFileLabel}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-white/15 bg-[#0A0A0A] text-[#DFC486] transition-colors hover:border-[#C5A869] hover:text-white"
                >
                  <Paperclip className="h-4 w-4" aria-hidden="true" />
                </button>
                <input
                  type="text"
                  maxLength={MAX_CHAT_INPUT_LENGTH}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={
                    step === 'ask_name'
                      ? copy.namePlaceholder
                      : step === 'ask_intent'
                        ? copy.intentPlaceholder
                        : step === 'request_correction'
                          ? copy.correctionNotePlaceholder
                          : copy.generalPlaceholder
                  }
                  aria-label={copy.generalPlaceholder}
                  className="flex-1 rounded-sm border border-white/15 bg-[#0A0A0A] px-3 py-2 text-xs text-white placeholder:text-white/40 focus:border-[#C5A869] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label={copy.sendAriaLabel}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#C5A869] text-[#0A0A0A] transition-colors hover:bg-[#DFC486]"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-2 border-t border-white/10 bg-[#141416] p-3">
              {attachmentError && (
                <p role="alert" className="text-center text-[11px] text-amber-200">
                  {attachmentError}
                </p>
              )}
              <div className="flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8DE0B9] hover:underline"
                >
                  <Paperclip className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.attachFileLabel}</span>
                </button>
                <button
                  type="button"
                  onClick={resetChat}
                  className="text-xs font-medium text-[#DFC486] hover:underline"
                >
                  {copy.restartLabel}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Floating Launcher Button */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleToggleOpen}
          title={`MarIA — ${BARBERSHOP_INFO.name}`}
          aria-label={isOpen ? copy.closeLabel : copy.openAriaLabel}
          className="group relative inline-flex items-center justify-center border-0 bg-transparent p-0 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A869]"
        >
          <span className="btn-gold-sheen relative flex h-12 w-12 items-center justify-center rounded-sm border border-[#C5A869]/80 bg-[#0A0A0A] text-[#DFC486] shadow-xl transition-colors group-hover:border-[#DFC486]">
            {isOpen ? (
              <X className="h-5 w-5 text-[#DFC486]" aria-hidden="true" />
            ) : (
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="gold-chat-icon"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#DFC486" />
                    <stop offset="55%" stopColor="#C5A869" />
                    <stop offset="100%" stopColor="#8A703B" />
                  </linearGradient>
                </defs>
                <path
                  d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 6.45 17.5 2 12.04 2Z"
                  stroke="url(#gold-chat-icon)"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M16.47 14.37C16.23 14.25 15.05 13.67 14.83 13.59C14.61 13.51 14.45 13.47 14.29 13.71C14.13 13.95 13.67 14.49 13.53 14.65C13.39 14.81 13.25 14.83 13.01 14.71C12.77 14.59 11.99 14.33 11.07 13.51C10.36 12.87 9.88 12.09 9.74 11.85C9.6 11.61 9.72 11.48 9.84 11.36C9.95 11.25 10.08 11.08 10.2 10.94C10.32 10.8 10.36 10.7 10.44 10.54C10.52 10.38 10.48 10.24 10.42 10.12C10.36 10 9.88 8.82 9.68 8.34C9.49 7.87 9.29 7.93 9.14 7.92H8.68C8.52 7.92 8.26 7.98 8.04 8.22C7.82 8.46 7.2 9.04 7.2 10.22C7.2 11.4 8.06 12.54 8.18 12.7C8.3 12.86 9.88 15.29 12.3 16.33C12.87 16.58 13.32 16.73 13.67 16.84C14.25 17.02 14.78 17 15.2 16.94C15.67 16.87 16.65 16.35 16.85 15.77C17.05 15.19 17.05 14.69 16.99 14.59C16.93 14.49 16.71 14.49 16.47 14.37Z"
                  fill="url(#gold-chat-icon)"
                />
              </svg>
            )}
          </span>
        </button>
      </div>
    </div>
  );
};
