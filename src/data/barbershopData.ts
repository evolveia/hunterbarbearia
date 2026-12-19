import barberLucasImg from '../assets/images/barber_lucas_1796646993464.jpg';
import barberMatheusImg from '../assets/images/barber_matheus_1796646992947.jpg';
import barberRafaelImg from '../assets/images/barber_rafael_1796646993911.jpg';
import heroBarberCraftImg from '../assets/images/hero_barber_craft_1796646992293.jpg';
import heroAmazonBotanicalImg from '../assets/images/hero_amazon_botanical_1796646992530.jpg';
import heroSlowmoPosterImg from '../assets/images/hero_slowmo_steam_1796646993064.jpg';
import kitHunterCompletoImg from '../assets/images/kit_embaixador_completo_1796650177755.jpg';
import kitHunterBarbaImg from '../assets/images/kit_embaixador_barba_1796650178237.jpg';
import produtoHunterElixirImg from '../assets/images/produto_embaixador_elixir_1796650179890.jpg';
import serviceCorteSignatureImg from '../assets/images/service_corte_signature_1796659045296.jpg';
import serviceBarbaTerapiaImg from '../assets/images/service_barba_terapia_1796659045735.jpg';
import serviceComboHunterImg from '../assets/images/service_combo_number_one_1796659046678.jpg';
import serviceCorteInfantilImg from '../assets/images/service_corte_infantil_1796659046215.jpg';
import serviceVisagismoAcabamentoImg from '../assets/images/service_visagismo_acabamento_1796659046427.jpg';
import type {
  AmbassadorProductItem,
  BarberProfile,
  ClubPlan,
  HairHistoryProfile,
  ProductItem,
  PromoOffer,
  ServiceItem,
  StoreLocation,
  TeaPillar,
} from '../types';

export const LOCATIONS: StoreLocation[] = [
  {
    id: 'shopping-metropole',
    name: 'Shopping Metrópole Ananindeua',
    shortName: 'Shopping Metrópole',
    neighborhood: 'Coqueiro',
    address:
      'Rod. BR-316, Km 4, nº 4500 – Coqueiro, Ananindeua – PA, CEP 67113-970',
    shortAddress: 'Rod. BR-316, Km 4, 4500 · Ananindeua – PA',
    cityState: 'Ananindeua – PA',
    cep: '67113-970',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Shopping+Metropole+Ananindeua+BR-316+Km+4+4500+PA',
    mapsEmbedUrl:
      'https://www.google.com/maps?q=Shopping+Metr%C3%B3pole+Ananindeua,+Rod.+BR-316,+Km+4,+4500,+PA&output=embed',
    hoursWeekday: 'Segunda a Sábado: 09h00 às 21h00',
    hoursSunday: 'Domingo: 09h00 às 13h00',
  },
  {
    id: 'shopping-grao-para',
    name: 'Shopping Bosque Grão-Pará',
    shortName: 'Shopping Grão-Pará',
    neighborhood: 'Val-de-Cans',
    address:
      'Av. Centenário, 1052 – Val-de-Cans, Belém – PA, CEP 66640-150',
    shortAddress: 'Av. Centenário, 1052 · Belém – PA',
    cityState: 'Belém – PA',
    cep: '66640-150',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Shopping+Bosque+Grao-Para+Av+Centenario+1052+Belem+PA',
    mapsEmbedUrl:
      'https://www.google.com/maps?q=Shopping+Bosque+Gr%C3%A3o-Par%C3%A1,+Av.+Centen%C3%A1rio,+1052,+Bel%C3%A9m+-+PA&output=embed',
    hoursWeekday: 'Segunda a Sábado: 09h00 às 21h00',
    hoursSunday: 'Domingo: 09h00 às 13h00',
  },
  {
    id: 'shopping-boulevard',
    name: 'Boulevard Shopping Belém',
    shortName: 'Boulevard Shopping',
    neighborhood: 'Reduto',
    address:
      'Av. Visconde de Souza Franco, 776 – Reduto, Belém – PA, CEP 66053-000',
    shortAddress: 'Av. Visconde de Souza Franco, 776 · Belém – PA',
    cityState: 'Belém – PA',
    cep: '66053-000',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Boulevard+Shopping+Belem+Av+Visconde+de+Souza+Franco+776+PA',
    mapsEmbedUrl:
      'https://www.google.com/maps?q=Boulevard+Shopping+Bel%C3%A9m,+Av.+Visconde+de+Souza+Franco,+776,+Bel%C3%A9m+-+PA&output=embed',
    hoursWeekday: 'Segunda a Sábado: 09h00 às 21h00',
    hoursSunday: 'Domingo: 09h00 às 13h00',
  },
];

