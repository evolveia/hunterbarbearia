import type { LanguageCode } from './translations';

export interface MariaLocaleCopy {
  speechLang: string;
  timeLocale: string;
  subtitle: string;
  greetingMorning: string;
  greetingAfternoon: string;
  greetingEvening: string;
  initialPrompt: (greeting: string) => string;
  nameConfirmAndIntent: (name: string) => string;
  intentScheduleBtn: string;
  intentProductsBtn: string;
  intentTeaBtn: string;
  intentFranchiseBtn: string;
  intentHoursBtn: string;
  askServicesPrompt: (name: string) => string;
  servicesHeading: string;
  servicesSub: string;
  continueToDateTime: (count: number) => string;
  askDayTimePrompt: (name: string) => string;
  dayLabel: string;
  customDateLabel: string;
  timeLabel: string;
  teaToggleLabel: string;
  teaToggleHint: string;
  addProductsTooBtn: string;
  reviewSummaryBtn: string;
  askProductsPrompt: (name: string) => string;
  productsHeading: string;
  productsSub: string;
  kitsHeading: string;
  addScheduleTooBtn: string;
  summaryPrompt: (name: string) => string;
  summaryTitle: string;
  summaryCheckHint: string;
  summaryClientLabel: string;
  summaryUnitLabel: string;
  summaryServicesLabel: string;
  summaryProductsLabel: string;
  summaryDayLabel: string;
  summaryTimeLabel: string;
  summaryTeaLabel: string;
  summaryTeaValue: string;
  summaryNotesLabel: string;
  summaryTotalLabel: string;
  unitLabel: string;
  confirmSendWhatsApp: string;
  requestCorrection: string;
  correctionPrompt: (name: string) => string;
  fixNameBtn: string;
  fixServicesBtn: string;
  fixDayTimeBtn: string;
  fixProductsBtn: string;
  correctionNotePlaceholder: string;
  applyCorrectionNote: string;
  backToSummary: string;
  restartLabel: string;
  resetTooltip: string;
  closeLabel: string;
  openAriaLabel: string;
  audioOnTitle: string;
  audioOffTitle: string;
  speakingLabel: string;
  loadingAudioLabel: string;
  audioErrorLabel: string;
  audioTapToPlayHint: string;
  listenMessageLabel: string;
  attachFileLabel: string;
  removeAttachmentLabel: string;
  attachmentUnsupportedError: string;
  attachmentTooLargeError: string;
  attachmentReceivedAskName: (fileName: string) => string;
  attachmentReceived: (clientName: string, fileName: string) => string;
  sentAttachmentFallbackText: string;
  summaryAttachmentsLabel: string;
  summaryAttachmentsHint: string;
  openFileLabel: string;
  namePlaceholder: string;
  intentPlaceholder: string;
  generalPlaceholder: string;
  sendAriaLabel: string;
  selectedBadge: string;
  selectDayError: string;
  selectServiceError: string;
  selectProductError: string;
  sundayHoursHint: string;
  teaAnswer: (name: string) => string;
  franchiseAnswer: (name: string) => string;
  hoursAnswer: (name: string) => string;
  fallbackAnswer: (name: string) => string;
  guardrailBlocked: (name: string) => string;
  guardrailInvalidName: string;
  whatsappHeader: string;
  whatsappFooter: string;
  dayOptions: string[];
  weekdaySlots: string[];
  sundaySlots: string[];
  whatsappSentNote: (name: string) => string;
  editSectionHint: string;
}

