export type LanguageCode = 'pt' | 'es' | 'en' | 'fr';

export const LANGUAGE_OPTIONS: Array<{
  code: LanguageCode;
  label: string;
  htmlLang: string;
}> = [
  { code: 'pt', label: 'Português (Brasil)', htmlLang: 'pt-BR' },
  { code: 'es', label: 'Español (España)', htmlLang: 'es-ES' },
  { code: 'en', label: 'English (USA)', htmlLang: 'en-US' },
  { code: 'fr', label: 'Français (France)', htmlLang: 'fr-FR' },
];

export const BRAND_DESCRIPTION_PT =
  'Barbearia Premium com atendimento inteligente, inclusão neurodivergente (TEA), franquia, diagnóstico capilar por IA, clube de assinatura de produtos Hunter.';

export interface TranslationStrings {
  brandName: string;
  brandDescription: string;
  nav: {
    services: string;
    tea: string;
    diagnostics: string;
    products: string;
    promotions: string;
    team: string;
    club: string;
    contact: string;
  };
  header: {
    installApp: string;
    iosApp: string;
    bookNow: string;
    openMenu: string;
    closeMenu: string;
    languageMenuLabel: string;
    installPwaMobile: string;
    iosGuideTitle: string;
    iosGuideStep1: string;
    iosGuideStep2: string;
    iosGuideGotIt: string;
  };
  preloader: {
    subtitle: string;
  };
  hero: {
    bookAppointment: string;
    runDiagnostics: string;
    ratingSuffix: string;
    reviewsCaption: string;
    teaTitle: string;
    teaCaption: string;
    clubTitle: string;
    clubCaption: string;
    prevSlide: string;
    nextSlide: string;
    pauseSlides: string;
    resumeSlides: string;
    videoLabel: string;
    slides: Array<{
      kicker: string;
      title: string;
      description: string;
    }>;
  };
  services: {
    kicker: string;
    heading: string;
    subtitle: string;
    teaCompatible: string;
    book: string;
    teaKicker: string;
    teaHeading: string;
    teaDescription: string;
    teaCta: string;
  };
  diagnostics: {
    kicker: string;
    heading: string;
    subtitle: string;
    clientRecord: string;
    tabExecutive: string;
    tabTea: string;
    lastVisit: string;
    barber: string;
    cutFormula: string;
    beardSpec: string;
    sensoryPref: string;
    widgetTitle: string;
    resultLabel: string;
    step1Title: string;
    step1Sub: string;
    step2Prefix: string;
    step2Sub: string;
    hairTypeLabel: string;
    beardProfileLabel: string;
    step3Title: string;
    step4Heading: string;
    howToUse: string;
    cartSummaryTitle: string;
    clubAltTitle: string;
    back: string;
    redo: string;
    next: string;
    seeProducts: string;
    sendSummary: string;
    instantHint: string;
  };
  products: {
    kicker: string;
    heading: string;
    subtitle: string;
    exclusiveKicker: string;
    exclusiveHeading: string;
    exclusiveSubtitle: string;
    includedLabel: string;
    orderSummary: string;
    emptyCart: string;
    buyWhatsapp: string;
    itemSingular: string;
    itemPlural: string;
    totalLabel: string;
  };
  promotions: {
    kicker: string;
    heading: string;
    subtitle: string;
    chooseDay: string;
    chooseHour: string;
    reserveWhatsapp: string;
    customizeBarber: string;
  };
  team: {
    kicker: string;
    heading: string;
    subtitle: string;
    teaCertified: string;
    bookWith: string;
    chooseDateTea: string;
  };
  club: {
    kicker: string;
    heading: string;
    subtitle: string;
    mostPopular: string;
    monthlyPlan: string;
    perMonth: string;
    activesLabel: string;
    inBoxTitle: string;
    perksTitle: string;
    subscribeCta: string;
    franchiseBadge: string;
    franchiseTitle: string;
    franchiseDescription: string;
    franchiseCta: string;
  };
  contact: {
    kicker: string;
    heading: string;
    reputationLabel: string;
    onGoogleMaps: string;
    addressTitle: string;
    hoursTitle: string;
    paymentsTitle: string;
    creditDebit: string;
    pix: string;
    nfc: string;
    openMaps: string;
    whatsappOfficial: string;
    viewOnGoogle: string;
  };
  footer: {
    rights: string;
    services: string;
    tea: string;
    diagnostics: string;
    products: string;
    club: string;
  };
  booking: {
    kicker: string;
    title: string;
    nameLabel: string;
    namePlaceholder: string;
    serviceLabel: string;
    unitLabel: string;
    barberLabel: string;
    dateLabel: string;
    timeLabel: string;
    teaTitle: string;
    teaSub: string;
    sensorySelectLabel: string;
    sensoryNotesLabel: string;
    sensoryNotesPlaceholder: string;
    footerHint: string;
    confirmWhatsapp: string;
    successTitle: string;
    successBody: string;
    openWhatsappNow: string;
    backToSite: string;
    errorName: string;
  };
  chatbot: {
    assistantTitle: string;
    onlineLabel: string;
    resetLabel: string;
    closeLabel: string;
    servicesHeading: string;
    productsHeading: string;
    summaryTitle: string;
    summaryName: string;
    summaryTopic: string;
    summaryItem: string;
    sendSummary: string;
    restart: string;
    namePlaceholder: string;
    choicePlaceholder: string;
  };
  offline: {
    banner: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationStrings> = {
  pt: {
    brandName: 'Hunter - Barbearia Premium',
    brandDescription: BRAND_DESCRIPTION_PT,
    nav: {
      services: 'Serviços',
      tea: 'Inclusão TEA',
      diagnostics: 'Diagnóstico IA',
      products: 'Produtos Hunter',
      promotions: 'Promoções',
      team: 'Equipe',
      club: 'Clube Hunter',
      contact: 'Contato',
    },
    header: {
      installApp: 'Instalar App',
      iosApp: 'App iOS',
      bookNow: 'Agendar',
      openMenu: 'Abrir menu',
      closeMenu: 'Fechar menu',
      languageMenuLabel: 'Selecionar idioma',
      installPwaMobile: 'Instalar App Hunter (PWA)',
      iosGuideTitle: 'Instalar no iPhone / iPad',
      iosGuideStep1: '1. Toque no botão Compartilhar na barra do Safari.',
      iosGuideStep2: '2. Role para baixo e toque em Adicionar à Tela de Início.',
      iosGuideGotIt: 'Entendi',
    },
    preloader: {
      subtitle: 'Barbearia Premium',
    },
    hero: {
      bookAppointment: 'Agendar Horário',
      runDiagnostics: 'Fazer Diagnóstico',
      ratingSuffix: '★ Google',
      reviewsCaption: '46+ avaliações verificadas em Ananindeua e Belém – PA',
      teaTitle: 'Acolhimento Inclusivo TEA',
      teaCaption: 'Protocolo sensorial adaptado e ambiente familiar',
      clubTitle: 'Clube Hunter e Franquia',
      clubCaption: 'Assinatura de produtos Hunter e modelo escalável',
      prevSlide: 'Slide anterior',
      nextSlide: 'Próximo slide',
      pauseSlides: 'Pausar rotação',
      resumeSlides: 'Retomar rotação',
      videoLabel: 'Vídeo',
      slides: [
        {
          kicker: '5,0 ★ no Google · Metrópole · Grão-Pará · Boulevard',
          title: 'Hunter - Barbearia Premium.',
          description: BRAND_DESCRIPTION_PT,
        },
        {
          kicker: 'Visagismo e Precisão · Equipe Especializada',
          title: 'Corte Sob Medida com Histórico Capilar Registrado.',
          description:
            'Cada visita registra medidas de máquina, ângulos de tesoura e preferências sensoriais para garantir consistência absoluta no seu visual.',
        },
        {
          kicker: 'Produtos Hunter · Clube de Assinatura e Bioativos',
          title: 'Produtos Hunter para Cuidado Contínuo em Casa.',
          description:
            'Formulações exclusivas Hunter com copaíba, andiroba, murumuru e jaborandi de cadeias sustentáveis para cabelo, barba e pele.',
        },
        {
          kicker: 'Experiência Sensorial · Franquia e Inclusão TEA',
          title: 'Barboterapia de Toalha Quente e Atendimento Inclusivo.',
          description:
            'Ritual de relaxamento com óleos essenciais amazônicos, controle térmico suave e protocolo adaptado para conforto máximo.',
        },
      ],
    },
    services: {
      kicker: 'Menu de Serviços e Visagismo',
      heading: 'Precisão artesanal com tempo dedicado para cada cliente.',
      subtitle:
        'Todos os serviços podem ser agendados com adaptação sensorial para crianças e adultos neurodivergentes (TEA), sem acréscimo de valor.',
      teaCompatible: 'Compatível com protocolo TEA',
      book: 'Agendar',
      teaKicker: 'Acolhimento Neurodivergente e TEA',
      teaHeading:
        'Protocolo sensorial humanizado para pessoas no espectro autista.',
      teaDescription:
        'Sabemos que luz forte, ruído de máquinas e imprevisibilidade podem transformar um corte simples em uma experiência difícil. Nossa equipe treinada adapta cada detalhe do ambiente antes da sua chegada.',
      teaCta: 'Agendar Atendimento Adaptado TEA',
    },
    diagnostics: {
      kicker: 'Hunter Digital · Diagnóstico Capilar por IA',
      heading: 'Histórico capilar contínuo e diagnóstico inteligente.',
      subtitle:
        'Escolha entre cabelo, barba ou ambos para receber a indicação exata dos Produtos Hunter, o passo a passo de uso e o envio direto para compra no WhatsApp.',
      clientRecord: 'Ficha Técnica do Cliente',
      tabExecutive: 'Executivo',
      tabTea: 'Protocolo TEA',
      lastVisit: 'Última visita',
      barber: 'Barbeiro',
      cutFormula: 'Fórmula de Corte Registrada',
      beardSpec: 'Especificação de Barba',
      sensoryPref: 'Preferência Sensorial e Finalização',
      widgetTitle: 'Diagnóstico Capilar por IA · Produtos Hunter',
      resultLabel: 'Resultado',
      step1Title: 'Passo 1 de 3 — O diagnóstico é para cabelo, barba ou ambos?',
      step1Sub:
        'Selecione o foco do seu cuidado para recomendarmos os Produtos Hunter exatos e como utilizá-los no dia a dia.',
      step2Prefix: 'Passo 2 de 3 — Conte sobre',
      step2Sub:
        'Essas informações definem a textura e os bioativos mais eficazes para o seu caso.',
      hairTypeLabel: 'Tipo de Cabelo',
      beardProfileLabel: 'Perfil de Barba e Pele',
      step3Title: 'Passo 3 de 3 — Qual resultado você busca agora?',
      step4Heading: 'Produtos Hunter Indicados e Modo de Uso',
      howToUse: 'Como usar',
      cartSummaryTitle: 'Resumo para Compra',
      clubAltTitle: 'Alternativa Clube de Assinatura Hunter',
      back: 'Voltar',
      redo: 'Refazer Diagnóstico',
      next: 'Próximo Passo',
      seeProducts: 'Ver Produtos e Como Usar',
      sendSummary: 'Enviar Resumo e Comprar no WhatsApp',
      instantHint: 'Resultado imediato com guia de uso e envio para compra',
    },
    products: {
      kicker: 'Linha Exclusiva · Produtos Hunter',
      heading: 'Produtos Hunter com bioativos selecionados da Amazônia.',
      subtitle:
        'Selecione as quantidades desejadas e finalize seu pedido diretamente pelo WhatsApp oficial com retirada imediata ou entrega combinada.',
      exclusiveKicker: 'Edição Especial · Kits Hunter',
      exclusiveHeading: 'Kits de apresentação e assinatura Produtos Hunter.',
      exclusiveSubtitle:
        'Curadoria completa pronta para presente ou rotina avançada em casa, com ativos paraenses de origem rastreada.',
      includedLabel: 'Produtos inclusos',
      orderSummary: 'Resumo do Pedido',
      emptyCart:
        'Adicione Produtos Hunter acima para enviar seu pedido pronto no WhatsApp.',
      buyWhatsapp: 'Comprar via WhatsApp',
      itemSingular: 'item selecionado',
      itemPlural: 'itens selecionados',
      totalLabel: 'Total',
    },
    promotions: {
      kicker: 'Horário Inteligente · Menor Movimento',
      heading: 'Vantagens exclusivas de segunda a quinta, entre 09h e 14h.',
      subtitle:
        'Aproveite a loja ainda mais tranquila, sem filas e com condições especiais nos horários de menor fluxo semanal.',
      chooseDay: 'Escolha o dia:',
      chooseHour: 'Escolha o horário econômico:',
      reserveWhatsapp: 'Reservar no WhatsApp',
      customizeBarber: 'Personalizar barbeiro no formulário',
    },
    team: {
      kicker: 'Corpo Técnico Especializado',
      heading: 'Profissionais certificados em visagismo e acolhimento TEA.',
      subtitle:
        'Escolha o barbeiro que melhor combina com o seu estilo e agende diretamente pelo WhatsApp com o profissional já pré-selecionado.',
      teaCertified: 'Certificação Atendimento Inclusivo TEA',
      bookWith: 'Agendar com',
      chooseDateTea: 'Escolher data e adaptação TEA',
    },
    club: {
      kicker: 'Clube de Assinatura de Produtos Hunter & Franquia',
      heading: 'Clube de Assinatura Hunter.',
      subtitle:
        'Receba todo mês Produtos Hunter com copaíba, andiroba, murumuru e jaborandi para cuidado contínuo em casa, somados a benefícios exclusivos na barbearia.',
      mostPopular: 'Mais Escolhido',
      monthlyPlan: 'Assinatura Mensal',
      perMonth: '/mês',
      activesLabel: 'Ativos',
      inBoxTitle: 'Na Box Hunter Todo Mês',
      perksTitle: 'Vantagens na Barbearia',
      subscribeCta: 'Assinar Clube Hunter',
      franchiseBadge: 'Expansão · Modelo de Franquia',
      franchiseTitle: 'Seja um Franqueado Hunter - Barbearia Premium',
      franchiseDescription:
        'Leve o modelo validado da Hunter — atendimento inteligente, protocolo inclusivo TEA, diagnóstico capilar por IA e linha exclusiva de Produtos Hunter — para a sua cidade.',
      franchiseCta: 'Solicitar Apresentação da Franquia',
    },
    contact: {
      kicker: 'Localização e Atendimento Presencial',
      heading: 'Visite a Hunter em três shoppings da Grande Belém.',
      reputationLabel: 'Reputação Verificada',
      onGoogleMaps: '46+ avaliações verificadas no Google Maps',
      addressTitle: 'Nossas 3 Unidades',
      hoursTitle: 'Horário de Funcionamento',
      paymentsTitle: 'Pagamentos Aceitos',
      creditDebit: 'Crédito e Débito',
      pix: 'Pix Instantâneo',
      nfc: 'Pagamento por Aproximação (NFC)',
      openMaps: 'Abrir Rota no Google Maps',
      whatsappOfficial: 'WhatsApp Oficial',
      viewOnGoogle: 'Ver ficha no Google',
    },
    footer: {
      rights:
        'Todos os direitos reservados. Barbearia Premium, inclusão TEA, franquia e produtos Hunter.',
      services: 'Serviços',
      tea: 'Inclusão TEA',
      diagnostics: 'Diagnóstico IA',
      products: 'Produtos Hunter',
      club: 'Clube Hunter',
    },
    booking: {
      kicker: 'Agendamento Direto · 3 Unidades',
      title: 'Reserve seu horário na Hunter',
      nameLabel: 'Seu nome completo',
      namePlaceholder: 'Ex.: Carlos Eduardo',
      serviceLabel: 'Serviço desejado',
      unitLabel: 'Unidade (Shopping)',
      barberLabel: 'Profissional',
      dateLabel: 'Data preferida',
      timeLabel: 'Horário',
      teaTitle: 'Atendimento Adaptado (TEA / Neurodivergente)',
      teaSub:
        'Personalize ruído, iluminação e previsibilidade antes da sua chegada.',
      sensorySelectLabel: 'Selecione as adaptações sensoriais desejadas:',
      sensoryNotesLabel: 'Observações sensoriais adicionais',
      sensoryNotesPlaceholder:
        'Ex.: prefere conversar pouco, sensibilidade na região das orelhas, gosta de ver o passo a passo antes...',
      footerHint: 'Conversão direta para WhatsApp oficial',
      confirmWhatsapp: 'Confirmar via WhatsApp',
      successTitle: 'Solicitação pronta para envio no WhatsApp',
      successBody:
        'Caso o WhatsApp não tenha aberto automaticamente, clique no botão abaixo para enviar seu agendamento para',
      openWhatsappNow: 'Abrir WhatsApp Agora',
      backToSite: 'Voltar ao site',
      errorName: 'Por favor, informe seu nome para personalizar o agendamento.',
    },
    chatbot: {
      assistantTitle: 'MarIA',
      onlineLabel: 'Online · Texto e voz em português',
      resetLabel: 'Reiniciar conversa',
      closeLabel: 'Fechar assistente',
      servicesHeading: 'Serviços da Barbearia',
      productsHeading: 'Produtos Hunter',
      summaryTitle: 'Resumo do Atendimento',
      summaryName: 'Nome',
      summaryTopic: 'Dúvida / Assunto',
      summaryItem: 'Serviço ou Produto selecionado',
      sendSummary: 'Enviar resumo para o WhatsApp',
      restart: 'Iniciar novo atendimento',
      namePlaceholder: 'Digite seu nome...',
      choicePlaceholder: 'Ou digite sua escolha aqui...',
    },
    offline: {
      banner: 'Modo offline — exibindo dados em cache do PWA.',
    },
  },
  es: {
    brandName: 'Hunter - Barbearia Premium',
    brandDescription:
      'Barbería Premium con atención inteligente, inclusión neurodivergente (TEA), franquicia, diagnóstico capilar por IA y club de suscripción de productos Hunter.',
    nav: {
      services: 'Servicios',
      tea: 'Inclusión TEA',
      diagnostics: 'Diagnóstico IA',
      products: 'Productos Hunter',
      promotions: 'Promociones',
      team: 'Equipo',
      club: 'Club Hunter',
      contact: 'Contacto',
    },
    header: {
      installApp: 'Instalar App',
      iosApp: 'App iOS',
      bookNow: 'Reservar',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      languageMenuLabel: 'Seleccionar idioma',
      installPwaMobile: 'Instalar App Hunter (PWA)',
      iosGuideTitle: 'Instalar en iPhone / iPad',
      iosGuideStep1: '1. Toca el botón Compartir en la barra de Safari.',
      iosGuideStep2: '2. Desplázate y toca Añadir a pantalla de inicio.',
      iosGuideGotIt: 'Entendido',
    },
    preloader: {
      subtitle: 'Barbería Premium',
    },
    hero: {
      bookAppointment: 'Reservar Cita',
      runDiagnostics: 'Hacer Diagnóstico',
      ratingSuffix: '★ Google',
      reviewsCaption: '46+ reseñas verificadas en Ananindeua y Belém – PA',
      teaTitle: 'Atención Inclusiva TEA',
      teaCaption: 'Protocolo sensorial adaptado y ambiente familiar',
      clubTitle: 'Club Hunter y Franquicia',
      clubCaption: 'Suscripción de productos Hunter y modelo escalable',
      prevSlide: 'Diapositiva anterior',
      nextSlide: 'Siguiente diapositiva',
      pauseSlides: 'Pausar rotación',
      resumeSlides: 'Reanudar rotación',
      videoLabel: 'Video',
      slides: [
        {
          kicker: '5,0 ★ en Google · Metrópole · Grão-Pará · Boulevard',
          title: 'Hunter - Barbearia Premium.',
          description:
            'Barbería Premium con atención inteligente, inclusión neurodivergente (TEA), franquicia, diagnóstico capilar por IA y club de suscripción de productos Hunter.',
        },
        {
          kicker: 'Visagismo y Precisión · Equipo Especializado',
          title: 'Corte a Medida con Historial Capilar Registrado.',
          description:
            'Cada visita registra medidas de máquina, ángulos de tijera y preferencias sensoriales para garantizar consistencia total.',
        },
        {
          kicker: 'Productos Hunter · Club de Suscripción y Bioactivos',
          title: 'Productos Hunter para el Cuidado Diario en Casa.',
          description:
            'Fórmulas exclusivas Hunter con copaiba, andiroba, murumuru y jaborandi de cadenas sostenibles para cabello, barba y piel.',
        },
        {
          kicker: 'Experiencia Sensorial · Franquicia e Inclusión TEA',
          title: 'Barboterapia con Toalla Caliente y Atención Inclusiva.',
          description:
            'Ritual de relajación con aceites esenciales amazónicos, control térmico suave y protocolo adaptado para máximo confort.',
        },
      ],
    },
    services: {
      kicker: 'Menú de Servicios y Visagismo',
      heading: 'Precisión artesanal con tiempo dedicado para cada cliente.',
      subtitle:
        'Todos los servicios pueden reservarse con adaptación sensorial para niños y adultos neurodivergentes (TEA), sin costo adicional.',
      teaCompatible: 'Compatible con protocolo TEA',
      book: 'Reservar',
      teaKicker: 'Acogida Neurodivergente y TEA',
      teaHeading:
        'Protocolo sensorial humanizado para personas en el espectro autista.',
      teaDescription:
        'Sabemos que la luz fuerte, el ruido de máquinas y la imprevisibilidad pueden dificultar un corte. Nuestro equipo capacitado adapta cada detalle antes de tu llegada.',
      teaCta: 'Reservar Atención Adaptada TEA',
    },
    diagnostics: {
      kicker: 'Hunter Digital · Diagnóstico Capilar por IA',
      heading: 'Historial capilar continuo y diagnóstico inteligente.',
      subtitle:
        'Elige entre cabello, barba o ambos para recibir la recomendación exacta de Productos Hunter, cómo usarlos y compra directa por WhatsApp.',
      clientRecord: 'Ficha Técnica del Cliente',
      tabExecutive: 'Ejecutivo',
      tabTea: 'Protocolo TEA',
      lastVisit: 'Última visita',
      barber: 'Barbero',
      cutFormula: 'Fórmula de Corte Registrada',
      beardSpec: 'Especificación de Barba',
      sensoryPref: 'Preferencia Sensorial y Acabado',
      widgetTitle: 'Diagnóstico Capilar por IA · Productos Hunter',
      resultLabel: 'Resultado',
      step1Title: 'Paso 1 de 3 — ¿El diagnóstico es para cabello, barba o ambos?',
      step1Sub:
        'Selecciona el enfoque de tu cuidado para recomendar los Productos Hunter ideales y cómo utilizarlos.',
      step2Prefix: 'Paso 2 de 3 — Cuéntanos sobre',
      step2Sub:
        'Estos datos definen la textura y los bioactivos más eficaces para ti.',
      hairTypeLabel: 'Tipo de Cabello',
      beardProfileLabel: 'Perfil de Barba y Piel',
      step3Title: 'Paso 3 de 3 — ¿Qué resultado buscas ahora?',
      step4Heading: 'Productos Hunter Recomendados y Modo de Uso',
      howToUse: 'Cómo usar',
      cartSummaryTitle: 'Resumen de Compra',
      clubAltTitle: 'Alternativa Club de Suscripción Hunter',
      back: 'Volver',
      redo: 'Rehacer Diagnóstico',
      next: 'Siguiente Paso',
      seeProducts: 'Ver Productos y Uso',
      sendSummary: 'Enviar Resumen y Comprar por WhatsApp',
      instantHint: 'Resultado inmediato con guía de uso y compra',
    },
    products: {
      kicker: 'Línea Exclusiva · Productos Hunter',
      heading: 'Productos Hunter con bioactivos seleccionados de la Amazonía.',
      subtitle:
        'Selecciona las cantidades deseadas y finaliza tu pedido directamente por WhatsApp oficial.',
      exclusiveKicker: 'Edición Especial · Kits Hunter',
      exclusiveHeading: 'Kits de presentación y firma Productos Hunter.',
      exclusiveSubtitle:
        'Selección completa ideal para regalo o rutina avanzada en casa, con activos de origen trazable.',
      includedLabel: 'Productos incluidos',
      orderSummary: 'Resumen del Pedido',
      emptyCart:
        'Añade Productos Hunter arriba para enviar tu pedido listo por WhatsApp.',
      buyWhatsapp: 'Comprar por WhatsApp',
      itemSingular: 'artículo seleccionado',
      itemPlural: 'artículos seleccionados',
      totalLabel: 'Total',
    },
    promotions: {
      kicker: 'Horario Inteligente · Menor Flujo',
      heading: 'Beneficios exclusivos de lunes a jueves, de 09h a 14h.',
      subtitle:
        'Disfruta de la barbería aún más tranquila, sin esperas y con condiciones especiales.',
      chooseDay: 'Elige el día:',
      chooseHour: 'Elige el horario económico:',
      reserveWhatsapp: 'Reservar por WhatsApp',
      customizeBarber: 'Personalizar barbero en el formulario',
    },
    team: {
      kicker: 'Equipo Técnico Especializado',
      heading: 'Profesionales certificados en visagismo y acogida TEA.',
      subtitle:
        'Elige el barbero que mejor se adapte a tu estilo y agenda directamente por WhatsApp.',
      teaCertified: 'Certificación Atención Inclusiva TEA',
      bookWith: 'Reservar con',
      chooseDateTea: 'Elegir fecha y adaptación TEA',
    },
    club: {
      kicker: 'Club de Suscripción de Productos Hunter y Franquicia',
      heading: 'Club de Suscripción Hunter.',
      subtitle:
        'Recibe cada mes Productos Hunter con copaiba, andiroba, murumuru y jaborandi, además de beneficios exclusivos en la barbería.',
      mostPopular: 'Más Elegido',
      monthlyPlan: 'Suscripción Mensual',
      perMonth: '/mes',
      activesLabel: 'Activos',
      inBoxTitle: 'En la Box Hunter Cada Mes',
      perksTitle: 'Beneficios en la Barbería',
      subscribeCta: 'Suscribirse al Club Hunter',
      franchiseBadge: 'Expansión · Modelo de Franquicia',
      franchiseTitle: 'Sé Franquiciado Hunter - Barbearia Premium',
      franchiseDescription:
        'Lleva el modelo validado de Hunter — atención inteligente, protocolo inclusivo TEA, diagnóstico capilar por IA y Productos Hunter — a tu ciudad.',
      franchiseCta: 'Solicitar Información de Franquicia',
    },
    contact: {
      kicker: 'Ubicación y Atención Presencial',
      heading: 'Visita Hunter en tres centros comerciales.',
      reputationLabel: 'Reputación Verificada',
      onGoogleMaps: '46+ reseñas verificadas en Google Maps',
      addressTitle: 'Nuestras 3 Sedes',
      hoursTitle: 'Horario de Atención',
      paymentsTitle: 'Pagos Aceptados',
      creditDebit: 'Crédito y Débito',
      pix: 'Pix Instantáneo',
      nfc: 'Pago sin contacto (NFC)',
      openMaps: 'Abrir Ruta en Google Maps',
      whatsappOfficial: 'WhatsApp Oficial',
      viewOnGoogle: 'Ver ficha en Google',
    },
    footer: {
      rights:
        'Todos los derechos reservados. Barbería Premium, inclusión TEA, franquicia y productos Hunter.',
      services: 'Servicios',
      tea: 'Inclusión TEA',
      diagnostics: 'Diagnóstico IA',
      products: 'Productos Hunter',
      club: 'Club Hunter',
    },
    booking: {
      kicker: 'Reserva Directa · 3 Sedes',
      title: 'Reserva tu cita en Hunter',
      nameLabel: 'Tu nombre completo',
      namePlaceholder: 'Ej.: Carlos Eduardo',
      serviceLabel: 'Servicio deseado',
      unitLabel: 'Sede (Shopping)',
      barberLabel: 'Profesional',
      dateLabel: 'Fecha preferida',
      timeLabel: 'Horario',
      teaTitle: 'Atención Adaptada (TEA / Neurodivergente)',
      teaSub: 'Personaliza ruido, iluminación y previsibilidad antes de llegar.',
      sensorySelectLabel: 'Selecciona las adaptaciones sensoriales:',
      sensoryNotesLabel: 'Observaciones sensoriales adicionales',
      sensoryNotesPlaceholder:
        'Ej.: prefiere poca conversación, sensibilidad cerca de las orejas...',
      footerHint: 'Conversión directa a WhatsApp oficial',
      confirmWhatsapp: 'Confirmar por WhatsApp',
      successTitle: 'Solicitud lista para enviar por WhatsApp',
      successBody:
        'Si WhatsApp no se abrió automáticamente, haz clic abajo para enviar tu reserva a',
      openWhatsappNow: 'Abrir WhatsApp Ahora',
      backToSite: 'Volver al sitio',
      errorName: 'Por favor, indica tu nombre para personalizar la reserva.',
    },
    chatbot: {
      assistantTitle: 'MarIA',
      onlineLabel: 'En línea · Texto y voz en español',
      resetLabel: 'Reiniciar conversación',
      closeLabel: 'Cerrar asistente',
      servicesHeading: 'Servicios de Barbería',
      productsHeading: 'Productos Hunter',
      summaryTitle: 'Resumen de Atención',
      summaryName: 'Nombre',
      summaryTopic: 'Consulta / Tema',
      summaryItem: 'Servicio o Producto seleccionado',
      sendSummary: 'Enviar resumen a WhatsApp',
      restart: 'Iniciar nueva atención',
      namePlaceholder: 'Escribe tu nombre...',
      choicePlaceholder: 'O escribe tu elección aquí...',
    },
    offline: {
      banner: 'Modo sin conexión — mostrando datos en caché.',
    },
  },
  en: {
    brandName: 'Hunter - Barbearia Premium',
    brandDescription:
      'Premium Barbershop with smart service, neurodivergent inclusion (ASD), franchise, AI hair diagnostics, and Hunter products subscription club.',
    nav: {
      services: 'Services',
      tea: 'ASD Inclusion',
      diagnostics: 'AI Diagnostics',
      products: 'Hunter Products',
      promotions: 'Promotions',
      team: 'Team',
      club: 'Hunter Club',
      contact: 'Contact',
    },
    header: {
      installApp: 'Install App',
      iosApp: 'iOS App',
      bookNow: 'Book',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      languageMenuLabel: 'Select language',
      installPwaMobile: 'Install Hunter App (PWA)',
      iosGuideTitle: 'Install on iPhone / iPad',
      iosGuideStep1: '1. Tap the Share button in Safari.',
      iosGuideStep2: '2. Scroll down and tap Add to Home Screen.',
      iosGuideGotIt: 'Got it',
    },
    preloader: {
      subtitle: 'Premium Barbershop',
    },
    hero: {
      bookAppointment: 'Book Appointment',
      runDiagnostics: 'Run Diagnostics',
      ratingSuffix: '★ Google',
      reviewsCaption: '46+ verified reviews in Ananindeua & Belém – PA',
      teaTitle: 'ASD Inclusive Care',
      teaCaption: 'Adapted sensory protocol and family setting',
      clubTitle: 'Hunter Club & Franchise',
      clubCaption: 'Hunter products subscription and scalable model',
      prevSlide: 'Previous slide',
      nextSlide: 'Next slide',
      pauseSlides: 'Pause rotation',
      resumeSlides: 'Resume rotation',
      videoLabel: 'Video',
      slides: [
        {
          kicker: '5.0 ★ on Google · Metrópole · Grão-Pará · Boulevard',
          title: 'Hunter - Barbearia Premium.',
          description:
            'Premium Barbershop with smart service, neurodivergent inclusion (ASD), franchise, AI hair diagnostics, and Hunter products subscription club.',
        },
        {
          kicker: 'Visagism & Precision · Specialized Team',
          title: 'Tailored Haircuts with Recorded Hair History.',
          description:
            'Every visit logs clipper specs, scissor angles, and sensory preferences to guarantee consistent precision.',
        },
        {
          kicker: 'Hunter Products · Subscription Club & Bioactives',
          title: 'Hunter Products for Continuous Care at Home.',
          description:
            'Exclusive Hunter formulas with copaiba, andiroba, murumuru, and jaborandi for hair, beard, and skin.',
        },
        {
          kicker: 'Sensory Experience · Franchise & ASD Inclusion',
          title: 'Hot Towel Beard Therapy & Inclusive Service.',
          description:
            'Relaxing ritual with Amazonian essential oils, gentle thermal control, and adapted sensory comfort.',
        },
      ],
    },
    services: {
      kicker: 'Services & Visagism Menu',
      heading: 'Artisanal precision with dedicated time for every client.',
      subtitle:
        'Every service can be booked with sensory adaptations for neurodivergent (ASD) children and adults at no extra cost.',
      teaCompatible: 'ASD protocol compatible',
      book: 'Book',
      teaKicker: 'Neurodivergent & ASD Welcome',
      teaHeading: 'Humanized sensory protocol for guests on the autism spectrum.',
      teaDescription:
        'Bright lights, clipper noise, and unpredictability can make a haircut overwhelming. Our trained team adapts every detail before you arrive.',
      teaCta: 'Book ASD Adapted Visit',
    },
    diagnostics: {
      kicker: 'Hunter Digital · AI Hair Diagnostics',
      heading: 'Continuous hair history and intelligent diagnostics.',
      subtitle:
        'Choose hair, beard, or both to get exact Hunter Products recommendations, step-by-step usage, and direct WhatsApp ordering.',
      clientRecord: 'Client Technical Profile',
      tabExecutive: 'Executive',
      tabTea: 'ASD Protocol',
      lastVisit: 'Last visit',
      barber: 'Barber',
      cutFormula: 'Recorded Cut Formula',
      beardSpec: 'Beard Specification',
      sensoryPref: 'Sensory & Styling Preference',
      widgetTitle: 'AI Hair Diagnostics · Hunter Products',
      resultLabel: 'Result',
      step1Title: 'Step 1 of 3 — Is this diagnostic for hair, beard, or both?',
      step1Sub:
        'Select your grooming focus so we can recommend the right Hunter Products and daily routine.',
      step2Prefix: 'Step 2 of 3 — Tell us about',
      step2Sub:
        'These details determine the most effective texture and bioactives for you.',
      hairTypeLabel: 'Hair Type',
      beardProfileLabel: 'Beard & Skin Profile',
      step3Title: 'Step 3 of 3 — Which result are you looking for?',
      step4Heading: 'Recommended Hunter Products & How to Use',
      howToUse: 'How to use',
      cartSummaryTitle: 'Purchase Summary',
      clubAltTitle: 'Hunter Subscription Club Option',
      back: 'Back',
      redo: 'Restart Diagnostics',
      next: 'Next Step',
      seeProducts: 'View Products & Usage',
      sendSummary: 'Send Summary & Buy on WhatsApp',
      instantHint: 'Instant result with usage guide and order link',
    },
    products: {
      kicker: 'Exclusive Line · Hunter Products',
      heading: 'Hunter Products formulated with Amazonian bioactives.',
      subtitle:
        'Pick your quantities and complete your order directly via official WhatsApp.',
      exclusiveKicker: 'Special Edition · Hunter Kits',
      exclusiveHeading: 'Presentation kits and signature Hunter Products.',
      exclusiveSubtitle:
        'Curated sets ready for gifting or advanced home care, with traceable Amazonian ingredients.',
      includedLabel: 'Included products',
      orderSummary: 'Order Summary',
      emptyCart:
        'Add Hunter Products above to send your ready order on WhatsApp.',
      buyWhatsapp: 'Buy via WhatsApp',
      itemSingular: 'item selected',
      itemPlural: 'items selected',
      totalLabel: 'Total',
    },
    promotions: {
      kicker: 'Smart Hours · Quieter Shop',
      heading: 'Exclusive perks Monday to Thursday, 9 AM to 2 PM.',
      subtitle:
        'Enjoy a calmer shop with zero queues and special pricing during off-peak hours.',
      chooseDay: 'Choose a day:',
      chooseHour: 'Choose a smart-hour slot:',
      reserveWhatsapp: 'Book on WhatsApp',
      customizeBarber: 'Customize barber in the form',
    },
    team: {
      kicker: 'Specialized Barbers',
      heading: 'Professionals certified in visagism and ASD care.',
      subtitle:
        'Pick the barber who fits your style and book directly on WhatsApp.',
      teaCertified: 'ASD Inclusive Care Certified',
      bookWith: 'Book with',
      chooseDateTea: 'Choose date & ASD adaptation',
    },
    club: {
      kicker: 'Hunter Products Subscription Club & Franchise',
      heading: 'Hunter Subscription Club.',
      subtitle:
        'Receive Hunter Products every month with copaiba, andiroba, murumuru, and jaborandi, plus exclusive in-shop perks.',
      mostPopular: 'Most Popular',
      monthlyPlan: 'Monthly Plan',
      perMonth: '/mo',
      activesLabel: 'Actives',
      inBoxTitle: 'In Your Hunter Box Monthly',
      perksTitle: 'In-Shop Perks',
      subscribeCta: 'Join Hunter Club',
      franchiseBadge: 'Expansion · Franchise Model',
      franchiseTitle: 'Own a Hunter - Barbearia Premium Franchise',
      franchiseDescription:
        'Bring the proven Hunter model — smart service, ASD inclusion, AI hair diagnostics, and Hunter Products — to your city.',
      franchiseCta: 'Request Franchise Deck',
    },
    contact: {
      kicker: 'Location & Walk-In Details',
      heading: 'Visit Hunter at three premier malls.',
      reputationLabel: 'Verified Reputation',
      onGoogleMaps: '46+ verified reviews on Google Maps',
      addressTitle: 'Our 3 Locations',
      hoursTitle: 'Opening Hours',
      paymentsTitle: 'Accepted Payments',
      creditDebit: 'Credit & Debit',
      pix: 'Instant Pix',
      nfc: 'Contactless (NFC)',
      openMaps: 'Open Route on Google Maps',
      whatsappOfficial: 'Official WhatsApp',
      viewOnGoogle: 'View on Google',
    },
    footer: {
      rights:
        'All rights reserved. Premium Barbershop, ASD inclusion, franchise, and Hunter products.',
      services: 'Services',
      tea: 'ASD Inclusion',
      diagnostics: 'AI Diagnostics',
      products: 'Hunter Products',
      club: 'Hunter Club',
    },
    booking: {
      kicker: 'Direct Booking · 3 Locations',
      title: 'Book your appointment at Hunter',
      nameLabel: 'Your full name',
      namePlaceholder: 'e.g. Carlos Eduardo',
      serviceLabel: 'Service',
      unitLabel: 'Location (Mall)',
      barberLabel: 'Barber',
      dateLabel: 'Preferred date',
      timeLabel: 'Time',
      teaTitle: 'Adapted Visit (ASD / Neurodivergent)',
      teaSub: 'Customize noise, lighting, and predictability before arrival.',
      sensorySelectLabel: 'Select sensory adaptations:',
      sensoryNotesLabel: 'Additional sensory notes',
      sensoryNotesPlaceholder:
        'e.g. prefers minimal conversation, sensitivity around ears...',
      footerHint: 'Direct handoff to official WhatsApp',
      confirmWhatsapp: 'Confirm via WhatsApp',
      successTitle: 'Request ready to send on WhatsApp',
      successBody:
        'If WhatsApp did not open automatically, click below to send your booking to',
      openWhatsappNow: 'Open WhatsApp Now',
      backToSite: 'Back to site',
      errorName: 'Please enter your name to personalize the booking.',
    },
    chatbot: {
      assistantTitle: 'MarIA',
      onlineLabel: 'Online · Text & voice in English',
      resetLabel: 'Restart chat',
      closeLabel: 'Close assistant',
      servicesHeading: 'Barbershop Services',
      productsHeading: 'Hunter Products',
      summaryTitle: 'Service Summary',
      summaryName: 'Name',
      summaryTopic: 'Topic / Question',
      summaryItem: 'Selected Service or Product',
      sendSummary: 'Send summary to WhatsApp',
      restart: 'Start new conversation',
      namePlaceholder: 'Type your name...',
      choicePlaceholder: 'Or type your choice here...',
    },
    offline: {
      banner: 'Offline mode — showing cached PWA data.',
    },
  },
  fr: {
    brandName: 'Hunter - Barbearia Premium',
    brandDescription:
      'Barbier Premium avec service intelligent, inclusion neurodivergente (TSA), franchise, diagnostic capillaire par IA et club d’abonnement de produits Hunter.',
    nav: {
      services: 'Services',
      tea: 'Inclusion TSA',
      diagnostics: 'Diagnostic IA',
      products: 'Produits Hunter',
      promotions: 'Promotions',
      team: 'Équipe',
      club: 'Club Hunter',
      contact: 'Contact',
    },
    header: {
      installApp: 'Installer App',
      iosApp: 'App iOS',
      bookNow: 'Réserver',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      languageMenuLabel: 'Choisir la langue',
      installPwaMobile: 'Installer App Hunter (PWA)',
      iosGuideTitle: 'Installer sur iPhone / iPad',
      iosGuideStep1: '1. Touchez le bouton Partager dans Safari.',
      iosGuideStep2: '2. Faites défiler et touchez Sur l’écran d’accueil.',
      iosGuideGotIt: 'Compris',
    },
    preloader: {
      subtitle: 'Barbier Premium',
    },
    hero: {
      bookAppointment: 'Réserver un Créneau',
      runDiagnostics: 'Faire le Diagnostic',
      ratingSuffix: '★ Google',
      reviewsCaption: '46+ avis vérifiés à Ananindeua et Belém – PA',
      teaTitle: 'Accueil Inclusif TSA',
      teaCaption: 'Protocole sensoriel adapté et cadre familial',
      clubTitle: 'Club Hunter et Franchise',
      clubCaption: 'Abonnement produits Hunter et modèle évolutif',
      prevSlide: 'Diapositive précédente',
      nextSlide: 'Diapositive suivante',
      pauseSlides: 'Mettre en pause',
      resumeSlides: 'Reprendre la rotation',
      videoLabel: 'Vidéo',
      slides: [
        {
          kicker: '5,0 ★ sur Google · Metrópole · Grão-Pará · Boulevard',
          title: 'Hunter - Barbearia Premium.',
          description:
            'Barbier Premium avec service intelligent, inclusion neurodivergente (TSA), franchise, diagnostic capillaire par IA et club d’abonnement de produits Hunter.',
        },
        {
          kicker: 'Visagisme et Précision · Équipe Spécialisée',
          title: 'Coupe Sur Mesure avec Historique Capillaire.',
          description:
            'Chaque visite enregistre les réglages de tondeuse, les angles aux ciseaux et vos préférences sensorielles.',
        },
        {
          kicker: 'Produits Hunter · Club d’Abonnement et Bioactifs',
          title: 'Produits Hunter pour un Soin Continu à la Maison.',
          description:
            'Formules exclusives Hunter au copaïba, andiroba, murumuru et jaborandi pour cheveux, barbe et peau.',
        },
        {
          kicker: 'Expérience Sensorielle · Franchise et Inclusion TSA',
          title: 'Soin de Barbe à la Serviette Chaude et Accueil Inclusif.',
          description:
            'Rituel relaxant aux huiles essentielles d’Amazonie, chaleur douce et protocole sensoriel adapté.',
        },
      ],
    },
    services: {
      kicker: 'Menu des Services et Visagisme',
      heading: 'Précision artisanale et temps dédié à chaque client.',
      subtitle:
        'Tous nos services sont disponibles avec adaptation sensorielle pour enfants et adultes neurodivergents (TSA), sans supplément.',
      teaCompatible: 'Compatible protocole TSA',
      book: 'Réserver',
      teaKicker: 'Accueil Neurodivergent et TSA',
      teaHeading:
        'Protocole sensoriel bienveillant pour les personnes autistes.',
      teaDescription:
        'La lumière vive, le bruit des tondeuses et l’imprévisibilité peuvent rendre la coupe difficile. Notre équipe forme et adapte chaque détail avant votre arrivée.',
      teaCta: 'Réserver une Séance Adaptée TSA',
    },
    diagnostics: {
      kicker: 'Hunter Digital · Diagnostic Capillaire par IA',
      heading: 'Historique capillaire continu et diagnostic intelligent.',
      subtitle:
        'Choisissez cheveux, barbe ou les deux pour recevoir la sélection exacte de Produits Hunter, leur mode d’emploi et la commande directe sur WhatsApp.',
      clientRecord: 'Fiche Technique Client',
      tabExecutive: 'Exécutif',
      tabTea: 'Protocole TSA',
      lastVisit: 'Dernière visite',
      barber: 'Barbier',
      cutFormula: 'Formule de Coupe Enregistrée',
      beardSpec: 'Spécification de Barbe',
      sensoryPref: 'Préférence Sensorielle',
      widgetTitle: 'Diagnostic Capillaire par IA · Produits Hunter',
      resultLabel: 'Résultat',
      step1Title: 'Étape 1 sur 3 — Cheveux, barbe ou les deux ?',
      step1Sub:
        'Sélectionnez votre besoin pour obtenir les Produits Hunter adaptés et leur routine d’application.',
      step2Prefix: 'Étape 2 sur 3 — Parlez-nous de',
      step2Sub:
        'Ces informations déterminent les textures et bioactifs les plus efficaces.',
      hairTypeLabel: 'Type de Cheveux',
      beardProfileLabel: 'Profil de Barbe et Peau',
      step3Title: 'Étape 3 sur 3 — Quel résultat recherchez-vous ?',
      step4Heading: 'Produits Hunter Recommandés et Mode d’Emploi',
      howToUse: 'Mode d’emploi',
      cartSummaryTitle: 'Résumé d’Achat',
      clubAltTitle: 'Alternative Club d’Abonnement Hunter',
      back: 'Retour',
      redo: 'Refaire le Diagnostic',
      next: 'Étape Suivante',
      seeProducts: 'Voir Produits et Usage',
      sendSummary: 'Envoyer le Résumé sur WhatsApp',
      instantHint: 'Résultat immédiat avec guide d’utilisation',
    },
    products: {
      kicker: 'Gamme Exclusive · Produits Hunter',
      heading: 'Produits Hunter aux bioactifs sélectionnés d’Amazonie.',
      subtitle:
        'Choisissez vos quantités et finalisez votre commande directement via WhatsApp officiel.',
      exclusiveKicker: 'Édition Spéciale · Coffrets Hunter',
      exclusiveHeading: 'Coffrets prestige et signature Produits Hunter.',
      exclusiveSubtitle:
        'Sélection complète idéale pour offrir ou pour une routine avancée à domicile.',
      includedLabel: 'Produits inclus',
      orderSummary: 'Résumé de la Commande',
      emptyCart:
        'Ajoutez des Produits Hunter ci-dessus pour envoyer votre commande sur WhatsApp.',
      buyWhatsapp: 'Commander via WhatsApp',
      itemSingular: 'article sélectionné',
      itemPlural: 'articles sélectionnés',
      totalLabel: 'Total',
    },
    promotions: {
      kicker: 'Heures Intelligentes · Moins d’Affluence',
      heading: 'Avantages exclusifs du lundi au jeudi, de 9h à 14h.',
      subtitle:
        'Profitez d’un salon plus calme, sans attente et avec des tarifs préférentiels.',
      chooseDay: 'Choisissez le jour :',
      chooseHour: 'Choisissez l’horaire économique :',
      reserveWhatsapp: 'Réserver sur WhatsApp',
      customizeBarber: 'Personnaliser le barbier',
    },
    team: {
      kicker: 'Équipe Spécialisée',
      heading: 'Professionnels certifiés en visagisme et accueil TSA.',
      subtitle:
        'Choisissez le barbier qui vous correspond et réservez directement via WhatsApp.',
      teaCertified: 'Certifié Accueil Inclusif TSA',
      bookWith: 'Réserver avec',
      chooseDateTea: 'Choisir la date et option TSA',
    },
    club: {
      kicker: 'Club d’Abonnement de Produits Hunter et Franchise',
      heading: 'Club d’Abonnement Hunter.',
      subtitle:
        'Recevez chaque mois des Produits Hunter au copaïba, andiroba, murumuru et jaborandi, avec des avantages exclusifs en salon.',
      mostPopular: 'Le Plus Choisi',
      monthlyPlan: 'Abonnement Mensuel',
      perMonth: '/mois',
      activesLabel: 'Actifs',
      inBoxTitle: 'Dans la Box Hunter Chaque Mois',
      perksTitle: 'Avantages en Salon',
      subscribeCta: 'Rejoindre le Club Hunter',
      franchiseBadge: 'Expansion · Modèle de Franchise',
      franchiseTitle: 'Devenez Franchisé Hunter - Barbearia Premium',
      franchiseDescription:
        'Apportez le modèle éprouvé Hunter — service intelligent, inclusion TSA, diagnostic capillaire IA et Produits Hunter — dans votre ville.',
      franchiseCta: 'Demander le Dossier Franchise',
    },
    contact: {
      kicker: 'Localisation et Accueil',
      heading: 'Visitez Hunter dans trois centres commerciaux.',
      reputationLabel: 'Réputation Vérifiée',
      onGoogleMaps: '46+ avis vérifiés sur Google Maps',
      addressTitle: 'Nos 3 Unités',
      hoursTitle: 'Horaires d’Ouverture',
      paymentsTitle: 'Paiements Acceptés',
      creditDebit: 'Carte Bancaire',
      pix: 'Pix Instantané',
      nfc: 'Sans Contact (NFC)',
      openMaps: 'Itinéraire Google Maps',
      whatsappOfficial: 'WhatsApp Officiel',
      viewOnGoogle: 'Voir sur Google',
    },
    footer: {
      rights:
        'Tous droits réservés. Barbier Premium, inclusion TSA, franchise et produits Hunter.',
      services: 'Services',
      tea: 'Inclusion TSA',
      diagnostics: 'Diagnostic IA',
      products: 'Produits Hunter',
      club: 'Club Hunter',
    },
    booking: {
      kicker: 'Réservation Directe · 3 Unités',
      title: 'Réservez votre créneau chez Hunter',
      nameLabel: 'Votre nom complet',
      namePlaceholder: 'Ex. : Carlos Eduardo',
      serviceLabel: 'Service souhaité',
      unitLabel: 'Unité (Centre commercial)',
      barberLabel: 'Professionnel',
      dateLabel: 'Date souhaitée',
      timeLabel: 'Horaire',
      teaTitle: 'Accueil Adapté (TSA / Neurodivergent)',
      teaSub: 'Personnalisez bruit, lumière et prévisibilité avant votre arrivée.',
      sensorySelectLabel: 'Sélectionnez les adaptations sensorielles :',
      sensoryNotesLabel: 'Notes sensorielles supplémentaires',
      sensoryNotesPlaceholder:
        'Ex. : préfère peu parler, sensibilité autour des oreilles...',
      footerHint: 'Redirection directe vers WhatsApp officiel',
      confirmWhatsapp: 'Confirmer via WhatsApp',
      successTitle: 'Demande prête pour envoi sur WhatsApp',
      successBody:
        'Si WhatsApp ne s’est pas ouvert automatiquement, cliquez ci-dessous pour envoyer votre réservation au',
      openWhatsappNow: 'Ouvrir WhatsApp',
      backToSite: 'Retour au site',
      errorName: 'Veuillez indiquer votre nom pour personnaliser la réservation.',
    },
    chatbot: {
      assistantTitle: 'MarIA',
      onlineLabel: 'En ligne · Texte et voix en français',
      resetLabel: 'Redémarrer la conversation',
      closeLabel: 'Fermer l’assistant',
      servicesHeading: 'Services du Barbier',
      productsHeading: 'Produits Hunter',
      summaryTitle: 'Résumé de la Demande',
      summaryName: 'Nom',
      summaryTopic: 'Sujet / Question',
      summaryItem: 'Service ou Produit choisi',
      sendSummary: 'Envoyer le résumé sur WhatsApp',
      restart: 'Nouvelle conversation',
      namePlaceholder: 'Entrez votre prénom...',
      choicePlaceholder: 'Ou écrivez votre choix ici...',
    },
    offline: {
      banner: 'Mode hors ligne — affichage des données en cache.',
    },
  },
};
