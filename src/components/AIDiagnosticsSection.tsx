import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  History,
  MessageCircle,
  RotateCcw,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import {
  AMBASSADOR_LINE,
  CLUB_PLANS,
  PRODUCTS,
  SAMPLE_HAIR_HISTORIES,
  buildWhatsAppUrl,
  formatBRL,
} from '../data/barbershopData';
import bgLounge from '../assets/images/bg_barber_lounge_1796650618323.jpg';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal } from './Reveal';
import { SectionBackdrop } from './SectionBackdrop';

type FocusArea = 'Cabelo' | 'Barba' | 'Cabelo e Barba';

const FOCUS_OPTIONS: Array<{ id: FocusArea; title: string; subtitle: string }> = [
  {
    id: 'Cabelo',
    title: 'Somente Cabelo',
    subtitle: 'Avaliação de fios, couro cabeludo, limpeza e finalização.',
  },
  {
    id: 'Barba',
    title: 'Somente Barba',
    subtitle: 'Hidratação dos fios da barba, maciez e cuidado pós-lâmina.',
  },
  {
    id: 'Cabelo e Barba',
    title: 'Cabelo e Barba',
    subtitle: 'Protocolo integrado com produtos para fios, barba e pele.',
  },
];

const HAIR_TYPES = [
  'Liso',
  'Ondulado',
  'Cacheado',
  'Crespo',
  'Fino / Ralo',
] as const;

const BEARD_PROFILES = [
  'Barba curta / cerrada',
  'Barba cheia / longa',
  'Pele sensível à lâmina',
  'Fios ásperos ou ressecados',
] as const;

const GOALS_BY_FOCUS: Record<FocusArea, string[]> = {
  Cabelo: [
    'Controle de oleosidade',
    'Fortalecimento e raízes',
    'Definição e fixação matte',
    'Redução de frizz e volume',
  ],
  Barba: [
    'Maciez e alinhamento da barba',
    'Acalmar pele sensível pós-barba',
    'Ritual completo de barba e pele',
    'Perfumação amadeirada duradoura',
  ],
  'Cabelo e Barba': [
    'Rotina completa cabelo e barba',
    'Controle de oleosidade e pele sensível',
    'Definição matte e alinhamento da barba',
    'Hidratação profunda com bioativos amazônicos',
  ],
};

interface RecommendedProduct {
  id: string;
  name: string;
  price: number;
  howToUse: string;
}