export const MARIA_COPY: Record<LanguageCode, MariaLocaleCopy> = {
  pt: {
    speechLang: 'pt-BR',
    timeLocale: 'pt-BR',
    subtitle: 'Online · Atendimento por texto e voz',
    greetingMorning: 'Bom dia',
    greetingAfternoon: 'Boa tarde',
    greetingEvening: 'Boa noite',
    initialPrompt: (greeting) =>
      `Olá, tudo bem? ${greeting}! Eu sou a MarIA, assistente da Hunter - Barbearia Premium. Qual é o seu nome?`,
    nameConfirmAndIntent: (name) =>
      `Prazer em falar com você, ${name}! Como eu posso ajudar você hoje? Você pode escolher uma opção abaixo ou me contar o que precisa.`,
    intentScheduleBtn: 'Agendar Serviço',
    intentProductsBtn: 'Produtos Hunter',
    intentTeaBtn: 'Inclusão TEA',
    intentFranchiseBtn: 'Franquia Hunter',
    intentHoursBtn: 'Horários e Endereço',
    askServicesPrompt: (name) =>
      `Perfeito, ${name}! Marque um ou mais serviços abaixo que você deseja agendar e depois escolha o dia e o horário.`,
    servicesHeading: 'Escolha o(s) serviço(s)',
    servicesSub: 'Toque para marcar os serviços desejados:',
    continueToDateTime: (count) =>
      count > 0 ? `Escolher dia e horário (${count})` : 'Escolher dia e horário',
    askDayTimePrompt: (name) =>
      `Ótima escolha, ${name}! Agora escolha o melhor dia e horário para o seu atendimento.`,
    dayLabel: 'Qual dia prefere?',
    customDateLabel: 'Ou escolha uma data específica:',
    timeLabel: 'Qual horário prefere?',
    teaToggleLabel: 'Atendimento adaptado (TEA / Neurodivergente)',
    teaToggleHint: 'Menor ruído, luz suavizada e previsibilidade sem custo extra.',
    addProductsTooBtn: 'Incluir Produtos Hunter',
    reviewSummaryBtn: 'Ver Resumo',
    askProductsPrompt: (name) =>
      `Com certeza, ${name}! Veja os Produtos Hunter com descrição e preço. Marque os itens e quantidades que desejar.`,
    productsHeading: 'Produtos Hunter',
    productsSub: 'Escolha os produtos desejados:',
    kitsHeading: 'Kits Especiais Hunter',
    addScheduleTooBtn: 'Também quero agendar serviço',
    summaryPrompt: (name) =>
      `${name}, preparei o resumo do nosso atendimento logo abaixo! Confira se está tudo ok. Se precisar corrigir algum dado, é só clicar em "Solicitar Correção". Se estiver tudo certo, envie para o nosso WhatsApp!`,
    summaryTitle: 'Resumo do Atendimento',
    summaryCheckHint: 'Confira todos os detalhes antes de enviar para o WhatsApp:',
    summaryClientLabel: 'Cliente',
    summaryUnitLabel: 'Unidade',
    summaryServicesLabel: 'Serviços',
    summaryProductsLabel: 'Produtos Hunter',
    summaryDayLabel: 'Dia',
    summaryTimeLabel: 'Horário',
    summaryTeaLabel: 'Protocolo',
    summaryTeaValue: 'Atendimento adaptado TEA',
    summaryNotesLabel: 'Observação / Correção',
    summaryTotalLabel: 'Valor total estimado',
    unitLabel: 'Qual unidade (shopping) prefere?',
    confirmSendWhatsApp: 'Tudo ok! Enviar para o WhatsApp',
    requestCorrection: 'Solicitar correção',
    correctionPrompt: (name) =>
      `Sem problema, ${name}! O que você gostaria de corrigir? Toque em uma opção ou escreva abaixo.`,
    fixNameBtn: 'Corrigir meu nome',
    fixServicesBtn: 'Alterar serviços',
    fixDayTimeBtn: 'Alterar dia ou horário',
    fixProductsBtn: 'Alterar produtos',
    correctionNotePlaceholder: 'Ex.: trocar horário para 16:00 ou adicionar observação...',
    applyCorrectionNote: 'Atualizar resumo',
    backToSummary: 'Voltar ao resumo',
    restartLabel: 'Iniciar nova conversa com MarIA',
    resetTooltip: 'Reiniciar conversa',
    closeLabel: 'Fechar MarIA',
    openAriaLabel: 'Abrir MarIA, assistente virtual com voz',
    audioOnTitle: 'Desativar voz da MarIA',
    audioOffTitle: 'Ativar voz da MarIA',
    speakingLabel: 'Falando...',
    loadingAudioLabel: 'Gerando voz...',
    audioErrorLabel: 'Não foi possível reproduzir o áudio agora. Toque no ícone de som para tentar novamente.',
    audioTapToPlayHint: 'Toque no ícone de som na mensagem para ouvir a voz da MarIA.',
    listenMessageLabel: 'Ouvir mensagem',
    attachFileLabel: 'Anexar imagem ou PDF',
    removeAttachmentLabel: 'Remover anexo',
    attachmentUnsupportedError: 'Envie apenas imagens (PNG, JPG, WEBP, GIF) ou arquivos PDF.',
    attachmentTooLargeError: 'O arquivo ultrapassa o limite de 10 MB.',
    attachmentReceivedAskName: (fileName) =>
      `Recebi seu arquivo "${fileName}"! Para continuarmos nosso atendimento, qual é o seu nome?`,
    attachmentReceived: (clientName, fileName) =>
      `Perfeito, ${clientName}! Recebi seu anexo "${fileName}" e já registrei no resumo para envio ao WhatsApp.`,
    sentAttachmentFallbackText: 'Arquivo anexado',
    summaryAttachmentsLabel: 'Anexos',
    summaryAttachmentsHint: 'envie também o arquivo na conversa do WhatsApp',
    openFileLabel: 'Abrir arquivo',
    namePlaceholder: 'Digite seu nome...',
    intentPlaceholder: 'Ou escreva como posso ajudar...',
    generalPlaceholder: 'Digite sua mensagem para a MarIA...',
    sendAriaLabel: 'Enviar mensagem',
    selectedBadge: 'Marcado',
    selectDayError: 'Por favor, selecione o dia e o horário.',
    selectServiceError: 'Marque pelo menos um serviço para continuar.',
    selectProductError: 'Selecione pelo menos um produto ou escolha um serviço.',
    sundayHoursHint: 'Domingos: atendimento das 09h00 às 13h00.',
    teaAnswer: (name) =>
      `${name}, na Hunter - Barbearia Premium temos protocolo exclusivo de inclusão neurodivergente (TEA): ambiente com menor ruído, iluminação suavizada, opção de corte 100% na tesoura e horários tranquilos sem custo adicional.`,
    franchiseAnswer: (name) =>
      `Excelente interesse, ${name}! A franquia Hunter oferece modelo validado com atendimento inteligente, inclusão TEA, diagnóstico capilar por IA e linha exclusiva de Produtos Hunter.`,
    hoursAnswer: (name) =>
      `${name}, estamos em três shoppings: Shopping Metrópole Ananindeua (BR-316, Km 4, 4500), Shopping Bosque Grão-Pará (Av. Centenário, 1052) e Boulevard Shopping Belém (Av. Visconde de Souza Franco, 776). Atendemos de segunda a sábado das 09h00 às 21h00 e domingo das 09h00 às 13h00.`,
    fallbackAnswer: (name) =>
      `Entendi, ${name}! Eu atendo apenas assuntos da Hunter - Barbearia Premium: agendamento de serviços, Produtos Hunter, inclusão TEA, franquia, diagnóstico capilar, horários e endereços nos shoppings Metrópole, Bosque Grão-Pará e Boulevard.`,
    guardrailBlocked: (name) =>
      name
        ? `${name}, desculpe, mas não respondo a esse tipo de conteúdo. Posso ajudar apenas com serviços da Hunter - Barbearia Premium, como agendamento, Produtos Hunter, inclusão TEA, franquia e nossas 3 unidades nos shoppings.`
        : 'Desculpe, mas não respondo a esse tipo de conteúdo. Posso ajudar apenas com serviços da Hunter - Barbearia Premium, como agendamento, Produtos Hunter, inclusão TEA, franquia e nossas 3 unidades nos shoppings.',
    guardrailInvalidName:
      'Por favor, informe apenas o seu nome para que eu possa continuar seu atendimento na Hunter - Barbearia Premium.',
    whatsappHeader: 'Olá, Hunter - Barbearia Premium! Segue meu atendimento realizado com a MarIA:',
    whatsappFooter: 'Aguardo confirmação pelo WhatsApp. Obrigado!',
    dayOptions: ['Hoje', 'Amanhã', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'],
    weekdaySlots: ['09:00', '10:00', '11:00', '13:30', '15:00', '16:30', '18:00', '19:30'],
    sundaySlots: ['09:00', '10:00', '11:00', '12:00'],
    whatsappSentNote: (name) =>
      `Prontinho, ${name}! Seu resumo foi preparado com ícones organizados para o WhatsApp da Hunter - Barbearia Premium.`,
    editSectionHint: 'Selecione o que deseja ajustar:',
  },
  es: {
    speechLang: 'es-ES',
    timeLocale: 'es-ES',
    subtitle: 'En línea · Atención por texto y voz',
    greetingMorning: 'Buenos días',
    greetingAfternoon: 'Buenas tardes',
    greetingEvening: 'Buenas noches',
    initialPrompt: (greeting) =>
      `Hola, ¿cómo estás? ¡${greeting}! Soy MarIA, asistente de Hunter - Barbearia Premium. ¿Cuál es tu nombre?`,
    nameConfirmAndIntent: (name) =>
      `¡Mucho gusto, ${name}! ¿Cómo puedo ayudarte hoy? Puedes elegir una opción abajo o escribirme lo que necesitas.`,
    intentScheduleBtn: 'Agendar Servicio',
    intentProductsBtn: 'Productos Hunter',
    intentTeaBtn: 'Inclusión TEA',
    intentFranchiseBtn: 'Franquicia Hunter',
    intentHoursBtn: 'Horarios y Dirección',
    askServicesPrompt: (name) =>
      `Perfecto, ${name}. Marca uno o más servicios abajo y luego elige el día y el horario.`,
    servicesHeading: 'Elige tu(s) servicio(s)',
    servicesSub: 'Toca para marcar los servicios deseados:',
    continueToDateTime: (count) =>
      count > 0 ? `Elegir día y hora (${count})` : 'Elegir día y hora',
    askDayTimePrompt: (name) =>
      `¡Excelente elección, ${name}! Ahora elige el mejor día y horario para tu visita.`,
    dayLabel: '¿Qué día prefieres?',
    customDateLabel: 'O elige una fecha específica:',
    timeLabel: '¿Qué horario prefieres?',
    teaToggleLabel: 'Atención adaptada (TEA / Neurodivergente)',
    teaToggleHint: 'Menor ruido, luz suave y previsibilidad sin costo extra.',
    addProductsTooBtn: 'Incluir Productos Hunter',
    reviewSummaryBtn: 'Ver Resumen',
    askProductsPrompt: (name) =>
      `¡Claro, ${name}! Aquí tienes los Productos Hunter con descripción y precio. Selecciona los que desees.`,
    productsHeading: 'Productos Hunter',
    productsSub: 'Elige los productos deseados:',
    kitsHeading: 'Kits Especiales Hunter',
    addScheduleTooBtn: 'También quiero agendar servicio',
    summaryPrompt: (name) =>
      `${name}, preparé el resumen de nuestra conversación abajo. Revisa si todo está correcto antes de enviarlo por WhatsApp.`,
    summaryTitle: 'Resumen de Atención',
    summaryCheckHint: 'Verifica todos los datos antes de enviar a WhatsApp:',
    summaryClientLabel: 'Cliente',
    summaryUnitLabel: 'Sede',
    summaryServicesLabel: 'Servicios',
    summaryProductsLabel: 'Productos Hunter',
    summaryDayLabel: 'Día',
    summaryTimeLabel: 'Horario',
    summaryTeaLabel: 'Protocolo',
    summaryTeaValue: 'Atención adaptada TEA',
    summaryNotesLabel: 'Nota / Corrección',
    summaryTotalLabel: 'Total estimado',
    unitLabel: '¿Qué sede (shopping) prefieres?',
    confirmSendWhatsApp: '¡Todo bien! Enviar por WhatsApp',
    requestCorrection: 'Solicitar corrección',
    correctionPrompt: (name) =>
      `¡Sin problema, ${name}! ¿Qué te gustaría corregir? Elige una opción o escribe abajo.`,
    fixNameBtn: 'Corregir mi nombre',
    fixServicesBtn: 'Cambiar servicios',
    fixDayTimeBtn: 'Cambiar día u horario',
    fixProductsBtn: 'Cambiar productos',
    correctionNotePlaceholder: 'Ej.: cambiar hora a las 16:00 o agregar nota...',
    applyCorrectionNote: 'Actualizar resumen',
    backToSummary: 'Volver al resumen',
    restartLabel: 'Iniciar nueva conversación con MarIA',
    resetTooltip: 'Reiniciar conversación',
    closeLabel: 'Cerrar MarIA',
    openAriaLabel: 'Abrir MarIA, asistente virtual con voz',
    audioOnTitle: 'Silenciar voz de MarIA',
    audioOffTitle: 'Activar voz de MarIA',
    speakingLabel: 'Hablando...',
    loadingAudioLabel: 'Generando voz...',
    audioErrorLabel: 'No se pudo reproducir el audio ahora. Toca el ícono de sonido para reintentar.',
    audioTapToPlayHint: 'Toca el ícono de sonido en el mensaje para escuchar a MarIA.',
    listenMessageLabel: 'Escuchar mensaje',
    attachFileLabel: 'Adjuntar imagen o PDF',
    removeAttachmentLabel: 'Quitar adjunto',
    attachmentUnsupportedError: 'Envía solo imágenes (PNG, JPG, WEBP, GIF) o archivos PDF.',
    attachmentTooLargeError: 'El archivo supera el límite de 10 MB.',
    attachmentReceivedAskName: (fileName) =>
      `¡Recibí tu archivo "${fileName}"! Para continuar, ¿cuál es tu nombre?`,
    attachmentReceived: (clientName, fileName) =>
      `¡Perfecto, ${clientName}! Recibí tu adjunto "${fileName}" y ya quedó registrado en el resumen para WhatsApp.`,
    sentAttachmentFallbackText: 'Archivo adjunto',
    summaryAttachmentsLabel: 'Adjuntos',
    summaryAttachmentsHint: 'envía también el archivo en el chat de WhatsApp',
    openFileLabel: 'Abrir archivo',
    namePlaceholder: 'Escribe tu nombre...',
    intentPlaceholder: 'O escribe cómo puedo ayudar...',
    generalPlaceholder: 'Escribe tu mensaje para MarIA...',
    sendAriaLabel: 'Enviar mensaje',
    selectedBadge: 'Marcado',
    selectDayError: 'Por favor, selecciona día y horario.',
    selectServiceError: 'Marca al menos un servicio para continuar.',
    selectProductError: 'Selecciona al menos un producto o elige un servicio.',
    sundayHoursHint: 'Domingos: atención de 09:00 a 13:00.',
    teaAnswer: (name) =>
      `${name}, en Hunter ofrecemos protocolo exclusivo de inclusión neurodivergente (TEA): menos ruido, luz suave, corte con tijera y horarios tranquilos sin costo adicional.`,
    franchiseAnswer: (name) =>
      `¡Excelente interés, ${name}! La franquicia Hunter ofrece un modelo validado con atención inteligente, inclusión TEA, diagnóstico capilar por IA y Productos Hunter.`,
    hoursAnswer: (name) =>
      `${name}, estamos en tres centros comerciales: Shopping Metrópole Ananindeua (BR-316, Km 4, 4500), Shopping Bosque Grão-Pará (Av. Centenário, 1052) y Boulevard Shopping Belém (Av. Visconde de Souza Franco, 776). Lunes a sábado de 09:00 a 21:00 y domingos de 09:00 a 13:00.`,
    fallbackAnswer: (name) =>
      `¡Entendido, ${name}! Solo atiendo temas de Hunter - Barbearia Premium: reserva de servicios, Productos Hunter, inclusión TEA, franquicia, diagnóstico capilar y nuestras 3 sedes en centros comerciales.`,
    guardrailBlocked: (name) =>
      name
        ? `${name}, lo siento, no respondo a ese tipo de contenido. Solo puedo ayudarte con los servicios de Hunter - Barbearia Premium: reservas, Productos Hunter, inclusión TEA, franquicia y nuestras 3 sedes.`
        : 'Lo siento, no respondo a ese tipo de contenido. Solo puedo ayudarte con los servicios de Hunter - Barbearia Premium: reservas, Productos Hunter, inclusión TEA, franquicia y nuestras 3 sedes.',
    guardrailInvalidName:
      'Por favor, escribe solo tu nombre para continuar con tu atención en Hunter - Barbearia Premium.',
    whatsappHeader: '¡Hola, Hunter - Barbearia Premium! Aquí tienes el resumen con MarIA:',
    whatsappFooter: 'Quedo atento a la confirmación por WhatsApp. ¡Gracias!',
    dayOptions: ['Hoy', 'Mañana', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'],
    weekdaySlots: ['09:00', '10:00', '11:00', '13:30', '15:00', '16:30', '18:00', '19:30'],
    sundaySlots: ['09:00', '10:00', '11:00', '12:00'],
    whatsappSentNote: (name) =>
      `¡Listo, ${name}! Tu resumen organizado está listo para enviarse por WhatsApp.`,
    editSectionHint: 'Selecciona qué deseas ajustar:',
  },
  en: {
    speechLang: 'en-US',
    timeLocale: 'en-US',
    subtitle: 'Online · Text & voice assistant',
    greetingMorning: 'Good morning',
    greetingAfternoon: 'Good afternoon',
    greetingEvening: 'Good evening',
    initialPrompt: (greeting) =>
      `Hello, how are you? ${greeting}! I am MarIA, your assistant at Hunter - Barbearia Premium. What is your name?`,
    nameConfirmAndIntent: (name) =>
      `Nice to meet you, ${name}! How can I help you today? Pick an option below or tell me what you need.`,
    intentScheduleBtn: 'Book a Service',
    intentProductsBtn: 'Hunter Products',
    intentTeaBtn: 'ASD Inclusion',
    intentFranchiseBtn: 'Hunter Franchise',
    intentHoursBtn: 'Hours & Address',
    askServicesPrompt: (name) =>
      `Great, ${name}! Check one or more services below and then pick your preferred day and time.`,
    servicesHeading: 'Choose your service(s)',
    servicesSub: 'Tap to select the services you want:',
    continueToDateTime: (count) =>
      count > 0 ? `Pick day & time (${count})` : 'Pick day & time',
    askDayTimePrompt: (name) =>
      `Great choice, ${name}! Now please select the best day and time for your visit.`,
    dayLabel: 'Which day works best?',
    customDateLabel: 'Or choose a specific date:',
    timeLabel: 'Which time works best?',
    teaToggleLabel: 'Adapted visit (ASD / Neurodivergent)',
    teaToggleHint: 'Lower noise, soft lighting, and step-by-step guidance at no extra cost.',
    addProductsTooBtn: 'Add Hunter Products',
    reviewSummaryBtn: 'Review Summary',
    askProductsPrompt: (name) =>
      `Sure thing, ${name}! Here are our Hunter Products with descriptions and prices. Select any items you would like.`,
    productsHeading: 'Hunter Products',
    productsSub: 'Select products and quantities:',
    kitsHeading: 'Special Hunter Kits',
    addScheduleTooBtn: 'Also book a service',
    summaryPrompt: (name) =>
      `${name}, I prepared your summary below! Please check if everything looks right. If you need any correction, tap "Request Correction". Otherwise, send it directly to WhatsApp!`,
    summaryTitle: 'Service Summary',
    summaryCheckHint: 'Review every detail before sending to WhatsApp:',
    summaryClientLabel: 'Client',
    summaryUnitLabel: 'Location',
    summaryServicesLabel: 'Services',
    summaryProductsLabel: 'Hunter Products',
    summaryDayLabel: 'Day',
    summaryTimeLabel: 'Time',
    summaryTeaLabel: 'Protocol',
    summaryTeaValue: 'ASD adapted visit',
    summaryNotesLabel: 'Note / Correction',
    summaryTotalLabel: 'Estimated total',
    unitLabel: 'Which mall location do you prefer?',
    confirmSendWhatsApp: 'Looks good! Send to WhatsApp',
    requestCorrection: 'Request correction',
    correctionPrompt: (name) =>
      `No problem, ${name}! What would you like to update? Tap an option or type it below.`,
    fixNameBtn: 'Update my name',
    fixServicesBtn: 'Change services',
    fixDayTimeBtn: 'Change day or time',
    fixProductsBtn: 'Change products',
    correctionNotePlaceholder: 'e.g. change time to 16:00 or add a note...',
    applyCorrectionNote: 'Update summary',
    backToSummary: 'Back to summary',
    restartLabel: 'Start new chat with MarIA',
    resetTooltip: 'Restart conversation',
    closeLabel: 'Close MarIA',
    openAriaLabel: 'Open MarIA voice and text assistant',
    audioOnTitle: 'Mute MarIA voice',
    audioOffTitle: 'Unmute MarIA voice',
    speakingLabel: 'Speaking...',
    loadingAudioLabel: 'Generating voice...',
    audioErrorLabel: 'Unable to play audio right now. Tap the speaker icon to retry.',
    audioTapToPlayHint: 'Tap the speaker icon on the message to hear MarIA.',
    listenMessageLabel: 'Play message audio',
    attachFileLabel: 'Attach image or PDF',
    removeAttachmentLabel: 'Remove attachment',
    attachmentUnsupportedError: 'Please upload only images (PNG, JPG, WEBP, GIF) or PDF files.',
    attachmentTooLargeError: 'The file exceeds the 10 MB limit.',
    attachmentReceivedAskName: (fileName) =>
      `I received your file "${fileName}"! To continue, what is your name?`,
    attachmentReceived: (clientName, fileName) =>
      `Great, ${clientName}! I received "${fileName}" and added it to your WhatsApp summary.`,
    sentAttachmentFallbackText: 'Attached file',
    summaryAttachmentsLabel: 'Attachments',
    summaryAttachmentsHint: 'please also send the file directly in the WhatsApp chat',
    openFileLabel: 'Open file',
    namePlaceholder: 'Type your name...',
    intentPlaceholder: 'Or type how I can help...',
    generalPlaceholder: 'Type a message to MarIA...',
    sendAriaLabel: 'Send message',
    selectedBadge: 'Selected',
    selectDayError: 'Please choose both a day and a time.',
    selectServiceError: 'Select at least one service to continue.',
    selectProductError: 'Select at least one product or choose a service.',
    sundayHoursHint: 'Sundays: open from 9:00 AM to 1:00 PM.',
    teaAnswer: (name) =>
      `${name}, Hunter offers an exclusive ASD neurodivergent inclusion protocol: lower noise, dimmed lights, scissor-first cuts, and calm slots at no extra fee.`,
    franchiseAnswer: (name) =>
      `${name}, the Hunter franchise brings our proven model: smart service, ASD inclusion, AI hair diagnostics, and Hunter Products.`,
    hoursAnswer: (name) =>
      `${name}, we are located at three malls: Shopping Metrópole Ananindeua (BR-316, Km 4, 4500), Shopping Bosque Grão-Pará (Av. Centenário, 1052), and Boulevard Shopping Belém (Av. Visconde de Souza Franco, 776). Open Mon–Sat 9 AM–9 PM and Sun 9 AM–1 PM.`,
    fallbackAnswer: (name) =>
      `Got it, ${name}! I only assist with Hunter - Barbearia Premium topics: service bookings, Hunter Products, ASD inclusion, franchise info, AI hair diagnostics, and our 3 mall locations.`,
    guardrailBlocked: (name) =>
      name
        ? `${name}, I can't respond to that type of content. I'm here strictly for Hunter - Barbearia Premium services, including bookings, Hunter Products, ASD inclusion, franchise, and our 3 mall locations.`
        : "I can't respond to that type of content. I'm here strictly for Hunter - Barbearia Premium services, including bookings, Hunter Products, ASD inclusion, franchise, and our 3 mall locations.",
    guardrailInvalidName:
      'Please enter only your name so I can continue assisting you at Hunter - Barbearia Premium.',
    whatsappHeader: 'Hello, Hunter - Barbearia Premium! Here is my summary prepared with MarIA:',
    whatsappFooter: 'Looking forward to your confirmation on WhatsApp. Thank you!',
    dayOptions: ['Today', 'Tomorrow', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    weekdaySlots: ['09:00', '10:00', '11:00', '13:30', '15:00', '16:30', '18:00', '19:30'],
    sundaySlots: ['09:00', '10:00', '11:00', '12:00'],
    whatsappSentNote: (name) =>
      `All set, ${name}! Your icon-formatted summary is ready for WhatsApp.`,
    editSectionHint: 'Pick what you want to adjust:',
  },
  fr: {
    speechLang: 'fr-FR',
    timeLocale: 'fr-FR',
    subtitle: 'En ligne · Texte et voix',
    greetingMorning: 'Bonjour',
    greetingAfternoon: 'Bon après-midi',
    greetingEvening: 'Bonsoir',
    initialPrompt: (greeting) =>
      `Bonjour, comment allez-vous ? ${greeting} ! Je suis MarIA, l’assistante de Hunter - Barbearia Premium. Quel est votre prénom ?`,
    nameConfirmAndIntent: (name) =>
      `Ravi de vous parler, ${name} ! Comment puis-je vous aider aujourd’hui ? Choisissez une option ci-dessous ou écrivez-moi.`,
    intentScheduleBtn: 'Réserver un Service',
    intentProductsBtn: 'Produits Hunter',
    intentTeaBtn: 'Inclusion TSA',
    intentFranchiseBtn: 'Franchise Hunter',
    intentHoursBtn: 'Horaires et Adresse',
    askServicesPrompt: (name) =>
      `Parfait, ${name} ! Sélectionnez un ou plusieurs services ci-dessous puis choisissez le jour et l’horaire.`,
    servicesHeading: 'Choisissez vos services',
    servicesSub: 'Touchez pour cocher les services souhaités :',
    continueToDateTime: (count) =>
      count > 0 ? `Choisir jour et heure (${count})` : 'Choisir jour et heure',
    askDayTimePrompt: (name) =>
      `Très bon choix, ${name} ! Choisissez maintenant le jour et l’horaire qui vous conviennent.`,
    dayLabel: 'Quel jour préférez-vous ?',
    customDateLabel: 'Ou choisissez une date précise :',
    timeLabel: 'Quel horaire préférez-vous ?',
    teaToggleLabel: 'Accueil adapté (TSA / Neurodivergent)',
    teaToggleHint: 'Moins de bruit, lumière douce et repères clairs sans supplément.',
    addProductsTooBtn: 'Ajouter des Produits Hunter',
    reviewSummaryBtn: 'Voir le Résumé',
    askProductsPrompt: (name) =>
      `Avec plaisir, ${name} ! Voici les Produits Hunter avec description et prix. Sélectionnez vos articles.`,
    productsHeading: 'Produits Hunter',
    productsSub: 'Choisissez vos produits :',
    kitsHeading: 'Coffrets Spéciaux Hunter',
    addScheduleTooBtn: 'Je veux aussi réserver un service',
    summaryPrompt: (name) =>
      `${name}, j’ai préparé le résumé ci-dessous ! Vérifiez si tout est correct avant de l’envoyer sur WhatsApp.`,
    summaryTitle: 'Résumé de la Demande',
    summaryCheckHint: 'Vérifiez chaque détail avant l’envoi sur WhatsApp :',
    summaryClientLabel: 'Client',
    summaryUnitLabel: 'Unité',
    summaryServicesLabel: 'Services',
    summaryProductsLabel: 'Produits Hunter',
    summaryDayLabel: 'Jour',
    summaryTimeLabel: 'Horaire',
    summaryTeaLabel: 'Protocole',
    summaryTeaValue: 'Accueil adapté TSA',
    summaryNotesLabel: 'Note / Correction',
    summaryTotalLabel: 'Total estimé',
    unitLabel: 'Quel centre commercial préférez-vous ?',
    confirmSendWhatsApp: 'Tout est bon ! Envoyer sur WhatsApp',
    requestCorrection: 'Demander une correction',
    correctionPrompt: (name) =>
      `Pas de souci, ${name} ! Que souhaitez-vous modifier ? Touchez une option ou écrivez ci-dessous.`,
    fixNameBtn: 'Corriger mon nom',
    fixServicesBtn: 'Modifier les services',
    fixDayTimeBtn: 'Modifier jour ou horaire',
    fixProductsBtn: 'Modifier les produits',
    correctionNotePlaceholder: 'Ex. : changer l’heure à 16h00 ou ajouter une note...',
    applyCorrectionNote: 'Mettre à jour le résumé',
    backToSummary: 'Retour au résumé',
    restartLabel: 'Nouvelle conversation avec MarIA',
    resetTooltip: 'Redémarrer la conversation',
    closeLabel: 'Fermer MarIA',
    openAriaLabel: 'Ouvrir MarIA, assistante vocale et texte',
    audioOnTitle: 'Couper la voix de MarIA',
    audioOffTitle: 'Activer la voix de MarIA',
    speakingLabel: 'En train de parler...',
    loadingAudioLabel: 'Génération vocale...',
    audioErrorLabel: 'Impossible de lire l’audio pour le moment. Touchez l’icône son pour réessayer.',
    audioTapToPlayHint: 'Touchez l’icône son sur le message pour écouter MarIA.',
    listenMessageLabel: 'Écouter le message',
    attachFileLabel: 'Joindre une image ou un PDF',
    removeAttachmentLabel: 'Retirer la pièce jointe',
    attachmentUnsupportedError: 'Envoyez uniquement des images (PNG, JPG, WEBP, GIF) ou des fichiers PDF.',
    attachmentTooLargeError: 'Le fichier dépasse la limite de 10 Mo.',
    attachmentReceivedAskName: (fileName) =>
      `J’ai bien reçu votre fichier « ${fileName} » ! Pour continuer, quel est votre prénom ?`,
    attachmentReceived: (clientName, fileName) =>
      `Parfait, ${clientName} ! J’ai bien reçu « ${fileName} » et l’ai ajouté au résumé WhatsApp.`,
    sentAttachmentFallbackText: 'Fichier joint',
    summaryAttachmentsLabel: 'Pièces jointes',
    summaryAttachmentsHint: 'envoyez aussi le fichier dans la conversation WhatsApp',
    openFileLabel: 'Ouvrir le fichier',
    namePlaceholder: 'Entrez votre prénom...',
    intentPlaceholder: 'Ou écrivez votre demande...',
    generalPlaceholder: 'Écrivez un message à MarIA...',
    sendAriaLabel: 'Envoyer le message',
    selectedBadge: 'Sélectionné',
    selectDayError: 'Veuillez sélectionner un jour et un horaire.',
    selectServiceError: 'Sélectionnez au moins un service pour continuer.',
    selectProductError: 'Sélectionnez au moins un produit ou un service.',
    sundayHoursHint: 'Dimanches : ouvert de 09h00 à 13h00.',
    teaAnswer: (name) =>
      `${name}, Hunter propose un protocole inclusif TSA : bruit réduit, lumière douce, coupe aux ciseaux et créneaux calmes sans frais supplémentaires.`,
    franchiseAnswer: (name) =>
      `${name}, la franchise Hunter propose notre modèle éprouvé : service intelligent, inclusion TSA, diagnostic capillaire IA et Produits Hunter.`,
    hoursAnswer: (name) =>
      `${name}, nous sommes dans trois centres commerciaux : Shopping Metrópole Ananindeua (BR-316, Km 4, 4500), Shopping Bosque Grão-Pará (Av. Centenário, 1052) et Boulevard Shopping Belém (Av. Visconde de Souza Franco, 776). Lundi–samedi 09h–21h et dimanche 09h–13h.`,
    fallbackAnswer: (name) =>
      `C’est noté, ${name} ! Je réponds uniquement aux sujets liés à Hunter - Barbearia Premium : réservations, Produits Hunter, inclusion TSA, franchise, diagnostic capillaire et nos 3 centres commerciaux.`,
    guardrailBlocked: (name) =>
      name
        ? `${name}, je ne peux pas répondre à ce type de contenu. Je peux uniquement vous aider pour les services de Hunter - Barbearia Premium : réservations, Produits Hunter, inclusion TSA, franchise et nos 3 adresses.`
        : 'Je ne peux pas répondre à ce type de contenu. Je peux uniquement vous aider pour les services de Hunter - Barbearia Premium : réservations, Produits Hunter, inclusion TSA, franchise et nos 3 adresses.',
    guardrailInvalidName:
      'Veuillez indiquer uniquement votre prénom pour poursuivre votre échange avec Hunter - Barbearia Premium.',
    whatsappHeader: 'Bonjour Hunter - Barbearia Premium ! Voici mon résumé préparé avec MarIA :',
    whatsappFooter: 'Dans l’attente de votre confirmation sur WhatsApp. Merci !',
    dayOptions: ['Aujourd’hui', 'Demain', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'],
    weekdaySlots: ['09:00', '10:00', '11:00', '13:30', '15:00', '16:30', '18:00', '19:30'],
    sundaySlots: ['09:00', '10:00', '11:00', '12:00'],
    whatsappSentNote: (name) =>
      `C’est prêt, ${name} ! Votre résumé structuré est prêt pour WhatsApp.`,
    editSectionHint: 'Choisissez ce que vous souhaitez ajuster :',
  },
};
