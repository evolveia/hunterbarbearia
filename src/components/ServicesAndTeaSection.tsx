import React from 'react';
import { ArrowUpRight, Check, HeartHandshake, Scissors } from 'lucide-react';
import {
  SERVICES,
  TEA_PILLARS,
  formatBRL,
} from '../data/barbershopData';
import bgTools from '../assets/images/bg_barber_tools_1796650617550.jpg';
import type { BookingPrefill } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal } from './Reveal';
import { SectionBackdrop } from './SectionBackdrop';

interface ServicesAndTeaSectionProps {
  onSelectService: (prefill: BookingPrefill) => void;
}

export const ServicesAndTeaSection: React.FC<ServicesAndTeaSectionProps> = ({
  onSelectService,
}) => {
  const { t } = useLanguage();
  return (
    <section
      id="servicos"
      className="relative overflow-hidden border-t border-white/10 bg-[#0A0A0A] py-20 sm:py-24"
    >
      <SectionBackdrop src={bgTools} tone="obsidian" opacityClassName="opacity-35" />
      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.18em] text-[#C5A869] uppercase">
                {t.services.kicker}
              </p>
              <h2
                className="font-display mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                {t.services.heading}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#F4F4F0]/75">
              {t.services.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Balanced Services Grid (3 top + 2 bottom on desktop) */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {SERVICES.map((service, idx) => {
            const isFeatured = idx === 2;
            const spanClass =
              idx < 3
                ? 'lg:col-span-2'
                : idx === 3
                  ? 'lg:col-span-3'
                  : 'md:col-span-2 lg:col-span-3';
            return (
              <Reveal key={service.id} delayMs={idx * 70} className={spanClass}>
                <article
                  className={`luxury-card flex h-full flex-col justify-between overflow-hidden rounded-sm border backdrop-blur-md ${
                    isFeatured
                      ? 'border-[#C5A869]/50 bg-[#141416]/92'
                      : 'border-white/10 bg-[#141416]/88'
                  }`}
                >
                  <div>
                    <div className="relative h-48 w-full overflow-hidden bg-[#0A0A0A] sm:h-52">
                      <img
                        src={service.image}
                        alt={service.name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#141416] via-[#141416]/45 to-transparent" />
                      <div className="absolute right-5 bottom-3 left-5 flex items-center justify-between gap-4">
                        <span className="font-mono-tabular text-xs font-medium text-[#C5A869]">
                          {service.index} · {service.duration}
                        </span>
                        <span className="font-mono-tabular text-lg font-semibold text-[#DFC486]">
                          {formatBRL(service.price)}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 pt-4 sm:px-7">
                      <h3 className="font-display text-2xl font-semibold text-white">
                        {service.name}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#F4F4F0]/75">
                        {service.description}
                      </p>

                      <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                        {service.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-center gap-2.5 text-xs text-[#F4F4F0]/80"
                          >
                            <Check
                              className="h-3.5 w-3.5 shrink-0 text-[#C5A869]"
                              aria-hidden="true"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-white/10 px-6 py-4 sm:px-7">
                    <span className="text-xs text-[#F4F4F0]/60">
                      {t.services.teaCompatible}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onSelectService({ serviceId: service.id })
                      }
                      className="inline-flex items-center gap-1.5 rounded-sm border border-[#C5A869]/45 bg-[#1E1E22] px-4 py-2 text-xs font-semibold whitespace-nowrap text-[#DFC486] transition-colors hover:bg-[#C5A869] hover:text-[#0A0A0A]"
                    >
                      <Scissors className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.services.book}</span>
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Dedicated Inclusive TEA & Neurodivergent Block */}
        <Reveal delayMs={120}>
          <div
            id="inclusao-tea"
            className="mt-14 scroll-mt-24 rounded-sm border border-[#1F4E3D]/80 bg-gradient-to-br from-[#10241D]/95 via-[#141416]/92 to-[#141416]/92 p-6 backdrop-blur-md sm:p-10"
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#8DE0B9] uppercase">
                  <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                  <span>{t.services.teaKicker}</span>
                </div>

                <h3
                  className="font-display mt-3 text-2xl font-semibold text-white sm:text-3xl"
                  style={{ textWrap: 'balance' }}
                >
                  {t.services.teaHeading}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#F4F4F0]/80 sm:text-base">
                  {t.services.teaDescription}
                </p>

                <button
                  type="button"
                  onClick={() =>
                    onSelectService({
                      serviceId: 'corte-infantil',
                      teaAdapted: true,
                    })
                  }
                  className="btn-gold-sheen mt-7 inline-flex items-center gap-2 rounded-sm bg-[#C5A869] px-5 py-3 text-sm font-semibold whitespace-nowrap text-[#0A0A0A] transition-transform hover:brightness-105 active:scale-[0.98]"
                >
                  <span>{t.services.teaCta}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                {TEA_PILLARS.map((pillar) => (
                  <div
                    key={pillar.id}
                    className="rounded-sm border border-white/10 bg-[#0A0A0A]/65 p-5"
                  >
                    <span className="font-mono-tabular text-xs font-medium text-[#C5A869]">
                      {pillar.index}
                    </span>
                    <h4 className="mt-2 text-base font-semibold text-white">
                      {pillar.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#F4F4F0]/75">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
