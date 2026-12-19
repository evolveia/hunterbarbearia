import React from 'react';
import { ArrowUpRight, Building2, Check, Leaf } from 'lucide-react';
import {
  CLUB_PLANS,
  buildWhatsAppUrl,
  formatBRL,
} from '../data/barbershopData';
import bgBotanicals from '../assets/images/bg_barber_botanicals_1796650618884.jpg';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal } from './Reveal';
import { SectionBackdrop } from './SectionBackdrop';

export const BoxClubSection: React.FC = () => {
  const { t } = useLanguage();
  const franchiseWhatsAppUrl = buildWhatsAppUrl(
    'Olá, Hunter - Barbearia Premium! Tenho interesse em conhecer o modelo de Franquia Hunter.'
  );

  return (
    <section
      id="clube-hunter"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-gradient-to-b from-[#141416] via-[#0F1B17] to-[#0A0A0A] py-20 sm:py-24"
    >
      <SectionBackdrop src={bgBotanicals} tone="emerald" opacityClassName="opacity-35" />
      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#8DE0B9] uppercase">
                <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.club.kicker}</span>
              </div>
              <h2
                className="font-display mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                {t.club.heading}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#F4F4F0]/80">
              {t.club.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {CLUB_PLANS.map((plan, idx) => {
            const subscribeUrl = buildWhatsAppUrl(
              [
                `Olá, Hunter - Barbearia Premium! Quero assinar o *Clube de Assinatura de Produtos Hunter*:`,
                ``,
                `*Plano escolhido:* ${plan.name} (${formatBRL(plan.monthlyPrice)}/mês)`,
                `*Bioativos:* ${plan.bioactives}`,
                `*Incluso:* ${plan.productsIncluded[0]}`,
                ``,
                `Gostaria de ativar minha assinatura.`,
              ].join('\n')
            );

            return (
              <Reveal key={plan.id} delayMs={idx * 80}>
                <article
                  className={`luxury-card flex h-full flex-col justify-between rounded-sm border p-6 backdrop-blur-md sm:p-8 ${
                    plan.featured
                      ? 'border-[#C5A869] bg-[#141416]/90'
                      : 'border-white/15 bg-[#0A0A0A]/85'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold tracking-[0.14em] text-[#C5A869] uppercase">
                        {plan.featured ? t.club.mostPopular : t.club.monthlyPlan}
                      </span>
                      <span className="text-xs text-[#8DE0B9]">
                        Produtos Hunter
                      </span>
                    </div>

                    <h3 className="font-display mt-3 text-3xl font-semibold text-white">
                      {plan.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#F4F4F0]/70">
                      {plan.subtitle}
                    </p>

                    <div className="mt-5 flex items-baseline gap-1 border-b border-white/10 pb-5">
                      <span className="font-mono-tabular text-3xl font-semibold text-[#DFC486]">
                        {formatBRL(plan.monthlyPrice)}
                      </span>
                      <span className="text-xs text-[#F4F4F0]/60">
                        {t.club.perMonth}
                      </span>
                    </div>

                    <p className="mt-4 text-xs font-medium text-[#8DE0B9]">
                      {t.club.activesLabel}: {plan.bioactives}
                    </p>

                    <div className="mt-5">
                      <p className="text-xs font-semibold text-white uppercase">
                        {t.club.inBoxTitle}
                      </p>
                      <ul className="mt-2.5 space-y-2">
                        {plan.productsIncluded.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs leading-relaxed text-[#F4F4F0]/80"
                          >
                            <Check
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8DE0B9]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 border-t border-white/10 pt-4">
                      <p className="text-xs font-semibold text-[#C5A869] uppercase">
                        {t.club.perksTitle}
                      </p>
                      <ul className="mt-2.5 space-y-2">
                        {plan.barbershopPerks.map((perk) => (
                          <li
                            key={perk}
                            className="flex items-start gap-2 text-xs leading-relaxed text-[#F4F4F0]/80"
                          >
                            <Check
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C5A869]"
                              aria-hidden="true"
                            />
                            <span>{perk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-7 pt-2">
                    <a
                      href={subscribeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`btn-gold-sheen inline-flex w-full items-center justify-center gap-2 rounded-sm px-5 py-3.5 text-xs font-semibold transition-colors ${
                        plan.featured
                          ? 'bg-gradient-to-r from-[#C5A869] to-[#DFC486] text-[#0A0A0A]'
                          : 'border border-[#C5A869]/55 bg-[#141416] text-[#DFC486] hover:bg-[#C5A869] hover:text-[#0A0A0A]'
                      }`}
                    >
                      <span>{t.club.subscribeCta}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Franchise Callout Block */}
        <Reveal delayMs={120}>
          <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-sm border border-[#C5A869]/40 bg-[#0A0A0A]/90 p-6 backdrop-blur-md sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#C5A869] uppercase">
                <Building2 className="h-4 w-4" aria-hidden="true" />
                <span>{t.club.franchiseBadge}</span>
              </div>
              <h3 className="font-display mt-2 text-2xl font-semibold text-white">
                {t.club.franchiseTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#F4F4F0]/75">
                {t.club.franchiseDescription}
              </p>
            </div>
            <a
              href={franchiseWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-sheen inline-flex shrink-0 items-center gap-2 rounded-sm border border-[#C5A869] bg-[#C5A869] px-6 py-3.5 text-xs font-semibold whitespace-nowrap text-[#0A0A0A]"
            >
              <span>{t.club.franchiseCta}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