export const BARBERSHOP_INFO = {
  name: 'Hunter - Barbearia Premium',
  concept: 'Hunter Digital',
  subtitle:
    'Barbearia Premium com atendimento inteligente, inclusão neurodivergente (TEA), franquia, diagnóstico capilar por IA, clube de assinatura de produtos Hunter.',
  address:
    'Shopping Metrópole Ananindeua · Shopping Bosque Grão-Pará · Boulevard Shopping Belém',
  shortAddress:
    'Shopping Metrópole · Shopping Grão-Pará · Boulevard Shopping',
  hoursWeekday: 'Segunda a Sábado: 09h00 às 21h00',
  hoursSunday: 'Domingo: 09h00 às 13h00',
  rating: '5,0',
  reviewsCount: '46+ avaliações verificadas',
  payments: ['Cartão de Crédito', 'Cartão de Débito', 'Pix', 'Aproximação (NFC)'],
  environment: 'Ambiente familiar, climatizado e preparado para atendimento infantil e inclusivo.',
  whatsappNumber: '5591996156672',
  whatsappDisplay: '+55 91 99615-6672',
  mapsUrl: LOCATIONS[0].mapsUrl,
  mapsShortUrl: LOCATIONS[0].mapsUrl,
  mapsEmbedUrl: LOCATIONS[0].mapsEmbedUrl,
  logoUrl: '/images/logo-hunter.png',
  iconUrl: '/images/icon-hunter.png',
  bannerUrl: '/images/banner-hunter.jpg',
  ogImageUrl: '/images/og-hunter.jpg',
};