export const AIDiagnosticsSection: React.FC = () => {
  const { t } = useLanguage();
  const [activeProfileIdx, setActiveProfileIdx] = useState(0);
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [focusArea, setFocusArea] = useState<FocusArea>('Cabelo e Barba');
  const [hairType, setHairType] = useState<string>(HAIR_TYPES[1]);
  const [beardProfile, setBeardProfile] = useState<string>(BEARD_PROFILES[0]);
  const [goal, setGoal] = useState<string>(GOALS_BY_FOCUS['Cabelo e Barba'][0]);

  const activeHistory = SAMPLE_HAIR_HISTORIES[activeProfileIdx];
  const availableGoals = GOALS_BY_FOCUS[focusArea];

  const handleSelectFocus = (nextFocus: FocusArea) => {
    setFocusArea(nextFocus);
    setGoal(GOALS_BY_FOCUS[nextFocus][0]);
  };

  const recommendation = useMemo(() => {
    const items: RecommendedProduct[] = [];

    const addItem = (
      id: string,
      name: string,
      price: number,
      howToUse: string
    ) => {
      if (!items.some((i) => i.id === id)) {
        items.push({ id, name, price, howToUse });
      }
    };

    const shampoo = PRODUCTS[3]; // Shampoo Fortificante Hunter
    const pomada = PRODUCTS[0]; // Pomada Modeladora Matte Hunter
    const oleo = PRODUCTS[1]; // Óleo Hidratante de Barba Hunter
    const balm = PRODUCTS[2]; // Balm Pós-Barba Calmante Hunter
    const kitCompleto = AMBASSADOR_LINE[0]; // Kit Hunter Amazônia Completo
    const kitBarba = AMBASSADOR_LINE[1]; // Kit Hunter Barba e Ritual
    const elixir = AMBASSADOR_LINE[2]; // Elixir e Perfume Sólido Hunter

    if (focusArea === 'Cabelo') {
      addItem(
        shampoo.id,
        shampoo.name,
        shampoo.price,
        'Aplique no cabelo úmido durante o banho, massageie o couro cabeludo por 1 a 2 minutos para ativar o jaborandi e enxágue bem.'
      );

      if (
        goal === 'Definição e fixação matte' ||
        hairType === 'Liso' ||
        hairType === 'Ondulado' ||
        hairType === 'Fino / Ralo'
      ) {
        addItem(
          pomada.id,
          pomada.name,
          pomada.price,
          'Aqueça uma pequena quantidade (tamanho de uma ervilha) entre os dedos e espalhe nos fios secos ou levemente úmidos modelando o penteado.'
        );
      } else {
        addItem(
          pomada.id,
          pomada.name,
          pomada.price,
          'Com os fios úmidos, aplique pequena porção nas mãos e distribua do meio às pontas para selar o frizz sem pesar.'
        );
      }
    } else if (focusArea === 'Barba') {
      if (goal === 'Ritual completo de barba e pele') {
        addItem(
          kitBarba.id,
          kitBarba.name,
          kitBarba.price,
          'Umedeça a toalha facial com água morna por 2 minutos sobre o rosto para abrir os poros; após o barbear, aplique o Balm calmante e finalize os fios com 3 a 5 gotas do Óleo de Copaíba.'
        );
      } else {
        if (
          goal === 'Acalmar pele sensível pós-barba' ||
          beardProfile === 'Pele sensível à lâmina'
        ) {
          addItem(
            balm.id,
            balm.name,
            balm.price,
            'Logo após barbear ou alinhar o pescoço e bochechas, aplique uma fina camada sobre a pele limpa até completa absorção, sem enxaguar.'
          );
        }

        if (
          goal === 'Maciez e alinhamento da barba' ||
          beardProfile === 'Barba cheia / longa' ||
          beardProfile === 'Fios ásperos ou ressecados' ||
          items.length === 0
        ) {
          addItem(
            oleo.id,
            oleo.name,
            oleo.price,
            'Pingue de 3 a 6 gotas na palma da mão, esfregue e massageie da pele sob a barba até as pontas dos fios, de preferência após o banho.'
          );
        }

        if (goal === 'Perfumação amadeirada duradoura') {
          addItem(
            elixir.id,
            elixir.name,
            elixir.price,
            'Borrife o Elixir no pescoço e pulsos após finalizar a barba; use o Perfume Sólido de bolso ao longo do dia para reforçar as notas de breu-branco.'
          );
        } else if (items.length < 2) {
          addItem(
            balm.id,
            balm.name,
            balm.price,
            'Use diariamente após a limpeza facial ou barbear para acalmar a pele, fechar os poros e prevenir pelos encravados.'
          );
        }
      }
    } else {
      // Cabelo e Barba
      if (goal === 'Rotina completa cabelo e barba') {
        addItem(
          kitCompleto.id,
          kitCompleto.name,
          kitCompleto.price,
          'Use a Pomada Matte nos cabelos limpos e secos; aplique o Balm Pós-Barba na pele recém-barbeada, finalize a barba com 3 a 5 gotas do Óleo Bioativos e alinhe com o pente de madeira.'
        );
      } else {
        addItem(
          shampoo.id,
          shampoo.name,
          shampoo.price,
          'Lave cabelo e couro cabeludo com movimentos circulares suaves, deixando agir por 1 minuto antes de enxaguar.'
        );
        addItem(
          pomada.id,
          pomada.name,
          pomada.price,
          'Modele o cabelo seco ou levemente úmido usando pequena quantidade aquecida nas mãos para acabamento natural sem brilho.'
        );
        if (
          goal === 'Controle de oleosidade e pele sensível' ||
          beardProfile === 'Pele sensível à lâmina'
        ) {
          addItem(
            balm.id,
            balm.name,
            balm.price,
            'Após o barbear ou contorno, espalhe o Balm nas áreas raspadas para reduzir vermelhidão e hidratar sem obstruir os poros.'
          );
        } else {
          addItem(
            oleo.id,
            oleo.name,
            oleo.price,
            'Aplique de 3 a 5 gotas na barba úmida ou seca, massageando da raiz às pontas para alinhar os fios e nutrir a pele.'
          );
        }
      }
    }

    const totalEstimate = items.reduce((sum, item) => sum + item.price, 0);

    const recommendedPlan =
      focusArea === 'Cabelo e Barba'
        ? CLUB_PLANS[2]
        : focusArea === 'Barba'
          ? CLUB_PLANS[1]
          : CLUB_PLANS[0];

    const protocolSummary =
      focusArea === 'Cabelo'
        ? `Foco em cabelo (${hairType}): limpeza equilibrada na raiz com jaborandi e finalização controlada com manteiga de murumuru e cera de carnaúba.`
        : focusArea === 'Barba'
          ? `Foco em barba (${beardProfile}): nutrição profunda com copaíba e andiroba aliada à proteção dérmica calmante com pracaxi.`
          : `Foco integrado em cabelo (${hairType}) e barba (${beardProfile}): rotina coordenada para limpeza capilar, modelagem matte, maciez dos fios da barba e proteção da pele.`;

    return {
      items,
      totalEstimate,
      plan: recommendedPlan,
      protocol: protocolSummary,
    };
  }, [focusArea, hairType, beardProfile, goal]);

  const profileSummaryLine = useMemo(() => {
    if (focusArea === 'Cabelo') return `Cabelo (${hairType})`;
    if (focusArea === 'Barba') return `Barba (${beardProfile})`;
    return `Cabelo (${hairType}) e Barba (${beardProfile})`;
  }, [focusArea, hairType, beardProfile]);

  const diagnosisWhatsAppUrl = useMemo(() => {
    const productLines = recommendation.items.map(
      (item, idx) =>
        `${idx + 1}. *${item.name}* — ${formatBRL(item.price)}\n   _Como usar:_ ${item.howToUse}`
    );

    return buildWhatsAppUrl(
      [
        `Olá, Hunter - Barbearia Premium! Concluí meu *Diagnóstico Capilar por IA* no site e tenho interesse em adquirir os Produtos Hunter indicados:`,
        ``,
        `*Área escolhida:* ${focusArea}`,
        `*Perfil avaliado:* ${profileSummaryLine}`,
        `*Objetivo principal:* ${goal}`,
        ``,
        `*Produtos Hunter indicados e modo de uso:*`,
        ...productLines,
        ``,
        `*Investimento total dos produtos:* ${formatBRL(recommendation.totalEstimate)}`,
        `*Plano Clube Hunter sugerido:* ${recommendation.plan.name} (${formatBRL(recommendation.plan.monthlyPrice)}/mês)`,
        ``,
        `Gostaria de confirmar a disponibilidade para finalizar a compra.`,
      ].join('\n')
    );
  }, [focusArea, profileSummaryLine, goal, recommendation]);

  return (
    <section
      id="diagnostico-ia"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-[#141416] py-20 sm:py-24"
    >
      <SectionBackdrop
        src={bgLounge}
        tone="graphite"
        opacityClassName="opacity-35"
      />
      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.18em] text-[#C5A869] uppercase">
                {t.diagnostics.kicker}
              </p>
              <h2
                className="font-display mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                {t.diagnostics.heading}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#F4F4F0]/75">
              {t.diagnostics.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left Column: Hair History Profile */}
          <Reveal delayMs={60} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-sm border border-white/10 bg-[#0A0A0A]/90 p-6 backdrop-blur-md sm:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#C5A869] uppercase">
                    <History className="h-4 w-4" aria-hidden="true" />
                    <span>{t.diagnostics.clientRecord}</span>
                  </div>

                  {/* Interactive switcher between sample profiles */}
                  <div className="flex items-center gap-1 rounded-sm border border-white/10 bg-[#141416] p-1">
                    {SAMPLE_HAIR_HISTORIES.map((profile, idx) => (
                      <button
                        key={profile.id}
                        type="button"
                        onClick={() => setActiveProfileIdx(idx)}
                        className={`rounded-sm px-2.5 py-1 text-xs font-medium transition-colors ${
                          activeProfileIdx === idx
                            ? 'bg-[#C5A869] text-[#0A0A0A]'
                            : 'text-[#F4F4F0]/70 hover:text-white'
                        }`}
                      >
                        {idx === 0 ? t.diagnostics.tabExecutive : t.diagnostics.tabTea}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-b border-white/10 pb-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-[#C5A869]/40 bg-[#141416] text-[#DFC486]">
                      <UserCheck className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-white">
                        {activeHistory.clientName}
                      </h3>
                      <p className="text-xs text-[#F4F4F0]/65">
                        {t.diagnostics.lastVisit}: {activeHistory.lastVisit} ·{' '}
                        {t.diagnostics.barber}: {activeHistory.barberName}
                      </p>
                    </div>
                  </div>
                </div>

                <dl className="mt-5 space-y-4 text-sm">
                  <div>
                    <dt className="text-xs font-medium text-[#C5A869]">
                      {t.diagnostics.cutFormula}
                    </dt>
                    <dd className="mt-1 leading-relaxed text-[#F4F4F0]/85">
                      {activeHistory.cutFormula}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#C5A869]">
                      {t.diagnostics.beardSpec}
                    </dt>
                    <dd className="mt-1 leading-relaxed text-[#F4F4F0]/85">
                      {activeHistory.beardSpec}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#C5A869]">
                      {t.diagnostics.sensoryPref}
                    </dt>
                    <dd className="mt-1 leading-relaxed text-[#F4F4F0]/85">
                      {activeHistory.sensoryNote}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <p className="font-mono-tabular text-xs text-[#8DE0B9]">
                  {activeHistory.recommendedInterval}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Interactive Intelligent Diagnostics */}
          <Reveal delayMs={120} className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-sm border border-[#C5A869]/35 bg-[#0A0A0A]/90 p-6 backdrop-blur-md sm:p-8">
              <div>
                {/* Step Progress Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#DFC486] uppercase">
                    <Sparkles
                      className="h-4 w-4 text-[#C5A869]"
                      aria-hidden="true"
                    />
                    <span>{t.diagnostics.widgetTitle}</span>
                  </div>

                  <div className="flex items-center gap-2 font-mono-tabular text-xs text-[#F4F4F0]/70">
                    <span className={step === 1 ? 'text-[#DFC486]' : ''}>
                      01
                    </span>
                    <span>/</span>
                    <span className={step === 2 ? 'text-[#DFC486]' : ''}>
                      02
                    </span>
                    <span>/</span>
                    <span className={step === 3 ? 'text-[#DFC486]' : ''}>
                      03
                    </span>
                    <span>/</span>
                    <span className={step === 4 ? 'text-[#8DE0B9]' : ''}>
                      {t.diagnostics.resultLabel}
                    </span>
                  </div>
                </div>

                {/* Step 1: Select Cabelo, Barba, or Cabelo e Barba */}
                {step === 1 && (
                  <div className="mt-6">
                    <h3 className="font-display text-2xl font-semibold text-white">
                      {t.diagnostics.step1Title}
                    </h3>
                    <p className="mt-2 text-sm text-[#F4F4F0]/70">
                      {t.diagnostics.step1Sub}
                    </p>
                    <div className="mt-6 grid grid-cols-1 gap-3">
                      {FOCUS_OPTIONS.map((option) => {
                        const selected = focusArea === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => handleSelectFocus(option.id)}
                            className={`flex items-center justify-between gap-4 rounded-sm border px-5 py-4 text-left transition-colors ${
                              selected
                                ? 'border-[#C5A869] bg-[#C5A869]/15 text-white'
                                : 'border-white/10 bg-[#141416] text-[#F4F4F0]/80 hover:border-white/30'
                            }`}
                          >
                            <div>
                              <p className="text-sm font-semibold text-white">
                                {option.title}
                              </p>
                              <p className="mt-1 text-xs text-[#F4F4F0]/65">
                                {option.subtitle}
                              </p>
                            </div>
                            {selected && (
                              <Check
                                className="h-4 w-4 shrink-0 text-[#DFC486]"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Step 2: Profile details based on Focus Area */}
                {step === 2 && (
                  <div className="mt-6 space-y-6">
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-white">
                        Passo 2 de 3 — Conte sobre{' '}
                        {focusArea === 'Cabelo'
                          ? 'o seu cabelo'
                          : focusArea === 'Barba'
                            ? 'a sua barba e pele'
                            : 'o seu cabelo e a sua barba'}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#F4F4F0]/70">
                        Essas informações definem a textura e os bioativos mais
                        eficazes para o seu caso.
                      </p>
                    </div>

                    {(focusArea === 'Cabelo' ||
                      focusArea === 'Cabelo e Barba') && (
                      <div>
                        <p className="text-xs font-semibold tracking-[0.12em] text-[#C5A869] uppercase">
                          Tipo de Cabelo
                        </p>
                        <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                          {HAIR_TYPES.map((option) => {
                            const selected = hairType === option;
                            return (
                              <button
                                key={option}
                                type="button"
                                onClick={() => setHairType(option)}
                                className={`flex items-center justify-between rounded-sm border px-3.5 py-3 text-left text-xs font-medium transition-colors sm:text-sm ${
                                  selected
                                    ? 'border-[#C5A869] bg-[#C5A869]/15 text-white'
                                    : 'border-white/10 bg-[#141416] text-[#F4F4F0]/80 hover:border-white/30'
                                }`}
                              >
                                <span>{option}</span>
                                {selected && (
                                  <Check
                                    className="h-3.5 w-3.5 shrink-0 text-[#DFC486]"
                                    aria-hidden="true"
                                  />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {(focusArea === 'Barba' ||
                      focusArea === 'Cabelo e Barba') && (
                      <div>
                        <p className="text-xs font-semibold tracking-[0.12em] text-[#C5A869] uppercase">
                          Perfil de Barba e Pele
                        </p>
                        <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          {BEARD_PROFILES.map((option) => {
                            const selected = beardProfile === option;
                            return (
                              <button
                                key={option}
                                type="button"
                                onClick={() => setBeardProfile(option)}
                                className={`flex items-center justify-between rounded-sm border px-3.5 py-3 text-left text-xs font-medium transition-colors sm:text-sm ${
                                  selected
                                    ? 'border-[#C5A869] bg-[#C5A869]/15 text-white'
                                    : 'border-white/10 bg-[#141416] text-[#F4F4F0]/80 hover:border-white/30'
                                }`}
                              >
                                <span>{option}</span>
                                {selected && (
                                  <Check
                                    className="h-3.5 w-3.5 shrink-0 text-[#DFC486]"
                                    aria-hidden="true"
                                  />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Step 3: Goal */}
                {step === 3 && (
                  <div className="mt-6">
                    <h3 className="font-display text-2xl font-semibold text-white">
                      Passo 3 de 3 — Qual resultado você busca agora?
                    </h3>
                    <p className="mt-2 text-sm text-[#F4F4F0]/70">
                      Selecionamos os objetivos específicos para{' '}
                      <span className="font-medium text-[#DFC486]">
                        {focusArea}
                      </span>{' '}
                      para montar seu guia de uso.
                    </p>
                    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {availableGoals.map((option) => {
                        const selected = goal === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setGoal(option)}
                            className={`flex items-center justify-between rounded-sm border px-4 py-3.5 text-left text-sm font-medium transition-colors ${
                              selected
                                ? 'border-[#C5A869] bg-[#C5A869]/15 text-white'
                                : 'border-white/10 bg-[#141416] text-[#F4F4F0]/80 hover:border-white/30'
                            }`}
                          >
                            <span>{option}</span>
                            {selected && (
                              <Check
                                className="h-4 w-4 shrink-0 text-[#DFC486]"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Step 4: Personalized Recommendation + How to Use + WhatsApp Purchase Summary */}
                {step === 4 && (
                  <div className="mt-6 space-y-5">
                    <div>
                      <p className="text-xs font-medium text-[#8DE0B9]">
                        {focusArea} · {profileSummaryLine} · {goal}
                      </p>
                      <h3 className="font-display mt-1.5 text-2xl font-semibold text-white">
                        {t.diagnostics.step4Heading}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#F4F4F0]/80">
                        {recommendation.protocol}
                      </p>
                    </div>

                    <div className="space-y-3">
                      {recommendation.items.map((item, idx) => (
                        <div
                          key={item.id}
                          className="rounded-sm border border-white/10 bg-[#141416] p-4"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <p className="text-sm font-semibold text-white">
                              <span className="mr-2 font-mono-tabular text-xs text-[#C5A869]">
                                0{idx + 1}
                              </span>
                              {item.name}
                            </p>
                            <span className="shrink-0 font-mono-tabular text-sm font-semibold text-[#DFC486]">
                              {formatBRL(item.price)}
                            </span>
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-[#F4F4F0]/75">
                            <span className="font-semibold text-[#8DE0B9]">
                              {t.diagnostics.howToUse}:{' '}
                            </span>
                            {item.howToUse}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="rounded-sm border border-[#C5A869]/35 bg-[#141416] p-4">
                        <p className="text-xs font-semibold text-[#C5A869] uppercase">
                          {t.diagnostics.cartSummaryTitle}
                        </p>
                        <p className="mt-2 font-mono-tabular text-xl font-semibold text-[#DFC486]">
                          {formatBRL(recommendation.totalEstimate)}
                        </p>
                        <p className="mt-1 text-xs text-[#F4F4F0]/70">
                          {recommendation.items.length}{' '}
                          {recommendation.items.length === 1
                            ? t.products.itemSingular
                            : t.products.itemPlural}
                        </p>
                      </div>

                      <div className="rounded-sm border border-[#1F4E3D] bg-[#0F1F19] p-4">
                        <p className="text-xs font-semibold text-[#8DE0B9] uppercase">
                          {t.diagnostics.clubAltTitle}
                        </p>
                        <p className="mt-2 text-base font-semibold text-white">
                          {recommendation.plan.name} ·{' '}
                          <span className="font-mono-tabular text-[#DFC486]">
                            {formatBRL(recommendation.plan.monthlyPrice)}
                            {t.club.perMonth}
                          </span>
                        </p>
                        <p className="mt-1 text-xs text-[#F4F4F0]/75">
                          {recommendation.plan.bioactives}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Navigation Footer */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                {step > 1 && step < 4 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3 | 4)}
                    className="rounded-sm border border-white/15 bg-[#141416] px-4 py-2.5 text-xs font-semibold text-[#F4F4F0] hover:border-white/35"
                  >
                    {t.diagnostics.back}
                  </button>
                ) : step === 4 ? (
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-white/15 bg-[#141416] px-4 py-2.5 text-xs font-semibold text-[#F4F4F0] hover:border-white/35"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.diagnostics.redo}</span>
                  </button>
                ) : (
                  <span className="text-xs text-[#F4F4F0]/55">
                    {t.diagnostics.instantHint}
                  </span>
                )}

                {step < 4 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => (s + 1) as 1 | 2 | 3 | 4)}
                    className="btn-gold-sheen inline-flex items-center gap-2 rounded-sm bg-[#C5A869] px-5 py-2.5 text-xs font-semibold text-[#0A0A0A]"
                  >
                    <span>
                      {step === 3
                        ? t.diagnostics.seeProducts
                        : t.diagnostics.next}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                ) : (
                  <a
                    href={diagnosisWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold-sheen inline-flex items-center gap-2 rounded-sm bg-gradient-to-r from-[#C5A869] to-[#DFC486] px-5 py-3 text-xs font-semibold text-[#0A0A0A]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{t.diagnostics.sendSummary}</span>
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
