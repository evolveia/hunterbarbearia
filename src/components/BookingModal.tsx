import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, HeartHandshake, MessageCircle, X } from 'lucide-react';
import {
  BARBERS,
  LOCATIONS,
  SERVICES,
  buildWhatsAppUrl,
  formatBRL,
} from '../data/barbershopData';
import { useLanguage } from '../i18n/LanguageContext';
import type { BookingPrefill } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  prefill: BookingPrefill | null;
  onClose: () => void;
}

const TIME_SLOTS = [
  '09:00',
  '10:00',
  '11:00',
  '13:30',
  '15:00',
  '16:30',
  '18:00',
  '19:30',
];

const SENSORY_PREFERENCES = [
  'Redução de ruído (tesoura / máquina silenciosa)',
  'Iluminação suave e som ambiente desligado',
  'Sem secador ao finalizar',
  'Previsibilidade visual etapa por etapa',
  'Presença de acompanhante ao lado da cadeira',
];

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  prefill,
  onClose,
}) => {
  const { t } = useLanguage();
  const [clientName, setClientName] = useState('');
  const [serviceId, setServiceId] = useState(SERVICES[0].id);
  const [unitId, setUnitId] = useState(LOCATIONS[0].id);
  const [barberId, setBarberId] = useState(BARBERS[0].id);
  const [dateValue, setDateValue] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState('10:00');
  const [teaAdapted, setTeaAdapted] = useState(false);
  const [selectedSensory, setSelectedSensory] = useState<string[]>([
    SENSORY_PREFERENCES[0],
  ]);
  const [sensoryNotes, setSensoryNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setSubmittedUrl(null);
    setErrorMsg('');
    if (prefill?.serviceId) setServiceId(prefill.serviceId);
    if (prefill?.unitId) setUnitId(prefill.unitId);
    if (prefill?.barberId) setBarberId(prefill.barberId);
    if (prefill?.teaAdapted !== undefined) setTeaAdapted(prefill.teaAdapted);
    if (prefill?.time) setTimeSlot(prefill.time);
  }, [isOpen, prefill]);

  if (!isOpen) return null;

  const selectedService =
    SERVICES.find((s) => s.id === serviceId) ?? SERVICES[0];
  const selectedUnit =
    LOCATIONS.find((loc) => loc.id === unitId) ?? LOCATIONS[0];
  const selectedBarber =
    BARBERS.find((b) => b.id === barberId) ?? BARBERS[0];

  const toggleSensoryOption = (option: string) => {
    setSelectedSensory((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim()) {
      setErrorMsg(t.booking.errorName);
      return;
    }
    setErrorMsg('');

    const formattedDate = dateValue.split('-').reverse().join('/');
    const lines = [
      `Olá, Hunter - Barbearia Premium! Gostaria de confirmar um agendamento:`,
      ``,
      `*Cliente:* ${clientName.trim()}`,
      `*Unidade:* ${selectedUnit.name}`,
      `*Serviço:* ${selectedService.name} (${formatBRL(selectedService.price)})`,
      `*Barbeiro:* ${selectedBarber.name}`,
      `*Data:* ${formattedDate} às ${timeSlot}`,
    ];

    if (prefill?.promoLabel) {
      lines.push(`*Condição:* ${prefill.promoLabel}`);
    }

    if (teaAdapted) {
      lines.push(``);
      lines.push(`*Atendimento Adaptado (TEA / Neurodivergente):* Sim`);
      if (selectedSensory.length > 0) {
        lines.push(`*Adaptações solicitadas:* ${selectedSensory.join('; ')}`);
      }
      if (sensoryNotes.trim()) {
        lines.push(`*Observações sensoriais:* ${sensoryNotes.trim()}`);
      }
    }

    const url = buildWhatsAppUrl(lines.join('\n'));
    setSubmittedUrl(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <div className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-md border border-[#C5A869]/35 bg-[#141416] p-6 text-[#F4F4F0] sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar janela de agendamento"
          className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/15 bg-[#1E1E22] text-[#F4F4F0] transition-colors hover:border-[#C5A869]"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="text-xs font-medium tracking-[0.16em] text-[#C5A869] uppercase">
          {t.booking.kicker}
        </p>
        <h2
          id="booking-modal-title"
          className="font-display mt-2 text-2xl font-semibold text-white sm:text-3xl"
        >
          {t.booking.title}
        </h2>

        {submittedUrl ? (
          <div className="mt-6 space-y-5 rounded-sm border border-[#1F4E3D] bg-[#0F1F19] p-6">
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-6 w-6 shrink-0 text-[#8DE0B9]"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-lg font-semibold text-white">
                  {t.booking.successTitle}
                </h3>
                <p className="mt-1 text-sm text-[#F4F4F0]/80">
                  {t.booking.successBody}{' '}
                  <strong className="text-white">+55 91 99615-6672</strong>.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold-sheen inline-flex items-center gap-2 rounded-sm bg-[#C5A869] px-5 py-3 text-sm font-semibold text-[#0A0A0A]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t.booking.openWhatsappNow}</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="rounded-sm border border-white/15 bg-[#1E1E22] px-5 py-3 text-sm font-medium text-[#F4F4F0]"
              >
                {t.booking.backToSite}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            {errorMsg && (
              <p
                role="alert"
                className="rounded-sm border border-red-500/40 bg-red-950/40 px-4 py-2.5 text-xs text-red-200"
              >
                {errorMsg}
              </p>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-xs font-medium text-[#F4F4F0]/80"
                >
                  {t.booking.nameLabel}
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder={t.booking.namePlaceholder}
                  className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#C5A869] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-service"
                  className="block text-xs font-medium text-[#F4F4F0]/80"
                >
                  {t.booking.serviceLabel}
                </label>
                <select
                  id="booking-service"
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-white focus:border-[#C5A869] focus:outline-none"
                >
                  {SERVICES.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.name} — {formatBRL(service.price)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="booking-unit"
                className="block text-xs font-medium text-[#F4F4F0]/80"
              >
                {t.booking.unitLabel}
              </label>
              <select
                id="booking-unit"
                value={unitId}
                onChange={(e) => setUnitId(e.target.value)}
                className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-white focus:border-[#C5A869] focus:outline-none"
              >
                {LOCATIONS.map((loc) => (
                  <option key={loc.id} value={loc.id}>
                    {loc.name} — {loc.cityState}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="booking-barber"
                  className="block text-xs font-medium text-[#F4F4F0]/80"
                >
                  {t.booking.barberLabel}
                </label>
                <select
                  id="booking-barber"
                  value={barberId}
                  onChange={(e) => setBarberId(e.target.value)}
                  className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-white focus:border-[#C5A869] focus:outline-none"
                >
                  {BARBERS.map((barber) => (
                    <option key={barber.id} value={barber.id}>
                      {barber.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="booking-date"
                  className="block text-xs font-medium text-[#F4F4F0]/80"
                >
                  {t.booking.dateLabel}
                </label>
                <input
                  id="booking-date"
                  type="date"
                  value={dateValue}
                  onChange={(e) => setDateValue(e.target.value)}
                  className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-white focus:border-[#C5A869] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-time"
                  className="block text-xs font-medium text-[#F4F4F0]/80"
                >
                  {t.booking.timeLabel}
                </label>
                <select
                  id="booking-time"
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-white focus:border-[#C5A869] focus:outline-none"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Inclusive TEA Toggle */}
            <div className="rounded-sm border border-[#1F4E3D] bg-[#0F1F19]/80 p-4">
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  checked={teaAdapted}
                  onChange={(e) => setTeaAdapted(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#C5A869]"
                />
                <div>
                  <span className="flex items-center gap-2 text-sm font-semibold text-white">
                    <HeartHandshake
                      className="h-4 w-4 text-[#8DE0B9]"
                      aria-hidden="true"
                    />
                    {t.booking.teaTitle}
                  </span>
                  <span className="mt-1 block text-xs text-[#F4F4F0]/75">
                    {t.booking.teaSub}
                  </span>
                </div>
              </label>

              {teaAdapted && (
                <div className="mt-4 space-y-3 border-t border-white/10 pt-4">
                  <p className="text-xs font-medium text-[#DFC486]">
                    {t.booking.sensorySelectLabel}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SENSORY_PREFERENCES.map((opt) => {
                      const active = selectedSensory.includes(opt);
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => toggleSensoryOption(opt)}
                          className={`rounded-sm border px-3 py-1.5 text-xs transition-colors ${
                            active
                              ? 'border-[#C5A869] bg-[#C5A869]/20 text-white'
                              : 'border-white/15 bg-[#0A0A0A]/60 text-[#F4F4F0]/75 hover:border-white/35'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  <div>
                    <label
                      htmlFor="sensory-notes"
                      className="block text-xs font-medium text-[#F4F4F0]/80"
                    >
                      {t.booking.sensoryNotesLabel}
                    </label>
                    <textarea
                      id="sensory-notes"
                      rows={2}
                      value={sensoryNotes}
                      onChange={(e) => setSensoryNotes(e.target.value)}
                      placeholder={t.booking.sensoryNotesPlaceholder}
                      className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#0A0A0A] px-3.5 py-2 text-xs text-white placeholder:text-white/35 focus:border-[#C5A869] focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col-reverse gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[#F4F4F0]/65">
                {t.booking.footerHint} · {selectedService.duration}
              </p>
              <button
                type="submit"
                className="btn-gold-sheen inline-flex items-center justify-center gap-2 rounded-sm bg-gradient-to-r from-[#C5A869] to-[#DFC486] px-6 py-3 text-sm font-semibold text-[#0A0A0A]"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>{t.booking.confirmWhatsapp}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