export const SOCIAL_LINKS = [
  {
    id: 'x',
    label: 'X (Twitter)',
    href: 'https://x.com/hunterbarbeariapremium',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    href: 'https://www.youtube.com/@hunterbarbeariapremium',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/hunterbarbeariapremium',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/hunterbarbeariapremium',
  },
] as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BARBERSHOP_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export const HERO_SLIDES = [
  {
    id: 'slide-heritage',
    type: 'image' as const,
    src: BARBERSHOP_INFO.bannerUrl,
    alt: 'Hunter - Barbearia Premium — identidade oficial em dourado e ônix',
    kicker: '5,0 ★ no Google · Metrópole · Grão-Pará · Boulevard',
    title: 'Hunter - Barbearia Premium.',
    description: BARBERSHOP_INFO.subtitle,
    objectPosition: 'object-center',
  },
  {
    id: 'slide-craft',
    type: 'image' as const,
    src: heroBarberCraftImg,
    alt: 'Mestre barbeiro realizando corte em degradê na tesoura com iluminação dourada',
    kicker: 'Visagismo e Precisão · Equipe Especializada',
    title: 'Corte Sob Medida com Histórico Capilar Registrado.',
    description:
      'Cada visita registra medidas de máquina, ângulos de tesoura e preferências sensoriais para garantir consistência absoluta no seu visual.',
    objectPosition: 'object-center',
  },
  {
    id: 'slide-hunter-products',
    type: 'image' as const,
    src: heroAmazonBotanicalImg,
    alt: 'Linha exclusiva de Produtos Hunter com óleos amazônicos de copaíba e andiroba',
    kicker: 'Produtos Hunter · Clube de Assinatura e Bioativos',
    title: 'Produtos Hunter para Cuidado Contínuo em Casa.',
    description:
      'Formulações exclusivas Hunter com copaíba, andiroba, murumuru e jaborandi de cadeias sustentáveis que nutrem cabelo, barba e pele todos os dias.',
    objectPosition: 'object-center',
  },
  {
    id: 'slide-slowmo',
    type: 'video' as const,
    src: '/videos/barber-slowmo.mp4',
    poster: heroSlowmoPosterImg,
    alt: 'Ritual de barboterapia com toalha quente e vapor em câmera lenta',
    kicker: 'Experiência Sensorial · Franquia e Inclusão TEA',
    title: 'Barboterapia de Toalha Quente e Atendimento Inclusivo.',
    description:
      'Ritual de relaxamento com óleos essenciais amazônicos, controle térmico suave e protocolo adaptado para conforto máximo.',
    objectPosition: 'object-center',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'corte-masculino',
    index: '01',
    name: 'Corte Masculino Signature',
    duration: '45 min',
    price: 45,
    image: serviceCorteSignatureImg,
    description:
      'Análise de formato do rosto, corte na tesoura ou degradê navalhado, lavagem energizante com jaborandi e finalização.',
    highlights: ['Consultoria rápida de visagismo', 'Lavagem e finalização inclusas'],
    teaReady: true,
  },
  {
    id: 'barba-terapia',
    index: '02',
    name: 'Barba Terapia com Toalha Quente',
    duration: '40 min',
    price: 40,
    image: serviceBarbaTerapiaImg,
    description:
      'Ritual completo com vaporização, toalha quente aromática, óleo de copaíba amazônica, navalha precisa e balm calmante Hunter.',
    highlights: ['Hidratação profunda com bioativos', 'Redução de irritação pós-lâmina'],
    teaReady: true,
  },
  {
    id: 'combo-hunter',
    index: '03',
    name: 'Combo Hunter Premium',
    duration: '75 min',
    price: 75,
    image: serviceComboHunterImg,
    description:
      'Experiência completa unindo Corte Masculino Signature + Barba Terapia com toalha quente e hidratação com Produtos Hunter.',
    highlights: ['Economia no pacote completo', 'Registro atualizado no histórico digital'],
    teaReady: true,
  },
  {
    id: 'corte-infantil',
    index: '04',
    name: 'Corte Infantil e Acolhimento',
    duration: '45 min',
    price: 45,
    image: serviceCorteInfantilImg,
    description:
      'Atendimento paciente em ambiente familiar e climatizado, respeitando o ritmo da criança com abordagem lúdica e segura.',
    highlights: ['Tempo estendido sem pressa', 'Preparado para primeira experiência'],
    teaReady: true,
  },
  {
    id: 'visagismo-acabamento',
    index: '05',
    name: 'Visagismo e Acabamento Técnico',
    duration: '60 min',
    price: 65,
    image: serviceVisagismoAcabamentoImg,
    description:
      'Mapeamento proporcional de crânio, linha de maxilar e textura capilar para definir o corte e desenho de barba ideais.',
    highlights: ['Guia de manutenção personalizado', 'Indicação exata de Produtos Hunter'],
    teaReady: true,
  },
];

export const TEA_PILLARS: TeaPillar[] = [
  {
    id: 'tea-sensorial',
    index: '01',
    title: 'Ambiente Sensorial Adaptado',
    description:
      'Iluminação dimerizada sem reflexos agressivos, controle de temperatura confortável e espaço livre para acompanhante.',
  },
  {
    id: 'tea-ruido',
    index: '02',
    title: 'Redução de Ruídos e Máquinas Silenciosas',
    description:
      'Uso prioritário de tesoura ou máquinas de baixo decibel, som ambiente desligado ou suavizado e pausa no uso de secadores.',
  },
  {
    id: 'tea-horario',
    index: '03',
    title: 'Horários Mais Tranquilos',
    description:
      'Janelas reservadas com menor fluxo de clientes na loja para eliminar estímulos competitivos e filas de espera.',
  },
  {
    id: 'tea-previsibilidade',
    index: '04',
    title: 'Previsibilidade Visual Passo a Passo',
    description:
      'Explicamos cada etapa antes do toque, apresentamos os instrumentos com calma e respeitamos pausas sempre que necessário.',
  },
];

