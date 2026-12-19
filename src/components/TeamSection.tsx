import React from 'react';
import { HeartHandshake, MessageCircle } from 'lucide-react';
import { BARBERS, buildWhatsAppUrl } from '../data/barbershopData';
import { useLanguage } from '../i18n/LanguageContext';
import type { BookingPrefill } from '../types';
import { Reveal } from './Reveal';

interface TeamSectionProps {
  onSelectBarber: (prefill: BookingPrefill) => void;
}

export const TeamSection: React.FC<TeamSectionProps> = ({ onSelectBarber }) => {
  const { t } = useLanguage();
  return (
    <section
      id="equipe"
      className="scroll-mt-20 border-t border-white/10 bg-[#0A0A0A] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.18em] text-[#C5A869] uppercase">
                {t.team.kicker}
              </p>
              <h2
                className="font-display mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                {t.team.heading}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#F4F4F0]/75">
              {t.team.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {BARBERS.map((barber, idx) => {
            const directBarberUrl = buildWhatsAppUrl(
              `Olá, Hunter - Barbearia Premium! Gostaria de agendar um horário diretamente com o profissional *${barber.name}* (${barber.role}).`
            );

            return (
              <Reveal key={barber.id} delayMs={idx * 80}>
                <article className="luxury-card flex h-full flex-col justify-between overflow-hidden rounded-sm border border-white/10 bg-[#141416]">
                  <div>
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#1E1E22]">
                      <img
                        src={barber.image}
                        alt={`${barber.name} — ${barber.role}`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#141416] via-[#141416]/60 to-transparent" />
                    </div>

                    <div className="p-6">
                      <p className="text-xs font-medium text-[#C5A869]">
                        {barber.role} · {barber.experience}
                      </p>
                      <h3 className="font-display mt-1.5 text-2xl font-semibold text-white">
                        {barber.name}
                      </h3>
                      <p className="mt-3 text-xs leading-relaxed text-[#F4F4F0]/75">
                        {barber.bio}
                      </p>

                      <div className="mt-4 border-t border-white/10 pt-3">
                        <p className="text-xs text-[#F4F4F0]/80">
                          {barber.specialties.join(' · ')}
                        </p>
                        {barber.teaCertified && (
                          <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#8DE0B9]">
                            <HeartHandshake
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            <span>{t.team.teaCertified}</span>
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 border-t border-white/10 px-6 py-4">
                    <a
                      href={directBarberUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold-sheen inline-flex w-full items-center justify-center gap-2 rounded-sm bg-gradient-to-r from-[#C5A869] to-[#DFC486] px-4 py-2.5 text-xs font-semibold text-[#0A0A0A]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {t.team.bookWith} {barber.name.split(' ')[0]}
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={() => onSelectBarber({ barberId: barber.id })}
                      className="w-full rounded-sm border border-white/10 bg-[#0A0A0A] py-2 text-xs font-medium text-[#F4F4F0]/80 transition-colors hover:border-[#C5A869]/45 hover:text-white"
                    >
                      {t.team.chooseDateTea}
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
