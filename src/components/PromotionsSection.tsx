import React, { useState } from 'react';
import { Clock, ArrowUpRight } from 'lucide-react';
import {
  PROMO_OFFERS,
  buildWhatsAppUrl,
  formatBRL,
} from '../data/barbershopData';
import bgRitual from '../assets/images/bg_barber_ritual_1796650617162.jpg';
import type { BookingPrefill } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal } from './Reveal';
import { SectionBackdrop } from './SectionBackdrop';

interface PromotionsSectionProps {
  onBookPromo: (prefill: BookingPrefill) => void;
}

export const PromotionsSection: React.FC<PromotionsSectionProps> = ({
  onBookPromo,
}) => {
  const { t } = useLanguage();
  const [selectedSlots, setSelectedSlots] = useState<
    Record<string, { day: string; hour: string }>
  >(() => {
    const initial: Record<string, { day: string; hour: string }> = {};
    PROMO_OFFERS.forEach((offer) => {
      initial[offer.id] = { day: offer.days[0], hour: offer.hours[0] };
    });
    return initial;
  });

  const setDay = (promoId: string, day: string) => {
    setSelectedSlots((prev) => ({
      ...prev,
      [promoId]: { ...prev[promoId], day },
    }));
  };

  const setHour = (promoId: string, hour: string) => {
    setSelectedSlots((prev) => ({
      ...prev,
      [promoId]: { ...prev[promoId], hour },
    }));
  };

  return (
    <section
      id="promocoes"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-[#141416] py-20 sm:py-24"
    >
      <SectionBackdrop src={bgRitual} tone="graphite" opacityClassName="opacity-30" />
      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.18em] text-[#C5A869] uppercase">
                {t.promotions.kicker}
              </p>
              <h2
                className="font-display mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                {t.promotions.heading}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#F4F4F0]/75">
              {t.promotions.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PROMO_OFFERS.map((offer, idx) => {
            const slot = selectedSlots[offer.id];
            const directPromoUrl = buildWhatsAppUrl(
              [
                `Olá, Hunter - Barbearia Premium! Quero aproveitar a promoção de Horário Inteligente:`,
                ``,
                `*Oferta:* ${offer.title}`,
                `*Dia selecionado:* ${slot.day}`,
                `*Horário selecionado:* ${slot.hour}`,
                `*Valor promocional:* ${formatBRL(offer.promoPrice)}`,
              ].join('\n')
            );

            return (
              <Reveal key={offer.id} delayMs={idx * 80}>
                <article className="luxury-card flex h-full flex-col justify-between rounded-sm border border-[#C5A869]/30 bg-[#0A0A0A]/90 p-6 backdrop-blur-md sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C5A869]">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{offer.windowLabel}</span>
                      </span>
                      <span className="font-mono-tabular text-xs font-semibold text-[#8DE0B9]">
                        -{offer.discountPercent}%
                      </span>
                    </div>

                    <h3 className="font-display mt-4 text-2xl font-semibold text-white">
                      {offer.title}
                    </h3>

                    <div className="mt-3 flex items-baseline gap-3">
                      <span className="font-mono-tabular text-2xl font-semibold text-[#DFC486]">
                        {formatBRL(offer.promoPrice)}
                      </span>
                      <span className="font-mono-tabular text-sm text-[#F4F4F0]/45 line-through">
                        {formatBRL(offer.originalPrice)}
                      </span>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-[#F4F4F0]/75">
                      {offer.description}
                    </p>

                    {/* Day Selection */}
                    <div className="mt-5 border-t border-white/10 pt-4">
                      <p className="text-xs font-medium text-[#F4F4F0]/80">
                        {t.promotions.chooseDay}
                      </p>
                      <div className="mt-2 grid grid-cols-4 gap-1.5">
                        {offer.days.map((day) => {
                          const active = slot.day === day;
                          return (
                            <button
                              key={day}
                              type="button"
                              onClick={() => setDay(offer.id, day)}
                              className={`rounded-sm border py-1.5 text-xs font-medium transition-colors ${
                                active
                                  ? 'border-[#C5A869] bg-[#C5A869] text-[#0A0A0A]'
                                  : 'border-white/15 bg-[#141416] text-[#F4F4F0]/75 hover:border-white/35'
                              }`}
                            >
                              {day.slice(0, 3)}
                            </button>
                          );
                        })}
                      </div>

                      <p className="mt-3 text-xs font-medium text-[#F4F4F0]/80">
                        {t.promotions.chooseHour}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {offer.hours.map((hour) => {
                          const active = slot.hour === hour;
                          return (
                            <button
                              key={hour}
                              type="button"
                              onClick={() => setHour(offer.id, hour)}
                              className={`rounded-sm border px-2.5 py-1.5 font-mono-tabular text-xs font-medium transition-colors ${
                                active
                                  ? 'border-[#C5A869] bg-[#C5A869]/20 text-[#DFC486]'
                                  : 'border-white/15 bg-[#141416] text-[#F4F4F0]/75 hover:border-white/35'
                              }`}
                            >
                              {hour}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-2 border-t border-white/10 pt-4">
                    <a
                      href={directPromoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold-sheen inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#C5A869] px-4 py-3 text-xs font-semibold text-[#0A0A0A]"
                    >
                      <span>
                        {t.promotions.reserveWhatsapp} ({slot.day} · {slot.hour})
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        onBookPromo({
                          serviceId:
                            offer.id === 'promo-combo-smart'
                              ? 'combo-hunter'
                              : offer.id === 'promo-tea-calmo'
                                ? 'corte-infantil'
                                : 'corte-masculino',
                          teaAdapted: offer.id === 'promo-tea-calmo',
                          promoLabel: `${offer.title} (${slot.day} às ${slot.hour})`,
                          time: slot.hour,
                        })
                      }
                      className="w-full rounded-sm border border-white/10 bg-[#141416] py-2 text-xs font-medium text-[#F4F4F0]/80 transition-colors hover:border-[#C5A869]/40 hover:text-white"
                    >
                      {t.promotions.customizeBarber}
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