export const BARBERS: BarberProfile[] = [
  {
    id: 'lucas-andrade',
    name: 'Lucas Andrade',
    role: 'Master Barber e Visagista',
    experience: '9 anos de bancada',
    image: barberLucasImg,
    specialties: ['Visagismo Técnico', 'Degradê Navalhado', 'Certificação TEA'],
    teaCertified: true,
    bio: 'Especialista em proporção facial e cortes clássicos executivos, conduzindo atendimentos sensoriais com previsibilidade e calma.',
  },
  {
    id: 'matheus-silva',
    name: 'Matheus Silva',
    role: 'Especialista em Barboterapia e Infantil',
    experience: '11 anos de experiência',
    image: barberMatheusImg,
    specialties: ['Barboterapia Hunter', 'Corte Infantil', 'Certificação TEA'],
    teaCertified: true,
    bio: 'Referência em atendimento familiar e neurodivergente em Ananindeua e Belém, unindo toalha quente aromática e escuta acolhedora.',
  },
  {
    id: 'rafael-costa',
    name: 'Rafael Costa',
    role: 'Barber Stylist e Texturas',
    experience: '7 anos de bancada',
    image: barberRafaelImg,
    specialties: ['Cabelos Crespos e Cacheados', 'Degradê Americano', 'Certificação TEA'],
    teaCertified: true,
    bio: 'Focado em curvaturas naturais, acabamento geométrico de alta definição e protocolos de hidratação com Produtos Hunter.',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'pomada-matte-hunter',
    name: 'Pomada Modeladora Matte Hunter',
    category: 'Produtos Hunter · Finalização',
    volume: '90g',
    bioactive: 'Cera de Carnaúba e Manteiga de Murumuru',
    price: 54.9,
    description:
      'Fixação média-alta com efeito seco natural, sem resíduos brancos e com proteção térmica contra o clima úmido.',
    accentTone: 'gold',
    bottleStyle: 'jar',
  },
  {
    id: 'oleo-barba-hunter',
    name: 'Óleo Hidratante de Barba Hunter',
    category: 'Produtos Hunter · Barba e Pele',
    volume: '30ml',
    bioactive: 'Óleo Virgem de Copaíba, Andiroba e Castanha',
    price: 62.9,
    description:
      'Absorção imediata que alinha fios ásperos, combate descamação sob a barba e entrega aroma amadeirado marcante.',
    accentTone: 'amazon',
    bottleStyle: 'dropper',
  },
  {
    id: 'balm-pos-barba-hunter',
    name: 'Balm Pós-Barba Calmante Hunter',
    category: 'Produtos Hunter · Recuperação Dérmica',
    volume: '100ml',
    bioactive: 'Extrato de Copaíba e Pracaxi Amazônico',
    price: 58.0,
    description:
      'Ação anti-inflamatória natural que fecha poros, evita pelos encravados e acalma peles sensíveis após o barbear.',
    accentTone: 'amazon',
    bottleStyle: 'pump',
  },
  {
    id: 'shampoo-fortificante-hunter',
    name: 'Shampoo Fortificante Hunter',
    category: 'Produtos Hunter · Limpeza e Densidade',
    volume: '250ml',
    bioactive: 'Jaborandi do Pará, Patauá e Menta',
    price: 49.9,
    description:
      'Controle equilibrado de oleosidade sem ressecar, estimulando a microcirculação do couro cabeludo com frescor prolongado.',
    accentTone: 'gold',
    bottleStyle: 'tube',
  },
];

export const AMBASSADOR_LINE: AmbassadorProductItem[] = [
  {
    id: 'kit-hunter-completo',
    name: 'Kit Hunter Amazônia Completo',
    category: 'Kit Edição Hunter',
    badge: '4 itens · Caixa Rígida Dourada',
    image: kitHunterCompletoImg,
    bioactive: 'Copaíba, Andiroba, Murumuru e Pracaxi Amazônico',
    price: 189.9,
    description:
      'Conjunto completo de alta apresentação para cuidado integral de cabelo e barba, ideal para uso contínuo ou presente corporativo.',
    includedProducts: [
      'Óleo Hidratante de Barba Hunter (30ml)',
      'Pomada Modeladora Matte Hunter (90g)',
      'Balm Pós-Barba Calmante Hunter (100ml)',
      'Pente anatômico em madeira nobre amazônica',
    ],
  },
  {
    id: 'kit-hunter-barba',
    name: 'Kit Hunter Barba e Ritual',
    category: 'Kit Edição Hunter',
    badge: '3 itens · Ritual Toalha Quente',
    image: kitHunterBarbaImg,
    bioactive: 'Óleo Virgem de Copaíba e Extrato de Pracaxi',
    price: 114.9,
    description:
      'Curadoria Hunter focada na maciez dos fios da barba e recuperação calmante da pele após o barbear em casa.',
    includedProducts: [
      'Óleo Hidratante de Barba Hunter (60ml)',
      'Balm Pós-Barba Calmante Hunter (100g)',
      'Toalha facial preta em algodão egípcio bordada',
    ],
  },
  {
    id: 'produto-hunter-elixir',
    name: 'Elixir e Perfume Sólido Hunter',
    category: 'Produto Assinatura Hunter',
    badge: '2 itens · Edição Limitada',
    image: produtoHunterElixirImg,
    bioactive: 'Resina de Breu-Branco, Cumaru e Cedro Paraense',
    price: 94.9,
    description:
      'Fragrância amadeirada Hunter de longa duração, combinando borrifador corporal e bálsamo sólido de bolso.',
    includedProducts: [
      'Elixir Aromático Hunter Breu-Branco e Cumaru (50ml)',
      'Perfume Sólido de Bolso Hunter em lata escovada (15g)',
    ],
  },
];

export const PROMO_OFFERS: PromoOffer[] = [
  {
    id: 'promo-corte-tranquilo',
    title: 'Corte Signature — Horário Inteligente',
    windowLabel: 'Segunda a Quinta · 09h00 às 14h00',
    originalPrice: 45,
    promoPrice: 36,
    discountPercent: 20,
    description:
      'Mesmo padrão de precisão, lavagem com Shampoo Hunter e loja mais silenciosa com 20% de economia nos horários de menor movimento.',
    days: ['Segunda', 'Terça', 'Quarta', 'Quinta'],
    hours: ['09:00', '10:30', '11:30', '13:00'],
  },
  {
    id: 'promo-combo-smart',
    title: 'Combo Hunter Premium — Manhã e Almoço',
    windowLabel: 'Segunda a Quinta · 09h00 às 14h00',
    originalPrice: 75,
    promoPrice: 60,
    discountPercent: 20,
    description:
      'Corte + Barba Terapia com toalha quente e óleo Hunter por um valor exclusivo para agendamentos no início do dia.',
    days: ['Segunda', 'Terça', 'Quarta', 'Quinta'],
    hours: ['09:30', '11:00', '12:30', '13:30'],
  },
  {
    id: 'promo-tea-calmo',
    title: 'Sessão Acolhimento TEA — Janela Calma',
    windowLabel: 'Segunda a Quinta · 09h00 às 11h30',
    originalPrice: 45,
    promoPrice: 38,
    discountPercent: 15,
    description:
      'Horário estratégico com menor circulação na loja, ambiente sensorial reduzido e tempo estendido de atendimento sem custo extra.',
    days: ['Segunda', 'Terça', 'Quarta', 'Quinta'],
    hours: ['09:00', '10:00', '11:00'],
  },
];

export const CLUB_PLANS: ClubPlan[] = [
  {
    id: 'box-hunter-essencial',
    name: 'Hunter Essencial',
    subtitle: 'Rotina diária com Produtos Hunter',
    monthlyPrice: 89.9,
    bioactives: 'Copaíba e Jaborandi de manejo comunitário',
    productsIncluded: [
      '1 Shampoo Fortificante Hunter (250ml) ou Óleo de Barba Hunter (30ml) por mês',
      '1 Sabonete esfoliante artesanal Hunter',
      'Guia impresso de aplicação e origem do bioativo',
    ],
    barbershopPerks: [
      '10% de desconto em qualquer corte ou barba na loja',
      'Prioridade de agendamento no Horário Inteligente',
    ],
  },
  {
    id: 'box-hunter-prime',
    name: 'Hunter Prime',
    subtitle: 'Cuidado completo cabelo, barba e loja',
    monthlyPrice: 149.9,
    featured: true,
    bioactives: 'Andiroba, Murumuru, Copaíba e Patauá',
    productsIncluded: [
      '1 Pomada Modeladora Matte Hunter + 1 Óleo de Barba Hunter',
      '1 Refil mensal rotativo (Shampoo Hunter ou Balm Pós-Barba Hunter)',
      'Acesso antecipado a edições sazonais dos Produtos Hunter',
    ],
    barbershopPerks: [
      '1 Corte Masculino Signature incluso todo mês',
      '15% de desconto em serviços extras e presentes',
      'Histórico capilar digital atualizado em todas as visitas',
    ],
  },
  {
    id: 'box-hunter-master',
    name: 'Hunter Master',
    subtitle: 'Experiência ilimitada + linha completa Hunter',
    monthlyPrice: 229.9,
    bioactives: 'Linha integral de bioativos paraenses certificados',
    productsIncluded: [
      'Kit completo rotativo com 3 Produtos Hunter mensais (Cabelo, Barba e Pós-Barba)',
      'Sérum noturno de patauá para fortalecimento capilar',
      'Embalagem colecionável com rastreio de origem amazônica',
    ],
    barbershopPerks: [
      '2 Combos Hunter Premium (Corte + Barba Terapia) por mês',
      'Reserva prioritária em horários noturnos e sábados',
      'Acesso estendido para atendimento familiar ou TEA sem taxa adicional',
    ],
  },
];

export const SAMPLE_HAIR_HISTORIES: HairHistoryProfile[] = [
  {
    id: 'perfil-executivo',
    clientName: 'Rafael M. · Cliente Recorrente',
    lastVisit: '18 dias atrás',
    barberName: 'Lucas Andrade',
    cutFormula: 'Degradê médio 0.5 → 1.5 na lateral · Topo na tesoura (3 dedos) com textura leve',
    beardSpec: 'Desenho quadrado em maxilar · Navalha + toalha quente · Óleo de Barba Hunter',
    sensoryNote: 'Prefere lavagem com água morna e finalização com Pomada Matte Hunter sem brilho',
    recommendedInterval: 'Retorno sugerido em 21 dias',
  },
  {
    id: 'perfil-tea',
    clientName: 'Pedro H. · Protocolo TEA Adaptado',
    lastVisit: '24 dias atrás',
    barberName: 'Matheus Silva',
    cutFormula: 'Corte clássico 100% na tesoura (sem máquina) · Contorno suave na nuca',
    beardSpec: 'Aparado leve com pente guia 4mm · Sem vaporizador direto',
    sensoryNote: 'Horário 09h30 (baixo ruído) · Luz suavizada · Sem secador ao finalizar',
    recommendedInterval: 'Retorno sugerido em 28 dias',
  },
];
