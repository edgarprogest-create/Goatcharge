/* Goat Spaces — 2026 redesign
   Multi-screen flow: scan → terms → payment → success.
   Aesthetic: white + GOAT green accent · Montserrat.
*/

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#2B9A48",
  "screen": 0,
  "lang": "pt",
  "light": false
} /*EDITMODE-END*/;

// ── i18n ─────────────────────────────────────────────────────
const STRINGS = {
  pt: {
    connected: 'Conectado',
    foundChip: '↳ Powerbank disponível agora',

    introOverline: 'Goat Spaces · estabelecimento parceiro',
    introTitle: ['Bem-vindo à', 'Goat Spaces.'],
    introTagline: 'Powerbanks à mão sempre que precisares. Aluga em segundos, devolve quando terminares.',
    introCabinet: 'Estação',
    introSlots: 'Slots disponíveis',
    introStart: 'Começar',

    step04: 'Passo 04 · sessão',
    sessionLiveLabel: 'sessão ao vivo',
    elapsed: 'tempo decorrido',
    costSoFar: 'custo até agora',
    depositRemaining: 'depósito disponível',
    howToReturnTitle: 'Como devolver',
    howToReturn1: 'Volta à estação onde levantaste',
    howToReturn2: 'Encaixa a powerbank num slot livre',
    howToReturn3: 'A devolução é confirmada automaticamente',
    findStation: 'Encontrar estação',
    needHelp: 'Preciso de ajuda',
    simulateReturn: 'Devolver',

    finalTitle: 'Sessão concluída.',
    finalSubtitle: 'Obrigado por usares a Goat Spaces.',
    receiptHeader: 'Recibo',
    totalTime: 'Tempo total',
    ratePerHour: 'Tarifa',
    invoiceNote: 'Caso necessite de fatura, envie email para',
    totalCost: 'Custo total',
    depositPaid: 'Reservado no cartão',
    refunded: 'Libertado',
    refundedHint: 'A parte não usada da reserva é libertada no teu cartão. O banco pode demorar alguns dias a deixar de a mostrar.',
    emailReceipt: 'Enviar fatura por email',
    rateService: 'Avaliar o serviço',
    finalDone: 'Concluir',
    foundTitle: ['Encontrámos uma', 'powerbank perto de ti.'],
    rateUnit: '/ 30 min',
    minutes: 'Tempo ilimitado',
    after: '1,00 € a cada 30 min · máximo 20 €',
    planHourly: 'Por hora',
    planDaily: '24 horas',
    planHourlyDesc: 'Para uso curto',
    planDailyDesc: 'Dia inteiro fixo',
    perHour: 'a cada 30 min',
    per24h: 'por 24h',
    bestValue: 'Melhor valor',
    deposit: 'Reserva no cartão',
    depositHint: 'A utilização é limitada ao horário do estabelecimento. Ao alugar, reservamos 10 € no teu cartão (não é uma cobrança). Na devolução cobramos só o tempo usado: 1,00 € a cada 30 minutos iniciados, e o resto da reserva é libertado. Devolvida em menos de 60 segundos não pagas nada. Nunca pagas mais de 20 € por aluguer.',
    battery: 'Bateria', cables: 'Cabos',
    continue: 'Continuar depósito', cancel: 'Cancelar',
    step02: 'Passo 02 · condições',
    termsTitle: ['Como funciona o', 'aluguer.'],
    term1Title: 'Apenas no local', term1Body: 'A powerbank deve permanecer dentro do estabelecimento onde foi levantada. Não pode sair do espaço.',
    term2Title: 'Tempo ilimitado', term2Body: 'Podes usar pelo tempo que quiseres. Pagas 1,00 € por cada 30 minutos iniciados, cobrados só na devolução: até 10 € saem da reserva feita no início e o resto é libertado. Máximo de 20 € por aluguer.',
    term3Title: 'Responsabilidade', term3Body: 'És responsável por danos ou má utilização do equipamento.',
    term4Title: 'Devolução obrigatória', term4Body: 'Se a powerbank não for devolvida em 6 dias, é cobrado o máximo de 20 € por aluguer.',
    alerts: 'Alertas durante o uso',
    notifTime: 'Aviso aos 45 min', notifBalance: 'Saldo abaixo de 1 €', notifReturn: 'Lembrete de devolução',
    notifLive: 'Tempo de uso em tempo real', notifLiveSub: 'live · opcional',
    notifLiveHint: 'Recebes uma notificação por SMS com o tempo de uso atualizado.',
    livePhone: 'Número de telemóvel',
    accept: 'Aceito os termos de utilização e a política de privacidade',
    goToPay: 'Ir para pagamento',
    step03: 'Passo 03 · pagamento',
    total: 'Total a pagar',
    depositRow: 'Reserva no cartão (não é cobrança)',
    method: 'Método de pagamento',
    methodCard: 'Cartão',
    methodMbway: 'MB WAY',
    cardNum: 'Número do cartão', expiry: 'Validade', cvv: 'CVV', cardName: 'Nome no cartão',
    mbwayPhone: 'Número de telemóvel',
    mbwayHint: 'Vais receber um pedido de pagamento na app MB WAY. Confirma para desbloquear.',
    namePlace: 'João Silva',
    pay: 'Pagar', securedBy: 'Stripe · 3-D Secure · PSD2',
    confirming: 'A confirmar com o banco…',
    unlocked: 'Desbloqueada', pickupHint: 'Podes levantar a tua powerbank.',
    powerbank: 'Powerbank', place: 'Local', startedAt: 'Iniciado',
    seeTime: 'Ver sessão em curso', restart: 'Recomeçar',
    language: 'Idioma',
    depositLeft: 'Depósito restante',
    sessionLinkTitle: 'Guarda este link',
    sessionLinkBody: 'Acede a esta página sempre que precisares para acompanhar a sessão em curso e devolver a powerbank quando terminares.',
    sessionLinkHint: 'Também enviamos este link para o teu número, caso percas o acesso.',
    copyLink: 'Copiar link',
    linkCopied: 'Link copiado',
    closeBtn: 'Fechar',
    goToLiveBtn: 'Ir para sessão ao vivo',
    welcomeTitle: '',
    welcomeBody1: 'A Goat Spaces traz a inovação para as tuas mãos. Experimenta e, se quiseres, deixa o teu feedback com o nosso staff. Se precisares de ajuda, os nossos colaboradores estão disponíveis.',
    welcomeBody2: '',
    welcomeBody3: 'Obrigado pela confiança!'
  },
  en: {
    connected: 'Connected',
    foundChip: '↳ Powerbank available now',

    introOverline: 'Goat Spaces · partner venue',
    introTitle: ['Welcome to', 'Goat Spaces.'],
    introTagline: 'Powerbanks on demand whenever you need one. Rent in seconds, return whenever you’re done.',
    introCabinet: 'Station',
    introSlots: 'Available slots',
    introStart: 'Start',

    step04: 'Step 04 · session',
    sessionLiveLabel: 'live session',
    elapsed: 'time elapsed',
    costSoFar: 'cost so far',
    depositRemaining: 'deposit remaining',
    howToReturnTitle: 'How to return',
    howToReturn1: 'Go back to the station where you picked it up',
    howToReturn2: 'Slot the powerbank into a free bay',
    howToReturn3: 'Return is confirmed automatically',
    findStation: 'Find a station',
    needHelp: 'Need help',
    simulateReturn: 'Return',

    finalTitle: 'Session ended.',
    finalSubtitle: 'Thanks for using Goat Spaces.',
    receiptHeader: 'Receipt',
    totalTime: 'Total time',
    ratePerHour: 'Rate',
    invoiceNote: 'If you need an invoice, please email',
    totalCost: 'Total cost',
    depositPaid: 'Reserved on card',
    refunded: 'Released',
    refundedHint: 'The unused part of the hold is released on your card. Your bank may take a few days to stop showing it.',
    emailReceipt: 'Email receipt',
    rateService: 'Rate the service',
    finalDone: 'Done',
    foundTitle: ['We found a', 'powerbank nearby.'],
    rateUnit: '/ 30 min',
    minutes: 'Unlimited time',
    after: '€1.00 every 30 min · max €20',
    planHourly: 'Hourly',
    planDaily: '24 hours',
    planHourlyDesc: 'For short use',
    planDailyDesc: 'Flat day rate',
    perHour: 'every 30 min',
    per24h: 'per 24h',
    bestValue: 'Best value',
    deposit: 'Card hold',
    depositHint: 'Use is limited to the venue’s opening hours. When you rent, we reserve €10 on your card (not a charge). At return we only charge the time used: €1.00 per started 30 minutes, and the rest of the hold is released. Returned within 60 seconds, you pay nothing. You never pay more than €20 per rental.',
    battery: 'Battery', cables: 'Cables',
    continue: 'Continue deposit', cancel: 'Cancel',
    step02: 'Step 02 · terms',
    termsTitle: ['How the rental', 'works.'],
    term1Title: 'On-site use only', term1Body: 'The powerbank must stay inside the venue where you picked it up. It cannot leave the premises.',
    term2Title: 'Unlimited time', term2Body: 'Use it for as long as you want. You pay €1.00 per started 30 minutes, charged only at return: up to €10 comes from the hold made at the start and the rest is released. Maximum €20 per rental.',
    term3Title: 'Responsibility', term3Body: 'You are responsible for damage or misuse of the device.',
    term4Title: 'Return required', term4Body: 'If the powerbank is not returned within 6 days, the maximum of €20 per rental is charged.',
    alerts: 'Alerts during use',
    notifTime: 'Notice at 45 min', notifBalance: 'Balance below €1', notifReturn: 'Return reminder',
    notifLive: 'Live usage time', notifLiveSub: 'live · optional',
    notifLiveHint: 'Get an SMS notification with your live usage time.',
    livePhone: 'Mobile number',
    accept: 'I accept the terms of use and the privacy policy',
    goToPay: 'Go to payment',
    step03: 'Step 03 · payment',
    total: 'Total due',
    depositRow: 'Card hold (not a charge)',
    method: 'Payment method',
    methodCard: 'Card',
    methodMbway: 'MB WAY',
    cardNum: 'Card number', expiry: 'Expiry', cvv: 'CVV', cardName: 'Name on card',
    mbwayPhone: 'Mobile number',
    mbwayHint: "You'll receive a payment request in the MB WAY app. Confirm to unlock.",
    namePlace: 'John Smith',
    pay: 'Pay', securedBy: 'Stripe · 3-D Secure · PSD2',
    confirming: 'Confirming with bank…',
    unlocked: 'Unlocked', pickupHint: 'You can pick up your powerbank.',
    powerbank: 'Powerbank', place: 'Venue', startedAt: 'Started',
    seeTime: 'View live session', restart: 'Start over',
    language: 'Language',
    depositLeft: 'Deposit remaining',
    sessionLinkTitle: 'Save this link',
    sessionLinkBody: 'Visit this page anytime to follow your live session and return the powerbank when you’re done.',
    sessionLinkHint: 'We also send this link to your phone, in case you lose access.',
    copyLink: 'Copy link',
    linkCopied: 'Link copied',
    closeBtn: 'Close',
    goToLiveBtn: 'Open live session',
    welcomeTitle: '',
    welcomeBody1: 'Goat Spaces brings innovation to your hands. Try it out and, if you like, share your feedback with our staff. If you need help, our team is available.',
    welcomeBody2: '',
    welcomeBody3: 'Thanks for trusting us!'
  },
  es: {
    connected: 'Conectado',
    foundChip: '↳ Powerbank disponible ahora',
    introOverline: 'Goat Spaces · local asociado',
    introTitle: ['Bienvenido a', 'Goat Spaces.'],
    introTagline: 'Powerbanks a mano siempre que las necesites. Alquila en segundos y devuélvela cuando termines.',
    introCabinet: 'Estación',
    introSlots: 'Ranuras disponibles',
    introStart: 'Empezar',
    step04: 'Paso 04 · sesión',
    sessionLiveLabel: 'sesión en directo',
    elapsed: 'tiempo transcurrido',
    costSoFar: 'coste hasta ahora',
    depositRemaining: 'depósito restante',
    howToReturnTitle: 'Cómo devolver',
    howToReturn1: 'Vuelve a la estación donde la recogiste',
    howToReturn2: 'Introduce la powerbank en una ranura libre',
    howToReturn3: 'La devolución se confirma automáticamente',
    findStation: 'Buscar estación',
    needHelp: 'Necesito ayuda',
    simulateReturn: 'Devolver',
    finalTitle: 'Sesión terminada.',
    finalSubtitle: 'Gracias por usar Goat Spaces.',
    receiptHeader: 'Recibo',
    totalTime: 'Tiempo total',
    ratePerHour: 'Tarifa',
    invoiceNote: 'Si necesitas factura, envía un email a',
    totalCost: 'Coste total',
    depositPaid: 'Reservado en la tarjeta',
    refunded: 'Liberado',
    refundedHint: 'La parte no usada de la reserva se libera en tu tarjeta. Tu banco puede tardar unos días en dejar de mostrarla.',
    emailReceipt: 'Recibo por email',
    rateService: 'Valorar el servicio',
    finalDone: 'Terminar',
    foundTitle: ['Hemos encontrado una', 'powerbank cerca de ti.'],
    rateUnit: '/ 30 min',
    minutes: 'Tiempo ilimitado',
    after: '1,00 € cada 30 min · máximo 20 €',
    planHourly: 'Por hora',
    planDaily: '24 horas',
    planHourlyDesc: 'Para uso corto',
    planDailyDesc: 'Tarifa diaria fija',
    perHour: 'cada 30 min',
    per24h: 'por 24h',
    bestValue: 'Mejor precio',
    deposit: 'Reserva en la tarjeta',
    depositHint: 'El uso está limitado al horario del local. Al alquilar, reservamos 10 € en tu tarjeta (no es un cobro). Al devolver cobramos solo el tiempo usado: 1,00 € cada 30 minutos iniciados, y el resto de la reserva se libera. Si la devuelves en menos de 60 segundos no pagas nada. Nunca pagas más de 20 € por alquiler.',
    battery: 'Batería', cables: 'Cables',
    continue: 'Continuar depósito', cancel: 'Cancelar',
    step02: 'Paso 02 · condiciones',
    termsTitle: ['Cómo funciona', 'el alquiler.'],
    term1Title: 'Solo en el local', term1Body: 'La powerbank debe quedarse dentro del local donde la recogiste. No puede salir del establecimiento.',
    term2Title: 'Tiempo ilimitado', term2Body: 'Úsala el tiempo que quieras. Pagas 1,00 € por cada 30 minutos iniciados, cobrados solo al devolverla: hasta 10 € salen de la reserva hecha al inicio y el resto se libera. Máximo de 20 € por alquiler.',
    term3Title: 'Responsabilidad', term3Body: 'Eres responsable de los daños o del mal uso del dispositivo.',
    term4Title: 'Devolución obligatoria', term4Body: 'Si la powerbank no se devuelve en 6 días, se cobra el máximo de 20 € por alquiler.',
    alerts: 'Avisos durante el uso',
    notifTime: 'Aviso a los 45 min', notifBalance: 'Saldo por debajo de 1 €', notifReturn: 'Recordatorio de devolución',
    notifLive: 'Tiempo de uso en directo', notifLiveSub: 'en directo · opcional',
    notifLiveHint: 'Recibe un SMS con tu tiempo de uso en directo.',
    livePhone: 'Número de móvil',
    accept: 'Acepto las condiciones de uso y la política de privacidad',
    goToPay: 'Ir al pago',
    step03: 'Paso 03 · pago',
    total: 'Total a pagar',
    depositRow: 'Reserva en la tarjeta (no es un cobro)',
    method: 'Método de pago',
    methodCard: 'Tarjeta',
    methodMbway: 'MB WAY',
    cardNum: 'Número de tarjeta', expiry: 'Caducidad', cvv: 'CVV', cardName: 'Nombre en la tarjeta',
    mbwayPhone: 'Número de móvil',
    mbwayHint: 'Recibirás una solicitud de pago en la app MB WAY. Confírmala para desbloquear.',
    namePlace: 'Juan García',
    pay: 'Pagar', securedBy: 'Stripe · 3-D Secure · PSD2',
    confirming: 'Confirmando con el banco…',
    unlocked: 'Desbloqueada', pickupHint: 'Ya puedes recoger tu powerbank.',
    powerbank: 'Powerbank', place: 'Local', startedAt: 'Inicio',
    seeTime: 'Ver sesión en directo', restart: 'Volver a empezar',
    language: 'Idioma',
    depositLeft: 'Depósito restante',
    sessionLinkTitle: 'Guarda este enlace',
    sessionLinkBody: 'Vuelve a esta página cuando quieras para seguir tu sesión y devolver la powerbank al terminar.',
    sessionLinkHint: 'También enviamos este enlace a tu móvil, por si pierdes el acceso.',
    copyLink: 'Copiar enlace',
    linkCopied: 'Enlace copiado',
    closeBtn: 'Cerrar',
    goToLiveBtn: 'Abrir sesión en directo',
    welcomeTitle: '',
    welcomeBody1: 'Goat Spaces pone la innovación en tus manos. Pruébalo y, si quieres, comparte tu opinión con nuestro equipo. Si necesitas ayuda, estamos disponibles.',
    welcomeBody2: '',
    welcomeBody3: '¡Gracias por confiar en nosotros!'
  }
};

const ACCENT_OPTIONS = ["#2B9A48", "#FF5B2E", "#7C5CFF", "#F4F2E9"];

// Inter: clean neo-grotesk UI font (v3 design).
(function () {
  if (document.getElementById('gc-font')) return;
  const l = document.createElement('link');
  l.id = 'gc-font'; l.rel = 'stylesheet';
  l.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Montserrat:wght@400;500;600;700;800&display=swap';
  document.head.appendChild(l);
})();

const PAL = {
  // Light theme (v2): ink = page background and text on the green accent,
  // bone = main text colour.
  ink: '#FFFFFF',
  ink2: '#F3F3F3',
  ink3: '#EAEAEA',
  line: 'rgba(17,17,17,0.08)',
  line2: 'rgba(17,17,17,0.14)',
  bone: '#111111',
  bone2: 'rgba(17,17,17,0.66)',
  bone3: 'rgba(17,17,17,0.50)'
};

// ── Backend (Cloudflare Worker) ──────────────────────────────
// The Worker proxies the Bajie Open API and Stripe. Lives on the
// `worker.goatcharge.com` subdomain (see worker/worker.js).
const API_BASE = 'https://worker.goatcharge.com';

// Cloudflare Turnstile (anti-bot on /checkout). Public site key from
// Cloudflare → Turnstile. Empty = off. Set it BEFORE adding TURNSTILE_SECRET
// to the Worker, otherwise every checkout is refused.
const TURNSTILE_SITEKEY = '';
let __tsLoad = null, __tsWidget = null, __tsResolve = null;
function loadTurnstile() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (!__tsLoad) __tsLoad = new Promise((res, rej) => {
    const sc = document.createElement('script');
    sc.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    sc.async = true;
    sc.onload = () => res(window.turnstile);
    sc.onerror = () => { __tsLoad = null; rej(new Error('turnstile_load')); };
    document.head.appendChild(sc);
  });
  return __tsLoad;
}
// A fresh single-use token (null if Turnstile is off or failed: the Worker decides).
async function getTurnstileToken() {
  if (!TURNSTILE_SITEKEY) return null;
  try {
    const ts = await loadTurnstile();
    let box = document.getElementById('gc-ts');
    if (!box) {
      box = document.createElement('div'); box.id = 'gc-ts';
      box.style.cssText = 'position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:9999';
      document.body.appendChild(box);
    }
    return await new Promise((resolve) => {
      const timer = setTimeout(() => { __tsResolve = null; resolve(null); }, 20000);
      __tsResolve = (tok) => { clearTimeout(timer); __tsResolve = null; resolve(tok || null); };
      if (__tsWidget == null) {
        __tsWidget = ts.render(box, {
          sitekey: TURNSTILE_SITEKEY, appearance: 'interaction-only', execution: 'execute',
          callback: (tok) => __tsResolve && __tsResolve(tok),
          'error-callback': () => { __tsResolve && __tsResolve(null); return true; },
        });
      } else ts.reset(__tsWidget);
      ts.execute(__tsWidget);
    });
  } catch (e) { return null; }
}

// Stripe publishable key (safe to ship in the frontend — only this can
// create payments, not capture or refund). The matching secret lives in
// the Worker as STRIPE_SECRET_KEY.
const STRIPE_PUBLISHABLE_KEY = 'pk_live_51TnEvCLcznYRldumSu1SwyXRvZWDROA2jq3g9L2ROpFzFT3kEPTVB5qHts4doYZ6ObPhZHhXY8TKFWlsuyV6GErp00yL2TDVcq';

// ── Rental kept on the phone (survives reload / closing the app) ──
// The Worker is the source of truth: the app only stores the orderId and
// asks GET /rental/:orderId what is really happening.
const ORDER_KEY = 'goat_order';
const loadOrder = () => { try { return JSON.parse(localStorage.getItem(ORDER_KEY) || 'null'); } catch (e) { return null; } };
const saveOrder = (o) => { try { localStorage.setItem(ORDER_KEY, JSON.stringify(o)); } catch (e) {} };
const clearOrder = () => { try { localStorage.removeItem(ORDER_KEY); } catch (e) {} };
// ── PROMO until Fri 4 Dec 2026 (must match the Worker's PROMO_UNTIL) ──
// 2 € flat per rental, any duration, 10 € hold as guarantee. Switches back
// to normal prices by itself on Saturday.
const PROMO_UNTIL_MS = Date.UTC(2026, 11, 5);
const PROMO = Date.now() < PROMO_UNTIL_MS;
const FREE_SEC = 60;  // must match FREE_SECONDS in the Worker
const DEPOSIT_EUR = 10;   // card hold, must match DEPOSIT_CENTS in the Worker
const depStr = (lang) => lang !== 'en' ? DEPOSIT_EUR.toFixed(2).replace('.', ',') + ' €' : '€' + DEPOSIT_EUR.toFixed(2);
if (PROMO) {
  Object.assign(STRINGS.pt, {
    perHour: 'por aluguer',
    after: 'Preço fixo até sexta · usa o tempo que quiseres',
    deposit: 'Garantia no cartão',
    depositHint: 'Campanha até sexta, 4 de dezembro: 2,00 € por aluguer, usa o tempo que quiseres. Ao alugar reservamos 10 € no teu cartão como garantia (não é uma cobrança). Na devolução cobramos 2 € e libertamos 8 €. Devolvida em menos de 60 segundos, não pagas nada. Se não for devolvida em 6 dias, ficamos com os 10 €.',
    term2Body: 'Campanha até sexta, 4 de dezembro: 2,00 € por aluguer, sem limite de tempo, cobrados só na devolução.',
    term4Body: 'Se a powerbank não for devolvida em 6 dias, ficamos com a garantia de 10 €.',
    depositRow: 'Garantia no cartão (não é cobrança)',
  });
  Object.assign(STRINGS.en, {
    perHour: 'per rental',
    after: 'Fixed price until Friday · use it as long as you want',
    deposit: 'Card guarantee',
    depositHint: 'Offer until Friday 4 December: €2.00 per rental, use it as long as you want. When you rent we reserve €10 on your card as a guarantee (not a charge). At return we charge €2 and release €8. Returned within 60 seconds, you pay nothing. If not returned within 6 days, we keep the €10.',
    term2Body: 'Offer until Friday 4 December: €2.00 per rental, no time limit, charged only at return.',
    term4Body: 'If the powerbank is not returned within 6 days, we keep the €10 guarantee.',
    depositRow: 'Card guarantee (not a charge)',
  });
  Object.assign(STRINGS.es, {
    perHour: 'por alquiler',
    after: 'Precio fijo hasta el viernes · úsala el tiempo que quieras',
    deposit: 'Garantía en la tarjeta',
    depositHint: 'Promoción hasta el viernes 4 de diciembre: 2,00 € por alquiler, úsala el tiempo que quieras. Al alquilar reservamos 10 € en tu tarjeta como garantía (no es un cobro). Al devolverla cobramos 2 € y liberamos 8 €. Si la devuelves en menos de 60 segundos, no pagas nada. Si no se devuelve en 6 días, nos quedamos con los 10 €.',
    term2Body: 'Promoción hasta el viernes 4 de diciembre: 2,00 € por alquiler, sin límite de tiempo, cobrados solo al devolverla.',
    term4Body: 'Si la powerbank no se devuelve en 6 días, nos quedamos con la garantía de 10 €.',
    depositRow: 'Garantía en la tarjeta (no es un cobro)',
  });
}

// Same price rule as the Worker: free up to 60 s, then 1 € per started
// 30 min (min. 30 min), max. 20 € (promo: 2 € flat).
const priceFor = (sec) => sec <= 8 * 60 ? 0 : PROMO ? 2 : Math.min(Math.max(1, Math.ceil(sec / 1800)) * 1, 20);
const L3 = (lang, pt, es, en) => lang === 'es' ? es : lang === 'pt' ? pt : en;

// Error codes from the Worker → message the customer can act on.
function friendlyError(code, lang) {
  const c = String(code || '');
  if (c === 'machine_offline') return L3(lang,
    'Esta cabine está offline. Não te cobrámos nada. Tenta outra cabine ou volta daqui a uns minutos.',
    'Esta estación está offline. No te hemos cobrado nada. Prueba otra estación o vuelve en unos minutos.',
    'This cabinet is offline. You were not charged. Try another cabinet or come back in a few minutes.');
  if (c === 'unknown_qr') return L3(lang,
    'Não reconhecemos este QR. Lê outra vez o QR da cabine.',
    'No reconocemos este QR. Vuelve a escanear el QR de la estación.',
    'We do not recognise this QR. Scan the cabinet QR again.');
  if (c.startsWith('network')) return L3(lang,
    'Sem ligação à internet. Verifica a ligação e tenta outra vez.',
    'Sin conexión a internet. Comprueba la conexión e inténtalo de nuevo.',
    'No internet connection. Check your connection and try again.');
  if (c === 'too_many_requests') return L3(lang,
    'Demasiadas tentativas seguidas. Espera uns minutos e tenta outra vez.',
    'Demasiados intentos seguidos. Espera unos minutos e inténtalo de nuevo.',
    'Too many attempts in a row. Wait a few minutes and try again.');
  if (c.startsWith('turnstile')) return L3(lang,
    'Não conseguimos confirmar que és uma pessoa. Atualiza a página e tenta outra vez.',
    'No pudimos confirmar que eres una persona. Recarga la página e inténtalo de nuevo.',
    'We could not confirm you are a person. Reload the page and try again.');
  if (c === 'payment_failed') return L3(lang,
    'O pagamento não foi concluído e não te cobrámos nada. Tenta outra vez ou usa outro cartão.',
    'El pago no se completó y no te hemos cobrado nada. Inténtalo de nuevo o usa otra tarjeta.',
    'The payment was not completed and you were not charged. Try again or use another card.');
  return L3(lang,
    'Não foi possível iniciar o pagamento. Tenta outra vez dentro de momentos.',
    'No se pudo iniciar el pago. Inténtalo de nuevo en unos momentos.',
    'Could not start the payment. Please try again in a moment.');
}

// Shown after payment until the Worker confirms the powerbank came out
// (or tells us it failed). Never an infinite spinner: after 45 s it explains,
// after 15 min it offers to start again (the Worker refunds by then).
function RentalStatusScreen({ accent, lang, rental, restart }) {
  const failed = rental && rental.state === 'failed';
  const [shownAt] = React.useState(Date.now());
  const [now, setNow] = React.useState(Date.now());
  React.useEffect(() => { const id = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(id); }, []);
  const slow = !failed && now - shownAt > 45000;
  const verySlow = !failed && now - shownAt > 15 * 60000;
  return (
    <Screen>
      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', padding: '0 28px', textAlign: 'center', gap: 22
      }}>
        {failed ? (
          <div style={{
            width: 96, height: 96, borderRadius: 99, background: 'rgba(209,67,67,0.12)',
            border: '1px solid rgba(209,67,67,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
              <path d="M6 6 L18 18 M18 6 L6 18" stroke="#D14343" strokeWidth="2.6" strokeLinecap="round" />
            </svg>
          </div>
        ) : <Spinner color={accent} size={72} />}
        <div>
          <Display size={30} weight={500}>
            {failed
              ? L3(lang, 'A powerbank não saiu', 'La powerbank no salió', 'The powerbank did not come out')
              : L3(lang, 'A libertar a powerbank…', 'Liberando la powerbank…', 'Releasing your powerbank…')}
          </Display>
          <div style={{
            fontFamily: '"Inter", system-ui', fontSize: 15, color: PAL.bone2,
            marginTop: 10, lineHeight: 1.45, letterSpacing: '-0.01em'
          }}>
            {failed
              ? L3(lang,
                  'Não te cobrámos nada: o valor reservado volta ao teu cartão. Podes tentar outra vez ou usar outra cabine.',
                  'No te hemos cobrado nada: el importe reservado vuelve a tu tarjeta. Puedes intentarlo de nuevo o usar otra estación.',
                  'You were not charged: the hold goes back to your card. You can try again or use another cabinet.')
              : slow
              ? L3(lang,
                  'Está a demorar mais do que o normal. Se a powerbank não sair, não pagas nada: o valor é devolvido automaticamente em até 15 minutos.',
                  'Está tardando más de lo normal. Si la powerbank no sale, no pagas nada: el importe se devuelve automáticamente en un máximo de 15 minutos.',
                  'This is taking longer than usual. If the powerbank does not come out you pay nothing: the money is returned automatically within 15 minutes.')
              : L3(lang,
                  'Pagamento confirmado. Não feches esta página: normalmente demora menos de 30 segundos.',
                  'Pago confirmado. No cierres esta página: normalmente tarda menos de 30 segundos.',
                  'Payment confirmed. Keep this page open: it usually takes less than 30 seconds.')}
          </div>
        </div>
      </div>
      <Footer>
        {(failed || verySlow) && (
          <CTAButton accent={accent} onClick={restart} sub={null}
            label={L3(lang, 'Tentar outra vez', 'Intentar de nuevo', 'Try again')} />
        )}
        {slow && (
          <div style={{ textAlign: 'center', marginTop: 12 }}>
            <a href="mailto:goatenergypartners@gmail.com" style={{ color: accent, textDecoration: 'none', fontSize: 13 }}>
              {L3(lang, 'Precisas de ajuda? ', '¿Necesitas ayuda? ', 'Need help? ')}goatenergypartners@gmail.com
            </a>
          </div>
        )}
      </Footer>
    </Screen>);
}

// ── Whitelist of my cabinets ────────────────────────────────
// QR code printed on the cabinet → internal cabinet ID + capacity.
// New cabinets: just add a line here.
const MY_CABINETS = {
  '1644825217': { id: 'BJM12610', slots: 6 },
  '1644825216': { id: 'BJM12614', slots: 6 },
};

// Parse the QR code from any URL form so the same app works behind any host:
//   goatcharge.com/s/1644825217          (path — needs server rewrite)
//   goatcharge.com/?s=1644825217         (query)
//   goatcharge.com/#/s/1644825217        (hash route)
//   goatcharge.com/#1644825217           (bare hash)
// Also recognises `?demo=1` to skip the QR check while iterating.
function parseCabinetFromURL() {
  if (typeof window === 'undefined') return { qr: null, demo: false };
  const url = new URL(window.location.href);
  let qr = url.searchParams.get('s');
  if (!qr) {
    const m = url.pathname.match(/\/s\/([\w-]+)/);
    if (m) qr = m[1];
  }
  if (!qr && url.hash) {
    const h = url.hash.replace(/^#\/?(?:s\/)?/, '');
    if (h) qr = h;
  }
  qr = qr ? String(qr).trim() : null;
  // Accept the cabinet ID too (e.g. ?s=BJM12610) and map it back to its QR.
  if (qr && !MY_CABINETS[qr]) {
    const k = Object.keys(MY_CABINETS).find((q) => MY_CABINETS[q].id === qr);
    if (k) qr = k;
  }
  // Coming back from a bank / 3-D Secure redirect, Stripe adds these.
  const paid = url.searchParams.get('redirect_status');
  // ?demo=1: the website's phone demo. Shows the real rental screens but never
  // calls the Worker, Stripe or a station, and never touches the saved order.
  const demo = url.searchParams.get('demo') === '1';
  return { qr: demo ? null : qr, demo, paid: demo ? null : paid };
}

const SCREENS = ['scan', 'terms', 'pay', 'success'];

// ── primitives ────────────────────────────────────────────────
// Small grey label, sentence case (v3).
const capFirst = (c) => typeof c === 'string' && c ? c[0].toUpperCase() + c.slice(1) : c;
const Mono = ({ children, style }) =>
<span style={{
  fontFamily: '"Inter", system-ui, sans-serif',
  fontSize: 12, fontWeight: 400, letterSpacing: 0,
  color: PAL.bone3, ...style
}}>{Array.isArray(children) ? [capFirst(children[0]), ...children.slice(1)] : capFirst(children)}</span>;


const Display = ({ children, size = 56, weight = 500, style }) =>
<span style={{
  fontFamily: '"Inter", system-ui',
  fontSize: size, fontWeight: 600, letterSpacing: '-0.035em',
  lineHeight: 0.95, color: PAL.bone, ...style
}}>{children}</span>;


function GoatMark({ size = 20, color = PAL.bone }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <path d="M9 6 C 6 10, 6 14, 9 18" stroke={color} strokeWidth="2.2" strokeLinecap="round" style={{ stroke: "rgb(255, 255, 255)" }} />
      <path d="M23 6 C 26 10, 26 14, 23 18" stroke={color} strokeWidth="2.2" strokeLinecap="round" style={{ stroke: "rgb(248, 248, 248)" }} />
      <path d="M9 16 Q 16 28, 23 16 Z" fill={color} style={{ fill: "rgb(255, 255, 255)" }} />
      <circle cx="16" cy="20" r="1.4" fill={PAL.ink} />
    </svg>);

}

function FlagPT({ size = 22 }) {
  const h = size,w = size * 1.5;
  return (
    <svg width={w} height={h} viewBox="0 0 30 20" style={{ display: 'block', borderRadius: 3 }}>
      <rect width="12" height="20" fill="#046A38" />
      <rect x="12" width="18" height="20" fill="#DA291C" />
      <circle cx="12" cy="10" r="3.6" fill="#FFE15A" stroke="#7D2025" strokeWidth="0.6" />
      <circle cx="12" cy="10" r="2.2" fill="#fff" stroke="#0B4FA8" strokeWidth="0.5" />
    </svg>);

}

function FlagES({ size = 22 }) {
  const h = size, w = size * 1.5;
  return (
    <svg width={w} height={h} viewBox="0 0 30 20" style={{ display: 'block', borderRadius: 3 }}>
      <rect width="30" height="20" fill="#AA151B" />
      <rect y="5" width="30" height="10" fill="#F1BF00" />
    </svg>);
}

function FlagEN({ size = 22 }) {
  const h = size,w = size * 1.5;
  return (
    <svg width={w} height={h} viewBox="0 0 30 20" style={{ display: 'block', borderRadius: 3 }}>
      <rect width="30" height="20" fill="#012169" />
      {/* white diagonals */}
      <path d="M0 0 L30 20 M30 0 L0 20" stroke="#fff" strokeWidth="3.2" />
      {/* red diagonals (offset) */}
      <path d="M0 0 L30 20" stroke="#C8102E" strokeWidth="1.4" strokeDasharray="0 15 15 30" />
      <path d="M30 0 L0 20" stroke="#C8102E" strokeWidth="1.4" strokeDasharray="0 15 15 30" />
      {/* white cross */}
      <rect x="12.5" width="5" height="20" fill="#fff" />
      <rect y="7.5" width="30" height="5" fill="#fff" />
      {/* red cross */}
      <rect x="13.75" width="2.5" height="20" fill="#C8102E" />
      <rect y="8.75" width="30" height="2.5" fill="#C8102E" />
    </svg>);

}

function LangSwitcher({ lang, setLang }) {
  const opts = [
  { id: 'pt', flag: <FlagPT size={14} />, label: 'PT' },
  { id: 'en', flag: <FlagEN size={14} />, label: 'EN' },
  { id: 'es', flag: <FlagES size={14} />, label: 'ES' }];
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef(null);
  const idx = Math.max(0, opts.findIndex((o) => o.id === lang));
  const ROW = 30;
  React.useEffect(() => {
    if (!open) return;
    const close = (ev) => { if (ref.current && !ref.current.contains(ev.target)) setOpen(false); };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, [open]);
  const others = opts.filter((o) => o.id !== lang);
  return (
    <div ref={ref} style={{ position: 'relative', display: 'inline-block', zIndex: 30 }}>
      {/* Floor display: shows only the current language, rolls like an elevator counter */}
      <button onClick={() => setOpen((v) => !v)} aria-haspopup="listbox" aria-expanded={open} aria-label="Idioma / Language" style={{
        display: 'flex', alignItems: 'center', gap: 8, height: 44, padding: '0 10px 0 8px',
        borderRadius: 12, cursor: 'pointer', color: PAL.bone,
        background: '#FFFFFF', border: `1px solid ${open ? PAL.bone : PAL.line2}`,
        boxShadow: 'none', transition: 'border-color 200ms'
      }}>
        <span style={{ position: 'relative', height: ROW, overflow: 'hidden', display: 'block', width: 54 }}>
          <span style={{ display: 'flex', flexDirection: 'column', transform: `translateY(${-idx * ROW}px)`, transition: 'transform 520ms cubic-bezier(.65,0,.25,1)' }}>
            {opts.map((o) => (
              <span key={o.id} style={{ height: ROW, display: 'flex', alignItems: 'center', gap: 7, fontFamily: '"Inter", system-ui, sans-serif', fontSize: 13, fontWeight: 600, letterSpacing: '0.04em', color: PAL.bone }}>
                <span style={{ display: 'flex', borderRadius: 3, overflow: 'hidden' }}>{o.flag}</span>{o.label}
              </span>
            ))}
          </span>
        </span>
        <svg width="10" height="14" viewBox="0 0 10 14" aria-hidden="true">
          <path d="M5 1 9 5H1z" fill={open ? PAL.bone : PAL.bone3}></path>
          <path d="M5 13 1 9h8z" fill={open ? PAL.bone : PAL.bone3}></path>
        </svg>
      </button>
      {/* Other floors slide down from the display */}
      <div role="listbox" style={{
        position: 'absolute', top: 'calc(100% + 6px)', left: 0, minWidth: '100%',
        display: 'flex', flexDirection: 'column', gap: 4, padding: 4, borderRadius: 12,
        background: '#FFFFFF', border: `1px solid ${PAL.line2}`,
        clipPath: open ? 'inset(0 0 0 0 round 12px)' : 'inset(0 0 100% 0 round 12px)',
        opacity: open ? 1 : 0, pointerEvents: open ? 'auto' : 'none',
        transition: 'clip-path 380ms cubic-bezier(.65,0,.25,1), opacity 200ms'
      }}>
        {others.map((o, k) => (
          <button key={o.id} role="option" aria-selected="false" onClick={() => { setLang(o.id); setOpen(false); }} style={{
            display: 'flex', alignItems: 'center', gap: 7, minHeight: 40, padding: '0 10px',
            borderRadius: 8, border: 0, cursor: 'pointer', background: 'rgba(17,17,17,0.04)', color: PAL.bone2,
            fontFamily: '"Inter", system-ui, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em',
            transform: open ? 'none' : 'translateY(-8px)', transition: `transform 380ms cubic-bezier(.65,0,.25,1) ${60 + k * 60}ms`
          }}>
            <span style={{ display: 'flex', borderRadius: 3, overflow: 'hidden', opacity: 0.9 }}>{o.flag}</span>{o.label}
          </button>
        ))}
      </div>
    </div>);
}

function BoltChip({ accent, size = 48 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: size * 0.32,
      background: accent, display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexShrink: 0, boxShadow: `0 0 0 1px ${accent}33, 0 12px 28px ${accent}33`
    }}>
      <svg width={size * 0.5} height={size * 0.5} viewBox="0 0 24 24">
        <path d="M13 2 L4 14 H11 L10 22 L20 9 H13 Z" fill={PAL.ink} />
      </svg>
    </div>);

}

// Minimalist animated GOAT mascot — silhouette inside an accent-colored circle.
// Horns curve up, eyes blink, gentle bob. No extra detail.
function WelcomeAvatar({ accent, size = 56 }) {
  const ink = PAL.ink;
  return (
    <div style={{
      width: size, height: size, borderRadius: 99,
      background: accent, flexShrink: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: `0 0 0 1px ${accent}33, 0 10px 24px ${accent}33`,
      animation: 'bob 3.6s ease-in-out infinite',
      position: 'relative', overflow: 'hidden'
    }}>
      <svg width={size * 0.78} height={size * 0.78} viewBox="0 0 60 60" fill="none"
      style={{ overflow: 'visible' }}>
        {/* horns */}
        <path d="M 23 19 C 19 13, 17 10, 16 5"
        stroke={ink} strokeWidth="2.6" strokeLinecap="round" fill="none" />
        <path d="M 37 19 C 41 13, 43 10, 44 5"
        stroke={ink} strokeWidth="2.6" strokeLinecap="round" fill="none" />

        {/* ears */}
        <ellipse cx="14" cy="33" rx="3.2" ry="5.6"
        transform="rotate(-24 14 33)" fill={ink} />
        <ellipse cx="46" cy="33" rx="3.2" ry="5.6"
        transform="rotate(24 46 33)" fill={ink} />

        {/* head/face — slightly elongated oval */}
        <path d="M 18 30 C 18 22, 24 18, 30 18 C 36 18, 42 22, 42 30
                 C 42 38, 38 46, 34 49 C 32 51, 28 51, 26 49
                 C 22 46, 18 38, 18 30 Z"





        fill={ink} />

        {/* eyes — blink (scaleY animates per group) */}
        <g style={{ transformOrigin: '25.5px 30px', animation: 'blink 4.4s infinite' }}>
          <circle cx="25.5" cy="30" r="1.9" fill={accent} />
        </g>
        <g style={{ transformOrigin: '34.5px 30px', animation: 'blink 4.4s infinite' }}>
          <circle cx="34.5" cy="30" r="1.9" fill={accent} />
        </g>

        {/* snout — soft accent patch */}
        <ellipse cx="30" cy="39" rx="4" ry="2.6" fill={accent} opacity="0.18" />
        {/* nostril */}
        <ellipse cx="30" cy="38.5" rx="0.7" ry="1" fill={accent} opacity="0.7" />

        {/* beard — tiny tuft under chin */}
        <path d="M 28 48 L 30 54 L 32 48"
        stroke={ink} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    </div>);

}

function Toggle({ on, onChange, accent }) {
  return (
    <button onClick={() => onChange(!on)} style={{
      width: 44, height: 26, borderRadius: 99, border: 0, padding: 0,
      background: on ? accent : 'rgba(17,17,17,0.12)',
      position: 'relative', cursor: 'pointer',
      transition: 'background 180ms ease'
    }}>
      <div style={{
        position: 'absolute', top: 3, left: on ? 21 : 3,
        width: 20, height: 20, borderRadius: 99,
        background: on ? PAL.ink : PAL.bone,
        transition: 'left 220ms cubic-bezier(.7,.0,.2,1)',
        boxShadow: '0 1px 4px rgba(0,0,0,0.3)'
      }} />
    </button>);

}

function Spinner({ color = PAL.ink, size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ animation: 'spin 800ms linear infinite' }}>
      <circle cx="12" cy="12" r="9" fill="none" stroke={color} strokeOpacity="0.25" strokeWidth="2.4" />
      <path d="M21 12 a9 9 0 00-9-9" stroke={color} strokeWidth="2.4" strokeLinecap="round" fill="none" />
    </svg>);

}

// ── chrome ───────────────────────────────────────────────────
function TopBar({ onBack, step, accent, lang }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '12px 22px 16px'
    }}>
      {onBack ? <button onClick={onBack} style={{
        width: 38, height: 38, borderRadius: 99,
        background: 'rgba(17,17,17,0.06)',
        border: `1px solid ${PAL.line2}`,
        color: PAL.bone, cursor: onBack ? 'pointer' : 'default',
        opacity: onBack ? 1 : 0.4,
        display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
          <path d="M15 5 L8 12 L15 19" stroke={PAL.bone} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button> : <BrandLogo size={16} />}
      <div style={{ flex: 1 }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 64, justifyContent: 'flex-end' }}>
        {step === 0 && null}
        {step >= 1 && step <= 4 &&
        <div style={{ display: 'flex', gap: 4 }}>
            {[0, 1].map((i) => {
            const bookingIdx = step >= 4 ? 1 : 0;
            return (
              <div key={i} style={{
                width: i === bookingIdx ? 16 : 6, height: 6, borderRadius: 99,
                background: i <= bookingIdx ? accent : 'rgba(17,17,17,0.15)',
                transition: 'all 240ms ease'
              }} />);

          })}
          </div>
        }
        {step === 5 &&
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          padding: '4px 10px', borderRadius: 99,
          background: 'rgba(43,154,72,0.08)',
          border: `1px solid ${accent}44`
        }}>
            <span style={{
            width: 6, height: 6, borderRadius: 99, background: '#2B9A48',
            boxShadow: `0 0 8px #2B9A48`,
            animation: 'pulse 1.2s ease-in-out infinite'
          }} />
            <span style={{
            fontFamily: '"Inter", system-ui, sans-serif', fontSize: 9, fontWeight: 600,
            color: PAL.bone, letterSpacing: '0.12em', textTransform: 'uppercase'
          }}>LIVE</span>
          </div>
        }
        {step === 6 &&
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 4,
          padding: '4px 9px 4px 6px', borderRadius: 99,
          background: 'rgba(17,17,17,0.06)',
          border: `1px solid ${PAL.line2}`,
          color: PAL.bone3
        }}>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
              <path d="M5 12 l5 5 l9-11" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span style={{
            fontFamily: '"Inter", system-ui, sans-serif', fontSize: 9, fontWeight: 600,
            letterSpacing: '0.12em', textTransform: 'uppercase'
          }}>{lang === 'es' ? 'FIN' : lang === 'pt' ? 'FIM' : 'DONE'}</span>
          </div>
        }
      </div>
    </div>);

}

// v3: dark pill — label on the left, price (grey) or an arrow on the right.
function CTAButton({ accent, onClick, label, sub, disabled, busy, leadIcon }) {
  return (
    <button onClick={onClick} disabled={disabled || busy} style={{
      width: '100%', border: 0, borderRadius: 18, minHeight: 58,
      background: disabled ? 'rgba(17,17,17,0.12)' : accent,
      color: disabled ? PAL.bone3 : PAL.ink,
      padding: '17px 22px', cursor: disabled ? 'not-allowed' : busy ? 'wait' : 'pointer',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      fontFamily: '"Inter", system-ui',
      boxShadow: disabled ? 'none' : '0 10px 24px rgba(0,0,0,0.14)',
      transition: 'all 200ms ease'
    }}>
      <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {busy && <Spinner color={PAL.ink} />}
        <span style={{ fontSize: 16, fontWeight: 500, letterSpacing: '-0.01em' }}>
          {busy ? 'a processar…' : label}
        </span>
      </span>
      {!busy && (sub ?
      <span style={{ fontSize: 15, fontWeight: 500, letterSpacing: '-0.01em', color: disabled ? PAL.bone3 : 'rgba(255,255,255,0.55)' }}>{sub}</span> :
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>)}
    </button>);

}


// ── Screen 1 (v2): one screen to rent — price, Apple/Google Pay, card, how it works ──
const RENT_STR = {
  pt: { title: ['Aluga uma powerbank', 'em segundos.'], per: 'a cada 30 min', free: 'Primeiros 60 segundos grátis',
        cap: 'Máximo 20 € por aluguer', hold: 'Reserva no cartão (não é cobrança)', card: 'Pagar com cartão',
        or: 'ou', wallet: 'Pagamento rápido', terms: ['Ao pagar aceitas os ', 'Termos e Privacidade', '.'],
        how: 'Como funciona', loading: 'A preparar o pagamento…',
        slides: [['Paga num toque', 'Google Pay, Apple Pay ou cartão. Reservamos 10 € no cartão: é uma reserva, não uma cobrança.'],
                 ['A powerbank sai', 'A máquina solta uma powerbank carregada. Tira-a da ranhura que acender.'],
                 ['Carrega onde quiseres', 'Cabos USB-C e Lightning incorporados. 1,00 € a cada 30 minutos, nunca mais de 20 €.'],
                 ['Devolve e pronto', 'Põe-na numa ranhura livre de uma estação Goat Space. Cobramos só o tempo usado. Devolvida em até 60 segundos, não pagas nada.'],
                 ['Não te esqueças', 'Se o aluguer passar dos 10 €, cobramos a diferença na devolução. Se não a devolveres em 6 dias, cobramos o máximo de 20 €.']] },
  en: { title: ['Rent a powerbank', 'in seconds.'], per: 'every 30 min', free: 'First 60 seconds free',
        cap: 'Never more than €20 per rental', hold: 'Card hold (not a charge)', card: 'Pay with card',
        or: 'or', wallet: 'Quick pay', terms: ['By paying you accept the ', 'Terms & Privacy', '.'],
        how: 'How it works', loading: 'Preparing payment…',
        slides: [['Pay in one tap', 'Google Pay, Apple Pay or card. We hold €10 on your card: a hold, not a charge.'],
                 ['The powerbank pops out', 'The machine releases a charged powerbank. Take it from the lit slot.'],
                 ['Charge anywhere', 'Built-in USB-C and Lightning cables. €1.00 every 30 minutes, never more than €20.'],
                 ['Return it, done', 'Put it in a free slot at a Goat Space station. We only charge the time used. Returned within 60 seconds, you pay nothing.'],
                 ['Good to know', 'If the rental goes over €10, we charge the difference at return. If it is not returned within 6 days, we charge the €20 maximum.']] },
  es: { title: ['Alquila una powerbank', 'en segundos.'], per: 'cada 30 min', free: 'Primeros 60 segundos gratis',
        cap: 'Máximo 20 € por alquiler', hold: 'Reserva en la tarjeta (no es un cobro)', card: 'Pagar con tarjeta',
        or: 'o', wallet: 'Pago rápido', terms: ['Al pagar aceptas los ', 'Términos y Privacidad', '.'],
        how: 'Cómo funciona', loading: 'Preparando el pago…',
        slides: [['Paga con un toque', 'Google Pay, Apple Pay o tarjeta. Reservamos 10 € en tu tarjeta: es una reserva, no un cobro.'],
                 ['Sale la powerbank', 'La máquina suelta una powerbank cargada. Cógela de la ranura que se ilumine.'],
                 ['Carga donde quieras', 'Cables USB-C y Lightning incorporados. 1,00 € cada 30 minutos, nunca más de 20 €.'],
                 ['Devuélvela y listo', 'Ponla en una ranura libre de una estación Goat Space. Cobramos solo el tiempo usado. Si la devuelves en 60 segundos, no pagas nada.'],
                 ['No lo olvides', 'Si el alquiler supera los 10 €, cobramos la diferencia al devolverla. Si no la devuelves en 6 días, cobramos el máximo de 20 €.']] },
};

// Apple Pay / Google Pay buttons (Stripe Express Checkout Element). Shows
// nothing if the phone has no wallet. On success the PaymentIntent is on hold
// (requires_capture) and the Worker webhook releases the powerbank.
function ExpressPay({ flow, lang, onSuccess, onAvailable, onError }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!flow || !flow.clientSecret || typeof window.Stripe !== 'function') return;
    const stripe = window.__goatStripe || (window.__goatStripe = window.Stripe(STRIPE_PUBLISHABLE_KEY));
    const elements = stripe.elements({ clientSecret: flow.clientSecret, locale: lang === 'en' ? 'en' : lang });
    const ece = elements.create('expressCheckout', {
      buttonHeight: 52,
      buttonTheme: { applePay: 'black', googlePay: 'black' },
      buttonType: { applePay: 'plain', googlePay: 'plain' },
      paymentMethods: { applePay: 'auto', googlePay: 'auto', link: 'never', paypal: 'never', amazonPay: 'never', klarna: 'never' },
      layout: { maxColumns: 2, maxRows: 1, overflow: 'never' },
    });
    ece.on('ready', (e) => onAvailable(!!(e.availablePaymentMethods && (e.availablePaymentMethods.applePay || e.availablePaymentMethods.googlePay))));
    ece.on('confirm', async () => {
      const qr = (new URL(window.location.href)).searchParams.get('s') || flow.qr || localStorage.getItem('goat_last_qr') || '';
      const res = await stripe.confirmPayment({
        elements,
        confirmParams: { return_url: window.location.origin + window.location.pathname + '?s=' + encodeURIComponent(qr) },
        redirect: 'if_required',
      });
      if (res.error) onError(res.error.message || 'payment_failed');
      else onSuccess(res.paymentIntent);
    });
    ece.mount(ref.current);
    return () => { try { ece.unmount(); } catch (e) {} };
  }, [flow && flow.clientSecret]);
  return <div ref={ref} />;
}

function HowItWorks({ accent, lang, bare }) {
  const R = RENT_STR[lang] || RENT_STR.pt;
  const [i, setI] = React.useState(0);
  const n = R.slides.length;
  const go = (d) => setI((i + d + n) % n);
  const icons = [
    <path d="M3 7h18v10H3z M3 11h18" />,
    <><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M12 6v6 M9 9l3 3 3-3" /></>,
    <><rect x="8" y="3" width="8" height="14" rx="2" /><path d="M12 17v4" /><path d="M11 9l-1 3h4l-1 3" /></>,
    <><path d="M4 12a8 8 0 1 0 3-6.2" /><path d="M4 4v4h4" /></>,
    <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  ];
  const arrow = (d) => (
    <button onClick={() => go(d)} aria-label={d < 0 ? 'Anterior' : 'Seguinte'} style={{
      width: 40, height: 40, borderRadius: 99, flexShrink: 0, cursor: 'pointer',
      background: '#fff', border: 0, boxShadow: '0 1px 3px rgba(0,0,0,0.08)', color: PAL.bone,
      display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d={d < 0 ? 'M15 5 L8 12 L15 19' : 'M9 5 L16 12 L9 19'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </button>);
  return (
    <div style={{ marginTop: bare ? 0 : 34 }}>
      {!bare && <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.02em', marginBottom: 12 }}>{R.how}</div>}
      <div style={{ background: PAL.ink2, borderRadius: 22, padding: '18px 12px 14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {arrow(-1)}
          <div style={{ flex: 1, textAlign: 'center', minHeight: 132 }} aria-live="polite">
            <div style={{ width: 56, height: 56, borderRadius: 18, margin: '0 auto 12px', background: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{icons[i]}</svg>
            </div>
            <Mono style={{ display: 'block', marginBottom: 6, color: accent }}>{String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</Mono>
            <div style={{ fontSize: 16, fontWeight: 600, letterSpacing: '-0.01em', marginBottom: 6 }}>{R.slides[i][0]}</div>
            <div style={{ fontSize: 13, color: PAL.bone2, lineHeight: 1.5 }}>{R.slides[i][1].replace(/\b10 €|€10\b/, depStr(lang))}</div>
          </div>
          {arrow(1)}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginTop: 12 }}>
          {R.slides.map((_, k) => (
            <button key={k} onClick={() => setI(k)} aria-label={String(k + 1)} style={{
              width: k === i ? 16 : 6, height: 6, borderRadius: 99, border: 0, padding: 0, cursor: 'pointer',
              background: k === i ? accent : 'rgba(17,17,17,0.18)', transition: 'all 200ms' }} />))}
        </div>
      </div>
    </div>);
}

// Brand: "GOAT Charge | Goat Spaces", all black, Montserrat.
// Energy animation: a green light runs through GOAT from G to T, jumps the
// divider and powers up "Goat Spaces" (one 4 s loop; off for reduced motion).
const BRAND_CSS = `
.gl-ch>span::before{content:attr(data-c)}
.gl-run{color:transparent;-webkit-background-clip:text;background-clip:text;background-size:300% 100%;background-position:100% 0;
  background-image:linear-gradient(90deg,#111 0%,#111 37%,#1f6e35 46%,#2B9A48 52%,#B5F5C2 55%,#111 58%,#111 100%);}
.gl-goat{animation:glGoat 4s linear infinite}
.gl-spaces{animation:glSpaces 4s linear infinite}
.gl-bar{animation:glBar 4s linear infinite}
@keyframes glGoat{0%{background-position:100% 0}30%,100%{background-position:0% 0}}
@keyframes glSpaces{0%,37%{background-position:100% 0;filter:drop-shadow(0 0 0 rgba(43,154,72,0))}66%{background-position:0% 0;filter:drop-shadow(0 0 0 rgba(43,154,72,0))}
  74%{background-position:0% 0;filter:drop-shadow(0 0 5px rgba(43,154,72,.6))}92%,100%{background-position:0% 0;filter:drop-shadow(0 0 0 rgba(43,154,72,0))}}
@keyframes glBar{0%,29%{background:rgba(17,17,17,.22);box-shadow:none}33%{background:#2B9A48;box-shadow:0 0 8px rgba(43,154,72,.85)}40%,100%{background:rgba(17,17,17,.22);box-shadow:none}}
@media (prefers-reduced-motion:reduce){.gl-goat,.gl-spaces,.gl-bar{animation:none}.gl-run{color:#111;background:none}}
`;
function BrandLogo({ size = 20, color = '#111', still = false }) {
  const font = '"Montserrat", system-ui, sans-serif';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 11, whiteSpace: 'nowrap', color }} aria-label="GOAT Charge | Goat Spaces">
      <style>{still ? '.gl-ch>span::before{content:attr(data-c)}' : BRAND_CSS}</style>
      {/* GOAT and Charge form one block of equal width; the divider matches its height */}
      <span style={{ display: 'inline-flex', alignItems: 'stretch', gap: 11 }}>
        <span style={{ display: 'inline-flex', flexDirection: 'column', fontFamily: font, lineHeight: 1 }}>
          <span className={still ? undefined : "gl-run gl-goat"} style={{ fontSize: size * 1.35, fontWeight: 800, letterSpacing: '-0.02em', marginLeft: '-0.04em' }}>GOAT</span>
          <span className="gl-ch" aria-hidden="true" style={{ display: 'flex', justifyContent: 'space-between', fontSize: size * 0.64, fontWeight: 600, marginTop: size * 0.12 }}>
            {'Charge'.split('').map((c, i) => <span key={i} data-c={c} />)}
          </span>
          <span style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap' }}> Charge</span>
        </span>
        <span className={still ? undefined : "gl-bar"} style={{ width: 1.5, borderRadius: 2, background: color === '#111' ? 'rgba(17,17,17,0.22)' : 'rgba(255,255,255,0.3)' }} />
      </span>
      <span className={still ? undefined : "gl-run gl-spaces"} style={{ fontFamily: font, fontSize: size * 0.8, fontWeight: 700, letterSpacing: '-0.01em', lineHeight: 1.1 }}>Goat Spaces</span>
    </div>);
}

// One line of text, font shrunk until it fits the width (refits on resize and font load).
function FitLine({ max = 30, min = 14, style, children }) {
  const ref = React.useRef(null);
  const [size, setSize] = React.useState(max);
  React.useLayoutEffect(() => {
    const el = ref.current; if (!el) return;
    const fit = () => {
      let f = max; el.style.fontSize = f + 'px';
      while (f > min && el.scrollWidth > el.clientWidth + 0.5) { f -= 0.5; el.style.fontSize = f + 'px'; }
      setSize(f);
    };
    fit();
    const fonts = document.fonts;
    if (fonts) {
      const fam = (style && style.fontFamily || '').split(',')[0].replace(/"/g, '').trim();
      if (fam && fonts.load) fonts.load(`${(style && style.fontWeight) || 400} ${max}px "${fam}"`).then(fit, () => {});
      fonts.ready && fonts.ready.then(fit);
      fonts.addEventListener && fonts.addEventListener('loadingdone', fit);
    }
    window.addEventListener('resize', fit);
    return () => { window.removeEventListener('resize', fit); fonts && fonts.removeEventListener && fonts.removeEventListener('loadingdone', fit); };
  }, [children, max, min]);
  return <div ref={ref} style={{ ...style, fontSize: size, whiteSpace: 'nowrap', overflow: 'hidden' }}>{children}</div>;
}

function ScreenRent({ accent, t, lang, setLang, active, flow, loadingFlow, onCard, onWalletSuccess, onWalletError, cardBusy, cabinet, cabStatus, demoMode }) {
  const offline = !demoMode && cabStatus && cabStatus.online === false && !cabStatus.loading;
  const R = RENT_STR[lang] || RENT_STR.pt;
  const [wallet, setWallet] = React.useState(null);   // null = checking, true/false
  const eur = (n) => lang !== 'en' ? n.toFixed(2).replace('.', ',') + ' €' : '€' + n.toFixed(2);
  const L = (pt, es, en) => L3(lang, pt, es, en);
  const [sheet, setSheet] = React.useState(null);   // 'how' | 'eco' | 'help' | null
  const [view, setView] = React.useState('intro');   // 'intro' | 'plans' (second screen)
  const plansImg = React.useRef(null);
  const [plansImgH, setPlansImgH] = React.useState(0);
  React.useEffect(() => {
    const el = plansImg.current; if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => setPlansImgH(el.clientHeight)); ro.observe(el); return () => ro.disconnect();
  }, []);
  const heroRef = React.useRef(null);
  const [heroH, setHeroH] = React.useState(0);
  React.useEffect(() => {
    const el = heroRef.current; if (!el) return;
    const upd = () => setHeroH(el.clientHeight);
    upd();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(upd); ro.observe(el); return () => ro.disconnect();
  }, []);
  const E = ECO_STR[lang] || ECO_STR.pt;
  const tiles = [
    ['how', R.how, <><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>],
    ['eco', L('Planeta', 'Planeta', 'Planet'), <path d="M12 3c4 4 6 7 6 10a6 6 0 0 1-12 0c0-3 2-6 6-10z" />],
    ['help', L('Ajuda', 'Ayuda', 'Help'), <><path d="M4 6h16v12H4z" /><path d="M4 7l8 6 8-6" /></>],
  ];
  const sheetTitle = { how: R.how, eco: E.title, help: L('Ajuda e informação', 'Ayuda e información', 'Help & info') };
  return (
    <div style={{ height: '100%', position: 'relative', display: 'flex', flexDirection: 'column', color: PAL.bone, fontFamily: '"Inter", system-ui' }}>
      <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', display: 'flex', flexDirection: 'column',
        padding: 'calc(env(safe-area-inset-top, 0px) + 12px) 22px calc(env(safe-area-inset-bottom, 0px) + 16px)' }}>
        {/* green hero, full width up to the top, with logo + language inside */}
        <div style={{ flex: '1 1 0', minHeight: 0, maxHeight: 560, display: 'flex', flexDirection: 'column',
          margin: 'calc(-1 * (env(safe-area-inset-top, 0px) + 12px)) -22px 16px',
          padding: 'calc(env(safe-area-inset-top, 0px) + 12px) 22px 14px', borderRadius: '0 0 30px 30px',
          background: 'radial-gradient(120% 95% at 75% 5%, #E8F7EC 0%, #C7E9D0 45%, #98D2A8 100%)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
            <BrandLogo size={17} />
            <LangSwitcher lang={lang} setLang={setLang} />
          </div>
          <div ref={heroRef} style={{ flex: '1 1 0', minHeight: 0, position: 'relative', marginTop: 8 }}>
            {heroH >= 100 && <img src="/cafe.webp" alt={L('Duas pessoas a tomar café', 'Dos personas tomando café', 'Two people having coffee')} decoding="async"
              style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', height: '96%', maxWidth: '96%', objectFit: 'contain',
                filter: 'drop-shadow(0 12px 16px rgba(20,70,35,0.22))' }} />}
          </div>
          {/* status, inside the green hero */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: 8, fontSize: 12.5, color: 'rgba(17,17,17,0.62)', whiteSpace: 'nowrap', marginTop: 6 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 11px', borderRadius: 99, fontWeight: 600,
              background: '#fff', color: offline ? '#C0392B' : '#23803C', boxShadow: '0 4px 12px rgba(20,70,35,0.10)' }}>
              <span style={{ width: 7, height: 7, borderRadius: 99, background: offline ? '#D14343' : '#2B9A48' }} />
              {offline ? L('Cabine indisponível', 'Estación no disponible', 'Cabinet unavailable') : L('Disponível', 'Disponible', 'Available')}
            </span>
          </div>
          <div style={{ textAlign: 'center', fontSize: 10.5, color: 'rgba(17,17,17,0.5)', marginTop: 8, letterSpacing: '0.01em' }}>
            © {new Date().getFullYear()} GOAT Charge · {L('Todos os direitos reservados', 'Todos los derechos reservados', 'All rights reserved')}
          </div>
        </div>

        {/* title */}
        <FitLine max={30} min={16} style={{ fontFamily: '"Montserrat", "Inter", system-ui', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.15 }}>
          {L('Bem-vindo ao espaço GOAT', 'Bienvenido al espacio GOAT', 'Welcome to GOAT Space')}
        </FitLine>
        <div style={{ fontSize: 14.5, color: PAL.bone2, lineHeight: 1.4, marginTop: 5 }}>
          {L('Carrega onde estiveres. Devolve numa estação Goat Space.', 'Carga donde estés. Devuélvela en una estación Goat Space.', 'Charge on the go. Return it at a Goat Space station.')}
        </div>

        {/* more info opens in a sheet: no scrolling on this screen */}
        <div style={{ display: 'flex', gap: 6, marginTop: 18 }}>
          {tiles.map(([id, label, icon]) => (
            <button key={id} onClick={() => setSheet(id)} style={{ flex: '1 1 auto', minHeight: 46, border: 0, borderRadius: 14, background: PAL.ink2, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, color: PAL.bone,
              fontFamily: '"Inter", system-ui', fontSize: 13, fontWeight: 500, padding: '0 8px', whiteSpace: 'nowrap' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={id === 'eco' ? '#2B9A48' : 'currentColor'} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">{icon}</svg>
              {label}
            </button>))}
        </div>

        <div style={{ flex: '0 1 24px', minHeight: 12 }} />

        {offline && (
          <div style={{ fontSize: 13, color: '#C0392B', background: 'rgba(209,67,67,0.07)', borderRadius: 14, padding: '10px 14px', marginBottom: 10 }}>
            {L('Esta cabine está sem ligação. Tenta daqui a pouco ou usa outra Goat Space.', 'Esta estación no tiene conexión. Inténtalo en un rato o usa otro Goat Space.', 'This cabinet is offline. Try again shortly or use another Goat Space.')}
          </div>)}
        <CTAButton accent={accent} onClick={offline ? null : () => setView('plans')} disabled={offline} label={L('Alugar agora', 'Alquilar ahora', 'Rent now')} />
      </div>

      {/* second screen: powerbank details + plans + payment */}
      <div aria-hidden={view !== 'plans'} style={{ position: 'absolute', inset: 0, zIndex: 20, background: '#fff', display: 'flex', flexDirection: 'column', overflowY: 'auto',
        transform: view === 'plans' ? 'translateX(0)' : 'translateX(100%)', visibility: view === 'plans' ? 'visible' : 'hidden',
        transition: 'transform 320ms cubic-bezier(.2,.8,.2,1), visibility 320ms' }}>
        <div style={{ flex: '1 0 auto', display: 'flex', flexDirection: 'column', borderRadius: '0 0 30px 30px',
          background: 'radial-gradient(120% 95% at 75% 5%, #E8F7EC 0%, #C7E9D0 45%, #98D2A8 100%)',
          padding: 'calc(env(safe-area-inset-top, 0px) + 12px) 22px 20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <button onClick={() => setView('intro')} style={{ border: 0, background: 'transparent', padding: '6px 0', cursor: 'pointer', color: PAL.bone,
              fontFamily: '"Inter", system-ui', fontSize: 14, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 6 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              {L('Voltar', 'Volver', 'Back')}
            </button>
          </div>
          <div ref={plansImg} style={{ flex: '1 1 0', minHeight: 0, maxHeight: 300, position: 'relative', margin: '4px 0 6px' }}>
            {plansImgH >= 90 && <img src="/cafe.webp" alt="" decoding="async" style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)',
              height: '100%', maxWidth: '100%', objectFit: 'contain', filter: 'drop-shadow(0 12px 16px rgba(20,70,35,0.22))' }} />}
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 10 }}>
            <div style={{ fontFamily: '"Montserrat", "Inter", system-ui', fontSize: 28, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.05 }}>PowerBank GOAT</div>
            <span style={{ width: 38, height: 38, flex: '0 0 auto', borderRadius: 99, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="#2B9A48"><path d="M13 2L4 14h7l-1 8 9-12h-7z" /></svg>
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 8, fontSize: 13, color: PAL.bone2 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <svg width="18" height="12" viewBox="0 0 26 14" fill="none"><rect x="1" y="1" width="21" height="12" rx="2.5" stroke="currentColor" strokeWidth="1.6" /><rect x="3.5" y="3.5" width="16" height="7" rx="1" fill="#2B9A48" /><path d="M24 5v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
              {L('Bateria 100%', 'Batería 100%', 'Battery 100%')}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="5" r="2.5" /><path d="M12 9v6M8 21l4-6 4 6M7 12h10" /></svg>
              {L(FREE_SEC + ' segundos grátis', FREE_SEC + ' segundos gratis', FREE_SEC + ' seconds free')}
            </span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', columnGap: 10, rowGap: 12, marginTop: 16 }}>
            {[
              [L('Capacidade', 'Capacidad', 'Capacity'), '5000 mAh'],
              [L('Potência', 'Potencia', 'Power'), '10 W'],
              [L('Utilização', 'Uso', 'Use'), L('1 por pessoa', '1 por persona', '1 per person')],
              [L('0–100% (est.)', '0–100% (est.)', '0–100% (est.)'), '60 min'],
              [L('Velocidade', 'Velocidad', 'Speed'), (lang !== 'en' ? '≈ 1,7 % / min' : '≈ 1.7 % / min')],
              [L('Cabos', 'Cables', 'Cables'), 'USB-C · Lightning'],
            ].map(([k, v]) => (
              <div key={k}>
                <div style={{ fontSize: 11.5, color: 'rgba(17,17,17,0.62)' }}>{k}</div>
                <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em', marginTop: 2, lineHeight: 1.2 }}>{v}</div>
              </div>))}
          </div>
        </div>

        <div style={{ flex: '0 0 auto', padding: '18px 22px calc(env(safe-area-inset-bottom, 0px) + 16px)' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 10 }}>
            <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.02em' }}>{L('Preço', 'Precio', 'Price')}</div>
            <div style={{ fontSize: 12.5, color: PAL.bone3 }}>{L('Pagas só o tempo que usares', 'Pagas solo el tiempo que uses', 'You only pay for the time you use')}</div>
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
            {[
              [L('Cada 30 min', 'Cada 30 min', 'Every 30 min'), eur(1), null],
              [L('1 hora', '1 hora', '1 hour'), eur(2), L('Exemplo', 'Ejemplo', 'Example')],
            ].map(([k, v, badge]) => (
              <div key={k} style={{ flex: 1, position: 'relative', borderRadius: 18, padding: '12px 14px 14px',
                border: `1px solid ${PAL.line2}`, background: 'rgba(17,17,17,0.025)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                  <span style={{ fontSize: 13, color: PAL.bone2, fontWeight: 500 }}>{k}</span>
                  {badge && <span style={{ fontSize: 10.5, fontWeight: 600, color: PAL.bone2, background: 'rgba(17,17,17,0.06)', borderRadius: 99, padding: '3px 8px', whiteSpace: 'nowrap' }}>{badge}</span>}
                </div>
                <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-0.04em', marginTop: 14 }}>{v}</div>
              </div>))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, fontSize: 12.5, color: PAL.bone3, margin: '12px 0 14px' }}>
            <span>{L('Grátis até ' + FREE_SEC + ' segundos', 'Gratis hasta ' + FREE_SEC + ' segundos', 'Free for ' + FREE_SEC + ' seconds')}</span>
            <span style={{ whiteSpace: 'nowrap' }}>{L('Máx. 20 € · Reserva ', 'Máx. 20 € · Reserva ', 'Max €20 · Hold ') + depStr(lang)}</span>
          </div>
          {loadingFlow && !flow && (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, padding: '4px 0 10px', color: PAL.bone3 }}>
              <Spinner color={PAL.bone} size={16} /><Mono>{R.loading}</Mono>
            </div>)}
          {active && flow && view === 'plans' && (
            <div style={{ display: wallet === false ? 'none' : 'block', marginBottom: 10 }}>
              <ExpressPay flow={flow} lang={lang} onSuccess={onWalletSuccess} onError={onWalletError} onAvailable={setWallet} />
            </div>)}
          <CTAButton accent={accent} onClick={offline ? null : onCard} disabled={offline} busy={cardBusy}
            label={wallet ? R.card : L('Alugar agora', 'Alquilar ahora', 'Rent now')} sub={eur(1) + ' / 30 min'} />
          <div style={{ textAlign: 'center', fontSize: 11.5, color: PAL.bone3, marginTop: 10, lineHeight: 1.5 }}>
            {R.terms[0]}<a href="/legal" target="_blank" rel="noopener" style={{ color: PAL.bone2 }}>{R.terms[1]}</a>{R.terms[2]}
          </div>
        </div>
      </div>

      <InfoSheet open={!!sheet} title={sheet ? sheetTitle[sheet] : ''} onClose={() => setSheet(null)}>
        {sheet === 'how' && <HowItWorks accent={accent} lang={lang} bare />}
        {sheet === 'eco' && <EcoBenefits lang={lang} bare />}
        {sheet === 'help' && (
          <div>
            <a href="mailto:goatenergypartners@gmail.com" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12,
              padding: '14px 16px', borderRadius: 16, textDecoration: 'none', color: PAL.bone, background: PAL.ink2 }}>
              <span style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
                <span style={{ fontSize: 14, fontWeight: 600 }}>{L('Ajuda e faturas', 'Ayuda y facturas', 'Help & invoices')}</span>
                <span style={{ fontSize: 12.5, color: PAL.bone3, overflowWrap: 'anywhere' }}>goatenergypartners@gmail.com</span>
              </span>
              <span style={{ fontSize: 15 }}>→</span>
            </a>
            <a href="/parceiros" style={{ marginTop: 8, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12,
              padding: '14px 16px', borderRadius: 16, textDecoration: 'none', color: PAL.bone, background: PAL.ink2 }}>
              <span style={{ fontSize: 14, fontWeight: 600 }}>{L('Queres uma Goat Space no teu negócio?', '¿Quieres un Goat Space en tu negocio?', 'Want a Goat Space at your venue?')}</span>
              <span style={{ fontSize: 15 }}>→</span>
            </a>
            {cabinet && (
              <div style={{ fontSize: 12.5, color: PAL.bone3, margin: '12px 2px 0' }}>
                {L('Estação', 'Estación', 'Station')} {cabinet.id}
              </div>)}
            <LegalInfo accent={accent} lang={lang} />
          </div>)}
      </InfoSheet>
    </div>);
}

// Bottom sheet over the current screen (keeps screen 1 scroll-free).
function InfoSheet({ open, title, onClose, children }) {
  React.useEffect(() => {
    if (!open) return;
    const k = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, [open]);
  return (
    <div aria-hidden={!open} style={{ position: 'absolute', inset: 0, zIndex: 30, pointerEvents: open ? 'auto' : 'none' }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.32)', opacity: open ? 1 : 0, transition: 'opacity 220ms' }} />
      <div role="dialog" aria-label={title} style={{ position: 'absolute', left: 0, right: 0, bottom: 0, maxHeight: '88%', overflowY: 'auto',
        background: '#fff', borderRadius: '26px 26px 0 0', padding: '10px 20px calc(env(safe-area-inset-bottom, 0px) + 22px)',
        transform: open ? 'translateY(0)' : 'translateY(105%)', transition: 'transform 280ms cubic-bezier(.2,.8,.2,1), visibility 280ms',
        boxShadow: open ? '0 -10px 40px rgba(0,0,0,0.12)' : 'none', visibility: open ? 'visible' : 'hidden', fontFamily: '"Inter", system-ui', color: PAL.bone }}>
        <div style={{ width: 38, height: 4, borderRadius: 99, background: 'rgba(17,17,17,0.15)', margin: '0 auto 12px' }} />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <div style={{ fontSize: 19, fontWeight: 600, letterSpacing: '-0.02em' }}>{title}</div>
          <button onClick={onClose} aria-label="Fechar" style={{ width: 34, height: 34, borderRadius: 99, border: 0, background: PAL.ink2, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: PAL.bone }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
        </div>
        {children}
      </div>
    </div>);
}

// Why sharing powerbanks is better for the planet: 3 short cards (v3).
const ECO_STR = {
  pt: { title: 'Melhor para o planeta', items: [['Menos baterias', 'Uma partilhada por muitos'], ['Menos lixo', 'Sem carregadores descartáveis'], ['Duram mais', 'Carga inteligente até 100%']] },
  es: { title: 'Mejor para el planeta', items: [['Menos baterías', 'Una compartida por muchos'], ['Menos basura', 'Sin cargadores desechables'], ['Duran más', 'Carga inteligente hasta 100%']] },
  en: { title: 'Better for the planet', items: [['Fewer batteries', 'One shared by many'], ['Less waste', 'No throwaway chargers'], ['Last longer', 'Smart charging to 100%']] },
};
function EcoBenefits({ lang, bare }) {
  const E = ECO_STR[lang] || ECO_STR.pt;
  const icons = [
    <><rect x="7" y="4" width="10" height="16" rx="2" /><path d="M10 2h4" /></>,
    <><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" /></>,
    <><path d="M12 3c4 4 6 7 6 10a6 6 0 0 1-12 0c0-3 2-6 6-10z" /></>,
  ];
  return (
    <div style={{ marginTop: bare ? 0 : 30 }}>
      {!bare && <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.02em', marginBottom: 12 }}>{E.title}</div>}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
        {E.items.map(([h, b], i) => (
          <div key={h} style={{ border: `1px solid ${PAL.line2}`, borderRadius: 16, padding: '12px 11px' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2B9A48" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{icons[i]}</svg>
            <div style={{ fontSize: 13.5, fontWeight: 600, letterSpacing: '-0.01em', margin: '10px 0 3px' }}>{h}</div>
            <div style={{ fontSize: 11.5, color: PAL.bone3, lineHeight: 1.35 }}>{b}</div>
          </div>))}
      </div>
    </div>);
}

// ── Screen 1: scan / found ───────────────────────────────────
function ScreenScan({ accent, next, t, lang, setLang, plan, setPlan, light, toggleTheme }) {
  return (
    <div style={{
      height: '100%', display: 'flex', flexDirection: 'column',
      color: PAL.bone, fontFamily: '"Inter", system-ui'
    }}>
      <div style={{ flex: 1, overflowY: 'auto', padding: '4px 24px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 14 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '6px 12px 6px 10px', borderRadius: 99,
            background: 'rgba(17,17,17,0.05)',
            border: `1px solid ${PAL.line2}`
          }}>
            <span style={{
              width: 7, height: 7, borderRadius: 99, background: '#2B9A48',
              boxShadow: `0 0 10px #2B9A48, 0 0 0 3px #2B9A4822`,
              animation: 'pulse 1.8s ease-in-out infinite'
            }} />
            <span style={{
              fontFamily: '"Inter", system-ui, sans-serif',
              fontSize: 10, fontWeight: 600, letterSpacing: '0.08em',
              color: PAL.bone
            }}>Goat Spaces</span>
          </div>

          {/* Theme toggle — sits between the status chip and the language switcher */}
          <button onClick={toggleTheme}
          title={light ? lang === 'es' ? 'Tema oscuro' : lang === 'pt' ? 'Tema escuro' : 'Dark theme' : lang === 'es' ? 'Tema claro' : lang === 'pt' ? 'Tema claro' : 'Light theme'}
          style={{
            width: 30, height: 30, borderRadius: 99,
            background: 'rgba(17,17,17,0.05)',
            border: `1px solid ${PAL.line2}`,
            color: PAL.bone, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0, transition: 'all 180ms'
          }}>
            {light ?
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M20 14.5 A8 8 0 119.5 4 a7 7 0 0010.5 10.5 Z" fill="currentColor" />
              </svg> :

            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="3.6" fill="currentColor" />
                <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M12 3 V5" /><path d="M12 19 V21" />
                  <path d="M3 12 H5" /><path d="M19 12 H21" />
                  <path d="M5.6 5.6 L7 7" /><path d="M17 17 L18.4 18.4" />
                  <path d="M5.6 18.4 L7 17" /><path d="M17 7 L18.4 5.6" />
                </g>
              </svg>
            }
          </button>

          <LangSwitcher lang={lang} setLang={setLang} />
        </div>
        <div style={{
          fontFamily: '"Inter", system-ui', fontSize: 28, fontWeight: 500,
          color: PAL.bone, letterSpacing: '-0.025em', lineHeight: 1.1, marginBottom: 20
        }}>
          {t.foundTitle[0]}<br />{t.foundTitle[1]}
        </div>

        {/* Hourly price */}
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, marginBottom: 18 }}>
          <Display size={84} weight={500}>{PROMO ? (lang !== 'en' ? '2,00' : '2.00') : (lang !== 'en' ? '1,00' : '1.00')}</Display>
          <span style={{
            fontFamily: '"Inter", system-ui', fontSize: 22, fontWeight: 400,
            color: PAL.bone2, letterSpacing: '-0.02em', paddingBottom: 8
          }}>€</span>
          <span style={{
            fontFamily: '"Inter", system-ui, sans-serif', fontSize: 11, fontWeight: 500,
            color: PAL.bone3, letterSpacing: '0.08em', textTransform: 'uppercase',
            paddingBottom: 12, marginLeft: -2
          }}>{t.perHour}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <BoltChip accent={accent} size={46} />
          <div>
            <div style={{
              fontFamily: '"Inter", system-ui', fontSize: 15, fontWeight: 500,
              color: PAL.bone, letterSpacing: '-0.01em'
            }}>{t.minutes}</div>
            <Mono>{t.after}</Mono>
          </div>
        </div>

        <Stat
          label={t.deposit}
          value={depStr(lang)}
          hint={t.depositHint} />
        

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 10 }}>
          <MiniStat label={t.battery} value="100%" />
          <MiniStat label={t.cables} value="USB-C · Lightning" />
        </div>

        {/* Welcome card */}
        <div style={{
          marginTop: 18, padding: '16px 18px',
          background: 'rgba(17,17,17,0.04)',
          border: `1px solid ${PAL.line}`,
          borderRadius: 18
        }}>
          <div style={{ minWidth: 0 }}>
            {t.welcomeTitle &&
            <div style={{
              marginBottom: 6,
              fontFamily: '"Inter", system-ui', fontSize: 16, fontWeight: 600,
              color: PAL.bone, letterSpacing: '-0.015em', lineHeight: 1.2
            }}>
                {t.welcomeTitle}
              </div>
            }
            <p style={{
              fontFamily: '"Inter", system-ui', fontSize: 12.5, fontWeight: 400,
              color: PAL.bone2, lineHeight: 1.5, letterSpacing: '-0.005em',
              margin: 0, marginBottom: t.welcomeBody2 ? 8 : 10
            }}>{t.welcomeBody1}</p>
            {t.welcomeBody2 &&
            <p style={{
              fontFamily: '"Inter", system-ui', fontSize: 12.5, fontWeight: 400,
              color: PAL.bone2, lineHeight: 1.5, letterSpacing: '-0.005em',
              margin: 0, marginBottom: 8
            }}>{t.welcomeBody2}</p>
            }
            <p style={{
              fontFamily: '"Inter", system-ui', fontSize: 12.5, fontWeight: 500,
              color: PAL.bone, lineHeight: 1.5, letterSpacing: '-0.005em',
              margin: 0
            }}>{t.welcomeBody3}</p>
          </div>
        </div>
      </div>

      <div style={{ padding: '10px 22px 30px', flexShrink: 0 }}>
        <CTAButton
          accent={accent}
          onClick={next}
          label={t.continue}
          sub={depStr(lang)}
          leadIcon={
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M13 6l6 6-6 6" stroke={PAL.ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          } />
        
      </div>
    </div>);

}

// ── Screen 2: terms + alerts ─────────────────────────────────
function ScreenTerms({ accent, next, agreed, setAgreed, notif, setNotif, livePhone, setLivePhone, t, lang }) {
  const scrollRef = React.useRef(null);
  const [showHint, setShowHint] = React.useState(true);

  const onScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    // Hide hint when user scrolls more than ~40px
    if (el.scrollTop > 40) setShowHint(false);else
    setShowHint(true);
  };

  return (
    <div style={{
      height: '100%', display: 'flex', flexDirection: 'column',
      color: PAL.bone, fontFamily: '"Inter", system-ui',
      position: 'relative'
    }}>
      <div
        ref={scrollRef}
        onScroll={onScroll}
        style={{
          flex: 1, overflowY: 'auto',
          padding: '0 24px 24px',
          WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'none'
        }}>
        <Mono style={{ display: 'block', marginBottom: 8 }}>{t.step02}</Mono>
        <div style={{
          fontFamily: '"Inter", system-ui', fontSize: 24, fontWeight: 500,
          color: PAL.bone, letterSpacing: '-0.02em', lineHeight: 1.15
        }}>
          {t.termsTitle[0]}<br />{t.termsTitle[1]}
        </div>

        <div style={{ marginTop: 18, marginBottom: 18 }}>
          <TermItem n={1} title={t.term1Title} body={t.term1Body} />
          <TermItem n={2} title={t.term2Title} body={t.term2Body} />
          <TermItem n={3} title={t.term3Title} body={t.term3Body} />
          <TermItem n={4} title={t.term4Title} body={t.term4Body} />
        </div>

        <button onClick={() => setAgreed(!agreed)} style={{
          width: '100%', padding: '14px 14px', borderRadius: 14,
          background: agreed ? 'rgba(43,154,72,0.08)' : 'rgba(17,17,17,0.04)',
          border: `1px solid ${agreed ? accent + '55' : PAL.line2}`,
          display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer',
          textAlign: 'left'
        }}>
          <div style={{
            width: 22, height: 22, borderRadius: 7,
            background: agreed ? accent : 'transparent',
            border: `1.5px solid ${agreed ? accent : PAL.line2}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0, transition: 'all 180ms'
          }}>
            {agreed &&
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                <path d="M5 12 l5 5 l9-11" stroke={PAL.ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            }
          </div>
          <span style={{
            fontFamily: '"Inter", system-ui', fontSize: 13, fontWeight: 400,
            color: PAL.bone, letterSpacing: '-0.005em', lineHeight: 1.35
          }}>
            {t.accept}
          </span>
        </button>
      </div>

      {/* Scroll hint — small floating pill above the CTA, fades on scroll */}
      {showHint &&
      <div style={{
        position: 'absolute', left: '50%', bottom: 102,
        transform: 'translateX(-50%)',
        display: 'flex', alignItems: 'center', gap: 6,
        padding: '6px 12px', borderRadius: 99,
        background: 'rgba(255,255,255,0.85)',
        border: `1px solid ${PAL.line2}`,
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        pointerEvents: 'none',
        animation: 'hintBob 1.6s ease-in-out infinite',
        zIndex: 5
      }}>
          <span style={{
          fontFamily: '"Inter", system-ui, sans-serif', fontSize: 9,
          color: PAL.bone2, letterSpacing: '0.08em', textTransform: 'uppercase'
        }}>{lang === 'es' ? 'desliza' : lang === 'pt' ? 'desliza' : 'scroll'}</span>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
            <path d="M6 9 L12 15 L18 9" stroke={PAL.bone2} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      }

      <div style={{ padding: '10px 22px 30px', flexShrink: 0 }}>
        <CTAButton
          accent={accent}
          onClick={next}
          disabled={!agreed}
          label={t.goToPay}
          sub={depStr(lang)} />
        
      </div>
    </div>);

}

function TermItem({ n, title, body }) {
  return (
    <div style={{ display: 'flex', gap: 14, padding: '12px 0' }}>
      <Mono style={{ width: 22, paddingTop: 2 }}>0{n}</Mono>
      <div>
        <div style={{
          fontFamily: '"Inter", system-ui', fontSize: 14, fontWeight: 500,
          color: PAL.bone, letterSpacing: '-0.005em', marginBottom: 2
        }}>{title}</div>
        <div style={{
          fontFamily: '"Inter", system-ui', fontSize: 12.5, fontWeight: 400,
          color: PAL.bone2, lineHeight: 1.45, letterSpacing: '-0.005em'
        }}>{body}</div>
      </div>
    </div>);

}

function NotifRow({ label, sub, on, onChange, accent }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '10px 0'
    }}>
      <div>
        <div style={{
          fontFamily: '"Inter", system-ui', fontSize: 13.5, fontWeight: 500,
          color: PAL.bone, letterSpacing: '-0.01em'
        }}>{label}</div>
        <Mono style={{ fontSize: 9 }}>{sub}</Mono>
      </div>
      <Toggle on={on} onChange={onChange} accent={accent} />
    </div>);

}

// ── Screen 3: payment ────────────────────────────────────────
function ScreenPay({ accent, next, card, mb, method, setMethod, t, lang, demoMode }) {
  const priceStr = depStr(lang);
  return (
    <Screen>
      <div style={{ padding: '0 24px' }}>
        <Mono style={{ display: 'block', marginBottom: 8 }}>{t.step03}</Mono>

        {/* total card */}
        <div style={{
          background: PAL.ink2, border: `1px solid ${PAL.line}`,
          borderRadius: 22, padding: '16px 18px 18px', marginBottom: 18
        }}>
          <Mono style={{ display: 'block', marginBottom: 6 }}>{t.total}</Mono>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
            <Display size={48} weight={500}>{lang !== 'en' ? DEPOSIT_EUR.toFixed(2).replace('.', ',') : DEPOSIT_EUR.toFixed(2)}</Display>
            <span style={{
              fontFamily: '"Inter", system-ui', fontSize: 20,
              color: PAL.bone2, fontWeight: 400, letterSpacing: '-0.02em'
            }}>€</span>
          </div>
          <div style={{
            display: 'flex', justifyContent: 'space-between',
            marginTop: 14, paddingTop: 14, borderTop: `1px solid ${PAL.line}`
          }}>
            <Mono style={{ color: PAL.bone2 }}>{t.depositRow}</Mono>
            <Mono style={{ color: PAL.bone }}>{priceStr}</Mono>
          </div>
        </div>

        {/* In REAL mode, the Stripe Payment Element opens as an overlay when
            the CTA is pressed — no mock inputs here (would be a duplicate
            form). In demo mode, we still show the mock inputs so the
            prototype/demo flow is legible. */}
        {demoMode ? (
          <>
            <Mono style={{ display: 'block', marginBottom: 10 }}>{t.method}</Mono>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 16 }}>
              {[
              { id: 'card', label: t.methodCard, icon: <MethodIconCard color={method === 'card' ? PAL.ink : PAL.bone2} /> },
              { id: 'mbway', label: t.methodMbway, icon: <MethodIconMb color={method === 'mbway' ? PAL.ink : PAL.bone2} /> }].
              map((m) => {
                const on = method === m.id;
                return (
                  <button key={m.id} onClick={() => setMethod(m.id)} style={{
                    padding: '12px 10px', borderRadius: 14,
                    background: on ? PAL.bone : 'rgba(17,17,17,0.04)',
                    border: `1px solid ${on ? PAL.bone : PAL.line2}`,
                    color: on ? PAL.ink : PAL.bone2,
                    fontFamily: '"Inter", system-ui',
                    fontSize: 13, fontWeight: 500, letterSpacing: '-0.005em',
                    cursor: 'pointer', transition: 'all 160ms',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                    whiteSpace: 'nowrap'
                  }}>
                    {m.icon}
                    <span style={{ whiteSpace: 'nowrap' }}>{m.label}</span>
                  </button>);

              })}
            </div>

            {method === 'card' ?
            <CardForm accent={accent} card={card} t={t} /> :
            <MbwayForm accent={accent} mb={mb} t={t} />
            }
          </>
        ) : (
          <div style={{
            padding: '18px 18px', borderRadius: 18,
            background: 'rgba(43,154,72,0.05)',
            border: `1px solid ${accent}33`,
            display: 'flex', gap: 12, alignItems: 'flex-start',
            marginBottom: 16,
          }}>
            <div style={{
              width: 38, height: 38, borderRadius: 12,
              background: `${accent}22`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="6" width="18" height="13" rx="2" stroke={accent} strokeWidth="2"/>
                <path d="M3 10 h18" stroke={accent} strokeWidth="2"/>
                <circle cx="17.5" cy="15.5" r="1.2" fill={accent}/>
              </svg>
            </div>
            <div>
              <div style={{
                fontFamily: '"Inter", system-ui', fontSize: 14, fontWeight: 500,
                color: PAL.bone, letterSpacing: '-0.005em', lineHeight: 1.35,
              }}>
                {lang === 'es' ? 'Pago seguro con Stripe' : lang === 'pt' ? 'Pagamento seguro pela Stripe' : 'Secure payment via Stripe'}
              </div>
              <Mono style={{
                display: 'block', marginTop: 6, color: PAL.bone3, fontSize: 10,
                textTransform: 'none', letterSpacing: '0.01em', lineHeight: 1.5,
              }}>
                {lang === 'es' ? 'Al continuar, abrimos el formulario seguro de Stripe para pagar con tarjeta.' : lang === 'pt'
                  ? 'Ao continuar, abrimos o formulário seguro da Stripe para pagares com cartão.'
                  : 'On continue, we open the secure Stripe form to pay by card.'}
              </Mono>
            </div>
          </div>
        )}
      </div>

      <Footer>
        <CTAButton
          accent={accent}
          onClick={next}
          label={t.pay}
          sub={priceStr}
          leadIcon={
          method === 'mbway' ?
          <MethodIconMb color={PAL.ink} size={18} /> :
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <rect x="5" y="11" width="14" height="10" rx="2" stroke={PAL.ink} strokeWidth="2" />
                  <path d="M8 11 V8 a4 4 0 018-0" stroke={PAL.ink} strokeWidth="2" />
                </svg>
          } />
        
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: 8, marginTop: 12
        }}>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
            <rect x="5" y="11" width="14" height="10" rx="2" stroke={PAL.bone3} strokeWidth="2" />
            <path d="M8 11 V8 a4 4 0 018-0" stroke={PAL.bone3} strokeWidth="2" />
          </svg>
          <Mono style={{ fontSize: 9 }}>{t.securedBy}</Mono>
        </div>
      </Footer>
    </Screen>);

}

function MethodIconCard({ color, size = 14 }) {
  return (
    <svg width={size + 4} height={size} viewBox="0 0 24 18" fill="none">
      <rect x="1" y="1" width="22" height="16" rx="3" stroke={color} strokeWidth="1.6" />
      <rect x="1" y="5" width="22" height="3" fill={color} />
    </svg>);

}

function MethodIconMb({ color, size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="6" y="2" width="12" height="20" rx="3" stroke={color} strokeWidth="1.8" />
      <path d="M9 19 h6" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M10 7 l2 3 l-2 3 M14 7 l-2 3 l2 3" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>);

}

function MbwayForm({ accent, mb, t }) {
  const inputStyle = {
    flex: 1, background: 'transparent',
    border: 0, padding: '14px 4px',
    fontSize: 16, color: PAL.bone, outline: 'none',
    fontFamily: '"Inter", system-ui',
    letterSpacing: '-0.005em', boxSizing: 'border-box'
  };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div>
        <Mono style={{ display: 'block', marginBottom: 6 }}>{t.mbwayPhone}</Mono>
        <div style={{
          display: 'flex', alignItems: 'center',
          background: 'rgba(17,17,17,0.04)',
          border: `1px solid ${PAL.line2}`, borderRadius: 14,
          padding: '0 14px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, paddingRight: 10, borderRight: `1px solid ${PAL.line2}`, marginRight: 10 }}>
            <FlagPT size={14} />
            <span style={{
              fontFamily: '"Inter", system-ui', fontSize: 15,
              color: PAL.bone, letterSpacing: '-0.005em'
            }}>+351</span>
          </div>
          <input style={inputStyle}
          value={mb.phone} onChange={(e) => mb.setPhone(e.target.value)}
          placeholder="912 345 678" inputMode="tel" maxLength={11} />
        </div>
      </div>

      <div style={{
        padding: '12px 14px', borderRadius: 14,
        background: 'rgba(43,154,72,0.05)',
        border: `1px solid ${accent}33`,
        display: 'flex', gap: 10, alignItems: 'flex-start'
      }}>
        <div style={{
          width: 22, height: 22, borderRadius: 99,
          background: accent, color: PAL.ink, flexShrink: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: '"Inter", system-ui, sans-serif', fontSize: 11, fontWeight: 600
        }}>i</div>
        <span style={{
          fontFamily: '"Inter", system-ui', fontSize: 12.5, fontWeight: 400,
          color: PAL.bone2, lineHeight: 1.45, letterSpacing: '-0.005em'
        }}>{t.mbwayHint}</span>
      </div>
    </div>);

}

function CardForm({ accent, card, t }) {
  const inputStyle = {
    width: '100%', background: 'rgba(17,17,17,0.04)',
    border: `1px solid ${PAL.line2}`, borderRadius: 14,
    padding: '14px 16px', fontSize: 14, color: PAL.bone, outline: 'none',
    letterSpacing: '-0.005em', boxSizing: 'border-box'
  };
  const lab = { display: 'block', marginBottom: 6 };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div>
        <Mono style={lab}>{t.cardNum}</Mono>
        <div style={{ position: 'relative' }}>
          <input style={{ ...inputStyle, paddingRight: 60 }}
          value={card.num} onChange={(e) => card.setNum(e.target.value)}
          placeholder="1234  5678  9012  3456" inputMode="numeric" />
          <div style={{
            position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
            display: 'flex'
          }}>
            <div style={{ width: 22, height: 14, borderRadius: 3, background: '#EB001B' }} />
            <div style={{ width: 22, height: 14, borderRadius: 3, background: '#F79E1B', marginLeft: -10 }} />
          </div>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div>
          <Mono style={lab}>{t.expiry}</Mono>
          <input style={inputStyle} value={card.exp} onChange={(e) => card.setExp(e.target.value)}
          placeholder="MM/AA" inputMode="numeric" />
        </div>
        <div>
          <Mono style={lab}>{t.cvv}</Mono>
          <input style={inputStyle} value={card.cvv} onChange={(e) => card.setCvv(e.target.value)}
          placeholder="•••" inputMode="numeric" type="password" />
        </div>
      </div>
      <div>
        <Mono style={lab}>{t.cardName}</Mono>
        <input style={inputStyle} value={card.name} onChange={(e) => card.setName(e.target.value)}
        placeholder={t.namePlace} />
      </div>
    </div>);

}

// ── Screen 4: success ────────────────────────────────────────
function ScreenSuccess({ accent, restart, onGoToLive, t, lang, demoMode, rental }) {
  const [showLink, setShowLink] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  let lastQR = '';
  try { lastQR = localStorage.getItem('goat_last_qr') || ''; } catch (e) {}
  const sessionLink = window.location.host + '/s/' + lastQR;

  const copy = async () => {
    try {await navigator.clipboard.writeText('https://' + sessionLink);} catch (e) {}
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  // Only say "Desbloqueada" once the Worker confirms the powerbank is out.
  if (!demoMode && (!rental || rental.state !== 'active')) {
    return <RentalStatusScreen accent={accent} lang={lang} rental={rental} restart={restart} />;
  }
  const leftNow = Math.max(0, (rental && rental.depositCents ? rental.depositCents / 100 : DEPOSIT_EUR) - priceFor(rental && rental.startTs ? rental.serverTs - rental.startTs : 0));

  return (
    <div style={{ position: 'relative', height: '100%' }}>
      <Screen>
        <div style={{
          flex: 1, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', padding: '0 28px',
          textAlign: 'center', gap: 22
        }}>
          <div style={{
            width: 96, height: 96, borderRadius: 99,
            background: accent, color: PAL.ink,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 18px 50px ${accent}55`,
            animation: 'pop 420ms cubic-bezier(.2,.9,.3,1.2)'
          }}>
            <svg width="46" height="46" viewBox="0 0 24 24" fill="none">
              <path d="M5 12 l5 5 l9-11" stroke={PAL.ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <div>
            <Display size={36} weight={500}>{t.unlocked}</Display>
            <div style={{
              fontFamily: '"Inter", system-ui', fontSize: 15,
              color: PAL.bone2, marginTop: 10, letterSpacing: '-0.01em'
            }}>
              {t.pickupHint}
            </div>
          </div>

          <div style={{
            width: '100%', background: PAL.ink2, border: `1px solid ${PAL.line}`,
            borderRadius: 18, padding: 16,
            display: 'flex', flexDirection: 'column', gap: 10
          }}>
            <RowKV k={t.depositLeft} v={lang !== 'en' ? leftNow.toFixed(2).replace('.', ',') + ' €' : '€' + leftNow.toFixed(2)} accent={accent} bold />
          </div>

          {/* Surprise discount card */}
          <a href="https://rebuildops.com" target="_blank" rel="noopener noreferrer"
            style={{
              display: 'block', textDecoration: 'none', width: '100%',
              background: `linear-gradient(135deg, ${accent}20 0%, ${accent}08 100%)`,
              border: `1px solid ${accent}66`,
              borderRadius: 18, padding: '14px 16px',
              position: 'relative', overflow: 'hidden',
              animation: 'pop 520ms cubic-bezier(.2,.9,.3,1.3)',
              boxShadow: `0 0 0 0 ${accent}40`,
            }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 38, height: 38, borderRadius: 12,
                background: accent, color: PAL.ink,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
                boxShadow: `0 6px 16px ${accent}40`,
              }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2 L13.5 7.5 L19 9 L13.5 10.5 L12 16 L10.5 10.5 L5 9 L10.5 7.5 Z"
                    fill={PAL.ink}/>
                  <circle cx="18.5" cy="18" r="1.4" fill={PAL.ink}/>
                  <circle cx="5.5" cy="18.5" r="1" fill={PAL.ink}/>
                </svg>
              </div>
              <div style={{ flex: 1, minWidth: 0, textAlign: 'left' }}>
                <div style={{
                  fontFamily: '"Inter", system-ui, sans-serif',
                  fontSize: 9, fontWeight: 600, letterSpacing: '0.1em',
                  textTransform: 'uppercase', color: accent,
                  marginBottom: 4,
                }}>
                  {lang === 'es' ? '✦ SORPRESA · SOCIO GOAT SPACES' : lang === 'pt' ? '✦ SURPRESA · PARCEIRO GOAT SPACES' : '✦ SURPRISE · GOAT SPACES PARTNER'}
                </div>
                <div style={{
                  fontFamily: '"Inter", system-ui',
                  fontSize: 12, fontWeight: 400, color: PAL.bone2,
                  lineHeight: 1.4, letterSpacing: '-0.005em',
                }}>
                  {lang === 'es' ? <>Por estar en este Goat Space, tienes <strong style={{ color: PAL.bone, fontWeight: 600 }}>un 15% de descuento</strong> en cualquier proyecto en <strong style={{ color: accent, fontWeight: 600 }}>rebuildops.com</strong></> : lang === 'pt'
                    ? <>Por estares neste Goat Space, tens <strong style={{ color: PAL.bone, fontWeight: 600 }}>15% de desconto</strong> em qualquer projeto na <strong style={{ color: accent, fontWeight: 600 }}>rebuildops.com</strong></>
                    : <>Because you’re at a Goat Space, you get <strong style={{ color: PAL.bone, fontWeight: 600 }}>15% off</strong> any project at <strong style={{ color: accent, fontWeight: 600 }}>rebuildops.com</strong></>}
                </div>
                <div style={{
                  marginTop: 8,
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                  padding: '4px 9px', borderRadius: 6,
                  background: 'rgba(255,255,255,0.55)',
                  border: `1px dashed ${accent}77`,
                }}>
                  <span style={{
                    fontFamily: '"Inter", system-ui, sans-serif',
                    fontSize: 9, fontWeight: 500, letterSpacing: '0.08em',
                    color: PAL.bone3, textTransform: 'uppercase',
                  }}>{lang === 'es' ? 'código' : lang === 'pt' ? 'código' : 'code'}</span>
                  <span style={{
                    fontFamily: '"Inter", system-ui, sans-serif',
                    fontSize: 11, fontWeight: 700, letterSpacing: '0.14em',
                    color: accent,
                    textShadow: `0 0 6px ${accent}66`,
                  }}>GOATSPACES15</span>
                </div>
                <div style={{
                  marginTop: 8,
                  fontFamily: '"Inter", system-ui',
                  fontSize: 10.5, fontWeight: 400,
                  color: PAL.bone3, lineHeight: 1.4,
                  letterSpacing: '0.005em',
                }}>
                  {lang === 'es' ? 'No tienes que hacer nada — memoriza el código o apúntalo.' : lang === 'pt'
                    ? 'Não tens que fazer nada — memoriza o código ou aponta.'
                    : 'No action needed — memorize the code or write it down.'}
                </div>
              </div>
            </div>
          </a>
        </div>

        <Footer>
          <CTAButton accent={accent} onClick={() => setShowLink(true)} label={t.seeTime} sub="00:00"
          leadIcon={
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="13" r="8" stroke={PAL.ink} strokeWidth="2" />
                <path d="M12 9 V13 L15 15" stroke={PAL.ink} strokeWidth="2" strokeLinecap="round" />
              </svg>
          } />
          {demoMode && (
            <div style={{ textAlign: 'center', marginTop: 10 }}>
              <button onClick={restart} style={{
                background: 'transparent', border: 0, cursor: 'pointer', padding: 4
              }}>
                <Mono>{t.restart}</Mono>
              </button>
            </div>
          )}
        </Footer>
      </Screen>

      <SessionLinkSheet
        open={showLink}
        onClose={() => setShowLink(false)}
        accent={accent}
        link={sessionLink}
        copy={copy}
        copied={copied}
        onGoToLive={onGoToLive}
        t={t} />
      
    </div>);

}

function SessionLinkSheet({ open, onClose, accent, link, copy, copied, onGoToLive, t }) {
  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 80,
      pointerEvents: open ? 'auto' : 'none'
    }}>
      {/* scrim */}
      <div onClick={onClose} style={{
        position: 'absolute', inset: 0,
        background: 'rgba(0,0,0,0.55)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        opacity: open ? 1 : 0,
        transition: 'opacity 280ms ease'
      }} />
      {/* sheet */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0,
        background: PAL.ink2,
        borderTopLeftRadius: 32, borderTopRightRadius: 32,
        padding: '14px 22px 30px',
        transform: open ? 'translateY(0)' : 'translateY(110%)',
        transition: 'transform 420ms cubic-bezier(.2,.8,.2,1)',
        boxShadow: '0 -30px 60px rgba(0,0,0,0.5)',
        border: `1px solid ${PAL.line}`,
        borderBottom: 0,
        color: PAL.bone, fontFamily: '"Inter", system-ui'
      }}>
        {/* grabber */}
        <div style={{
          width: 40, height: 4, borderRadius: 99,
          background: 'rgba(17,17,17,0.2)',
          margin: '0 auto 18px'
        }} />

        {/* icon */}
        <div style={{
          width: 56, height: 56, borderRadius: 16,
          background: 'rgba(43,154,72,0.10)',
          border: `1px solid ${accent}44`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginBottom: 14
        }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <path d="M9 15 L15 9" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
            <path d="M11.5 5 a4.5 4.5 0 016.4 6.4 l-2 2" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
            <path d="M12.5 19 a4.5 4.5 0 01-6.4 -6.4 l2 -2" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </div>

        <Display size={26} weight={500} style={{ display: 'block', marginBottom: 8 }}>
          {t.sessionLinkTitle}
        </Display>
        <div style={{
          fontFamily: '"Inter", system-ui', fontSize: 13.5, fontWeight: 400,
          color: PAL.bone2, lineHeight: 1.5, letterSpacing: '-0.005em',
          marginBottom: 16
        }}>
          {t.sessionLinkBody}
        </div>

        {/* link row */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '12px 14px',
          background: 'rgba(17,17,17,0.04)',
          border: `1px solid ${PAL.line2}`,
          borderRadius: 14, marginBottom: 12
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
            <rect x="3" y="6" width="18" height="14" rx="2" stroke={PAL.bone3} strokeWidth="1.8" />
            <path d="M3 10 H21" stroke={PAL.bone3} strokeWidth="1.8" />
          </svg>
          <span style={{
            flex: 1, fontFamily: '"Inter", system-ui, sans-serif',
            fontSize: 12, fontWeight: 500, color: PAL.bone,
            letterSpacing: '0.01em', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'
          }}>{link}</span>
        </div>

        <Mono style={{ display: 'block', marginBottom: 14, color: PAL.bone3, textTransform: 'none', letterSpacing: '0.02em' }}>
          {t.sessionLinkHint}
        </Mono>

        {/* actions */}
        <button onClick={copy} style={{
          width: '100%', border: 0, borderRadius: 18,
          background: copied ? 'rgba(17,17,17,0.10)' : accent,
          color: copied ? PAL.bone : PAL.ink,
          padding: '16px 20px', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
          fontFamily: '"Inter", system-ui',
          fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em',
          boxShadow: copied ? 'none' : `0 14px 30px ${accent}40`,
          transition: 'all 220ms'
        }}>
          {copied ?
          <>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M5 12 l5 5 l9-11" stroke={PAL.bone} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>{t.linkCopied}</span>
            </> :

          <>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <rect x="8" y="8" width="13" height="13" rx="2.5" stroke={PAL.ink} strokeWidth="2" />
                <path d="M16 8 V5 a2 2 0 00-2-2 H5 a2 2 0 00-2 2 v9 a2 2 0 002 2 h3" stroke={PAL.ink} strokeWidth="2" />
              </svg>
              <span>{t.copyLink}</span>
            </>
          }
        </button>

        {/* Live session shortcut */}
        {onGoToLive &&
        <button onClick={onGoToLive} style={{
          width: '100%', border: `1px solid ${PAL.line2}`, borderRadius: 18,
          background: 'rgba(17,17,17,0.04)',
          color: PAL.bone,
          padding: '13px 20px', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
          fontFamily: '"Inter", system-ui',
          fontSize: 13.5, fontWeight: 500, letterSpacing: '-0.005em',
          marginTop: 10, transition: 'all 200ms'
        }}>
            <span style={{
            width: 6, height: 6, borderRadius: 99, background: '#2B9A48',
            boxShadow: `0 0 8px #2B9A48`,
            animation: 'pulse 1.4s ease-in-out infinite'
          }} />
            <span>{t.goToLiveBtn}</span>
            <span style={{ opacity: 0.5 }}>→</span>
          </button>
        }

        <div style={{ textAlign: 'center', marginTop: 10 }}>
          <button onClick={onClose} style={{
            background: 'transparent', border: 0, cursor: 'pointer', padding: 6
          }}>
            <Mono>{t.closeBtn}</Mono>
          </button>
        </div>
      </div>
    </div>);

}

function RowKV({ k, v, accent, bold }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
      <Mono>{k}</Mono>
      <span style={{
        fontFamily: '"Inter", system-ui',
        fontSize: bold ? 18 : 14, fontWeight: bold ? 600 : 500,
        color: bold && accent ? accent : PAL.bone,
        letterSpacing: '-0.01em'
      }}>{v}</span>
    </div>);

}

// ── Legal info (collapsed by default) ───────────────────────
function LegalInfo({ accent, lang }) {
  const [open, setOpen] = React.useState(false);
  const L = lang === 'es' ? 0 : lang === 'pt' ? 1 : 2;
  const p = (a) => a[L];
  const rows = [
    [p(['Nombre comercial', 'Nome comercial', 'Trade name']), 'GoatCharge'],
    ['Email', <a key="m" href="mailto:goatenergypartners@gmail.com" style={{ color: PAL.bone, textDecoration: 'none' }}>goatenergypartners@gmail.com</a>],
    [p(['Dirección', 'Morada', 'Address']), 'Apartado 003517, EC Bonfim, 4300-999 Porto'],
  ];
  return (
    <div style={{ marginTop: 6, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} style={{
        minHeight: 32, padding: '0 8px', background: 'transparent', border: 0, cursor: 'pointer',
        color: 'rgba(17,17,17,0.32)', fontFamily: '"Inter", system-ui', fontSize: 10.5,
        textDecoration: 'underline', textUnderlineOffset: 3, textDecorationColor: 'rgba(17,17,17,0.18)'
      }}>
        {p(['Información legal', 'Informação legal', 'Legal information'])}
      </button>
      {open &&
      <div style={{ alignSelf: 'stretch', marginTop: 2, padding: '12px 14px', borderRadius: 12, border: `1px solid ${PAL.line2}`, background: 'rgba(17,17,17,0.03)', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {rows.map(([k, v]) => (
          <div key={k} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', fontFamily: '"Inter", system-ui', fontSize: 13 }}>
            <span style={{ color: PAL.bone3 }}>{k}</span>
            <span style={{ color: PAL.bone, textAlign: 'right', minWidth: 0, overflowWrap: 'anywhere' }}>{v}</span>
          </div>
        ))}
        <div style={{ display: 'flex', gap: 8, marginTop: 6, paddingTop: 10, borderTop: `1px solid ${PAL.line}` }}>
          {[['/legal#termos', p(['Términos y condiciones', 'Termos e Condições', 'Terms & Conditions'])], ['/legal?p=privacidade#privacidade', p(['Política de privacidad', 'Política de Privacidade', 'Privacy Policy'])]].map(([href, label]) => (
            <a key={href} href={href} style={{ flex: 1, minHeight: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 8px', borderRadius: 10, border: `1px solid ${PAL.line2}`, color: PAL.bone, textDecoration: 'none', fontFamily: '"Inter", system-ui', fontSize: 12.5, fontWeight: 500 }}>{label}</a>
          ))}
        </div>
      </div>}
    </div>
  );
}

// ── Screen 0: QR landing / intro ─────────────────────────────
function TypewriterManifesto({ accent, lang }) {
  const prefix = lang === 'es' ? 'De goat a goat' : lang === 'pt' ? 'De goat para goat' : 'From goat to goat';
  const rest = lang === 'es' ? ' — vive este día como si fuera el último. Carga batería para fotos llenas de recuerdos, haz nuevos amigos y disfruta de la alegría de este espacio.' : lang === 'pt'
    ? ' — vive este dia como se fosse o último. Mete bateria para fotos com memórias, faz novas amizades, e desfruta da alegria neste nosso espaço.'
    : ' — live today like it’s your last. Charge up for photos worth remembering, make new friends, and enjoy the joy of this space.';

  const full = prefix + rest;
  const [open, setOpen] = React.useState(false);
  const [count, setCount] = React.useState(0);

  // Restart whenever language changes or the phrase is reopened
  React.useEffect(() => { setCount(0); }, [lang, open]);

  // Typewriter tick — pause briefly before starting; vary speed slightly
  React.useEffect(() => {
    if (!open || count >= full.length) return;
    const ch = full[count] || '';
    // Slow down a little on commas/periods to feel human
    const delay = /[.,—]/.test(ch) ? 220 : (28 + Math.random() * 28);
    const id = setTimeout(() => setCount(c => c + 1), delay);
    return () => clearTimeout(id);
  }, [count, full, open]);

  // Split typed chars between accent prefix and rest
  const typedPrefix = full.slice(0, Math.min(count, prefix.length));
  const typedRest = count > prefix.length ? full.slice(prefix.length, count) : '';
  const done = count >= full.length;

  const label = lang === 'es' ? 'Frase del día Goat' : lang === 'pt' ? 'Frase do dia da Goat' : 'Goat quote of the day';
  return (
    <div style={{ marginTop: 26, maxWidth: 380 }}>
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} style={{
        display: 'flex', alignItems: 'center', gap: 10, width: '100%', minHeight: 44,
        padding: '10px 14px', borderRadius: 14, cursor: 'pointer',
        background: open ? 'rgba(43,154,72,0.08)' : 'rgba(17,17,17,0.04)',
        border: `1px solid ${open ? accent + '55' : PAL.line2}`,
        color: PAL.bone, textAlign: 'left',
        fontFamily: '"Inter", system-ui', fontSize: 14, fontWeight: 600, letterSpacing: '-0.01em'
      }}>
        <span style={{ color: accent, fontSize: 14 }}>✦</span>
        <span style={{ flex: 1 }}>{label}</span>
        <span style={{ fontFamily: '"Inter", system-ui, sans-serif', fontSize: 14, color: accent, transition: 'transform 220ms', transform: open ? 'rotate(45deg)' : 'none' }}>+</span>
      </button>
      {open &&
      <div style={{ marginTop: 14, paddingLeft: 14, borderLeft: `2px solid ${accent}` }}>
      <div style={{
        fontFamily: '"Inter", system-ui',
        fontStyle: 'italic',
        fontSize: 18,
        fontWeight: 400,
        lineHeight: 1.45,
        letterSpacing: '-0.015em',
        color: PAL.bone,
      }}>
        <span style={{ color: accent, fontWeight: 600 }}>{typedPrefix}</span>
        <span>{typedRest}</span>
        <span style={{
          display: 'inline-block',
          width: 2, height: '0.95em',
          marginLeft: 2,
          background: accent,
          verticalAlign: '-2px',
          opacity: done ? 0 : 1,
          animation: 'caretBlink 0.9s steps(2, start) infinite',
        }} />
      </div>
      </div>}
    </div>
  );
}

// ── Screen 0: QR landing / intro ─────────────────────────────
function ScreenIntro({ accent, next, t, lang, setLang, cabinet, demoMode, cabStatus }) {
  // Live availability badge — only when a real QR is in the URL.
  const showStatus = !demoMode && cabStatus;
  const isLoading  = showStatus && cabStatus.loading;
  const isOnline   = showStatus && cabStatus.online === true;
  const isOffline  = showStatus && cabStatus.online === false;
  const statusColor = isOnline ? '#2B9A48' : isOffline ? '#D14343' : '#111111';
  const statusLabel = isLoading
    ? (lang === 'es' ? 'Comprobando disponibilidad…' : lang === 'pt' ? 'A verificar disponibilidade…' : 'Checking availability…')
    : isOnline
    ? (lang === 'es' ? 'Estación online' : lang === 'pt' ? 'Cabine online' : 'Cabinet online')
    : (lang === 'es' ? 'Estación temporalmente no disponible' : lang === 'pt' ? 'Cabine temporariamente indisponível' : 'Cabinet temporarily unavailable');
  const sub = L3(lang, 'Powerbanks carregadas, prontas a levar. Aluga em segundos e devolve quando quiseres.',
    'Powerbanks cargadas, listas para llevar. Alquila en segundos y devuélvela cuando quieras.',
    'Charged powerbanks, ready to go. Rent in seconds and return whenever you want.');
  return (
    <div className="intro-bg" style={{ height: '100%', display: 'flex', flexDirection: 'column', color: PAL.bone, fontFamily: '"Inter", system-ui' }}>
      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
        {/* Hero photo (v3) */}
        <div style={{ position: 'relative', margin: '0 14px', height: 330, flexShrink: 0, borderRadius: 28, overflow: 'hidden',
          background: `#EDEDED url(/goat-welcome.jpg) center 30% / cover no-repeat` }}>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 70%, rgba(0,0,0,0.25) 100%)' }} />
          <div style={{ position: 'absolute', top: 14, left: 14, right: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#fff', letterSpacing: '-0.01em' }}>Goat Spaces</span>
            <LangSwitcher lang={lang} setLang={setLang} />
          </div>
          {showStatus && (
            <div style={{ position: 'absolute', left: 14, bottom: 14, display: 'inline-flex', alignItems: 'center', gap: 7,
              padding: '7px 12px', borderRadius: 99, background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(8px)', fontSize: 12, fontWeight: 500 }}>
              <span style={{ width: 7, height: 7, borderRadius: 99, background: statusColor, animation: isLoading ? 'pulse 1.2s ease-in-out infinite' : 'none' }} />
              {statusLabel}{cabinet && isOnline ? ` · ${cabinet.id}` : ''}
            </div>)}
        </div>

        <div style={{ padding: '22px 24px 8px' }}>
          <div style={{ fontSize: 30, fontWeight: 600, letterSpacing: '-0.035em', lineHeight: 1.08, marginBottom: 10 }}>
            {t.introTitle[0]} {t.introTitle[1]}
          </div>
          <div style={{ fontSize: 14.5, color: PAL.bone2, lineHeight: 1.5, marginBottom: 18 }}>{sub}</div>

          <TypewriterManifesto accent={accent} lang={lang} />

          {/* Partners — link to the partners page */}
          <a href="/parceiros" className="partner-cta" style={{
            marginTop: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14,
            padding: '14px 16px', borderRadius: 18, textDecoration: 'none', color: PAL.bone,
            position: 'relative', overflow: 'hidden', background: PAL.ink2, border: `1px solid ${PAL.line}`
          }}>
            <span style={{ display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0 }}>
              <span style={{ fontSize: 12, color: PAL.bone3 }}>{L3(lang, 'Para negócios', 'Para negocios', 'For businesses')}</span>
              <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.015em', lineHeight: 1.25 }}>
                {L3(lang, 'Queres uma Goat Space no teu negócio?', '¿Quieres un Goat Space en tu negocio?', 'Want a Goat Space at your venue?')}
              </span>
            </span>
            <span className="partner-cta-arrow" style={{ width: 34, height: 34, borderRadius: 99, flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fff', border: `1px solid ${PAL.line2}`, fontSize: 15 }}>→</span>
          </a>

          <div style={{ marginTop: 16, textAlign: 'center', fontSize: 12.5, color: PAL.bone3 }}>
            {L3(lang, 'Contacto e faturas: ', 'Contacto y facturas: ', 'Contact & invoices: ')}
            <a href="mailto:goatenergypartners@gmail.com" style={{ color: PAL.bone2 }}>goatenergypartners@gmail.com</a>
          </div>
        </div>
      </div>

      <div style={{ padding: '10px 22px 26px', flexShrink: 0 }}>
        <CTAButton accent={accent} onClick={isOffline ? null : next} disabled={isOffline}
          label={isOffline ? L3(lang, 'Cabine indisponível', 'Estación no disponible', 'Cabinet unavailable') : t.introStart} sub={null} />
        {isOffline && (
          <div style={{ textAlign: 'center', marginTop: 10 }}>
            <button onClick={() => window.location.reload()} style={{ background: 'transparent', border: 0, cursor: 'pointer', padding: 4 }}>
              <Mono>{L3(lang, 'Verificar outra vez', 'Comprobar de nuevo', 'Check again')}</Mono>
            </button>
          </div>
        )}
        <LegalInfo accent={accent} lang={lang} />
      </div>
    </div>);

}

// ── Screen 5: live session ──────────────────────────────────
function ScreenLive({ accent, t, lang, onReturn, onBack, sessionStartMs, demoMode, rental }) {
  const RATE_PER_HOUR = 2.00;
  const DEPOSIT = rental && rental.depositCents ? rental.depositCents / 100 : DEPOSIT_EUR;
  const BAR_MAX = PROMO ? 2 : 20;
  const [now, setNow] = React.useState(Date.now());

  React.useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const elapsedMs = Math.max(0, now - sessionStartMs);
  const totalSec = Math.floor(elapsedMs / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor(totalSec % 3600 / 60);
  const s = totalSec % 60;
  const pad = (n) => String(n).padStart(2, '0');
  const clock = `${pad(h)}:${pad(m)}:${pad(s)}`;

  // Billing (same rule as the Worker): 2 € per started hour, min. 1 h, max.
  // 20 €. The card hold (DEPOSIT_EUR) covers the first hours; above it each hour
  // is charged to the card. The bar goes from 0 to the 20 € cap.
  const cappedCost = priceFor(totalSec);
  const depositLeft = Math.max(0, DEPOSIT - cappedCost);
  const pct = Math.min(100, cappedCost / BAR_MAX * 100);

  const fmt = (n) => lang !== 'en' ?
  n.toFixed(2).replace('.', ',') + ' €' :
  '€' + n.toFixed(2);

  return (
    <div style={{
      height: '100%', display: 'flex', flexDirection: 'column',
      color: PAL.bone, fontFamily: '"Inter", system-ui'
    }}>
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 24px 16px' }}>
        {/* v4: while the machine is still releasing, say so on top */}
        {rental && rental.ejectConfirmed === false && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: PAL.ink2, borderRadius: 16, padding: '13px 14px', marginBottom: 18 }}>
            <Spinner color={PAL.bone} size={18} />
            <div style={{ fontSize: 13.5, lineHeight: 1.4 }}>
              <div style={{ fontWeight: 600 }}>{L3(lang, 'A libertar a powerbank…', 'Liberando la powerbank…', 'Releasing the powerbank…')}</div>
              <div style={{ color: PAL.bone2 }}>{L3(lang, 'Tira-a da ranhura que acender.', 'Cógela de la ranura que se ilumine.', 'Take it from the slot that lights up.')}</div>
            </div>
          </div>)}

        {/* Big clock */}
        <Mono style={{ display: 'block', marginBottom: 6 }}>{t.elapsed}</Mono>
        <div style={{
          fontFamily: '"Inter", system-ui, sans-serif',
          fontSize: 56, fontWeight: 500, color: PAL.bone,
          letterSpacing: '-0.02em', lineHeight: 1, marginBottom: 22,
          fontVariantNumeric: 'tabular-nums'
        }}>{clock}</div>

        {/* Deposit progress */}
        <div style={{
          background: PAL.ink2, border: `1px solid ${PAL.line}`,
          borderRadius: 22, padding: '16px 18px 18px', marginBottom: 14
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 12 }}>
            <div>
              <Mono style={{ display: 'block', marginBottom: 4 }}>{t.depositRemaining}</Mono>
              <span style={{
                fontFamily: '"Inter", system-ui', fontSize: 28, fontWeight: 600,
                color: accent, letterSpacing: '-0.025em'
              }}>{fmt(depositLeft)}</span>
            </div>
            <div style={{ textAlign: 'right' }}>
              <Mono style={{ display: 'block', marginBottom: 4 }}>{t.costSoFar}</Mono>
              <span style={{
                fontFamily: '"Inter", system-ui', fontSize: 18, fontWeight: 500,
                color: PAL.bone, letterSpacing: '-0.015em'
              }}>{fmt(cappedCost)}</span>
            </div>
          </div>

          {/* Progress bar */}
          <div style={{
            position: 'relative', height: 6, borderRadius: 99,
            background: 'rgba(17,17,17,0.08)', overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute', left: 0, top: 0, bottom: 0,
              width: `${pct}%`,
              background: accent, borderRadius: 99,
              boxShadow: `0 0 12px ${accent}`,
              transition: 'width 600ms ease'
            }} />
          </div>
          <div style={{
            display: 'flex', justifyContent: 'space-between',
            marginTop: 8
          }}>
            <Mono style={{ fontSize: 9 }}>{lang !== 'en' ? '0,00 €' : '€0.00'}</Mono>
            <Mono style={{ fontSize: 9 }}>{fmt(BAR_MAX)}</Mono>
          </div>
        </div>

        {rental && rental.paymentProblem && (
          <div style={{
            marginBottom: 16, padding: '12px 14px', borderRadius: 14,
            background: 'rgba(209,67,67,0.08)', border: '1px solid rgba(209,67,67,0.4)',
            color: '#C0392B', fontSize: 13, lineHeight: 1.4
          }}>
            {L3(lang,
              'O último pagamento por hora foi recusado pelo banco. Devolve a powerbank ou verifica o teu cartão.',
              'El último cobro por hora fue rechazado por el banco. Devuelve la powerbank o revisa tu tarjeta.',
              'The last hourly payment was declined by your bank. Return the powerbank or check your card.')}
          </div>
        )}

        {/* How to return */}
        <Mono style={{ display: 'block', marginBottom: 10 }}>{t.howToReturnTitle}</Mono>
        <div style={{ marginBottom: 18 }}>
          <ReturnStep n={1} accent={accent} body={t.howToReturn1} />
          <ReturnStep n={2} accent={accent} body={t.howToReturn2} />
          <ReturnStep n={3} accent={accent} body={t.howToReturn3} />
        </div>

        {/* Partner surprise (compact) */}
        <a href="https://rebuildops.com" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 12,
          padding: '12px 14px', borderRadius: 16, background: PAL.ink2, textDecoration: 'none', color: PAL.bone, marginBottom: 12 }}>
          <span style={{ fontSize: 18 }}>✦</span>
          <span style={{ flex: 1, fontSize: 12.5, lineHeight: 1.4, color: PAL.bone2 }}>
            {L3(lang, '15% de desconto na rebuildops.com com o código ', '15% de descuento en rebuildops.com con el código ', '15% off at rebuildops.com with code ')}
            <strong style={{ color: PAL.bone, letterSpacing: '0.04em' }}>GOATSPACES15</strong>
          </span>
        </a>
        <a href="mailto:goatenergypartners@gmail.com" style={{ ...smallActionBtn, textDecoration: 'none' }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" fill="none" />
            <path d="M9 9 a3 3 0 116 0 c0 1.5-1.5 2-3 3 M12 17 v0.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <span>{t.needHelp}</span>
        </a>
      </div>

      {demoMode && (
      <div style={{ padding: '10px 22px 30px', flexShrink: 0 }}>
          <CTAButton accent={accent} onClick={onReturn} label={t.simulateReturn} sub={null} />
      </div>)}
    </div>);

}
const smallActionBtn = {
  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
  padding: '12px 10px', borderRadius: 12,
  background: 'rgba(17,17,17,0.04)',
  border: `1px solid ${PAL.line2}`,
  color: PAL.bone2, cursor: 'pointer',
  fontFamily: '"Inter", system-ui',
  fontSize: 12, fontWeight: 500, letterSpacing: '-0.005em',
  whiteSpace: 'nowrap'
};

function ReturnStep({ n, accent, body }) {
  return (
    <div style={{ display: 'flex', gap: 12, padding: '8px 0', alignItems: 'flex-start' }}>
      <div style={{
        flexShrink: 0, width: 22, height: 22, borderRadius: 99,
        background: accent, color: PAL.ink,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: '"Inter", system-ui, sans-serif',
        fontSize: 11, fontWeight: 700, marginTop: 1
      }}>{n}</div>
      <span style={{
        fontFamily: '"Inter", system-ui', fontSize: 13, fontWeight: 400,
        color: PAL.bone, lineHeight: 1.45, letterSpacing: '-0.005em'
      }}>{body}</span>
    </div>);

}

// ── Screen 6: returned + invoice ────────────────────────────
function ScreenFinal({ accent, t, lang, sessionStartMs, sessionEndMs, restart, rental }) {
  const RATE_PER_HOUR = 2.00;
  const DEPOSIT = rental && rental.depositCents ? rental.depositCents / 100 : DEPOSIT_EUR;
  const elapsedMs = Math.max(0, (sessionEndMs || Date.now()) - sessionStartMs);
  const totalSec = Math.floor(elapsedMs / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor(totalSec % 3600 / 60);

  // Same billing rule as the live screen: any time started counts as a full
  // hour, then +2.00 € per additional hour crossed.
  // Use what the Worker really charged / refunded; fall back to the same rule.
  const ended = rental && rental.state === 'ended';
  const totalCost = ended && rental.priceCents != null ? rental.priceCents / 100 : priceFor(totalSec);
  // From hour 3 the card is charged 2 € per hour on top of the 5 € deposit;
  // what was taken too much is refunded. So: deposit + extra − refund = total.
  const extraCharged = ended
    ? Math.max(0, totalCost + (rental.refundCents || 0) / 100 - DEPOSIT)
    : Math.max(0, totalCost - DEPOSIT);
  const refund = ended ? (rental.refundCents || 0) / 100 : Math.max(0, DEPOSIT + extraCharged - totalCost);

  const fmt = (n) => lang !== 'en' ?
  n.toFixed(2).replace('.', ',') + ' €' :
  '€' + n.toFixed(2);

  const timeStr = lang === 'pt' ?
  `${h}h ${pad2(m)}m` :
  `${h}h ${pad2(m)}m`;

  function pad2(n) {return String(n).padStart(2, '0');}

  const [rating, setRating] = React.useState(0);
  const [hoverRating, setHoverRating] = React.useState(0);

  return (
    <div style={{
      height: '100%', display: 'flex', flexDirection: 'column',
      color: PAL.bone, fontFamily: '"Inter", system-ui'
    }}>
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 24px 16px' }}>
        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18
        }}>
          <div style={{
            width: 48, height: 48, borderRadius: 99,
            background: accent, color: PAL.ink,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 10px 24px ${accent}40`,
            animation: 'pop 380ms cubic-bezier(.2,.9,.3,1.2)'
          }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M5 12 l5 5 l9-11" stroke={PAL.ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <Display size={22} weight={500} style={{ display: 'block', letterSpacing: '-0.02em' }}>
              {t.finalTitle}
            </Display>
            <Mono style={{ marginTop: 2 }}>{t.finalSubtitle}</Mono>
          </div>
        </div>

        {/* Receipt */}
        <div style={{
          background: PAL.ink2, border: `1px solid ${PAL.line}`,
          borderRadius: 22, padding: '16px 18px 18px', marginBottom: 14
        }}>
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
            paddingBottom: 12, borderBottom: `1px solid ${PAL.line}`, marginBottom: 12
          }}>
            <Mono>{t.receiptHeader}</Mono>
          </div>
          <ReceiptRow k={t.totalTime} v={timeStr} />
          <ReceiptRow k={t.ratePerHour} v={PROMO ? (lang !== 'en' ? '2,00 € / aluguer' : '€2.00 / rental') : (lang !== 'en' ? '1,00 € / 30 min' : '€1.00 / 30 min')} />
          <ReceiptRow k={t.totalCost} v={fmt(totalCost)} />
          <div style={{ height: 1, background: PAL.line, margin: '12px 0' }} />
          <ReceiptRow k={t.depositPaid} v={fmt(DEPOSIT)} muted />
          {extraCharged > 0 && (
            <ReceiptRow k={L3(lang, 'Cobrado à parte (acima da reserva)', 'Cobrado aparte (más de la reserva)', 'Charged separately (above the hold)')} v={fmt(extraCharged)} muted />
          )}
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
            marginTop: 8
          }}>
            <Mono style={{ color: PAL.bone, fontSize: 11 }}>{t.refunded}</Mono>
            <span style={{
              fontFamily: '"Inter", system-ui', fontSize: 22, fontWeight: 600,
              color: accent, letterSpacing: '-0.02em'
            }}>{fmt(refund)}</span>
          </div>
          <Mono style={{
            display: 'block', marginTop: 10, color: PAL.bone3,
            textTransform: 'none', letterSpacing: '0.01em', lineHeight: 1.4, fontSize: 9.5
          }}>{t.refundedHint}</Mono>
        </div>

        {/* Rating */}
        <div style={{
          padding: '14px 16px', borderRadius: 18,
          background: 'rgba(17,17,17,0.04)',
          border: `1px solid ${PAL.line}`,
          marginBottom: 12
        }}>
          <Mono style={{ display: 'block', marginBottom: 10 }}>{t.rateService}</Mono>
          <div style={{ display: 'flex', gap: 6 }}>
            {[1, 2, 3, 4, 5].map((i) => {
              const filled = i <= (hoverRating || rating);
              return (
                <button key={i}
                onClick={() => setRating(i)}
                onMouseEnter={() => setHoverRating(i)}
                onMouseLeave={() => setHoverRating(0)}
                style={{
                  background: 'transparent', border: 0, padding: 4,
                  cursor: 'pointer', color: filled ? accent : PAL.bone3,
                  transition: 'all 160ms'
                }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'}>
                    <path d="M12 3 L14.5 9 L21 9.5 L16 14 L17.5 20.5 L12 17 L6.5 20.5 L8 14 L3 9.5 L9.5 9 Z"
                    stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                  </svg>
                </button>);

            })}
          </div>
        </div>

        {/* Email receipt */}
        <button style={{
          width: '100%', padding: '13px 16px', borderRadius: 14,
          background: 'rgba(17,17,17,0.04)',
          border: `1px solid ${PAL.line2}`,
          color: PAL.bone, cursor: 'pointer',
          fontFamily: '"Inter", system-ui',
          fontSize: 13.5, fontWeight: 500, letterSpacing: '-0.005em',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" />
            <path d="M3 7 L12 13 L21 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          {t.emailReceipt}
        </button>
        <div style={{ marginTop: 12, textAlign: 'center', fontFamily: '"Inter", system-ui', fontSize: 12.5, lineHeight: 1.45, color: PAL.bone2, textWrap: 'pretty' }}>
          {t.invoiceNote}{' '}
          <a href="mailto:goatenergypartners@gmail.com" style={{ color: accent, textDecoration: 'none', fontWeight: 500 }}>goatenergypartners@gmail.com</a>
        </div>
      </div>

      <div style={{ padding: '10px 22px 30px', flexShrink: 0 }}>
        <CTAButton
          accent={accent}
          onClick={restart}
          label={t.finalDone}
          sub={null} />
        
      </div>
    </div>);

}

function ReceiptRow({ k, v, muted }) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
      padding: '4px 0'
    }}>
      <Mono style={{ color: muted ? PAL.bone3 : PAL.bone2 }}>{k}</Mono>
      <span style={{
        fontFamily: '"Inter", system-ui',
        fontSize: 13.5, fontWeight: 500,
        color: muted ? PAL.bone3 : PAL.bone,
        letterSpacing: '-0.005em'
      }}>{v}</span>
    </div>);

}

// ── helpers ─────────────────────────────────────────────────
function Screen({ children }) {
  return <div style={{
    height: '100%', display: 'flex', flexDirection: 'column',
    color: PAL.bone, fontFamily: '"Inter", system-ui'
  }}>{children}</div>;
}

function Footer({ children }) {
  return (
    <>
      <div style={{ flex: 1, minHeight: 12 }} />
      <div style={{ padding: '8px 22px 36px' }}>{children}</div>
    </>);

}

function Stat({ label, value, hint }) {
  return (
    <div style={{
      background: PAL.ink2, border: `1px solid ${PAL.line}`,
      borderRadius: 18, padding: '14px 16px',
      display: 'flex', flexDirection: 'column', gap: hint ? 10 : 0
    }}>
      <div>
        <Mono style={{ display: 'block', marginBottom: 4 }}>{label}</Mono>
        <span style={{
          fontFamily: '"Inter", system-ui', fontSize: 20, fontWeight: 500,
          color: PAL.bone, letterSpacing: '-0.025em'
        }}>{value}</span>
      </div>
      {hint &&
      <div style={{
        paddingTop: 10,
        borderTop: `1px solid ${PAL.line}`,
        fontFamily: '"Inter", system-ui',
        fontSize: 11.5, fontWeight: 400,
        color: PAL.bone2, lineHeight: 1.45,
        letterSpacing: '-0.005em'
      }}>
        {hint}
      </div>
      }
    </div>);

}

function MiniStat({ label, value }) {
  return (
    <div style={{
      background: 'rgba(17,17,17,0.04)', border: `1px solid ${PAL.line}`,
      borderRadius: 14, padding: '10px 14px'
    }}>
      <Mono style={{ display: 'block', marginBottom: 2, fontSize: 9 }}>{label}</Mono>
      <span style={{
        fontFamily: '"Inter", system-ui', fontSize: 14, fontWeight: 500,
        color: PAL.bone, letterSpacing: '-0.01em'
      }}>{value}</span>
    </div>);

}

function PlanCard({ active, onClick, accent, label, desc, price, unit, badge }) {
  return (
    <button onClick={onClick} style={{
      position: 'relative', textAlign: 'left',
      padding: '14px 14px 14px',
      borderRadius: 18, cursor: 'pointer',
      background: active ? 'rgba(43,154,72,0.08)' : 'rgba(17,17,17,0.03)',
      border: `1.5px solid ${active ? accent : PAL.line2}`,
      color: PAL.bone, transition: 'all 180ms ease',
      display: 'flex', flexDirection: 'column', gap: 8,
      fontFamily: '"Inter", system-ui',
      boxShadow: active ? `0 8px 26px ${accent}22` : 'none'
    }}>
      {/* selection indicator */}
      <div style={{
        position: 'absolute', top: 12, right: 12,
        width: 18, height: 18, borderRadius: 99,
        background: active ? accent : 'transparent',
        border: `1.5px solid ${active ? accent : PAL.line2}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'all 180ms'
      }}>
        {active &&
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
            <path d="M5 12 l5 5 l9-11" stroke={PAL.ink} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        }
      </div>

      {badge &&
      <div style={{
        position: 'absolute', top: -8, left: 12,
        padding: '3px 7px', borderRadius: 99,
        background: accent, color: PAL.ink,
        fontFamily: '"Inter", system-ui, sans-serif',
        fontSize: 8.5, fontWeight: 700, letterSpacing: '0.08em',
        textTransform: 'uppercase'
      }}>{badge}</div>
      }

      <div>
        <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: '-0.01em', color: PAL.bone, paddingRight: 24 }}>
          {label}
        </div>
        <Mono style={{ fontSize: 9, marginTop: 1, color: PAL.bone3 }}>{desc}</Mono>
      </div>

      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4 }}>
        <span style={{
          fontSize: 30, fontWeight: 500, letterSpacing: '-0.035em',
          lineHeight: 1, color: active ? PAL.bone : PAL.bone
        }}>{price}</span>
        <span style={{
          fontSize: 14, fontWeight: 400, color: PAL.bone2,
          letterSpacing: '-0.02em', paddingBottom: 2
        }}>€</span>
      </div>

      <Mono style={{ fontSize: 9, color: PAL.bone3 }}>{unit}</Mono>
    </button>);

}

// ── Brand website (goatcharge.com without a QR code) ─────────────
// Layout language: white page, big Inter 600 headings, strong filled buttons,
// alternating black sections, rounded cards, numbered steps with a rule.

const BH_CSS = `
    .bh{min-height:100vh;background:#fff;color:#111;font-family:"Montserrat","Inter",system-ui,sans-serif}
    .bh *,.bh *:before,.bh *:after{box-sizing:border-box}
    .bh-stats.s4{grid-template-columns:repeat(4,1fr)}
    .bh-fr .bh-stats.s4,.bh-w>.bh-stats.s4:first-child{margin:0}
    .bh a{color:inherit;text-decoration:none}
    .bh-w{max-width:1180px;margin:0 auto;padding:0 28px}
    .bh-nav{position:sticky;top:0;z-index:20;background:rgba(255,255,255,.92);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid rgba(17,17,17,.07)}
    .bh-nav .bh-w{display:flex;align-items:center;justify-content:space-between;gap:16px;height:68px}
    .bh-links{display:flex;gap:26px;font-size:15px;font-weight:500}
    .bh-links a:hover{color:#2B9A48}
    .bh-right{display:flex;align-items:center;gap:10px}
    .bh-b{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:48px;padding:0 20px;border-radius:10px;font-size:16px;font-weight:500;white-space:nowrap;transition:transform .15s,background .15s}
    .bh-b:hover{transform:translateY(-1px)}
    .bh-g{background:#2B9A48;color:#fff!important}.bh-g:hover{background:#238340}
    .bh-o{border:1.5px solid #111;color:#111}
    .bh-k{background:#111;color:#fff!important;height:40px;padding:0 16px;font-size:14px}
    .bh-frb{background:#2B9A48;color:#fff!important;height:40px;padding:0 16px;font-size:14px}
    .bh-frb:hover{background:#238a3e}
    @media (max-width:480px){.bh-frb{height:36px;padding:0 13px;font-size:13px}.bh-nav .gl-spaces,.bh-nav .gl-bar{display:none}.bh-nav .bh-w{gap:10px}.bh-right{gap:8px!important}}
    .bh-ow{border:1.5px solid rgba(255,255,255,.35);color:#fff!important}
    .bh-hero{text-align:center;padding-top:84px;padding-bottom:30px}
    .bh-h1{font-size:clamp(40px,6.2vw,76px);font-weight:600;letter-spacing:-.03em;line-height:1.04;margin:0 auto;max-width:900px}
    .bh-lead{font-size:clamp(16px,1.5vw,19px);color:rgba(17,17,17,.6);line-height:1.55;max-width:600px;margin:22px auto 0}
    .bh-ctas{display:flex;justify-content:center;flex-wrap:wrap;gap:12px;margin-top:30px}
    .bh-mq{overflow:hidden;padding:34px 0 28px;-webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}
    .bh-mq-t{display:flex;gap:56px;width:max-content;animation:bhMq 28s linear infinite;font-size:22px;font-weight:600;letter-spacing:-.02em;color:rgba(17,17,17,.32)}
    @keyframes bhMq{to{transform:translateX(-50%)}}
    .bh-vis{position:relative;border-radius:22px;overflow:hidden;background:radial-gradient(120% 90% at 70% 10%,#dff3e4 0%,#bfe3c9 40%,#8fcb9f 100%);padding:60px 20px 120px}
    .bh-stats{position:relative;margin:-84px 24px 0;z-index:1;background:#fff;border-radius:16px;box-shadow:0 20px 50px rgba(0,0,0,.10);display:grid;grid-template-columns:repeat(5,1fr);padding:26px 30px;gap:18px}
    .bh-st-k{font-size:11.5px;font-weight:600;letter-spacing:.09em;text-transform:uppercase;color:rgba(17,17,17,.5)}
    .bh-st-v{font-size:clamp(26px,3vw,40px);font-weight:600;letter-spacing:-.03em;margin:8px 0 4px}
    .bh-st-d{font-size:13.5px;color:rgba(17,17,17,.55)}
    .bh-dark{background:#0d0d0d;color:#fff}
    .bh-sec{padding:96px 0}
    .bh-eye{font-size:14px;font-weight:500;margin-bottom:12px}
    .bh-dark .bh-eye{color:rgba(255,255,255,.6)}
    .bh-h2{font-size:clamp(30px,3.8vw,48px);font-weight:600;letter-spacing:-.025em;line-height:1.1;margin:0}
    .bh-p{font-size:16px;color:rgba(17,17,17,.6);line-height:1.6;margin:16px 0 0}
    .bh-dark .bh-p{color:rgba(255,255,255,.62)}
    .bh-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:34px}
    .bh-card{position:relative;border-radius:18px;min-height:280px;padding:26px;display:flex;flex-direction:column;justify-content:flex-end;overflow:hidden;color:#fff!important;transition:transform .2s}
    .bh-card:hover{transform:translateY(-3px)}
    .bh-card .ic{position:absolute;top:24px;right:24px;opacity:.9}
    .bh-card .t{font-size:clamp(22px,2.2vw,28px);font-weight:600;letter-spacing:-.025em;line-height:1.15}
    .bh-card .l{font-size:14px;color:#7CE38F;margin-top:10px;font-weight:500}
    .bh-split{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center}
    .bh-feat3{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;margin-top:64px}
    .bh-feat3>div{border-top:1px solid rgba(17,17,17,.14);padding-top:22px}
    .bh-ft{font-size:18px;font-weight:600;letter-spacing:-.015em}
    .bh-fd{font-size:15px;color:rgba(17,17,17,.58);line-height:1.55;margin-top:8px}
    .bh-bento{display:grid;grid-template-columns:1.1fr 1fr 1fr;gap:12px;margin-top:40px}
    .bh-bento .big{grid-row:span 3;border-radius:18px;background:radial-gradient(100% 80% at 50% 0%,#253229 0%,#0d0d0d 75%);display:flex;align-items:center;justify-content:center;padding:30px;min-height:420px}
    .bh-tile{background:#F3F3F3;border-radius:16px;padding:20px;min-height:120px;display:flex;flex-direction:column;justify-content:space-between;font-size:16px;font-weight:500}
    .bh-tile.k{background:#111;color:#fff!important;flex-direction:row;align-items:flex-end}
    .bh-steps{display:grid;grid-template-columns:repeat(4,1fr);gap:28px;margin-top:44px}
    .bh-sn{display:flex;align-items:center;gap:12px}
    .bh-sn b{width:30px;height:30px;border-radius:99px;border:1.5px solid #111;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:600;flex-shrink:0}
    .bh-sn i{flex:1;height:1px;background:rgba(17,17,17,.15)}
    .bh-grid6{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:40px}
    .bh-grid6 .bh-card{min-height:230px}
    .bh-goal-top{display:flex;justify-content:space-between;align-items:flex-end;gap:30px;flex-wrap:wrap}.bh-goal-top>div:first-child{flex:1 1 0;min-width:280px}
    .bh-goal-n{font-size:clamp(84px,13vw,180px);font-weight:800;letter-spacing:-.05em;line-height:.85;color:#fff}
    .bh-goal-n span{color:#2B9A48}
    .bh-goal-steps{list-style:none;padding:0;margin:48px 0 0;display:grid;grid-template-columns:repeat(3,1fr);gap:24px;position:relative}
    .bh-goal-steps li{position:relative;padding-top:30px}
    .bh-goal-steps li i{position:absolute;top:0;left:0;right:-24px;height:4px;border-radius:4px;background:#2a2a2a}
    .bh-goal-steps li:last-child i{right:0}
    .bh-goal-steps li i::before{content:"";position:absolute;left:0;top:-6px;width:16px;height:16px;border-radius:50%;background:#2a2a2a;border:3px solid #0d0d0d}
    .bh-goal-steps li.on i{background:linear-gradient(90deg,#2B9A48 55%,#2a2a2a)}
    .bh-goal-steps li.on i::before,.bh-goal-steps li:last-child i::before{background:#2B9A48}
    .bh-goal-steps .k{font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#5fd07f}
    .bh-goal-steps .t{font-size:20px;font-weight:700;margin-top:8px}
    .bh-goal-steps .d{font-size:15px;line-height:1.55;opacity:.7;margin-top:6px}
    @media (max-width:820px){.bh-goal-steps{grid-template-columns:1fr;gap:0}.bh-goal-steps li{padding:0 0 26px 30px}.bh-goal-steps li i{top:6px;bottom:-6px;left:6px;right:auto;width:4px;height:auto}.bh-goal-steps li:last-child i{bottom:auto;height:4px}.bh-goal-steps li i::before{left:-6px;top:-6px}.bh-goal-steps li.on i{background:linear-gradient(180deg,#2B9A48 55%,#2a2a2a)}}
    .bh-cert{display:grid;grid-template-columns:auto 1fr;gap:40px;align-items:center;border:1px solid #e6e6e6;background:#fff;color:#111;border-radius:24px;padding:36px 40px}
    .bh-cert.dk{background:#161616;border-color:#2a2a2a;color:#fff}
    .bh-seal{width:168px;height:168px;border-radius:50%;background:#2B9A48;padding:9px;box-shadow:0 10px 30px rgba(43,154,72,.28)}
    .bh-seal-r{width:100%;height:100%;box-sizing:border-box;padding:0 16px;border-radius:50%;border:2px dashed rgba(255,255,255,.7);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#fff;gap:4px}
    .bh-seal-r .a{font-size:16px;font-weight:800;letter-spacing:-.01em}
    .bh-seal-r .b{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.14em;background:#fff;color:#1f7a39;border-radius:999px;padding:3px 10px}
    .bh-seal-r .c{font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.08em;opacity:.9}
    .bh-cert-e{font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#2B9A48}
    .bh-cert.dk .bh-cert-e{color:#5fd07f}
    .bh-cert-h{font-size:clamp(24px,2.6vw,32px);font-weight:700;letter-spacing:-.02em;line-height:1.15;margin:8px 0 0}
    .bh-cert-p{font-size:16px;line-height:1.6;margin:12px 0 0;opacity:.8;max-width:620px}
    @media (max-width:700px){.bh-cert{grid-template-columns:1fr;gap:22px;padding:28px 22px;justify-items:start}.bh-seal{width:140px;height:140px}.bh-seal-r .a{font-size:14px}.bh-seal-r .b{font-size:11px}}
    .bh-start{padding:30px 0}
    .bh-start-in{display:grid;grid-template-columns:auto 1fr;gap:56px;align-items:center;background:#2B9A48;color:#fff;border-radius:28px;padding:56px 60px}
    .bh-start-n{font-size:clamp(64px,9vw,124px);font-weight:800;letter-spacing:-.04em;line-height:.95;white-space:nowrap}
    .bh-start-n small{display:block;font-size:18px;font-weight:600;letter-spacing:0;opacity:.85;margin-bottom:6px}
    .bh-start-e{font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;opacity:.85}
    .bh-start-h{font-size:clamp(28px,3.4vw,42px);font-weight:700;letter-spacing:-.02em;line-height:1.1;margin:10px 0 0}
    .bh-start-p{font-size:17px;line-height:1.55;margin:16px 0 0;opacity:.92;max-width:600px}
    .bh-start-l{list-style:none;padding:0;margin:20px 0 0;display:flex;flex-wrap:wrap;gap:8px}
    .bh-start-l li{background:rgba(255,255,255,.16);border-radius:999px;padding:7px 14px;font-size:14px;font-weight:500}
    .bh-start-b{background:#fff;color:#14532d!important;margin-top:26px;font-weight:600}.bh-start-b:hover{background:#eef7f0}
    @media (max-width:820px){.bh-start-in{grid-template-columns:1fr;gap:18px;padding:36px 24px;border-radius:22px}.bh-start-p{font-size:16px}}
    .bh-cta{text-align:center;padding:110px 0 90px}
    .bh-foot{display:grid;grid-template-columns:1.6fr repeat(3,1fr);gap:30px;padding:30px 0 50px;font-size:14px}
    .bh-foot h4{font-size:12px;letter-spacing:.09em;text-transform:uppercase;color:rgba(255,255,255,.45);font-weight:600;margin:0 0 14px}
    .bh-foot a{display:block;color:rgba(255,255,255,.82)!important;margin-bottom:10px}
    .bh-foot a:hover{color:#7CE38F!important}
    .bh-copy{border-top:1px solid rgba(255,255,255,.1);padding:22px 0 30px;font-size:13px;color:rgba(255,255,255,.45);display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px}
    @media (max-width:900px){
      .bh-links{display:none}
      .bh-stats{grid-template-columns:repeat(2,1fr);margin:-70px 12px 0;padding:22px}
      .bh-stats>div:last-child{grid-column:span 2}
      .bh-cards,.bh-grid6,.bh-feat3,.bh-split,.bh-bento{grid-template-columns:1fr}
      .bh-bento .big{grid-row:auto;min-height:320px}
      .bh-steps{grid-template-columns:1fr 1fr}
      .bh-foot{grid-template-columns:1fr 1fr}
      .bh-sec{padding:72px 0}
      .bh-w{padding-left:20px;padding-right:20px}
      .bh-hero{padding-top:52px;padding-bottom:16px}
      .bh-split-vis{display:none!important}
      .bh-vis{padding:36px 16px}
    }
    @media (max-width:900px){
      .bh-cards .bh-card{min-height:150px;padding:20px}
      .bh-grid6{grid-template-columns:1fr 1fr;gap:10px}
      .bh-grid6 .bh-card{min-height:150px;padding:16px}
      .bh-grid6 .bh-card .t{font-size:17px}
      .bh-card .ic{top:16px;right:16px}
      .bh-bento{grid-template-columns:1fr 1fr;gap:10px}
      .bh-bento .big{grid-column:span 2;min-height:260px}
      .bh-tile{min-height:96px;padding:16px;font-size:14.5px}
      .bh-vis svg{max-width:210px!important}
      .bh-feat3{margin-top:40px;gap:22px}
    }
    @media (max-width:480px){.bh-steps{grid-template-columns:1fr}.bh-k.hide-s{display:none}}
    @media (prefers-reduced-motion:reduce){.bh-mq-t{animation:none}}
    .bh-badge{display:inline-flex;align-items:center;gap:8px;padding:7px 14px;border-radius:99px;background:rgba(43,154,72,.09);color:#23803C;font-size:14px;font-weight:500;margin-bottom:22px}
    .bh-badge:before{content:"";width:7px;height:7px;border-radius:9px;background:#2B9A48}
    .bh-note{display:inline-block;margin-top:36px;padding:12px 18px;border-radius:12px;background:#F3F3F3;font-size:15px;font-weight:500}
    .bh-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:24px}
    .bh-chips span{padding:8px 14px;border-radius:99px;border:1px solid rgba(255,255,255,.18);font-size:14px;color:rgba(255,255,255,.85)}
    .bh-list{display:grid;gap:14px}
    .bh-list>div{display:flex;gap:14px;align-items:flex-start;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);border-radius:18px;padding:20px}
    .bh-dark .bh-fd{color:rgba(255,255,255,.6)}
    .bh-tick{width:30px;height:30px;border-radius:99px;background:rgba(124,227,143,.12);display:flex;align-items:center;justify-content:center;flex-shrink:0}
    .bh-soft{background:#F6F7F6}
    .bh-trust{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:40px;text-align:center}
    .bh-trust>div{display:flex;flex-direction:column;gap:6px}
    .bh-trust b{font-size:clamp(30px,3.4vw,44px);font-weight:600;letter-spacing:-.03em;color:#2B9A48}
    .bh-trust span{font-size:14.5px;color:rgba(17,17,17,.6)}
    .bh-eco{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;margin-top:34px}
    .bh-pill{display:inline-block;padding:5px 11px;border-radius:99px;background:#111;color:#fff;font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase}
    .bh-why{border:1px solid rgba(17,17,17,.1);border-radius:22px;overflow:hidden;margin-top:40px}
    .bh-why-g{display:grid;grid-template-columns:repeat(4,1fr);gap:28px;padding:30px}
    .bh-why-ic{width:40px;height:40px;border-radius:12px;background:#F3F3F3;display:flex;align-items:center;justify-content:center;margin-bottom:16px}
    .bh-deal{background:#F6F6F6;padding:24px 30px;display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap}
    .bh-deal ul{display:flex;gap:10px;flex-wrap:wrap;list-style:none;margin:12px 0 0;padding:0}
    .bh-deal li{background:#fff;border:1px solid rgba(17,17,17,.1);border-radius:99px;padding:8px 14px;font-size:14px;font-weight:500}
    .bh-plans{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:40px;text-align:left}
    .bh-quiz{max-width:640px;margin:36px auto 0;text-align:left}
    .bh-qcard{border:1px solid rgba(17,17,17,.12);border-radius:22px;padding:30px;background:#fff;animation:bhq .35s ease}
    @keyframes bhq{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
    .bh-qstep{font-size:13px;font-weight:600;color:#2B9A48;text-transform:uppercase;letter-spacing:.06em}
    .bh-qq{font-size:clamp(22px,2.6vw,28px);font-weight:700;letter-spacing:-.02em;margin:8px 0 20px}
    .bh-qopts{display:grid;gap:10px}
    .bh-qopts button{display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:left;width:100%;padding:16px 18px;border-radius:14px;border:1.5px solid rgba(17,17,17,.12);background:#fff;cursor:pointer;font:inherit;color:#111;transition:border-color .15s,background .15s}
    .bh-qopts button:hover{border-color:#2B9A48;background:#F3FAF5}
    .bh-qopts b{font-size:16px;font-weight:600}
    .bh-qopts span{font-size:14px;color:rgba(17,17,17,.6)}
    .bh-qback{background:none;border:0;padding:0;margin-top:16px;font:inherit;font-size:14px;color:rgba(17,17,17,.6);cursor:pointer}
    .bh-qback:hover{color:#111}
    .bh-qres{border:2px solid #2B9A48;box-shadow:0 18px 40px rgba(43,154,72,.12)}
    .bh-qprice{font-size:30px;font-weight:700;letter-spacing:-.03em}
    .bh-qprice small{display:block;margin-top:2px;font-size:14px;font-weight:500;color:rgba(17,17,17,.55);letter-spacing:0}
    .bh-qlist{list-style:none;margin:18px 0 0;padding:16px 0 0;border-top:1px solid rgba(17,17,17,.1)}
    .bh-qlist li{font-size:14.5px;color:rgba(17,17,17,.75);padding:6px 0;display:flex;gap:10px}
    .bh-qlist li:before{content:"✓";color:#2B9A48;font-weight:700}
    .bh-qfoot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px}
    .bh-qothers{display:grid;gap:8px;margin-top:14px}
    .bh-qothers a{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:14px 16px;border-radius:12px;background:#F5F5F5;font-size:14.5px}
    .bh-qothers span{color:rgba(17,17,17,.6)}
    .bh-plan{border:1px solid rgba(17,17,17,.12);border-radius:22px;padding:26px;display:flex;flex-direction:column}
    .bh-plan.hl{border:2px solid #2B9A48;box-shadow:0 18px 40px rgba(43,154,72,.12)}
    .bh-plan ul{list-style:none;margin:18px 0 0;padding:18px 0 0;border-top:1px solid rgba(17,17,17,.1)}
    .bh-plan li{font-size:14.5px;color:rgba(17,17,17,.7);padding:6px 0;display:flex;gap:10px}
    .bh-plan li:before{content:"—";color:rgba(17,17,17,.35)}
    .bh-faq{max-width:760px;margin:36px auto 0;text-align:left}
    .bh-faq details{border-top:1px solid rgba(17,17,17,.12);padding:18px 4px}
    .bh-faq details:last-child{border-bottom:1px solid rgba(17,17,17,.12)}
    .bh-faq summary{cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:16px;font-size:17px;font-weight:500}
    .bh-faq summary::-webkit-details-marker{display:none}
    .bh-faq summary:after{content:"+";font-size:22px;font-weight:300;color:rgba(17,17,17,.45);line-height:1}
    .bh-faq details[open] summary:after{content:"×"}
    .bh-faq p{font-size:15px;color:rgba(17,17,17,.62);line-height:1.6;margin:12px 0 0}
    .bh-dsteps .bh-sn b{border-color:rgba(255,255,255,.5)}
    .bh-dsteps .bh-sn i{background:rgba(255,255,255,.18)}
    .bh-dsteps .bh-fd{color:rgba(255,255,255,.62)}
    .bh-fr{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center}
    .bh-fr-vis{border-radius:22px;background:#0d0d0d;color:#fff;padding:36px;min-height:360px;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden}
    @media (max-width:900px){
      .bh-why-g{grid-template-columns:1fr 1fr;padding:22px}
      .bh-plans,.bh-fr,.bh-eco{grid-template-columns:1fr}
      .bh-trust{grid-template-columns:1fr;gap:22px;margin-top:30px}
      .bh-eco{gap:22px}
      .bh-fr-vis{min-height:240px}
      .bh-fr-art{display:none}
      .bh-stats.s4{grid-template-columns:1fr 1fr;margin:14px 0 0;box-shadow:none;border:1px solid rgba(17,17,17,.1)}
      .bh-fr-list{max-width:100%!important}
      .bh-stats.s4>div:last-child{grid-column:auto}
    }
    .bh-app{display:grid;grid-template-columns:1.05fr 1fr;gap:56px;align-items:center}
    .bh-phones{display:flex;gap:18px;justify-content:center;align-items:flex-start}
    .bh-phone{width:31%;max-width:230px;border-radius:30px;background:#0d0d0d;padding:7px;box-shadow:0 24px 50px -18px rgba(0,0,0,.35)}
    .bh-phone img{display:block;width:100%;height:auto;border-radius:24px;background:#E8F7EC}
    .bh-phone figcaption{color:rgba(255,255,255,.7);font-size:12px;text-align:center;padding:9px 0 3px}
    .bh-phones .bh-phone:nth-child(2){margin-top:34px}
    .bh-pays{display:flex;flex-wrap:wrap;gap:8px;margin-top:22px}
    .bh-pays span{border:1px solid rgba(17,17,17,.14);border-radius:99px;padding:8px 14px;font-size:14px;font-weight:600;background:#fff}
    .bh-app ul{list-style:none;padding:0;margin:24px 0 0;display:grid;gap:12px}
    .bh-app li{display:flex;gap:10px;align-items:flex-start;font-size:15.5px;line-height:1.45;color:rgba(17,17,17,.78)}
    .bh-app li svg{flex-shrink:0;margin-top:2px}
    @media (max-width:900px){
      .bh-app{grid-template-columns:1fr;gap:34px}
      .bh-phones{gap:10px}
      .bh-phone{border-radius:22px;padding:5px}
      .bh-phone img{border-radius:18px}
      .bh-phones .bh-phone:nth-child(2){margin-top:22px}
    }
    .bh-hero-art{position:relative;display:flex;justify-content:center;max-width:560px;margin:0 auto}
    .bh-vis:has(.bh-demo){padding-bottom:160px}
    @media (max-width:900px){.bh-vis:has(.bh-demo){padding-bottom:64px}}
    .bh-demo{position:relative;flex:0 0 auto}
    .bh-demo-scr{position:absolute;inset:0;border-radius:44px;background:#111;padding:10px;box-shadow:0 30px 60px rgba(0,0,0,.22),inset 0 0 0 1.5px #2b2b2b;overflow:hidden}
    .bh-demo-scr iframe{display:block;border:0;transform-origin:0 0;border-radius:36px;background:#fff}
    .bh-demo-scr::before{content:"";position:absolute;inset:10px;border-radius:34px;background:linear-gradient(#e7f3ea,#fff);z-index:0}
    .bh-demo-scr iframe{position:relative;z-index:1}
    .bh-finger{position:absolute;left:0;top:0;width:44px;height:44px;border-radius:50%;background:rgba(17,17,17,.22);border:2px solid rgba(255,255,255,.9);box-shadow:0 4px 14px rgba(0,0,0,.25);opacity:0;pointer-events:none;z-index:3;transition:transform .7s cubic-bezier(.4,.1,.2,1),opacity .3s}
    .bh-finger.tap{width:44px;background:rgba(17,17,17,.38);scale:.82}
    .bh-demo-cap{position:absolute;left:50%;bottom:-38px;transform:translateX(-50%);white-space:nowrap;font-size:13px;color:#3a3a3a;background:rgba(255,255,255,.85);padding:6px 12px;border-radius:99px;transition:opacity .4s}
    .bh-demo-cap.off{opacity:0}
    .bh-demo-col{display:flex;justify-content:center;padding-bottom:40px}
    .bh-hero-st{width:300px;flex:0 0 auto}
    .bh-hero-st svg{max-width:300px!important}
    .bh-hero-ph{width:170px!important;max-width:none!important;flex:0 0 auto;margin:0 0 -14px -40px!important;transform:rotate(4deg);position:relative;z-index:2}
    .bh-paths-sec{margin-top:64px}
    .bh-paths{display:grid;grid-template-columns:repeat(2,1fr);gap:14px;margin-top:34px}
    .bh-path{position:relative;display:flex;flex-direction:column;justify-content:flex-end;min-height:360px;border-radius:20px;overflow:hidden;padding:24px;color:#fff!important;transition:transform .2s}
    .bh-path:hover{transform:translateY(-3px)}
    .bh-path .t{font-size:24px;font-weight:600;letter-spacing:-.02em;line-height:1.15}
    .bh-path .d{font-size:14.5px;color:rgba(255,255,255,.75);line-height:1.5;margin-top:8px}
    .bh-path .l{display:inline-block;margin-top:14px;font-size:14px;font-weight:600;color:#7CE38F}
    .bh-path>div{position:relative;z-index:2}
    .bh-path.p1{background:radial-gradient(120% 90% at 60% 10%,#dff3e4 0%,#a9d9b6 55%,#5fae76 100%)}
    .bh-path.p1 img{position:absolute;top:16px;left:50%;transform:translateX(-50%);height:58%;width:auto;max-width:92%;object-fit:contain}
    .bh-path.ph img{position:absolute!important;inset:0;top:0!important;left:0!important;transform:none!important;width:100%!important;height:100%!important;max-width:none!important;object-fit:cover;border-radius:0!important;box-shadow:none!important;border:0!important}
    .bh-path.ph:after{background:linear-gradient(180deg,rgba(0,0,0,0) 35%,rgba(0,0,0,.85) 78%)}
    .bh-path.p1:after,.bh-path.p3:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(0,0,0,.88) 72%);z-index:1}
    .bh-path.p2{background:#1b1b1b;border:1px solid rgba(255,255,255,.1)}
    .bh-path.p2 .big{position:absolute;top:26px;left:24px;font-size:60px;font-weight:600;letter-spacing:-.03em;line-height:1;z-index:2}
    .bh-path.p2 .big small{display:block;font-size:14px;font-weight:500;letter-spacing:0;color:rgba(255,255,255,.6);margin-top:8px}
    .bh-path.p3{background:linear-gradient(160deg,#2a2a2a,#111)}
    .bh-path.p3 img{position:absolute;top:22px;left:50%;transform:translateX(-50%) rotate(-4deg);width:150px;height:56%;object-fit:cover;object-position:top;border-radius:18px;border:5px solid #000;box-shadow:0 20px 40px rgba(0,0,0,.5)}
    @media (max-width:900px){
      .bh-paths{grid-template-columns:1fr}
      .bh-path{min-height:400px}
      .bh-hero-st{width:200px}
      .bh-hero-st svg{max-width:200px!important}
      .bh-hero-ph{width:118px!important;margin-left:-30px!important}
    }
    .bh-sols{display:grid;grid-template-columns:repeat(3,1fr);gap:0 40px;margin-top:20px}
    .bh-sol-img{aspect-ratio:16/10;margin-bottom:14px;border-radius:16px;overflow:hidden}
    .bh-sol-img .bh-photo{height:100%}
    .bh-sol-img .bh-photo img{border-radius:16px}
    .bh-sol-img.none{display:flex;align-items:flex-end;padding:18px;background:linear-gradient(150deg,#1f4a2b 0%,#163420 45%,#0e1a12 100%)}
    .bh-sol-img.none span{font-size:24px;font-weight:700;letter-spacing:-.02em;color:rgba(255,255,255,.9)}
    .bh-sol{border-top:1px solid rgba(255,255,255,.14);padding:18px 0 22px}
    .bh-sol .t{font-size:17px;font-weight:600}
    .bh-sol .d{font-size:14.5px;color:rgba(255,255,255,.6);margin-top:4px;line-height:1.5}
    .bh-rows>div{border-top:1px solid rgba(255,255,255,.14);padding:18px 0}
    .bh-rows>div:last-child{border-bottom:1px solid rgba(255,255,255,.14)}
    .bh-st-card{border-radius:22px;background:#EEF5EF;padding:50px 20px}
    .bh-specs{margin:22px 0 0;border-top:1px solid rgba(17,17,17,.1)}
    .bh-specs>div{display:flex;justify-content:space-between;gap:16px;padding:12px 0;border-bottom:1px solid rgba(17,17,17,.1);font-size:15px}
    .bh-specs dt{color:rgba(17,17,17,.55)}
    .bh-specs dd{margin:0;font-weight:500;text-align:right}
    @media (max-width:900px){
      .bh-sols{grid-template-columns:1fr}
      .bh-st-card{padding:34px 16px}
    }
    .bh-o-dark{color:#fff!important;border-color:rgba(255,255,255,.35)!important;background:transparent!important}
    .bh-crumbs{display:flex;flex-wrap:wrap;gap:8px;font-size:13.5px;color:rgba(17,17,17,.5);margin-bottom:22px}
    .bh-crumbs a{text-decoration:underline;text-underline-offset:3px}
    .bh-h1s{font-size:clamp(34px,4.6vw,56px)!important;text-align:left;margin:0!important;max-width:860px}
    .bh-rows-l>div{border-top-color:rgba(17,17,17,.12)!important}
    .bh-rows-l>div:last-child{border-bottom-color:rgba(17,17,17,.12)!important}
    .bh-rows-3{display:grid;grid-template-columns:repeat(3,1fr);gap:0 36px}
    .bh-rows-3>div:last-child{border-bottom:0}
    .bh-ol{margin:20px 0 0;padding-left:22px;display:grid;gap:12px;font-size:16px;line-height:1.5;color:rgba(17,17,17,.75)}
    .bh-form{background:#fff;border:1px solid rgba(17,17,17,.1);border-radius:18px;padding:24px}
    .bh-form-ok{background:#F1F8F2;border-color:rgba(43,154,72,.25)}
    .bh-fseg{display:flex;gap:6px;background:#F3F3F3;border-radius:10px;padding:4px;margin-bottom:16px}
    .bh-fseg button{flex:1;border:0;background:transparent;border-radius:7px;padding:10px 8px;font:500 14px Inter,system-ui,sans-serif;color:rgba(17,17,17,.6);cursor:pointer}
    .bh-fseg button.on{background:#fff;color:#111;box-shadow:0 1px 3px rgba(0,0,0,.1)}
    .bh-fgrid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
    .bh-fgrid label{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:500;color:rgba(17,17,17,.7)}
    .bh-fgrid label.full{grid-column:1/-1}
    .bh-fgrid input,.bh-fgrid textarea{font:16px Inter,system-ui,sans-serif;color:#111;border:1px solid rgba(17,17,17,.18);border-radius:10px;padding:11px 12px;background:#fff;outline:none;resize:vertical}
    .bh-fgrid input:focus,.bh-fgrid textarea:focus{border-color:#111}
    .bh-hp{position:absolute!important;left:-9999px!important;width:1px;height:1px;opacity:0}
    .bh-ferr{margin-top:14px;padding:10px 12px;border-radius:10px;background:rgba(209,67,67,.08);color:#B83232;font-size:14px}
    .bh-others{display:flex;flex-wrap:wrap;gap:8px 14px;justify-content:center;align-items:center;margin-top:36px;font-size:14.5px}
    .bh-others span{color:rgba(17,17,17,.5)}
    .bh-others a{text-decoration:underline;text-underline-offset:3px}
    .bh-idx{display:grid;grid-template-columns:1fr 1fr;gap:0 40px}
    .bh-photo{position:relative}
    .bh-photo img{display:block;width:100%;height:100%;object-fit:cover;border-radius:22px}
    .bh-photo figcaption{position:absolute;right:10px;bottom:8px;font-size:11px;color:#fff;background:rgba(0,0,0,.45);padding:2px 8px;border-radius:99px}
    .bh-solhero{display:grid;grid-template-columns:1.1fr .9fr;gap:48px;align-items:center}
    .bh-solhero .bh-photo{aspect-ratio:4/3;max-height:420px}
    .bh-idx a.has-img .bh-idx-img{aspect-ratio:16/9;margin-bottom:14px}
    .bh-idx a.has-img .bh-idx-img img{border-radius:16px}
    @media (max-width:900px){.bh-solhero{grid-template-columns:1fr;gap:28px}.bh-solhero .bh-photo{max-height:300px}}
    .bh-idx a{position:relative;display:block;border-top:1px solid rgba(17,17,17,.12);padding:20px 40px 22px 0}
    .bh-idx a span{position:absolute;right:4px;top:22px;font-size:20px}
    .bh-idx a:hover .bh-ft{text-decoration:underline}
    a.bh-sol:hover .t{text-decoration:underline}
    @media (max-width:900px){
      .bh-rows-3,.bh-idx,.bh-fgrid{grid-template-columns:1fr}
      .bh-rows-3>div:last-child{border-bottom:1px solid rgba(17,17,17,.12)}
      .bh-form{padding:18px}
    }
    @media (max-width:480px){.bh-why-g{grid-template-columns:1fr}}`;

const bhIco = (d, s = 34, c = '#fff') => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{d}</svg>;
const BH_I = {
    shop: <><path d="M3 9l1.5-5h15L21 9" /><path d="M4 9v11h16V9" /><path d="M3 9h18" /><path d="M9 20v-6h6v6" /></>,
    bolt: <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />,
    hand: <><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></>,
    cup: <><path d="M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8z" /><path d="M17 10h2a2 2 0 0 1 0 4h-2" /><path d="M8 2v3M12 2v3" /></>,
    glass: <><path d="M6 3h12l-6 9-6-9z" /><path d="M12 12v8M8 21h8" /></>,
    gym: <><path d="M6 8v8M18 8v8M3 10v4M21 10v4M6 12h12" /></>,
    bed: <><path d="M3 18V7M21 18v-6a3 3 0 0 0-3-3H10v6" /><path d="M3 14h18" /><circle cx="6.5" cy="11" r="1.5" /></>,
    music: <><path d="M9 18V5l11-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="17" cy="16" r="3" /></>,
    pin: <><path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="9" r="2.5" /></>,
    check: <path d="M5 12l5 5L19 7" />,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
    case: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5h6v2" /></>,
    sliders: <><path d="M4 7h10M18 7h2M4 17h4M12 17h8" /><circle cx="16" cy="7" r="2" /><circle cx="10" cy="17" r="2" /></>,
    people: <><circle cx="9" cy="8" r="3" /><path d="M3 20a6 6 0 0 1 12 0" /><path d="M16 5a3 3 0 0 1 0 6M18 20a6 6 0 0 0-3-5" /></>,
  };

const BH_MAIL = 'mailto:goatenergypartners@gmail.com';
const BH_TEL = 'tel:+351916488599';
const BH_TEL_TXT = '+351 916 488 599';
const BH_APPLY = 'mailto:goatenergypartners@gmail.com?subject=' + encodeURIComponent('Franchising GOAT Charge');
function BhNav({ lang, setLang }) {
  const L = (pt, es, en) => L3(lang, pt, es, en);
  return (
    <nav className="bh-nav"><div className="bh-w">
      <a href="/" aria-label="GOAT Charge"><BrandLogo size={17} /></a>
      <div className="bh-links">
        <a href="/#alugar">{L('Alugar', 'Alquilar', 'Rent')}</a>
        <a href="/#espacos">{L('Para espaços', 'Para locales', 'For venues')}</a>
        <a href="/solucoes">{L('Soluções', 'Soluciones', 'Solutions')}</a>
        <a href="/parceiros">{L('Parceiros', 'Socios', 'Partners')}</a>
      </div>
      <div className="bh-right">
        <LangSwitcher lang={lang} setLang={setLang} />
        <a className="bh-b bh-frb" href="/franchising">Franchising</a>
        <a className="bh-b bh-k hide-s" href="/pedir-estacao">{L('Pedir estação', 'Pedir estación', 'Get a station')}</a>
      </div>
    </div></nav>);
}
function BhFooter({ lang, title, body, cta }) {
  const L = (pt, es, en) => L3(lang, pt, es, en);
  return (
    <footer className="bh-dark">
      <div className="bh-w bh-cta">
        <h2 className="bh-h2" style={{ fontSize: 'clamp(34px,4.6vw,56px)' }}>{title[0]}<br />{title[1]}</h2>
        <p className="bh-p" style={{ maxWidth: 460, margin: '18px auto 0' }}>{body}</p>
        <div className="bh-ctas"><a className="bh-b bh-g" href={cta[0]}>{cta[1]} →</a><a className="bh-b bh-o bh-o-dark" href={BH_TEL}>{BH_TEL_TXT}</a></div>
        <div style={{ marginTop: 14, fontSize: 13.5, color: 'rgba(255,255,255,.55)' }}>{L('Vendas e parceiros', 'Ventas y socios', 'Sales and partners')}</div>
      </div>
      <div className="bh-w">
        <div className="bh-foot">
          <div>
            <BrandLogo size={15} color="#fff" still />
            <div style={{ color: 'rgba(255,255,255,.55)', marginTop: 16, lineHeight: 1.7 }}>{L('Aluga, carrega e continua ligado.', 'Alquila, carga y sigue conectado.', 'Rent, recharge & stay connected.')}<br />{L('Fundada em Portugal em 2024.', 'Fundada en Portugal en 2024.', 'Founded in Portugal in 2024.')}<br />Apartado 003517, EC Bonfim<br />4300-999 Porto</div>
          </div>
          <div><h4>GOAT Charge</h4><a href="/#alugar">{L('Alugar', 'Alquilar', 'Rent')}</a><a href="/#espacos">{L('Para espaços', 'Para locales', 'For venues')}</a><a href="/solucoes">{L('Soluções', 'Soluciones', 'Solutions')}</a><a href="/powerbank-sharing">Powerbank sharing</a><a href="/pedir-estacao">{L('Pedir estação', 'Pedir estación', 'Get a station')}</a></div>
          <div><h4>{L('Parceiros', 'Socios', 'Partners')}</h4><a href="/franchising">Franchising</a><a href="/parceiros">{L('Modelos', 'Modelos', 'Models')}</a><a href={BH_APPLY}>{L('Candidatar', 'Solicitar', 'Apply')}</a></div>
          <div><h4>{L('Empresa', 'Empresa', 'Company')}</h4><a href={BH_MAIL}>{L('Apoio', 'Soporte', 'Support')}</a><a href="/legal#termos">{L('Termos', 'Términos', 'Terms')}</a><a href="/legal?p=privacidade#privacidade">{L('Privacidade', 'Privacidad', 'Privacy')}</a></div>
        </div>
        <div className="bh-copy"><span>goatenergypartners@gmail.com · <a href={BH_TEL} style={{ color: 'inherit' }}>{BH_TEL_TXT}</a> ({L('vendas e parceiros', 'ventas y socios', 'sales and partners')})</span><span>© {new Date().getFullYear()} GoatCharge. {L('Todos os direitos reservados.', 'Todos los derechos reservados.', 'All rights reserved.')}</span></div>
      </div>
    </footer>);
}

// Real app screens + accepted payments (home and franchise pages).
// Live phone demo for the website: the real rental app in ?demo=1 mode
// (no Worker, no Stripe, no station). A finger taps through the screens on
// its own until the visitor touches the phone; then it is theirs to use.
const DEMO_TAPS = [
  ['text', ['Como funciona', 'Cómo funciona', 'How it works'], 1600],
  ['label', ['Seguinte'], 1500],
  ['label', ['Seguinte'], 1500],
  ['label', ['Fechar'], 1000],
  ['text', ['Alugar agora', 'Alquilar ahora', 'Rent now'], 2600],
  ['text', ['Voltar', 'Volver', 'Back'], 1400],
];
function DemoPhone({ lang, width = 300 }) {
  const L = (pt, es, en) => L3(lang, pt, es, en);
  const frameRef = React.useRef(null);
  const fingerRef = React.useRef(null);
  const [load, setLoad] = React.useState(false);
  const [hint, setHint] = React.useState(true);
  const boxRef = React.useRef(null);
  const scale = (width - 20) / 390;
  // Only load the app when the phone is about to be seen (it is a full page).
  React.useEffect(() => {
    const el = boxRef.current; if (!el) return;
    if (!('IntersectionObserver' in window)) { setLoad(true); return; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setLoad(true); io.disconnect(); } }, { rootMargin: '300px' });
    io.observe(el); return () => io.disconnect();
  }, []);
  React.useEffect(() => {
    if (!load) return;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let stop = false, timer = null, i = 0;
    const frame = frameRef.current, finger = fingerRef.current;
    const wait = (ms) => new Promise((r) => { timer = setTimeout(r, ms); });
    const quit = () => { stop = true; clearTimeout(timer); if (finger) finger.style.opacity = 0; setHint(false); };
    const find = (doc, [how, keys]) => {
      if (how === 'label') return keys.map((k) => doc.querySelector('[aria-label="' + k + '"]')).find(Boolean);
      return [...doc.querySelectorAll('button')].find((b) => {
        const r = b.getBoundingClientRect(); if (!r.width || r.left < 0 || r.left > 390) return false;
        const tx = b.textContent.trim(); return keys.some((k) => tx.startsWith(k));
      });
    };
    const run = async () => {
      await wait(1800);
      while (!stop) {
        const doc = frame && frame.contentDocument;
        const step = DEMO_TAPS[i % DEMO_TAPS.length];
        const el = doc && find(doc, step);
        if (el) {
          const r = el.getBoundingClientRect();
          finger.style.opacity = 1;
          finger.style.transform = 'translate(' + (10 + (r.left + r.width / 2) * scale - 22) + 'px,' + (10 + (r.top + r.height / 2) * scale - 22) + 'px)';
          await wait(750); if (stop) break;
          finger.classList.add('tap'); await wait(180); if (stop) break;
          el.click(); finger.classList.remove('tap');
          await wait(step[2]);
        } else {
          await wait(800);
        }
        i++;
      }
    };
    const onLoad = () => {
      const w = frame.contentWindow;
      ['pointerdown', 'touchstart', 'wheel', 'keydown'].forEach((ev) => w.addEventListener(ev, quit, { passive: true }));
      if (!reduce) run(); else setHint(false);
    };
    frame.addEventListener('load', onLoad);
    return () => { stop = true; clearTimeout(timer); frame && frame.removeEventListener('load', onLoad); };
  }, [load]);
  const h = Math.round(844 * scale) + 20;
  return (
    <figure className="bh-demo" ref={boxRef} style={{ width, height: h, margin: 0 }}>
      <div className="bh-demo-scr">
        {load && <iframe ref={frameRef} src={'/?demo=1&lang=' + lang} title={L('Demonstração da app GOAT Charge', 'Demostración de la app GOAT Charge', 'GOAT Charge app demo')}
          style={{ width: 390, height: 844, transform: 'scale(' + scale + ')' }} />}
      </div>
      <span ref={fingerRef} className="bh-finger" aria-hidden="true" />
      <figcaption className={'bh-demo-cap' + (hint ? '' : ' off')}>{L('Demonstração: toca no ecrã para experimentar', 'Demostración: toca la pantalla para probar', 'Demo: tap the screen to try it')}</figcaption>
    </figure>);
}

function AppShowcase({ lang, tight }) {
  const L = (pt, es, en) => L3(lang, pt, es, en);
  const ico = bhIco, I = BH_I;
  return (
    <section className="bh-sec" style={tight ? { paddingTop: 0 } : undefined}><div className="bh-w">
        <div className="bh-app">
          <div>
            <h2 className="bh-h2">{L('O que o cliente vê no telemóvel', 'Lo que el cliente ve en el móvil', 'What customers see on their phone')}</h2>
            <p className="bh-p">{L('Não há app para instalar. O cliente lê o QR na estação, abre esta página, paga e a powerbank sai. O telemóvel ao lado é a app real em modo demonstração: experimenta.',
              'No hay app que instalar. El cliente escanea el QR de la estación, abre esta página, paga y sale la powerbank. El móvil de al lado es la app real en modo demostración: pruébala.',
              'There is no app to install. Customers scan the QR on the station, open this page, pay and the powerbank pops out. The phone here is the real app in demo mode: try it.')}</p>
            <div style={{ marginTop: 26, fontSize: 14, fontWeight: 600 }}>{L('Pagamentos aceites', 'Pagos aceptados', 'Accepted payments')}</div>
            <div className="bh-pays">{['Apple Pay', 'Google Pay', 'Visa', 'Mastercard', L('Cartões de débito e crédito', 'Tarjetas de débito y crédito', 'Debit and credit cards')].map((x) => <span key={x}>{x}</span>)}</div>
          </div>
          <div className="bh-demo-col"><DemoPhone lang={lang} /></div>
        </div>
      </div></section>);
}

// Dark card used on home + franchise pages: the price to start and what is included.
function FranchiseVis({ lang }) {
  const L = (pt, es, en) => L3(lang, pt, es, en);
  return (
    <div className="bh-fr-vis">
      <div>
        <span className="bh-pill" style={{ background: '#2B9A48' }}>Franchising</span>
        <div style={{ fontSize: 14, color: 'rgba(255,255,255,.6)', marginTop: 22 }}>{L('Começa a partir de', 'Empieza desde', 'Start from')}</div>
        <div style={{ fontSize: 'clamp(48px,6vw,72px)', fontWeight: 600, letterSpacing: '-.03em', lineHeight: 1 }}>{lang !== 'en' ? '800 €' : '€800'}</div>
        <div style={{ fontSize: 14, color: 'rgba(255,255,255,.6)', marginTop: 6 }}>{L('por estação', 'por estación', 'per station')}</div>
      </div>
      <div className="bh-fr-list" style={{ display: 'grid', gap: 8, marginTop: 28 }}>
        {[L('As máquinas são tuas', 'Las máquinas son tuyas', 'You own the machines'), L('Equipa de IT incluída', 'Equipo de IT incluido', 'IT team included'), L('Toda a Europa', 'Toda Europa', 'All of Europe')].map((x) => (
          <div key={x} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 500 }}>{bhIco(BH_I.check, 16, '#7CE38F')}{x}</div>))}
      </div>
    </div>);
}

// Franchise page: a short quiz instead of a table of plans. The answers pick
// the plan that fits; the other plans stay one click away.
function PlanQuiz({ lang, plans, onResult }) {
  const L = (pt, es, en) => L3(lang, pt, es, en);
  const [a, setA] = React.useState({});
  const [showAll, setShowAll] = React.useState(false);
  const Q = [
    { k: 'goal', q: L('O que procuras?', '¿Qué buscas?', 'What are you looking for?'), o: [
      ['venue', L('Uma estação no meu espaço', 'Una estación en mi local', 'A station at my venue'), L('Tenho um café, bar, loja ou hotel', 'Tengo una cafetería, bar, tienda u hotel', 'I run a café, bar, shop or hotel')],
      ['business', L('Um negócio de powerbanks', 'Un negocio de powerbanks', 'A powerbank business'), L('Quero ter estações em vários espaços', 'Quiero tener estaciones en varios locales', 'I want stations in several venues')]] },
    { k: 'brand', when: (x) => x.goal === 'business', q: L('Com que marca?', '¿Con qué marca?', 'Under which brand?'), o: [
      ['goat', L('GOAT Charge', 'GOAT Charge', 'GOAT Charge'), L('Uso uma marca que já existe', 'Uso una marca que ya existe', 'I use an existing brand')],
      ['own', L('A minha marca', 'Mi marca', 'My own brand'), L('Nome, logótipo e cores meus', 'Nombre, logo y colores míos', 'My name, logo and colours')],
      ['any', L('Ainda não sei', 'Aún no lo sé', 'Not sure yet'), L('Ajudem-me a decidir', 'Ayudadme a decidir', 'Help me decide')]] },
    { k: 'size', when: (x) => x.goal === 'business', q: L('Quantas estações no primeiro ano?', '¿Cuántas estaciones el primer año?', 'How many stations in the first year?'), o: [
      ['s', '1 – 5', L('Começar pequeno', 'Empezar pequeño', 'Start small')],
      ['m', '6 – 20', L('Uma rede na cidade', 'Una red en la ciudad', 'A network in town')],
      ['l', L('Mais de 20', 'Más de 20', 'More than 20'), L('Várias cidades ou um país', 'Varias ciudades o un país', 'Several cities or a country')]] },
  ];
  const open = Q.filter((x) => !x.when || x.when(a));
  const cur = open.find((x) => !a[x.k]);
  const done = !cur;
  const pick = !done ? null : a.goal === 'venue' ? 'venue'
    : (a.brand === 'own' || (a.brand === 'any' && a.size === 'l')) ? 'brand' : 'franchise';
  const why = {
    venue: L('Tens um espaço e queres uma estação: não investes nada. Nós pomos a estação, tratamos da manutenção e recebes uma parte de cada aluguer.', 'Tienes un local y quieres una estación: no inviertes nada. Ponemos la estación, nos ocupamos del mantenimiento y recibes una parte de cada alquiler.', 'You have a venue and want a station: you invest nothing. We place the station, handle maintenance and you get a share of every rental.'),
    franchise: L('Queres o teu negócio com uma marca que já funciona. Compras as estações, escolhes os espaços e ficas com a maior parte da receita.', 'Quieres tu negocio con una marca que ya funciona. Compras las estaciones, eliges los locales y te quedas con la mayor parte de los ingresos.', 'You want your business under a brand that already works. You buy the stations, choose the venues and keep most of the revenue.'),
    brand: L('Queres crescer com a tua própria marca. Usas a nossa plataforma, pagamentos e equipa de IT com o teu nome, logótipo e cores.', 'Quieres crecer con tu propia marca. Usas nuestra plataforma, pagos y equipo de IT con tu nombre, logo y colores.', 'You want to grow under your own brand. You use our platform, payments and IT team with your name, logo and colours.'),
  };
  React.useEffect(() => { if (onResult) onResult(done ? { pick, a } : null); }, [done, pick]);
  const step = open.indexOf(cur) + 1;
  const P = pick && plans[pick];
  return (
    <div className="bh-quiz">
      {!done && (
        <div className="bh-qcard" key={cur.k}>
          <div className="bh-qstep">{L('Pergunta', 'Pregunta', 'Question')} {step} / {a.goal === 'venue' ? 1 : (a.goal ? 3 : 3)}</div>
          <div className="bh-qq">{cur.q}</div>
          <div className="bh-qopts">
            {cur.o.map(([v, t, d]) => (
              <button key={v} type="button" onClick={() => setA({ ...a, [cur.k]: v })}><b>{t}</b><span>{d}</span></button>))}
          </div>
          {step > 1 && <button type="button" className="bh-qback" onClick={() => { const prev = open[step - 2].k; const n = { ...a }; delete n[prev]; setA(n); }}>← {L('Voltar', 'Volver', 'Back')}</button>}
        </div>)}
      {done && P && (
        <div className="bh-qcard bh-qres">
          <div className="bh-qstep">{L('O plano certo para ti', 'El plan adecuado para ti', 'The right plan for you')}</div>
          <div className="bh-qq" style={{ marginBottom: 4 }}>{P.name}</div>
          <div className="bh-qprice">{P.price} <small>{P.sub}</small></div>
          <p className="bh-p" style={{ marginTop: 14 }}>{why[pick]}</p>
          <ul className="bh-qlist">{P.items.map((x) => <li key={x}>{x}</li>)}</ul>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 24 }}>
            <a className="bh-b bh-g" href={P.href}>{P.btn} →</a>
            <a className="bh-b bh-o" href={BH_TEL}>{L('Ligar', 'Llamar', 'Call')} {BH_TEL_TXT}</a>
          </div>
          <div className="bh-qfoot">
            <button type="button" className="bh-qback" onClick={() => { setA({}); setShowAll(false); }}>↺ {L('Repetir o quiz', 'Repetir el test', 'Retake the quiz')}</button>
            <button type="button" className="bh-qback" onClick={() => setShowAll(!showAll)}>{showAll ? L('Esconder os outros modelos', 'Ocultar los otros modelos', 'Hide the other models') : L('Ver os outros modelos', 'Ver los otros modelos', 'See the other models')}</button>
          </div>
          {showAll && (
            <div className="bh-qothers">
              {Object.entries(plans).filter(([k]) => k !== pick).map(([k, o]) => (
                <a key={k} href={o.href}><b>{o.name}</b><span>{o.price} {o.sub}</span></a>))}
            </div>)}
        </div>)}
    </div>);
}

// /franchising: franchise landing page in the same style as the home page.
function FranchisePage({ lang, setLang }) {
  const L = (pt, es, en) => L3(lang, pt, es, en);
  React.useEffect(() => { document.title = L('Franchising de powerbanks · GOAT Charge', 'Franquicia de powerbanks · GOAT Charge', 'Powerbank franchise · GOAT Charge'); }, [lang]);
  const eur = (n) => lang !== 'en' ? n.toLocaleString('pt-PT') + ' €' : '€' + n.toLocaleString('en');
  const ico = bhIco, I = BH_I;
  const stats = [
    [L('Investimento', 'Inversión', 'Investment'), eur(800), L('por estação, para começar', 'por estación, para empezar', 'per station to start')],
    [L('Técnicos', 'Técnicos', 'Technicians'), '18', L('distritos do continente, todos com técnicos', 'distritos del continente, todos con técnicos', 'mainland districts, all covered')],
    [L('Tecnologia', 'Tecnología', 'Technology'), '120+', L('países com a nossa plataforma', 'países con nuestra plataforma', 'countries on our platform')],
    [L('Parceiros', 'Socios', 'Partners'), '500+', L('parceiros em todo o mundo', 'socios en todo el mundo', 'partners worldwide')],
  ];
  const why = [
    [I.globe, L('Plataforma', 'Plataforma', 'Platform'), L('Testada em mais de 120 países', 'Probada en más de 120 países', 'Proven in 120+ countries'), L('A tecnologia das nossas estações já funciona em mais de 120 países. Aluguer por QR sem app, pagamentos com Google Pay, Apple Pay e cartão, e painel de gestão.', 'La tecnología de nuestras estaciones ya funciona en más de 120 países. Alquiler por QR sin app, pagos con Google Pay, Apple Pay y tarjeta, y panel de gestión.', 'Our station technology already runs in 120+ countries. QR rental with no app, Google Pay, Apple Pay and card payments, and a management dashboard.')],
    [I.case, L('Propriedade', 'Propiedad', 'Ownership'), L('As máquinas são tuas', 'Las máquinas son tuyas', 'The machines are yours'), L('Investes nas estações, colocas onde quiseres e ficas com a maior percentagem da receita.', 'Inviertes en las estaciones, las colocas donde quieras y te quedas con el mayor porcentaje de los ingresos.', 'You invest in the stations, place them where you want and keep the larger share of revenue.')],
    [I.sliders, L('Simplicidade', 'Simplicidad', 'Simplicity'), L('Sem código, sem complicações', 'Sin código, sin complicaciones', 'No code, no hassle'), L('Software, atualizações e monitorização ficam com a nossa equipa de IT, sem custos.', 'Software, actualizaciones y monitorización corren a cargo de nuestro equipo de IT, sin coste.', 'Software, updates and monitoring are handled by our IT team at no cost.')],
    [I.people, L('Suporte', 'Soporte', 'Support'), L('Não estás sozinho', 'No estás solo', 'You are not alone'), L('Assistência 24h/7d, uma equipa portuguesa que fala contigo no próprio dia e técnicos parceiros em todos os distritos de Portugal continental.', 'Asistencia 24h/7d, un equipo que te responde el mismo día y técnicos asociados en todos los distritos de Portugal continental.', '24/7 support, a team that gets back to you the same day and partner technicians in every district of mainland Portugal.')],
  ];
  const provide = [
    L('Estações prontas a usar', 'Estaciones listas para usar', 'Ready-to-use stations'),
    L('Aluguer por QR, sem app', 'Alquiler por QR, sin app', 'QR rental, no app'),
    L('Painel de gestão', 'Panel de gestión', 'Management dashboard'),
    L('Pagamentos automáticos via Stripe', 'Pagos automáticos con Stripe', 'Automatic payments via Stripe'),
    L('Equipa de IT e monitorização', 'Equipo de IT y monitorización', 'IT team and monitoring'),
    L('Assistência 24h/7d', 'Asistencia 24h/7d', '24/7 support'),
    L('Técnicos parceiros em todos os distritos', 'Técnicos asociados en todos los distritos', 'Partner technicians in every district'),
  ];
  const steps = [
    [L('Candidata-te', 'Solicítalo', 'Apply'), L('Fala-nos de ti e da tua zona. Respondemos no próprio dia para perceber se há encaixe.', 'Cuéntanos de ti y de tu zona. Respondemos el mismo día.', 'Tell us about you and your area. We reply the same day.')],
    [L('Escolhe e encomenda', 'Elige y encarga', 'Choose and order'), L('Escolhe o modelo, Franchisado ou Marca própria, e encomenda as tuas primeiras estações.', 'Elige el modelo, Franquiciado o Marca propia, y encarga tus primeras estaciones.', 'Pick a model, Franchisee or Own brand, and order your first stations.')],
    [L('Lança', 'Lanza', 'Launch'), L('As estações chegam prontas, com o aluguer por QR, os pagamentos e o painel já ativos.', 'Las estaciones llegan listas, con alquiler por QR, pagos y panel ya activos.', 'Stations arrive ready, with QR rental, payments and dashboard already live.')],
    [L('Ganha', 'Gana', 'Earn'), L('Coloca estações em espaços, recebe em cada aluguer e faz crescer a rede ao teu ritmo.', 'Coloca estaciones en locales, cobra cada alquiler y haz crecer la red a tu ritmo.', 'Place stations in venues, earn on every rental and grow the network at your pace.')],
  ];
  const plans = {
    venue: { name: L('Parceiro de espaço', 'Socio de local', 'Venue partner'), price: L('Sem investimento', 'Sin inversión', 'No investment'), sub: '', btn: L('Pedir uma estação', 'Pedir una estación', 'Request a station'), href: '/pedir-estacao',
      items: [L('Recebes uma parte de cada aluguer', 'Recibes una parte de cada alquiler', 'A share of every rental'), L('Máquina, instalação e manutenção por nossa conta', 'Máquina, instalación y mantenimiento a nuestro cargo', 'Machine, installation and maintenance on us'), L('Assistência 24h/7d', 'Asistencia 24h/7d', '24/7 support')] },
    franchise: { name: L('Franchisado', 'Franquiciado', 'Franchisee'), price: L('A partir de 800 €', 'Desde 800 €', 'From €800'), sub: L('por estação', 'por estación', 'per station'), btn: L('Falar sobre franchising', 'Hablar de la franquicia', 'Talk about a franchise'), href: '#contacto',
      items: [L('Podes começar em nome individual, com o teu NIF', 'Puedes empezar a título individual, con tu NIF', 'Start as a sole trader, with your own tax number'), L('Total autonomia: escolhes os espaços e o ritmo', 'Total autonomía: eliges los locales y el ritmo', 'Full autonomy: you choose the venues and the pace'), L('As máquinas são tuas', 'Las máquinas son tuyas', 'You own the machines'), L('Maior percentagem da receita para ti', 'Mayor porcentaje de ingresos para ti', 'Larger share of revenue for you'), L('Equipa de IT incluída sem custos', 'Equipo de IT incluido sin coste', 'IT team included at no cost'), L('Assistência 24h/7d', 'Asistencia 24h/7d', '24/7 support')] },
    brand: { name: L('Marca própria', 'Marca propia', 'Own brand'), price: L('A partir de 1.700 €', 'Desde 1.700 €', 'From €1,700'), sub: L('+ máquinas, a partir de 800 € cada', '+ máquinas, desde 800 € cada una', '+ machines, from €800 each'), btn: L('Falar sobre marca própria', 'Hablar de marca propia', 'Talk about your own brand'), href: '#contacto',
      items: [L('O teu nome, logótipo, cores e domínio', 'Tu nombre, logo, colores y dominio', 'Your name, logo, colours and domain'), L('Plataforma, pagamentos e painel de gestão', 'Plataforma, pagos y panel de gestión', 'Platform, payments and dashboard'), L('Equipa de IT e assistência 24h/7d', 'Equipo de IT y asistencia 24h/7d', 'IT team and 24/7 support')] },
  };
  const [quiz, setQuiz] = React.useState(null);
  const quizNote = quiz && quiz.pick !== 'venue' ? [
    L('Resultado do quiz', 'Resultado del test', 'Quiz result') + ': ' + plans[quiz.pick].name,
    quiz.a.size ? L('Estações no 1.º ano', 'Estaciones el 1.er año', 'Stations in year 1') + ': ' + ({ s: '1-5', m: '6-20', l: '20+' })[quiz.a.size] : '',
  ].filter(Boolean).join(' · ') : '';
  const faq = [
    [L('Preciso de ter uma empresa para ser franchisado?', '¿Necesito tener una empresa para ser franquiciado?', 'Do I need a company to become a franchisee?'), L('Não. Qualquer pessoa pode começar com o pacote de 800 €, em nome individual e com o seu NIF: basta ter atividade aberta nas Finanças. Tens total autonomia para escolher os espaços, o número de estações e o ritmo a que cresces.', 'No. Cualquier persona puede empezar con el paquete de 800 €, a título individual y con su NIF: basta con tener la actividad dada de alta en Hacienda. Tienes total autonomía para elegir los locales, el número de estaciones y el ritmo al que creces.', 'No. Anyone can start with the €800 package as a sole trader with their own tax number: you just need to be registered as self-employed with the tax office. You have full autonomy over the venues, the number of stations and how fast you grow.')],
    [L('Há custos iniciais?', '¿Hay costes iniciales?', 'Are there upfront costs?'), L('Depende do modelo. Como parceiro de espaço não investes nada. Como franchisado começas a partir de 800 € por estação. Com marca própria, a partir de 1.700 €, mais as máquinas, a partir de 800 € cada.', 'Depende del modelo. Como socio de local no inviertes nada. Como franquiciado empiezas desde 800 € por estación. Con marca propia, desde 1.700 € más las máquinas, desde 800 € cada una.', 'It depends on the model. As a venue partner you invest nothing. As a franchisee you start from €800 per station. With your own brand, from €1,700 plus machines from €800 each.')],
    [L('Que tipos de parceria existem?', '¿Qué tipos de colaboración hay?', 'What partnership types are there?'), L('Três: Parceiro de espaço, Franchisado e Marca própria. Todos incluem pagamentos automáticos, equipa de IT e assistência 24h/7d. Responde ao quiz nesta página para veres qual encaixa em ti.', 'Tres: Socio de local, Franquiciado y Marca propia. Todos incluyen pagos automáticos, equipo de IT y asistencia 24h/7d.', 'Three: Venue partner, Franchisee and Own brand. All include automatic payments, IT team and 24/7 support.')],
    [L('Posso lançar a GOAT Charge na minha cidade ou país?', '¿Puedo lanzar GOAT Charge en mi ciudad o país?', 'Can I launch GOAT Charge in my city or country?'), L('Sim. A GOAT Charge está disponível para toda a Europa. Fala connosco e vemos a tua zona.', 'Sí. GOAT Charge está disponible en toda Europa. Habla con nosotros y vemos tu zona.', 'Yes. GOAT Charge is available across Europe. Talk to us and we will look at your area.')],
    [L('Preciso de saber de tecnologia?', '¿Necesito saber de tecnología?', 'Do I need tech skills?'), L('Não. O software, as atualizações, os pagamentos e a monitorização ficam com a nossa equipa. Tu focas-te em encontrar bons espaços.', 'No. El software, las actualizaciones, los pagos y la monitorización corren a cargo de nuestro equipo. Tú te centras en encontrar buenos locales.', 'No. Software, updates, payments and monitoring are handled by our team. You focus on finding good venues.')],
    [L('Quanto posso ganhar?', '¿Cuánto puedo ganar?', 'How much can I earn?'), L('Depende do número de estações e dos espaços onde as colocas. Fala connosco e fazemos as contas para a tua zona.', 'Depende del número de estaciones y de los locales. Habla con nosotros y hacemos los números para tu zona.', 'It depends on how many stations you have and where. Talk to us and we will run the numbers for your area.')],
  ];
  return (
    <div className="bh">
      <style>{BH_CSS}</style>
      <BhNav lang={lang} setLang={setLang} />

      <header className="bh-w" style={{ paddingTop: 64, paddingBottom: 40 }}>
        <div className="bh-split">
          <div>
            <div className="bh-eye">{L('Franchising com a GOAT Charge', 'Franquicia con GOAT Charge', 'Franchising with GOAT Charge')}</div>
            <h1 className="bh-h1" style={{ fontSize: 'clamp(38px,5vw,60px)', margin: 0, textAlign: 'left' }}>{L('Cria o teu próprio negócio de powerbanks', 'Crea tu propio negocio de powerbanks', 'Start your own powerbank business')}</h1>
            <p className="bh-p" style={{ fontSize: 17 }}>{L('Lança a GOAT Charge na tua cidade a partir de 800 € por estação, com uma tecnologia já presente em mais de 120 países e mais de 500 parceiros em todo o mundo. Tu colocas as estações e fazes crescer a rede. Nós tratamos de tudo o que é técnico.',
              'Lanza GOAT Charge en tu ciudad desde 800 € por estación, con una tecnología ya presente en más de 120 países y más de 500 socios en todo el mundo. Tú colocas las estaciones y haces crecer la red. Nosotros nos ocupamos de todo lo técnico.',
              'Launch GOAT Charge in your city from €800 per station, on technology already in 120+ countries with 500+ partners worldwide. You place the stations and grow the network. We handle everything technical.')}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 28 }}>
              <a className="bh-b bh-g" href={BH_APPLY}>{L('Candidata-te aqui', 'Solicítalo aquí', 'Apply here')} →</a>
              <a className="bh-b bh-o" href={BH_TEL}>{L('Ligar', 'Llamar', 'Call')} {BH_TEL_TXT}</a>
            </div>
          </div>
          <FranchiseVis lang={lang} />
        </div>
      </header>

      <section className="bh-w" style={{ paddingBottom: 30 }}>
        <div className="bh-stats s4">
          {stats.map(([k, v, d]) => <div key={k}><div className="bh-st-k">{k}</div><div className="bh-st-v">{v}</div><div className="bh-st-d">{d}</div></div>)}
        </div>
      </section>

      <StartBanner lang={lang} onFranchise />

      <NetworkGoal lang={lang} onFranchise />

      <AppShowcase lang={lang} />

      <section className="bh-sec" style={{ textAlign: 'center' }}><div className="bh-w">
        <span className="bh-pill" style={{ background: '#F3F3F3', color: '#111', textTransform: 'none', letterSpacing: 0, fontSize: 13, fontWeight: 500 }}>{L('Porquê a GOAT Charge', 'Por qué GOAT Charge', 'Why GOAT Charge')}</span>
        <h2 className="bh-h2" style={{ marginTop: 16 }}>{L('Porquê ser franchisado GOAT Charge', 'Por qué ser franquiciado GOAT Charge', 'Why become a GOAT Charge franchisee')}</h2>
        <p className="bh-p" style={{ maxWidth: 560, margin: '16px auto 0' }}>{L('Tu és dono do negócio e das estações. Nós somos donos da tecnologia e tratamos dela.', 'Tú eres dueño del negocio y de las estaciones. Nosotros somos dueños de la tecnología y nos ocupamos de ella.', 'You own the business and the stations. We own the technology and take care of it.')}</p>
        <div className="bh-why" style={{ textAlign: 'left' }}>
          <div className="bh-why-g">
            {why.map(([ic, tag, t, d]) => (
              <div key={tag}>
                <div className="bh-why-ic">{ico(ic, 20, '#111')}</div>
                <span className="bh-pill">{tag}</span>
                <div className="bh-ft" style={{ marginTop: 14 }}>{t}</div>
                <div className="bh-fd">{d}</div>
              </div>))}
          </div>
          <div className="bh-deal">
            <div>
              <div className="bh-ft" style={{ fontSize: 20 }}>{L('A tua parte do acordo', 'Tu parte del acuerdo', 'Your side of the deal')}</div>
              <ul>{[L('Encontrar espaços', 'Encontrar locales', 'Finding venues'), L('Colocar as estações', 'Colocar las estaciones', 'Placing stations'), L('Fazer crescer a rede', 'Hacer crecer la red', 'Growing the network')].map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <a className="bh-b bh-g" href={BH_APPLY}>{L('Candidata-te aqui', 'Solicítalo aquí', 'Apply here')}</a>
          </div>
        </div>
      </div></section>

      <section className="bh-sec" style={{ paddingTop: 0 }}><div className="bh-w">
        <div className="bh-split" style={{ alignItems: 'start' }}>
          <div>
            <div className="bh-eye">{L('O que a GOAT Charge fornece', 'Lo que aporta GOAT Charge', 'What GOAT Charge provides')}</div>
            <h2 className="bh-h2">{L('Tudo o que é técnico, tratado', 'Todo lo técnico, resuelto', 'Everything technical, handled')}</h2>
            <p className="bh-p">{L('Tu concentras-te nos espaços e no crescimento. As estações, a plataforma e o suporte são connosco.', 'Tú te centras en los locales y en crecer. Las estaciones, la plataforma y el soporte son cosa nuestra.', 'You focus on venues and growth. Stations, platform and support are on us.')}</p>
            <div style={{ marginTop: 28 }}><a className="bh-b bh-g" href={BH_APPLY}>{L('Candidata-te aqui', 'Solicítalo aquí', 'Apply here')}</a></div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {provide.map((x) => <div key={x} className="bh-tile">{ico(I.check, 20, '#2B9A48')}<span>{x}</span></div>)}
          </div>
        </div>
      </div></section>

      <section className="bh-dark bh-sec"><div className="bh-w">
        <div className="bh-eye">{L('Como funciona', 'Cómo funciona', 'How it works')}</div>
        <h2 className="bh-h2">{L('Da candidatura ao primeiro aluguer', 'De la solicitud al primer alquiler', 'From application to first rental')}</h2>
        <div className="bh-steps bh-dsteps">
          {steps.map(([t, d], i) => (
            <div key={t}><div className="bh-sn"><b>{i + 1}</b><i /></div><div className="bh-ft" style={{ marginTop: 18 }}>{t}</div><div className="bh-fd">{d}</div></div>))}
        </div>
        <div style={{ marginTop: 36 }}><a className="bh-b bh-g" href={BH_APPLY}>{L('Candidata-te aqui', 'Solicítalo aquí', 'Apply here')}</a></div>
      </div></section>

      <section className="bh-sec" id="plano" style={{ textAlign: 'center' }}><div className="bh-w">
        <h2 className="bh-h2">{L('Qual é o plano certo para ti?', '¿Cuál es el plan adecuado para ti?', 'Which plan is right for you?')}</h2>
        <p className="bh-p" style={{ maxWidth: 520, margin: '16px auto 0' }}>{L('Responde a três perguntas e mostramos-te o modelo que encaixa no que procuras.', 'Responde a tres preguntas y te mostramos el modelo que encaja con lo que buscas.', 'Answer three questions and we show you the model that fits.')}</p>
        <PlanQuiz lang={lang} plans={plans} onResult={setQuiz} />
      </div></section>

      <section className="bh-sec bh-soft" id="contacto"><div className="bh-w">
        <div className="bh-split" style={{ alignItems: 'start' }}>
          <div>
            <h2 className="bh-h2">{L('Fala connosco sobre franchising', 'Habla con nosotros sobre la franquicia', 'Talk to us about a franchise')}</h2>
            <p className="bh-p">{L('Diz-nos a tua cidade e quantas estações tens em mente. Ligamos-te no mesmo dia útil com valores e próximos passos.', 'Dinos tu ciudad y cuántas estaciones tienes en mente. Te llamamos el mismo día laborable con precios y próximos pasos.', 'Tell us your city and how many stations you have in mind. We call you the same working day with numbers and next steps.')}</p>
          </div>
          <LeadForm lang={lang} type="franchising" note={quizNote} />
        </div>
      </div></section>

      <section className="bh-sec" style={{ textAlign: 'center' }}><div className="bh-w">
        <h2 className="bh-h2">{L('Perguntas frequentes', 'Preguntas frecuentes', 'FAQ')}</h2>
        <div className="bh-faq">
          {faq.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
      </div></section>

      <BhFooter lang={lang} title={[L('Lança a GOAT Charge', 'Lanza GOAT Charge', 'Launch GOAT Charge'), L('na tua cidade', 'en tu ciudad', 'in your city')]}
        body={L('Candidata-te hoje. Respondemos no próprio dia.', 'Solicítalo hoy. Respondemos el mismo día.', 'Apply today. We reply the same day.')}
        cta={[BH_APPLY, L('Candidata-te aqui', 'Solicítalo aquí', 'Apply here')]} />
    </div>);
}

// ── SEO landing pages: venue types, "pedir estação", powerbank sharing ──
// Plain pages that rank for searches like "powerbank sharing" or
// "carregamento de telemóveis para restaurantes" and end in a contact form.
const SOLUTION_PAGES = {
  cafes: {
    name: ['Cafés', 'Cafeterías', 'Cafés'],
    title: ['Carregamento de telemóveis para cafés', 'Carga de móviles para cafeterías', 'Phone charging for cafés'],
    lead: ['Quem fica no café a trabalhar ou à espera de alguém acaba por ficar sem bateria. Com uma estação GOAT Charge ao balcão, leva uma powerbank e continua sentado.',
      'Quien se queda en la cafetería trabajando o esperando a alguien acaba sin batería. Con una estación GOAT Charge en la barra, se lleva una powerbank y sigue sentado.',
      'People who stay at a café to work or wait for someone run out of battery. With a GOAT Charge station on the counter, they grab a powerbank and stay seated.'],
    points: [
      [['Sem fios pela sala', 'Sin cables por el local', 'No cables across the room'], ['A powerbank vai para a mesa. Não precisas de tomadas junto a cada lugar.', 'La powerbank va a la mesa. No necesitas enchufes junto a cada sitio.', 'The powerbank goes to the table. No need for sockets by every seat.']],
      [['Mais um café', 'Un café más', 'One more coffee'], ['Quem não tem de sair para carregar o telemóvel fica mais tempo e pede mais.', 'Quien no tiene que irse a cargar el móvil se queda más y pide más.', 'Guests who don’t have to leave to charge stay longer and order more.']],
      [['Ganhas em cada aluguer', 'Ganas en cada alquiler', 'You earn on every rental'], ['Recebes uma parte de cada aluguer feito no teu café, sem investir nada.', 'Recibes una parte de cada alquiler hecho en tu cafetería, sin invertir nada.', 'You get a share of every rental at your café, with no investment.']],
    ],
  },
  restaurantes: {
    name: ['Restaurantes', 'Restaurantes', 'Restaurants'],
    title: ['Carregamento de telemóveis para restaurantes', 'Carga de móviles para restaurantes', 'Phone charging for restaurants'],
    lead: ['Num jantar de grupo há sempre alguém com o telemóvel a acabar. Em vez de pedir um carregador ao empregado, aluga uma powerbank na estação e fica à mesa.',
      'En una cena de grupo siempre hay alguien con el móvil a punto de apagarse. En lugar de pedir un cargador al camarero, alquila una powerbank en la estación y se queda en la mesa.',
      'At a group dinner someone’s phone is always about to die. Instead of asking staff for a charger, they rent a powerbank from the station and stay at the table.'],
    points: [
      [['A equipa não perde tempo', 'El equipo no pierde tiempo', 'Your staff save time'], ['Acabam os pedidos de carregadores e os telemóveis atrás do balcão.', 'Se acaban las peticiones de cargadores y los móviles detrás de la barra.', 'No more charger requests or phones behind the bar.']],
      [['Mesas que ficam', 'Mesas que se quedan', 'Tables that stay'], ['Quem tem bateria fica para a sobremesa e para o café.', 'Quien tiene batería se queda al postre y al café.', 'Guests with battery stay for dessert and coffee.']],
      [['Ganhas em cada aluguer', 'Ganas en cada alquiler', 'You earn on every rental'], ['A estação é grátis para o restaurante e recebes uma parte da receita.', 'La estación es gratis para el restaurante y recibes una parte de los ingresos.', 'The station is free for the restaurant and you get a share of revenue.']],
    ],
  },
  bares: {
    name: ['Bares e discotecas', 'Bares y discotecas', 'Bars and clubs'],
    title: ['Carregamento de telemóveis para bares e discotecas', 'Carga de móviles para bares y discotecas', 'Phone charging for bars and clubs'],
    lead: ['À noite a bateria acaba primeiro: fotos, vídeos, mapas e o Uber para casa. Uma estação no bar resolve isso sem ninguém ter de ir embora.',
      'Por la noche la batería se acaba antes: fotos, vídeos, mapas y el Uber a casa. Una estación en el bar lo resuelve sin que nadie tenga que irse.',
      'At night batteries die first: photos, videos, maps and the ride home. A station at the bar fixes that without anyone leaving.'],
    points: [
      [['Clientes até ao fecho', 'Clientes hasta el cierre', 'Guests until closing'], ['Quem tem bateria para voltar para casa não sai mais cedo.', 'Quien tiene batería para volver a casa no se va antes.', 'People with battery to get home don’t leave early.']],
      [['Mais seguro', 'Más seguro', 'Safer'], ['Ninguém fica sem telemóvel para pedir transporte ou ligar a alguém.', 'Nadie se queda sin móvil para pedir transporte o llamar a alguien.', 'Nobody is left without a phone to call a ride or a friend.']],
      [['Ganhas em cada aluguer', 'Ganas en cada alquiler', 'You earn on every rental'], ['As noites de maior movimento são as que mais alugueres dão.', 'Las noches con más gente son las que más alquileres dan.', 'The busiest nights bring the most rentals.']],
    ],
  },
  hoteis: {
    name: ['Hotéis e alojamentos', 'Hoteles y alojamientos', 'Hotels and stays'],
    title: ['Powerbanks para hotéis e alojamento local', 'Powerbanks para hoteles y alojamientos', 'Powerbanks for hotels and short stays'],
    lead: ['Os turistas passam o dia fora com o mapa e a câmara ligados. Uma estação na receção dá-lhes uma powerbank para levar e a devolução faz-se quando voltam.',
      'Los turistas pasan el día fuera con el mapa y la cámara encendidos. Una estación en recepción les da una powerbank para llevar y la devuelven al volver.',
      'Tourists spend the day out with maps and cameras on. A station at reception gives them a powerbank to take, returned when they come back.'],
    points: [
      [['Um serviço a mais', 'Un servicio más', 'One more service'], ['Os hóspedes não precisam de comprar uma powerbank para a viagem.', 'Los huéspedes no necesitan comprar una powerbank para el viaje.', 'Guests don’t need to buy a powerbank for the trip.']],
      [['Em três línguas', 'En tres idiomas', 'In three languages'], ['O aluguer funciona em português, espanhol e inglês, com Apple Pay e Google Pay.', 'El alquiler funciona en portugués, español e inglés, con Apple Pay y Google Pay.', 'Rental works in Portuguese, Spanish and English, with Apple Pay and Google Pay.']],
      [['Sem trabalho para a receção', 'Sin trabajo para recepción', 'No work for reception'], ['O pagamento e a devolução são automáticos.', 'El pago y la devolución son automáticos.', 'Payment and return are automatic.']],
    ],
  },
  ginasios: {
    name: ['Ginásios', 'Gimnasios', 'Gyms'],
    title: ['Estação de powerbanks para ginásios', 'Estación de powerbanks para gimnasios', 'Powerbank station for gyms'],
    lead: ['Treinar com música, com o relógio ou com uma app gasta bateria. Os sócios levam uma powerbank da estação na entrada e devolvem-na à saída.',
      'Entrenar con música, con el reloj o con una app gasta batería. Los socios cogen una powerbank en la entrada y la devuelven al salir.',
      'Training with music, a watch or an app drains batteries. Members take a powerbank at the entrance and return it on the way out.'],
    points: [
      [['Treino sem interrupções', 'Entreno sin interrupciones', 'No interrupted workouts'], ['Ninguém pára a meio porque o telemóvel desligou.', 'Nadie para a mitad porque el móvil se apagó.', 'Nobody stops halfway because their phone died.']],
      [['Sem tomadas nos balneários', 'Sin enchufes en vestuarios', 'No sockets in locker rooms'], ['A powerbank vai com o sócio. Não há telemóveis a carregar ao pé da água.', 'La powerbank va con el socio. No hay móviles cargando cerca del agua.', 'The powerbank goes with the member. No phones charging near water.']],
      [['Ganhas em cada aluguer', 'Ganas en cada alquiler', 'You earn on every rental'], ['A estação é grátis para o ginásio.', 'La estación es gratis para el gimnasio.', 'The station is free for the gym.']],
    ],
  },
  eventos: {
    name: ['Eventos e festivais', 'Eventos y festivales', 'Events and festivals'],
    title: ['Aluguer de powerbanks para eventos e festivais', 'Alquiler de powerbanks para eventos y festivales', 'Powerbank rental for events and festivals'],
    lead: ['Um dia de evento é longo e há poucas tomadas. Estações espalhadas pelo recinto deixam o público carregar sem sair da fila nem perder o concerto.',
      'Un día de evento es largo y hay pocos enchufes. Estaciones repartidas por el recinto permiten cargar sin salir de la cola ni perderse el concierto.',
      'An event day is long and sockets are few. Stations around the venue let people charge without leaving the queue or missing the show.'],
    points: [
      [['Para muita gente', 'Para mucha gente', 'Built for crowds'], ['Várias estações no recinto, devolução em qualquer uma.', 'Varias estaciones en el recinto, devolución en cualquiera.', 'Several stations on site, return at any of them.']],
      [['Pagamentos sem dinheiro', 'Pagos sin efectivo', 'Cashless'], ['Apple Pay, Google Pay ou cartão. Ninguém da tua equipa mexe em dinheiro.', 'Apple Pay, Google Pay o tarjeta. Nadie de tu equipo toca dinero.', 'Apple Pay, Google Pay or card. Your team never handles cash.']],
      [['Fala connosco antes', 'Habla con nosotros antes', 'Talk to us early'], ['Diz-nos a data, o local e o público esperado e preparamos o número de estações.', 'Dinos la fecha, el lugar y el público esperado y preparamos el número de estaciones.', 'Tell us the date, place and expected crowd and we plan the number of stations.']],
    ],
  },
};
// Photos per venue type (bars and events: none yet).
const SOLUTION_IMG = {
  cafes: { src: '/img/setor-cafes.webp', w: 612, h: 408 },
  restaurantes: { src: '/img/setor-restaurantes.webp', w: 612, h: 408 },
  ginasios: { src: '/img/setor-ginasios.webp', w: 493, h: 740, credit: 'Freepik' },
  hoteis: { src: '/img/setor-hoteis.webp', w: 740, h: 390, credit: 'Freepik' },
};
function SectorPhoto({ slug, lang, className, eager }) {
  const im = SOLUTION_IMG[slug]; if (!im) return null;
  const n = SOLUTION_PAGES[slug].name;
  return (
    <figure className={'bh-photo ' + (className || '')} style={{ margin: 0 }}>
      <img src={im.src} width={im.w} height={im.h} alt={L3(lang, n[0], n[1], n[2])} loading={eager ? 'eager' : 'lazy'} />
      {im.credit && <figcaption>{L3(lang, 'Imagem: ', 'Imagen: ', 'Image: ') + im.credit}</figcaption>}
    </figure>);
}
const SOLUTION_SLUGS = Object.keys(SOLUTION_PAGES);
const solutionPath = (slug) => '/powerbanks-para-' + slug;

function bhLeadErr(lang, code) {
  const L = (pt, es, en) => L3(lang, pt, es, en);
  if (code === 'missing_contact') return L('Diz-nos o teu nome e um telefone ou email.', 'Dinos tu nombre y un teléfono o email.', 'Please give your name and a phone or email.');
  if (code === 'bad_email') return L('O email não parece estar certo.', 'El email no parece correcto.', 'That email doesn’t look right.');
  if (code === 'too_many_requests') return L('Já recebemos vários pedidos teus. Liga-nos se for urgente.', 'Ya recibimos varias solicitudes tuyas. Llámanos si es urgente.', 'We already got several requests from you. Call us if it’s urgent.');
  return L('Não conseguimos enviar. Liga-nos ou escreve-nos por email.', 'No pudimos enviarlo. Llámanos o escríbenos por email.', 'We couldn’t send it. Call or email us.');
}

// Contact form → Worker /lead (saved + emailed). Falls back to phone/email.
function LeadForm({ lang, type = 'espaco', business, note }) {
  const L = (pt, es, en) => L3(lang, pt, es, en);
  const [f, setF] = React.useState({ type, name: '', business: business || '', city: '', phone: '', email: '', message: note || '', website: '' });
  React.useEffect(() => { if (note) setF((x) => ({ ...x, message: note })); }, [note]);
  const [st, setSt] = React.useState({ state: 'idle', err: null });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    if (!f.name.trim() || (!f.phone.trim() && !f.email.trim())) { setSt({ state: 'error', err: 'missing_contact' }); return; }
    setSt({ state: 'sending', err: null });
    try {
      const r = await fetch(API_BASE + '/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...f, page: location.pathname, lang }) });
      const d = await r.json().catch(() => ({}));
      if (r.ok && d.ok) setSt({ state: 'sent', err: null });
      else setSt({ state: 'error', err: d.error || 'send_failed' });
    } catch (err) { setSt({ state: 'error', err: 'send_failed' }); }
  };
  if (st.state === 'sent') return (
    <div className="bh-form bh-form-ok">
      <div className="bh-ft" style={{ fontSize: 20 }}>{L('Obrigado, recebemos o teu pedido.', 'Gracias, hemos recibido tu solicitud.', 'Thanks, we got your request.')}</div>
      <p className="bh-p" style={{ marginTop: 8 }}>{L('Respondemos no mesmo dia útil. Se preferires, liga para ', 'Respondemos el mismo día laborable. Si prefieres, llama al ', 'We reply the same working day. Or call ')}<a href={BH_TEL} style={{ textDecoration: 'underline' }}>{BH_TEL_TXT}</a>.</p>
    </div>);
  return (
    <form className="bh-form" onSubmit={submit} noValidate>
      <div className="bh-fseg" role="radiogroup">
        {[['espaco', L('Tenho um espaço', 'Tengo un local', 'I have a venue')], ['franchising', L('Quero ser franchisado', 'Quiero ser franquiciado', 'I want a franchise')]].map(([v, t]) => (
          <button key={v} type="button" role="radio" aria-checked={f.type === v} className={f.type === v ? 'on' : ''} onClick={() => setF({ ...f, type: v })}>{t}</button>))}
      </div>
      <div className="bh-fgrid">
        <label>{L('Nome', 'Nombre', 'Name')}*<input value={f.name} onChange={set('name')} autoComplete="name" required /></label>
        <label>{f.type === 'franchising' ? L('Empresa (opcional)', 'Empresa (opcional)', 'Company (optional)') : L('Nome do espaço', 'Nombre del local', 'Venue name')}<input value={f.business} onChange={set('business')} autoComplete="organization" /></label>
        <label>{L('Telefone', 'Teléfono', 'Phone')}<input value={f.phone} onChange={set('phone')} type="tel" autoComplete="tel" inputMode="tel" /></label>
        <label>Email<input value={f.email} onChange={set('email')} type="email" autoComplete="email" /></label>
        <label className="full">{L('Cidade', 'Ciudad', 'City')}<input value={f.city} onChange={set('city')} autoComplete="address-level2" /></label>
        <label className="full">{L('Mensagem (opcional)', 'Mensaje (opcional)', 'Message (optional)')}<textarea rows="3" value={f.message} onChange={set('message')} /></label>
        <input className="bh-hp" tabIndex="-1" autoComplete="off" aria-hidden="true" value={f.website} onChange={set('website')} />
      </div>
      {st.state === 'error' && <div className="bh-ferr">{bhLeadErr(lang, st.err)}</div>}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', marginTop: 18 }}>
        <button className="bh-b bh-g" type="submit" disabled={st.state === 'sending'} style={{ border: 0, cursor: 'pointer' }}>{st.state === 'sending' ? L('A enviar…', 'Enviando…', 'Sending…') : L('Enviar pedido', 'Enviar solicitud', 'Send request')}</button>
        <span style={{ fontSize: 14, color: 'rgba(17,17,17,.55)' }}>{L('ou liga', 'o llama al', 'or call')} <a href={BH_TEL} style={{ color: '#111', fontWeight: 600 }}>{BH_TEL_TXT}</a></span>
      </div>
      <div style={{ fontSize: 12.5, color: 'rgba(17,17,17,.45)', marginTop: 12 }}>{L('Usamos estes dados só para te responder. ', 'Usamos estos datos solo para responderte. ', 'We only use this to reply to you. ')}<a href="/legal?p=privacidade#privacidade" style={{ textDecoration: 'underline' }}>{L('Privacidade', 'Privacidad', 'Privacy')}</a></div>
    </form>);
}

function BhCrumbs({ items }) {
  return (
    <nav className="bh-crumbs" aria-label="breadcrumb">
      {items.map(([t, href], i) => (
        <React.Fragment key={t}>{i > 0 && <span aria-hidden="true">/</span>}{href ? <a href={href}>{t}</a> : <span>{t}</span>}</React.Fragment>))}
    </nav>);
}

function venueFaq(lang) {
  const L = (pt, es, en) => L3(lang, pt, es, en);
  return [
    [L('Quanto custa ter uma estação?', '¿Cuánto cuesta tener una estación?', 'What does a station cost?'), L('Nada. Como parceiro de espaço não pagas a estação, a instalação nem a manutenção. Recebes uma parte de cada aluguer.', 'Nada. Como socio de local no pagas la estación, la instalación ni el mantenimiento. Recibes una parte de cada alquiler.', 'Nothing. As a venue partner you don’t pay for the station, installation or maintenance. You get a share of every rental.')],
    [L('De que preciso no espaço?', '¿Qué necesito en el local?', 'What do I need at the venue?'), L('De uma tomada e de um sítio visível, como o balcão ou a entrada.', 'Un enchufe y un sitio visible, como la barra o la entrada.', 'A socket and a visible spot, like the counter or entrance.')],
    [L('Como paga o cliente?', '¿Cómo paga el cliente?', 'How do customers pay?'), L('Com Apple Pay, Google Pay ou cartão, sem instalar nenhuma app. Lê o QR da estação e a powerbank sai.', 'Con Apple Pay, Google Pay o tarjeta, sin instalar ninguna app. Escanea el QR de la estación y sale la powerbank.', 'With Apple Pay, Google Pay or card, no app needed. They scan the station QR and the powerbank pops out.')],
    [L('Como vejo os meus ganhos?', '¿Cómo veo mis ganancias?', 'How do I see my earnings?'), L('Num painel online com os alugueres e o valor acumulado. Pedes o pagamento quando quiseres.', 'En un panel online con los alquileres y el importe acumulado. Pides el pago cuando quieras.', 'In an online dashboard with rentals and your balance. Request payout whenever you like.')],
    [L('O que é o certificado GOAT Charge Inovação?', '¿Qué es el certificado GOAT Charge Innovación?', 'What is the GOAT Charge Innovation certificate?'), L('É o certificado que cada espaço parceiro recebe quando instala uma estação. Mostra aos clientes que o espaço tem carregamento de telemóveis e dá-lhe uma imagem moderna e diferente.', 'Es el certificado que recibe cada local asociado al instalar una estación. Muestra a los clientes que el local tiene carga de móviles y le da una imagen moderna y diferente.', 'It is the certificate every partner venue receives when it installs a station. It shows customers the venue offers phone charging and gives it a modern, distinctive image.')],
    [L('Em que zonas estão?', '¿En qué zonas estáis?', 'Where do you operate?'), L('Já temos estações no Porto, em Lisboa e noutras localidades, e temos técnicos parceiros em todos os distritos de Portugal continental, que instalam e dão assistência às estações.', 'Ya tenemos estaciones en Oporto, Lisboa y otras localidades, y técnicos asociados en todos los distritos de Portugal continental, que instalan y dan asistencia a las estaciones.', 'We already have stations in Porto, Lisbon and other towns, and partner technicians in every district of mainland Portugal who install and service the stations.')],
  ];
}

function BhFaq({ items }) {
  return <div className="bh-faq">{items.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>;
}

function OtherSolutions({ lang, skip }) {
  const L = (pt, es, en) => L3(lang, pt, es, en);
  const li = (x) => L3(lang, x[0], x[1], x[2]);
  return (
    <div className="bh-others">
      <span>{L('Também para:', 'También para:', 'Also for:')}</span>
      {SOLUTION_SLUGS.filter((s) => s !== skip).map((s) => <a key={s} href={solutionPath(s)}>{li(SOLUTION_PAGES[s].name)}</a>)}
    </div>);
}

function SolutionPage({ lang, setLang, slug }) {
  const L = (pt, es, en) => L3(lang, pt, es, en);
  const li = (x) => L3(lang, x[0], x[1], x[2]);
  const d = SOLUTION_PAGES[slug];
  React.useEffect(() => { document.title = li(d.title) + ' · GOAT Charge'; }, [lang, slug]);
  return (
    <div className="bh">
      <style>{BH_CSS}</style>
      <BhNav lang={lang} setLang={setLang} />
      <header className="bh-w" style={{ paddingTop: 40, paddingBottom: 30 }}>
        <BhCrumbs items={[[L('Início', 'Inicio', 'Home'), '/'], [L('Soluções', 'Soluciones', 'Solutions'), '/solucoes'], [li(d.name)]]} />
        <div className={SOLUTION_IMG[slug] ? 'bh-solhero' : ''}>
          <div>
            <h1 className="bh-h1 bh-h1s">{li(d.title)}</h1>
            <p className="bh-p" style={{ fontSize: 18, maxWidth: 680 }}>{li(d.lead)}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 26 }}>
              <a className="bh-b bh-g" href="#contacto">{L('Pedir uma estação grátis', 'Pedir una estación gratis', 'Get a free station')} →</a>
              <a className="bh-b bh-o" href={BH_TEL}>{BH_TEL_TXT}</a>
            </div>
          </div>
          <SectorPhoto slug={slug} lang={lang} eager />
        </div>
      </header>
      <section className="bh-w" style={{ paddingBottom: 20 }}>
        <div className="bh-rows bh-rows-l bh-rows-3">
          {d.points.map(([t, x]) => <div key={li(t)}><div className="bh-ft">{li(t)}</div><div className="bh-fd">{li(x)}</div></div>)}
        </div>
      </section>
      <section className="bh-sec" style={{ paddingTop: 60 }}><div className="bh-w">
        <div className="bh-split" style={{ alignItems: 'start' }}>
          <div>
            <h2 className="bh-h2">{L('Como funciona', 'Cómo funciona', 'How it works')}</h2>
            <ol className="bh-ol">
              <li>{L('Pedes a estação pelo formulário ou por telefone.', 'Pides la estación por el formulario o por teléfono.', 'Request a station using the form or by phone.')}</li>
              <li>{L('Vamos ao teu espaço, instalamos e deixamos tudo a funcionar.', 'Vamos a tu local, la instalamos y la dejamos funcionando.', 'We visit, install it and get it running.')}</li>
              <li>{L('Os clientes leem o QR, pagam e levam uma powerbank.', 'Los clientes escanean el QR, pagan y se llevan una powerbank.', 'Customers scan the QR, pay and take a powerbank.')}</li>
              <li>{L('Recebes uma parte de cada aluguer e vês tudo no teu painel.', 'Recibes una parte de cada alquiler y lo ves todo en tu panel.', 'You get a share of every rental and see it all in your dashboard.')}</li>
            </ol>
          </div>
          <dl className="bh-specs" style={{ marginTop: 8 }}>
            {[[L('Custo para o espaço', 'Coste para el local', 'Cost for the venue'), L('0 €', '0 €', '€0')],
              [L('Powerbanks por estação', 'Powerbanks por estación', 'Powerbanks per station'), '6'],
              [L('Cabos', 'Cables', 'Cables'), 'USB-C · Lightning'],
              [L('Pagamento', 'Pago', 'Payment'), 'Apple Pay · Google Pay · ' + L('cartão', 'tarjeta', 'card')],
              [L('Assistência', 'Asistencia', 'Support'), '24h/7d']].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>
      </div></section>
      <section className="bh-sec bh-soft" id="contacto"><div className="bh-w">
        <div className="bh-split" style={{ alignItems: 'start' }}>
          <div>
            <h2 className="bh-h2">{L('Pede uma estação para o teu espaço', 'Pide una estación para tu local', 'Request a station for your venue')}</h2>
            <p className="bh-p">{L('Deixa o contacto e ligamos-te no mesmo dia útil para combinar a instalação.', 'Déjanos tu contacto y te llamamos el mismo día laborable para organizar la instalación.', 'Leave your details and we will call you the same working day to arrange installation.')}</p>
          </div>
          <LeadForm lang={lang} type="espaco" />
        </div>
      </div></section>
      <section className="bh-sec" style={{ textAlign: 'center' }}><div className="bh-w">
        <h2 className="bh-h2">{L('Perguntas frequentes', 'Preguntas frecuentes', 'FAQ')}</h2>
        <BhFaq items={venueFaq(lang)} />
        <OtherSolutions lang={lang} skip={slug} />
      </div></section>
      <BhFooter lang={lang} title={[L('Queres uma estação', '¿Quieres una estación', 'Want a station'), L('no teu espaço?', 'en tu local?', 'at your venue?')]}
        body={L('Escreve-nos e respondemos no mesmo dia.', 'Escríbenos y te respondemos el mismo día.', 'Write to us and we will reply the same day.')}
        cta={['#contacto', L('Pedir uma estação', 'Pedir una estación', 'Request a station')]} />
    </div>);
}

// /solucoes — index of venue types.
function SolutionsIndex({ lang, setLang }) {
  const L = (pt, es, en) => L3(lang, pt, es, en);
  const li = (x) => L3(lang, x[0], x[1], x[2]);
  React.useEffect(() => { document.title = L('Estações de powerbanks para espaços', 'Estaciones de powerbanks para locales', 'Powerbank stations for venues') + ' · GOAT Charge'; }, [lang]);
  return (
    <div className="bh">
      <style>{BH_CSS}</style>
      <BhNav lang={lang} setLang={setLang} />
      <header className="bh-w" style={{ paddingTop: 40, paddingBottom: 20 }}>
        <BhCrumbs items={[[L('Início', 'Inicio', 'Home'), '/'], [L('Soluções', 'Soluciones', 'Solutions')]]} />
        <h1 className="bh-h1 bh-h1s">{L('Estações de powerbanks para o teu espaço', 'Estaciones de powerbanks para tu local', 'Powerbank stations for your venue')}</h1>
        <p className="bh-p" style={{ fontSize: 18, maxWidth: 680 }}>{L('A estação é a mesma em todo o lado. O que muda é quem a usa. Escolhe o tipo de espaço mais parecido com o teu.', 'La estación es la misma en todas partes. Lo que cambia es quién la usa. Elige el tipo de local más parecido al tuyo.', 'The station is the same everywhere. What changes is who uses it. Pick the venue type closest to yours.')}</p>
      </header>
      <section className="bh-w" style={{ paddingBottom: 40 }}>
        <div className="bh-idx">
          {[...SOLUTION_SLUGS].sort((x, y) => !!SOLUTION_IMG[y] - !!SOLUTION_IMG[x]).map((s) => (
            <a key={s} href={solutionPath(s)} className={SOLUTION_IMG[s] ? 'has-img' : ''}><SectorPhoto slug={s} lang={lang} className="bh-idx-img" /><div className="bh-ft">{li(SOLUTION_PAGES[s].title)}</div><div className="bh-fd">{li(SOLUTION_PAGES[s].lead).split('. ')[0]}.</div><span>→</span></a>))}
        </div>
      </section>
      <section className="bh-sec bh-soft" id="contacto"><div className="bh-w">
        <div className="bh-split" style={{ alignItems: 'start' }}>
          <div>
            <h2 className="bh-h2">{L('Não encontras o teu tipo de espaço?', '¿No encuentras tu tipo de local?', 'Don’t see your type of venue?')}</h2>
            <p className="bh-p">{L('Lojas, coworks, universidades, clínicas, salas de espera. Se há pessoas a passar tempo no teu espaço, uma estação faz sentido.', 'Tiendas, coworkings, universidades, clínicas, salas de espera. Si hay gente pasando tiempo en tu local, una estación tiene sentido.', 'Shops, coworks, universities, clinics, waiting rooms. If people spend time at your venue, a station makes sense.')}</p>
          </div>
          <LeadForm lang={lang} type="espaco" />
        </div>
      </div></section>
      <BhFooter lang={lang} title={[L('Queres uma estação', '¿Quieres una estación', 'Want a station'), L('no teu espaço?', 'en tu local?', 'at your venue?')]}
        body={L('Escreve-nos e respondemos no mesmo dia.', 'Escríbenos y te respondemos el mismo día.', 'Write to us and we will reply the same day.')}
        cta={['#contacto', L('Pedir uma estação', 'Pedir una estación', 'Request a station')]} />
    </div>);
}

// /pedir-estacao — main venue lead page.
function RequestStationPage({ lang, setLang }) {
  const L = (pt, es, en) => L3(lang, pt, es, en);
  React.useEffect(() => { document.title = L('Pede uma estação de powerbanks grátis', 'Pide una estación de powerbanks gratis', 'Get a free powerbank station') + ' · GOAT Charge'; }, [lang]);
  return (
    <div className="bh">
      <style>{BH_CSS}</style>
      <BhNav lang={lang} setLang={setLang} />
      <section className="bh-w" style={{ paddingTop: 40, paddingBottom: 70 }}>
        <BhCrumbs items={[[L('Início', 'Inicio', 'Home'), '/'], [L('Pedir estação', 'Pedir estación', 'Request a station')]]} />
        <div className="bh-split" style={{ alignItems: 'start' }}>
          <div>
            <h1 className="bh-h1 bh-h1s">{L('Pede uma estação de powerbanks grátis', 'Pide una estación de powerbanks gratis', 'Get a free powerbank station')}</h1>
            <p className="bh-p" style={{ fontSize: 18 }}>{L('Para cafés, restaurantes, bares, hotéis, ginásios e eventos. Instalamos, tratamos da manutenção e recebes uma parte de cada aluguer.', 'Para cafeterías, restaurantes, bares, hoteles, gimnasios y eventos. Instalamos, nos ocupamos del mantenimiento y recibes una parte de cada alquiler.', 'For cafés, restaurants, bars, hotels, gyms and events. We install it, maintain it and you get a share of every rental.')}</p>
            <dl className="bh-specs">
              {[[L('Custo para o espaço', 'Coste para el local', 'Cost for the venue'), '0 €'],
                [L('Instalação e manutenção', 'Instalación y mantenimiento', 'Installation and maintenance'), L('Por nossa conta', 'A nuestro cargo', 'On us')],
                [L('O que precisas', 'Lo que necesitas', 'What you need'), L('Uma tomada', 'Un enchufe', 'A socket')],
                [L('Resposta', 'Respuesta', 'Reply'), L('No mesmo dia útil', 'El mismo día laborable', 'Same working day')]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
            <OtherSolutions lang={lang} />
          </div>
          <LeadForm lang={lang} type="espaco" />
        </div>
      </section>
      <section className="bh-w" style={{ paddingBottom: 70 }}><VenueCert lang={lang} /></section>
      <section className="bh-sec bh-soft" style={{ textAlign: 'center' }}><div className="bh-w">
        <h2 className="bh-h2">{L('Perguntas frequentes', 'Preguntas frecuentes', 'FAQ')}</h2>
        <BhFaq items={venueFaq(lang)} />
      </div></section>
      <BhFooter lang={lang} title={[L('Preferes falar', '¿Prefieres hablar', 'Rather talk'), L('com alguém?', 'con alguien?', 'to someone?')]}
        body={L('Liga-nos ou escreve-nos. Respondemos no mesmo dia.', 'Llámanos o escríbenos. Respondemos el mismo día.', 'Call or write to us. We reply the same day.')}
        cta={[BH_MAIL, L('Enviar email', 'Enviar email', 'Send email')]} />
    </div>);
}

// /powerbank-sharing — explains the term, for people searching it.
function SharingPage({ lang, setLang }) {
  const L = (pt, es, en) => L3(lang, pt, es, en);
  React.useEffect(() => { document.title = L('Powerbank sharing em Portugal', 'Powerbank sharing en Portugal', 'Powerbank sharing in Portugal') + ' · GOAT Charge'; }, [lang]);
  const faq = [
    [L('O que é powerbank sharing?', '¿Qué es el powerbank sharing?', 'What is powerbank sharing?'), L('É o aluguer de baterias portáteis partilhadas. Tiras uma powerbank de uma estação num café ou bar, usas o tempo que precisares e devolves numa estação. Pagas só o tempo de uso.', 'Es el alquiler de baterías portátiles compartidas. Coges una powerbank de una estación en una cafetería o bar, la usas el tiempo que necesites y la devuelves en una estación. Pagas solo el tiempo de uso.', 'It’s renting shared portable batteries. You take a powerbank from a station in a café or bar, use it as long as you need and return it to a station. You only pay for the time used.')],
    [L('Preciso de uma app ou de criar conta?', '¿Necesito una app o crear una cuenta?', 'Do I need an app or an account?'), L('Não. Lês o QR da estação com a câmara e pagas com Apple Pay, Google Pay ou cartão no browser. Não crias conta.', 'No. Escaneas el QR de la estación con la cámara y pagas con Apple Pay, Google Pay o tarjeta en el navegador. No creas cuenta.', 'No. Scan the station QR with your camera and pay with Apple Pay, Google Pay or card in the browser. No account.')],
    [L('É o mesmo que um cacifo de carregamento?', '¿Es lo mismo que una taquilla de carga?', 'Is it the same as a charging locker?'), L('Não. Num cacifo deixas o telemóvel trancado a carregar e ficas sem ele. No powerbank sharing levas a bateria contigo, continuas a usar o telemóvel e devolves noutra estação.', 'No. En una taquilla dejas el móvil cargando bajo llave y te quedas sin él. Con el powerbank sharing te llevas la batería, sigues usando el móvil y la devuelves en otra estación.', 'No. With a locker you leave your phone locked away while it charges. With powerbank sharing you take the battery with you, keep using your phone and return it to another station.')],
    [L('As powerbanks são seguras?', '¿Las powerbanks son seguras?', 'Are the powerbanks safe?'), L('Sim. A tecnologia das estações monitoriza cada powerbank: tempo de carga, estado da bateria e temperatura. Se uma bateria apresentar algum problema, deixa de ser emprestada e é retirada pelos nossos técnicos.', 'Sí. La tecnología de las estaciones monitoriza cada powerbank: tiempo de carga, estado de la batería y temperatura. Si una batería presenta algún problema, deja de prestarse y la retiran nuestros técnicos.', 'Yes. The station technology monitors every powerbank: charging time, battery health and temperature. If a battery shows a problem, it stops being lent out and our technicians remove it.')],
    [L('Que formas de pagamento aceitam?', '¿Qué formas de pago aceptáis?', 'Which payment methods do you accept?'), L('Apple Pay, Google Pay e cartões Visa e Mastercard, de débito ou crédito.', 'Apple Pay, Google Pay y tarjetas Visa y Mastercard, de débito o crédito.', 'Apple Pay, Google Pay and Visa and Mastercard debit or credit cards.')],
    [L('Que telemóveis consigo carregar?', '¿Qué móviles puedo cargar?', 'Which phones can I charge?'), L('A powerbank tem cabos USB-C e Lightning, por isso serve para iPhone e para a maioria dos Android.', 'La powerbank tiene cables USB-C y Lightning, así que sirve para iPhone y para la mayoría de Android.', 'The powerbank has USB-C and Lightning cables, so it works with iPhone and most Android phones.')],
    [L('Onde há estações GOAT Charge?', '¿Dónde hay estaciones GOAT Charge?', 'Where are GOAT Charge stations?'), L('Já estamos no Porto, em Lisboa e noutras localidades, e continuamos a crescer. Se tens um espaço e queres uma estação, pede-a aqui.', 'Ya estamos en Oporto, Lisboa y otras localidades, y seguimos creciendo. Si tienes un local y quieres una estación, pídela aquí.', 'We are already in Porto, Lisbon and other towns, and still growing. If you have a venue and want a station, request one here.')],
  ];
  return (
    <div className="bh">
      <style>{BH_CSS}</style>
      <BhNav lang={lang} setLang={setLang} />
      <header className="bh-w" style={{ paddingTop: 40, paddingBottom: 30 }}>
        <BhCrumbs items={[[L('Início', 'Inicio', 'Home'), '/'], ['Powerbank sharing']]} />
        <h1 className="bh-h1 bh-h1s">{L('Powerbank sharing: alugar uma powerbank em Portugal', 'Powerbank sharing: alquilar una powerbank en Portugal', 'Powerbank sharing: rent a powerbank in Portugal')}</h1>
        <p className="bh-p" style={{ fontSize: 18, maxWidth: 700 }}>{L('Powerbank sharing é alugar uma bateria portátil numa estação, usá-la enquanto precisas e devolvê-la. A GOAT Charge tem estações em cafés, bares e outros espaços.', 'Powerbank sharing es alquilar una batería portátil en una estación, usarla mientras la necesites y devolverla. GOAT Charge tiene estaciones en cafeterías, bares y otros locales.', 'Powerbank sharing means renting a portable battery from a station, using it while you need it and returning it. GOAT Charge has stations in cafés, bars and other venues.')}</p>
      </header>
      <section className="bh-w" style={{ paddingBottom: 30 }}>
        <div className="bh-rows bh-rows-l bh-rows-3">
          {[[L('1. Lê o QR', '1. Escanea el QR', '1. Scan the QR'), L('Aponta a câmara do telemóvel ao QR da estação. Não há app para instalar.', 'Apunta la cámara al QR de la estación. No hay app que instalar.', 'Point your camera at the station QR. No app to install.')],
            [L('2. Paga e leva', '2. Paga y llévatela', '2. Pay and take it'), L('Apple Pay, Google Pay ou cartão. A powerbank sai da estação em segundos.', 'Apple Pay, Google Pay o tarjeta. La powerbank sale de la estación en segundos.', 'Apple Pay, Google Pay or card. The powerbank pops out in seconds.')],
            [L('3. Devolve', '3. Devuélvela', '3. Return it'), L('Encaixa-a numa ranhura livre. O aluguer termina e pagas só o tempo usado.', 'Encájala en una ranura libre. El alquiler termina y pagas solo el tiempo usado.', 'Slot it into a free slot. The rental ends and you pay only for the time used.')]].map(([t, x]) => <div key={t}><div className="bh-ft">{t}</div><div className="bh-fd">{x}</div></div>)}
        </div>
      </section>
      <section className="bh-sec" style={{ paddingTop: 50 }}><div className="bh-w">
        <div className="bh-split" style={{ alignItems: 'start' }}>
          <div>
            <h2 className="bh-h2">{L('Tens um espaço?', '¿Tienes un local?', 'Have a venue?')}</h2>
            <p className="bh-p">{L('O powerbank sharing também é bom para quem recebe a estação: os clientes ficam mais tempo e o espaço ganha uma parte de cada aluguer, sem pagar nada.', 'El powerbank sharing también es bueno para quien recibe la estación: los clientes se quedan más y el local gana una parte de cada alquiler, sin pagar nada.', 'Powerbank sharing is good for the host too: guests stay longer and the venue earns a share of every rental, at no cost.')}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 24 }}>
              <a className="bh-b bh-g" href="/pedir-estacao">{L('Pedir uma estação', 'Pedir una estación', 'Request a station')} →</a>
              <a className="bh-b bh-o" href="/franchising">Franchising</a>
            </div>
          </div>
          <dl className="bh-specs" style={{ marginTop: 8 }}>
            {[[L('Powerbanks', 'Powerbanks', 'Powerbanks'), L('6 por estação', '6 por estación', '6 per station')],
              [L('Capacidade', 'Capacidad', 'Capacity'), L('5000 mAh cada', '5000 mAh cada una', '5000 mAh each')],
              [L('Pagamento', 'Pago', 'Payment'), 'Apple Pay · Google Pay · ' + L('cartão', 'tarjeta', 'card')],
              [L('Assistência', 'Asistencia', 'Support'), '24h/7d'],
              [L('Cabos', 'Cables', 'Cables'), 'USB-C · Lightning']].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>
      </div></section>
      <section className="bh-sec bh-soft" style={{ textAlign: 'center' }}><div className="bh-w">
        <h2 className="bh-h2">{L('Perguntas frequentes', 'Preguntas frecuentes', 'FAQ')}</h2>
        <BhFaq items={faq} />
      </div></section>
      <BhFooter lang={lang} title={[L('Queres uma estação', '¿Quieres una estación', 'Want a station'), L('no teu espaço?', 'en tu local?', 'at your venue?')]}
        body={L('Escreve-nos e respondemos no mesmo dia.', 'Escríbenos y te respondemos el mismo día.', 'Write to us and we will reply the same day.')}
        cta={['/pedir-estacao', L('Pedir uma estação', 'Pedir una estación', 'Request a station')]} />
    </div>);
}

function VenueCert({ lang, dark }) {
  const L = (pt, es, en) => L3(lang, pt, es, en);
  return (
    <div className={'bh-cert' + (dark ? ' dk' : '')}>
      <div className="bh-seal" aria-hidden="true">
        <div className="bh-seal-r">
          <span className="a">GOAT Charge</span>
          <span className="b">{L('Inovação', 'Innovación', 'Innovation')}</span>
          <span className="c">{L('Espaço certificado', 'Local certificado', 'Certified venue')}</span>
        </div>
      </div>
      <div>
        <div className="bh-cert-e">{L('Incluído para todos os espaços parceiros', 'Incluido para todos los locales asociados', 'Included for every partner venue')}</div>
        <h3 className="bh-cert-h">{L('Certificado GOAT Charge Inovação', 'Certificado GOAT Charge Innovación', 'GOAT Charge Innovation certificate')}</h3>
        <p className="bh-cert-p">{L('Cada espaço com uma estação recebe o certificado GOAT Charge Inovação. Mostra aos clientes que ali ninguém fica sem bateria e dá ao teu espaço uma imagem moderna, que o distingue dos outros.', 'Cada local con una estación recibe el certificado GOAT Charge Innovación. Muestra a los clientes que allí nadie se queda sin batería y da a tu local una imagen moderna que lo distingue de los demás.', 'Every venue with a station gets the GOAT Charge Innovation certificate. It shows customers nobody runs out of battery there and gives your venue a modern image that sets it apart.')}</p>
      </div>
    </div>);
}

function NetworkGoal({ lang, onFranchise }) {
  const L = (pt, es, en) => L3(lang, pt, es, en);
  const steps = [
    [L('Hoje', 'Hoy', 'Today'), L('Porto, Lisboa e outras localidades', 'Oporto, Lisboa y otras localidades', 'Porto, Lisbon and other towns'), L('Estações ativas e técnicos parceiros em todos os distritos do continente.', 'Estaciones activas y técnicos asociados en todos los distritos del continente.', 'Live stations and partner technicians in every mainland district.')],
    [L('A seguir', 'Lo siguiente', 'Next'), L('Mais cidades e mais espaços', 'Más ciudades y más locales', 'More cities and venues'), L('Novos espaços parceiros e franchisados a abrir estações em todo o país.', 'Nuevos locales asociados y franquiciados abriendo estaciones en todo el país.', 'New partner venues and franchisees opening stations across the country.')],
    [L('Objetivo', 'Objetivo', 'Goal'), L('Mais de 1000 estações', 'Más de 1000 estaciones', 'Over 1,000 stations'), L('Uma estação GOAT Charge perto de ti, onde quer que estejas em Portugal.', 'Una estación GOAT Charge cerca de ti, estés donde estés en Portugal.', 'A GOAT Charge station near you, wherever you are in Portugal.')],
  ];
  return (
    <section className="bh-dark bh-sec bh-goal"><div className="bh-w">
      <div className="bh-goal-top">
        <div>
          <div className="bh-start-e" style={{ color: '#5fd07f' }}>{L('Para onde vamos', 'Hacia dónde vamos', 'Where we are going')}</div>
          <h2 className="bh-h2" style={{ marginTop: 10 }}>{L('Rumo às 1000 estações em Portugal', 'Rumbo a las 1000 estaciones en Portugal', 'On the way to 1,000 stations in Portugal')}</h2>
          <p className="bh-p" style={{ maxWidth: 560 }}>{L('A rede está a crescer espaço a espaço. O nosso objetivo é ter mais de 1000 estações, para que ninguém fique sem bateria em Portugal.', 'La red crece local a local. Nuestro objetivo es tener más de 1000 estaciones, para que nadie se quede sin batería en Portugal.', 'The network grows venue by venue. Our goal is over 1,000 stations, so nobody runs out of battery in Portugal.')}</p>
        </div>
        <div className="bh-goal-n" aria-hidden="true">1000<span>+</span></div>
      </div>
      <ol className="bh-goal-steps">
        {steps.map(([k, t, d], i) => (
          <li key={k} className={i === 0 ? 'on' : ''}><i /><div className="k">{k}</div><div className="t">{t}</div><div className="d">{d}</div></li>))}
      </ol>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 34 }}>
        <a className="bh-b bh-g" href="/pedir-estacao">{L('Pedir uma estação', 'Pedir una estación', 'Request a station')} →</a>
        <a className="bh-b bh-o bh-o-dark" href={onFranchise ? '#plano' : '/franchising'}>{L('Abrir estações como franchisado', 'Abrir estaciones como franquiciado', 'Open stations as a franchisee')}</a>
      </div>
    </div></section>);
}

function StartBanner({ lang, onFranchise }) {
  const L = (pt, es, en) => lang === 'es' ? es : lang === 'en' ? en : pt;
  const pts = [L('Em nome individual, com o teu NIF', 'A título individual, con tu NIF', 'As a sole trader, with your own tax number'), L('Total autonomia', 'Total autonomía', 'Full autonomy'), L('Começas com uma estação', 'Empiezas con una estación', 'Start with one station'), L('Técnicos em todo o continente', 'Técnicos en todo el continente', 'Technicians across the mainland')];
  return (
    <section className="bh-start"><div className="bh-w"><div className="bh-start-in">
      <div className="bh-start-n"><small>{L('a partir de', 'desde', 'from')}</small>{lang !== 'en' ? '800 €' : '€800'}</div>
      <div>
        <div className="bh-start-e">{L('Para pequenos empreendedores', 'Para pequeños emprendedores', 'For small entrepreneurs')}</div>
        <h2 className="bh-start-h">{L('Começa um negócio escalável a partir de 800 €', 'Empieza un negocio escalable desde 800 €', 'Start a scalable business from €800')}</h2>
        <p className="bh-start-p">{L('Qualquer pessoa pode começar, em nome individual e com o seu NIF, sem precisar de criar uma empresa. Compras a primeira estação, escolhes onde a colocar e acrescentas estações quando quiseres, com total autonomia. Nós damos a tecnologia, a app de pagamento e o apoio técnico.', 'Cualquier persona puede empezar, a título individual y con su NIF, sin necesidad de crear una empresa. Compras la primera estación, eliges dónde colocarla y añades estaciones cuando quieras, con total autonomía. Nosotros ponemos la tecnología, la app de pago y el soporte técnico.', 'Anyone can start, as a sole trader with their own tax number, without setting up a company. Buy your first station, choose where it goes and add stations whenever you want, with full autonomy. We provide the technology, the payment app and technical support.')}</p>
        <ul className="bh-start-l">{pts.map((t) => <li key={t}>{t}</li>)}</ul>
        <a className="bh-b bh-start-b" href={onFranchise ? '#plano' : '/franchising'}>{onFranchise ? L('Descobre o teu plano', 'Descubre tu plan', 'Find your plan') : L('Saber mais sobre franchising', 'Saber más sobre la franquicia', 'Learn about franchising')} →</a>
      </div>
    </div></div></section>
  );
}

function BrandHome({ lang, setLang }) {
  const L = (pt, es, en) => L3(lang, pt, es, en);
  React.useEffect(() => { document.title = L('GOAT Charge · Aluguer de powerbanks em Portugal', 'GOAT Charge · Alquiler de powerbanks en Portugal', 'GOAT Charge · Powerbank rental in Portugal'); }, [lang]);
  const eur = (n) => lang !== 'en' ? n.toFixed(2).replace('.', ',') + ' €' : '€' + n.toFixed(2);
  const ico = bhIco, I = BH_I;
  const stats = [
    [L('Fundada', 'Fundada', 'Founded'), '2024', L('no Porto, Portugal', 'en Oporto, Portugal', 'in Porto, Portugal')],
    [L('Tecnologia', 'Tecnología', 'Technology'), '120+', L('países com as nossas estações', 'países con nuestras estaciones', 'countries with our stations')],
    [L('Rede', 'Red', 'Network'), '500+', L('parceiros em todo o mundo', 'socios en todo el mundo', 'partners worldwide')],
    [L('Técnicos', 'Técnicos', 'Technicians'), '18', L('distritos do continente, todos com técnicos', 'distritos del continente, todos con técnicos', 'mainland districts, all covered')],
  ];
  const steps = [
    [L('Lê o QR', 'Escanea', 'Scan'), L('Aponta a câmara ao QR code da estação.', 'Apunta la cámara al código QR de la estación.', 'Point your camera at the station QR code.')],
    [L('Paga', 'Paga', 'Pay'), L('Google Pay, Apple Pay ou cartão. Sem apps.', 'Google Pay, Apple Pay o tarjeta. Sin apps.', 'Google Pay, Apple Pay or card. No app.')],
    [L('Carrega', 'Carga', 'Charge'), L('Cabos USB-C e Lightning incluídos.', 'Cables USB-C y Lightning incluidos.', 'USB-C and Lightning cables built in.')],
    [L('Devolve', 'Devuelve', 'Return'), L('Encaixa a powerbank numa ranhura livre.', 'Encaja la powerbank en una ranura libre.', 'Slot the powerbank into a free slot.')],
  ];
  const venueFeats = [
    [L('Os clientes ficam mais tempo', 'Los clientes se quedan más', 'Guests stay longer'), L('Quem está com pouca bateria não tem de ir embora.', 'Quien tiene poca batería no tiene que irse.', 'Nobody with a low battery has to leave.')],
    [L('Não tens trabalho', 'No te da trabajo', 'No work for you'), L('A estação liga-se a uma tomada. Os pagamentos e as avarias são connosco, com técnicos parceiros em todos os distritos de Portugal continental.', 'La estación se enchufa a la corriente. Los pagos y las averías son cosa nuestra, con técnicos asociados en todos los distritos de Portugal continental.', 'The station plugs into a socket. Payments and repairs are on us, with partner technicians in every district of mainland Portugal.')],
    [L('Ganhas em cada aluguer', 'Ganas en cada alquiler', 'You earn on every rental'), L('Vês os alugueres e os ganhos no teu painel.', 'Ves los alquileres y las ganancias en tu panel.', 'See rentals and earnings in your dashboard.')],
  ];
  const solutions = [
    ['cafes', I.cup, L('Cafés', 'Cafeterías', 'Cafés'), L('Quem trabalha no portátil ou espera por alguém.', 'Quien trabaja con el portátil o espera a alguien.', 'People working on a laptop or waiting for someone.')],
    ['restaurantes', I.shop, L('Restaurantes', 'Restaurantes', 'Restaurants'), L('Jantares longos e mesas de grupo.', 'Cenas largas y mesas de grupo.', 'Long dinners and group tables.')],
    ['bares', I.glass, L('Bares e discotecas', 'Bares y discotecas', 'Bars and clubs'), L('À noite, quando a bateria acaba primeiro.', 'Por la noche, cuando la batería se acaba antes.', 'At night, when batteries run out first.')],
    ['ginasios', I.gym, L('Ginásios', 'Gimnasios', 'Gyms'), L('Para quem treina com música ou com uma app.', 'Para quien entrena con música o con una app.', 'For people training with music or an app.')],
    ['hoteis', I.bed, L('Hotéis e alojamentos', 'Hoteles y alojamientos', 'Hotels and stays'), L('Turistas que passam o dia fora com o mapa aberto.', 'Turistas que pasan el día fuera con el mapa abierto.', 'Tourists out all day with maps open.')],
    ['eventos', I.music, L('Eventos e festivais', 'Eventos y festivales', 'Events and festivals'), L('Muitas pessoas, muitas horas, poucas tomadas.', 'Mucha gente, muchas horas, pocos enchufes.', 'Lots of people, long hours, few sockets.')],
  ];
  const specs = [
    [L('Powerbanks', 'Powerbanks', 'Powerbanks'), L('6 por estação', '6 por estación', '6 per station')],
    [L('Capacidade', 'Capacidad', 'Capacity'), L('5000 mAh cada', '5000 mAh cada una', '5000 mAh each')],
    [L('Cabos', 'Cables', 'Cables'), 'USB-C · Lightning'],
    [L('Pagamento', 'Pago', 'Payment'), L('Apple Pay, Google Pay, cartão', 'Apple Pay, Google Pay, tarjeta', 'Apple Pay, Google Pay, card')],
    [L('Assistência', 'Asistencia', 'Support'), '24h/7d'],
  ];
  const faq = [
    [L('O que é a GOAT Charge?', '¿Qué es GOAT Charge?', 'What is GOAT Charge?'), L('Uma rede de estações de powerbanks partilhadas, fundada no Porto em 2024. Pomos estações em cafés, bares, hotéis e outros espaços para ninguém ficar sem bateria.', 'Una red de estaciones de powerbanks compartidas, fundada en Oporto en 2024. Ponemos estaciones en cafeterías, bares, hoteles y otros locales para que nadie se quede sin batería.', 'A network of shared powerbank stations, founded in Porto in 2024. We put stations in cafés, bars, hotels and other venues so nobody runs out of battery.')],
    [L('Preciso de instalar uma app ou criar conta?', '¿Necesito instalar una app o crear una cuenta?', 'Do I need an app or an account?'), L('Não. Lês o QR da estação com a câmara do telemóvel e pagas com Apple Pay, Google Pay ou cartão. Não instalas nada nem crias conta.', 'No. Escaneas el QR de la estación con la cámara y pagas con Apple Pay, Google Pay o tarjeta. No instalas nada ni creas cuenta.', 'No. Scan the station QR with your camera and pay with Apple Pay, Google Pay or card. Nothing to install, no account.')],
    [L('A GOAT Charge funciona em Portugal?', '¿GOAT Charge funciona en Portugal?', 'Does GOAT Charge operate in Portugal?'), L('Sim. É uma marca portuguesa, fundada no Porto em 2024, com estações no Porto, em Lisboa e noutras localidades e técnicos parceiros em todos os distritos de Portugal continental.', 'Sí. Es una marca portuguesa, fundada en Oporto en 2024, con estaciones en Oporto, Lisboa y otras localidades y técnicos asociados en todos los distritos de Portugal continental.', 'Yes. It is a Portuguese brand, founded in Porto in 2024, with stations in Porto, Lisbon and other towns and partner technicians in every district of mainland Portugal.')],
    [L('As powerbanks são seguras?', '¿Las powerbanks son seguras?', 'Are the powerbanks safe?'), L('Sim. A tecnologia das estações monitoriza cada powerbank: tempo de carga, estado da bateria e temperatura. Se uma bateria apresentar algum problema, deixa de ser emprestada e é retirada pelos nossos técnicos.', 'Sí. La tecnología de las estaciones monitoriza cada powerbank: tiempo de carga, estado de la batería y temperatura. Si una batería presenta algún problema, deja de prestarse y la retiran nuestros técnicos.', 'Yes. The station technology monitors every powerbank: charging time, battery health and temperature. If a battery shows a problem, it stops being lent out and our technicians remove it.')],
    [L('Que formas de pagamento aceitam?', '¿Qué formas de pago aceptáis?', 'Which payment methods do you accept?'), L('Apple Pay, Google Pay e cartões Visa e Mastercard, de débito ou crédito. Não precisas de dinheiro.', 'Apple Pay, Google Pay y tarjetas Visa y Mastercard, de débito o crédito. No necesitas efectivo.', 'Apple Pay, Google Pay and Visa and Mastercard debit or credit cards. No cash needed.')],
    [L('Onde devolvo a powerbank?', '¿Dónde devuelvo la powerbank?', 'Where do I return it?'), L('Em qualquer estação GOAT Charge, não tem de ser a mesma onde a levantaste. Encaixa-a numa ranhura livre e o aluguer termina sozinho.', 'En cualquier estación GOAT Charge, no tiene que ser la misma donde la cogiste. Encájala en una ranura libre y el alquiler termina solo.', 'At any GOAT Charge station, not necessarily the one you took it from. Slot it into a free slot and the rental ends automatically.')],
    [L('Posso ter uma estação no meu espaço?', '¿Puedo tener una estación en mi local?', 'Can I get a station at my venue?'), L('Sim. Instalamos a estação, tratamos da manutenção e recebes uma parte de cada aluguer. Pede uma estação ou liga-nos.', 'Sí. Instalamos la estación, nos ocupamos del mantenimiento y recibes una parte de cada alquiler. Pide una estación o llámanos.', 'Yes. We install the station, handle maintenance and you get a share of every rental. Request a station or call us.')],
  ];
  const E = ECO_STR[lang] || ECO_STR.pt;
  return (
    <div className="bh">
      <style>{BH_CSS}</style>
      <BhNav lang={lang} setLang={setLang} />

      <header className="bh-w bh-hero">
        <h1 className="bh-h1">{L('Aluga, carrega e', 'Alquila, carga y', 'Rent, recharge &')}<br />{L('continua ligado', 'sigue conectado', 'stay connected')}</h1>
        <p className="bh-lead">{L('Powerbanks partilhadas em cafés, bares e espaços da cidade. Lê o QR, leva uma bateria e continua o teu dia.',
          'Powerbanks compartidas en cafeterías, bares y espacios de la ciudad. Escanea el QR, llévate una batería y sigue con tu día.',
          'Shared powerbanks in cafés, bars and spaces around the city. Scan the QR, grab a battery and keep going.')}</p>
        <div className="bh-ctas">
          <a className="bh-b bh-g" href="/pedir-estacao">{L('Pedir uma estação', 'Pedir una estación', 'Order a station')} →</a>
          <a className="bh-b bh-o" href="#alugar">{L('Como alugar', 'Cómo alquilar', 'How to rent')}</a>
        </div>
      </header>

      <section className="bh-w">
        <div className="bh-vis">
          <div className="bh-hero-art"><DemoPhone lang={lang} width={290} /></div>
        </div>
        <div className="bh-stats s4">
          {stats.map(([k, v, d]) => <div key={k}><div className="bh-st-k">{k}</div><div className="bh-st-v">{v}</div><div className="bh-st-d">{d}</div></div>)}
        </div>
      </section>

      <section className="bh-dark bh-sec bh-paths-sec"><div className="bh-w">
        <h2 className="bh-h2">{L('Para quem é a GOAT Charge', 'Para quién es GOAT Charge', 'Who GOAT Charge is for')}</h2>
        <div className="bh-paths">
          <a href="/pedir-estacao" className="bh-path p1 ph">
            <img src="/img/setor-cafes.webp" alt="" aria-hidden="true" />
            <div><div className="t">{L('Tens um café, bar ou loja?', '¿Tienes una cafetería, bar o tienda?', 'Run a café, bar or shop?')}</div>
              <span className="l">{L('Pedir uma estação', 'Pedir una estación', 'Request a station')} →</span></div>
          </a>
          <a href="#alugar" className="bh-path p3 ph">
            <img src="/img/sem-bateria.webp" alt="" aria-hidden="true" />
            <div><div className="t">{L('Ficaste sem bateria?', '¿Te has quedado sin batería?', 'Out of battery?')}</div>
              <span className="l">{L('Como alugar', 'Cómo alquilar', 'How to rent')} →</span></div>
          </a>
        </div>
      </div></section>

      <section className="bh-sec" id="alugar"><div className="bh-w">
        <h2 className="bh-h2">{L('Como alugar', 'Cómo alquilar', 'How to rent')}</h2>
        <div className="bh-steps">
          {steps.map(([t, d], i) => (
            <div key={t}><div className="bh-sn"><b>{i + 1}</b><i /></div><div className="bh-ft" style={{ marginTop: 16 }}>{t}</div><div className="bh-fd">{d}</div></div>))}
        </div>
      </div></section>

      <section className="bh-sec bh-soft" id="porque"><div className="bh-w">
        <h2 className="bh-h2">{L('Powerbank sharing em Portugal, sem complicações', 'Powerbank sharing en Portugal, sin complicaciones', 'Powerbank sharing in Portugal, without the hassle')}</h2>
        <p className="bh-p" style={{ maxWidth: 640 }}>{L('O que conta quando estás sem bateria: encontrar uma estação, levar a powerbank e pagar como já pagas.', 'Lo que cuenta cuando te quedas sin batería: encontrar una estación, llevarte la powerbank y pagar como ya pagas.', 'What matters when your battery is low: find a station, take a powerbank and pay the way you already do.')}</p>
        <div className="bh-rows bh-rows-l bh-rows-3" style={{ marginTop: 30 }}>
          {[[L('Do Porto a Lisboa', 'De Oporto a Lisboa', 'From Porto to Lisbon'), L('Estações ativas no Porto, em Lisboa e noutras localidades, e a rede continua a crescer. Uma marca portuguesa, fundada em 2024.', 'Estaciones activas en Oporto, Lisboa y otras localidades, y la red sigue creciendo. Una marca portuguesa, fundada en 2024.', 'Stations live in Porto, Lisbon and other towns, and the network keeps growing. A Portuguese brand, founded in 2024.')],
            [L('A bateria vai contigo', 'La batería va contigo', 'The battery goes with you'), L('É powerbank sharing, não um cacifo: levas a powerbank, continuas a usar o telemóvel e devolves em qualquer estação GOAT Charge.', 'Es powerbank sharing, no una taquilla: te llevas la powerbank, sigues usando el móvil y la devuelves en cualquier estación GOAT Charge.', 'It is powerbank sharing, not a locker: take the powerbank, keep using your phone and return it to any GOAT Charge station.')],
            [L('Rede appless', 'Red appless', 'An appless network'), L('Sem app e sem conta: não instalas software nem crias registo antes de usar. Lês o QR com a câmara e pagas no browser.', 'Sin app y sin cuenta: no instalas software ni te registras antes de usarla. Escaneas el QR con la cámara y pagas en el navegador.', 'No app and no account: nothing to install and no sign-up before you use it. Scan the QR with your camera and pay in the browser.')],
            [L('Técnicos em todo o continente', 'Técnicos en todo el continente', 'Technicians across the mainland'), L('Técnicos parceiros em todos os distritos de Portugal continental instalam e mantêm as estações em cafés, restaurantes, hotéis e ginásios.', 'Técnicos asociados en todos los distritos de Portugal continental instalan y mantienen las estaciones en cafeterías, restaurantes, hoteles y gimnasios.', 'Partner technicians in every district of mainland Portugal install and service stations in cafés, restaurants, hotels and gyms.')],
            [L('Pagas como já pagas', 'Pagas como ya pagas', 'Pay the way you already do'), L('Desbloqueias a powerbank em segundos com Apple Pay, Google Pay ou cartão Visa e Mastercard, de débito ou crédito.', 'Desbloqueas la powerbank en segundos con Apple Pay, Google Pay o tarjeta Visa y Mastercard, de débito o crédito.', 'Unlock a powerbank in seconds with Apple Pay, Google Pay or a Visa or Mastercard debit or credit card.')],
            [L('Powerbanks monitorizadas', 'Powerbanks monitorizadas', 'Monitored powerbanks'), L('Cada powerbank é acompanhada pela estação: tempo de carga, estado da bateria e temperatura. Uma bateria com problemas sai de circulação, para usares sempre uma powerbank segura.', 'La estación controla cada powerbank: tiempo de carga, estado de la batería y temperatura. Una batería con problemas sale de circulación, para que uses siempre una powerbank segura.', 'Every powerbank is tracked by the station: charging time, battery health and temperature. A faulty battery is taken out of circulation, so the one you take is always safe.')]].map(([t, x]) => <div key={t}><div className="bh-ft">{t}</div><div className="bh-fd">{x}</div></div>)}
        </div>
      </div></section>

      <NetworkGoal lang={lang} />

      <StartBanner lang={lang} />

      <section className="bh-dark bh-sec" id="espacos"><div className="bh-w">
        <div className="bh-split" style={{ alignItems: 'start' }}>
          <div>
            <h2 className="bh-h2">{L('Uma estação no teu espaço', 'Una estación en tu local', 'A station at your venue')}</h2>
            <p className="bh-p">{L('Levamos a estação, instalamos e tratamos da manutenção. Não pagas nada e recebes uma parte de cada aluguer feito no teu espaço.', 'Llevamos la estación, la instalamos y nos ocupamos del mantenimiento. No pagas nada y recibes una parte de cada alquiler hecho en tu local.', 'We bring the station, install it and look after it. You pay nothing and get a share of every rental made at your venue.')}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 28 }}>
              <a className="bh-b bh-g" href="/pedir-estacao">{L('Pedir uma estação', 'Pedir una estación', 'Request a station')} →</a>
              <a className="bh-b bh-o bh-o-dark" href={BH_TEL}>{BH_TEL_TXT}</a>
            </div>
          </div>
          <div className="bh-rows">
            {venueFeats.map(([t, d]) => (
              <div key={t}><div className="bh-ft">{t}</div><div className="bh-fd">{d}</div></div>))}
          </div>
        </div>
        <div style={{ marginTop: 56 }}><VenueCert lang={lang} dark /></div>
        <h3 id="solucoes" className="bh-h2" style={{ fontSize: 'clamp(24px,2.6vw,32px)', marginTop: 72 }}>{L('Onde faz sentido', 'Dónde tiene sentido', 'Where it works')}</h3>
        <div className="bh-sols">
          {solutions.map(([slug, ic, t, d]) => (
            <a key={slug} href={solutionPath(slug)} className="bh-sol">
              <div className={'bh-sol-img' + (SOLUTION_IMG[slug] ? '' : ' none')}>{SOLUTION_IMG[slug] ? <SectorPhoto slug={slug} lang={lang} /> : <span>{t}</span>}</div>
              <div className="t">{t} →</div><div className="d">{d}</div></a>))}
        </div>
      </div></section>

      <section className="bh-sec"><div className="bh-w">
        <div className="bh-split" style={{ alignItems: 'start' }}>
          <div>
            <h2 className="bh-h2">{L('A estação', 'La estación', 'The station')}</h2>
            <p className="bh-p">{L('Liga-se a uma tomada normal e ocupa pouco espaço no balcão.', 'Se enchufa a una toma normal y ocupa poco espacio en la barra.', 'Plugs into a normal socket and takes little counter space.')}</p>
            <div style={{ marginTop: 26 }}><a className="bh-b bh-g" href="/pedir-estacao">{L('Pedir uma estação', 'Pedir una estación', 'Request a station')} →</a></div>
          </div>
          <dl className="bh-specs" style={{ marginTop: 8 }}>
            {specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>
      </div></section>

      <section className="bh-sec" style={{ textAlign: 'center' }}><div className="bh-w">
        <h2 className="bh-h2">{L('Perguntas frequentes', 'Preguntas frecuentes', 'FAQ')}</h2>
        <div className="bh-faq">
          {faq.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
      </div></section>

      <BhFooter lang={lang} title={[L('Queres uma estação', '¿Quieres una estación', 'Want a station'), L('no teu espaço?', 'en tu local?', 'at your venue?')]}
        body={L('Escreve-nos e respondemos no mesmo dia.', 'Escríbenos y te respondemos el mismo día.', 'Write to us and we will reply the same day.')}
        cta={['/pedir-estacao', L('Pedir uma estação', 'Pedir una estación', 'Order a station')]} />
    </div>);
}

// ── App ──────────────────────────────────────────────────────
function App() {
  // Local state (no Tweaks, no persistence)
  const accent = '#161616';   // v3: monochrome, black buttons; green only for small status badges
  const [lang, setLang] = React.useState(
    (() => { const q = new URLSearchParams(location.search).get('lang'); if (['pt', 'es', 'en'].includes(q)) return q; const n = (navigator.language || 'pt').toLowerCase(); return n.startsWith('pt') ? 'pt' : n.startsWith('es') ? 'es' : 'en'; })()
  );
  const t = STRINGS[lang];

  // Resolve the cabinet from the URL exactly once on mount.
  const [route] = React.useState(() => parseCabinetFromURL());
  const cabinet = route.qr ? MY_CABINETS[route.qr] : null;
  const validQR = !!cabinet;
  // Production: every rental needs a real station QR. Demo: website phone only.
  const demoMode = !!route.demo;
  // No QR screen: use the scanned station, else the last one used on this phone, else the first station.
  const payQR = React.useMemo(() => {
    let saved = null;
    try { saved = localStorage.getItem('goat_last_qr'); } catch (e) {}
    if (validQR) { try { localStorage.setItem('goat_last_qr', route.qr); } catch (e) {} return route.qr; }
    if (saved && MY_CABINETS[saved]) return saved;
    return Object.keys(MY_CABINETS)[0];
  }, [route.qr, validQR]);
  const showNotFound = !!route.qr && !validQR;

  // ── Live cabinet status (Worker → Bajie) ─────────────────────────────
  // Calls the GOAT Spaces Worker to confirm the cabinet is actually online
  // and has batteries. Fails silently in demo mode / when offline.
  const [cabStatus, setCabStatus] = React.useState({ loading: !demoMode, online: null, slots: cabinet?.slots || 0 });
  React.useEffect(() => {
    if (demoMode || !route.qr) return;
    let alive = true;
    fetch(`${API_BASE}/cabinet/${encodeURIComponent(route.qr)}`)
      .then(r => r.json())
      .then(d => {
        if (!alive) return;
        setCabStatus({
          loading: false,
          online:  !!d.ok,
          status:  d.status || (d.ok ? 'online' : 'offline'),
          slots:   d.data?.slots?.length ?? (cabinet?.slots || 0),
          message: d.bajieMsg || null,
          raw:     d,
        });
      })
      .catch(() => alive && setCabStatus(s => ({ ...s, loading: false, online: false, error: 'network' })));
    return () => { alive = false; };
  }, [route.qr, demoMode]);

  // Paid order stored on this phone (restored after reload / bank redirect).
  const [order, setOrder] = React.useState(() => {
    if (demoMode) return null;
    const o = loadOrder();
    if (!o) return null;
    if (route.paid && route.paid !== 'succeeded') { clearOrder(); return null; }
    if (route.paid === 'succeeded' && !o.paid) { const p = { ...o, paid: true }; saveOrder(p); return p; }
    return o.paid ? o : null;
  });
  // goatcharge.com with no QR and no rental on this phone shows the brand website.
  const isHome = !demoMode && !route.qr && !order && !route.paid;
  const [rental, setRental] = React.useState(null);
  const restoredRef = React.useRef(!!order && !route.paid);

  // v4: 3 screens only — 1 rent, 4 releasing (a few seconds), 5 live, 6 receipt. No welcome screen.
  const [step, setStep] = React.useState(() => order ? 4 : 1);
  const [agreed, setAgreed] = React.useState(false);
  const [plan, setPlan] = React.useState('hourly');
  const [notif, setNotif] = React.useState({ time: false, balance: false, ret: false, live: false });
  const [livePhone, setLivePhone] = React.useState('');
  const [cardNum, setCardNum] = React.useState('');
  const [cardExp, setCardExp] = React.useState('');
  const [cardCvv, setCardCvv] = React.useState('');
  const [cardName, setCardName] = React.useState('');
  const [method, setMethod] = React.useState('card');
  const [mbPhone, setMbPhone] = React.useState('');
  const [paying, setPaying] = React.useState(false);
  const [stripeFlow, setStripeFlow] = React.useState(null);
  const [stripeError, setStripeError] = React.useState(null);

  // Poll the Worker for the real rental state. Every 4 s while the powerbank
  // is being released, every 15 s while in use; stops when ended / failed.
  React.useEffect(() => {
    if (!order || !order.orderId) return;
    let alive = true, timer = null;
    const poll = async () => {
      let wait = 4000;
      try {
        const r = await fetch(`${API_BASE}/rental/${encodeURIComponent(order.orderId)}`, { cache: 'no-store' });
        const d = await r.json();
        if (!alive) return;
        if (d && d.state) {
          setRental(d);
          // Convert server times to this phone's clock (phones can be minutes off).
          const off = d.serverTs ? d.serverTs * 1000 - Date.now() : 0;
          if (d.state === 'active') {
            if (d.startTs) setSessionStartMs(d.startTs * 1000 - off);
            restoredRef.current = false; setStep((s) => (s <= 4 ? 5 : s));   // straight to the live session
            // Until the machine confirms the powerbank came out, keep asking often:
            // the server retries the release after 30 s if nothing came out.
            const fresh = d.startTs && d.serverTs && d.serverTs - d.startTs < 180;
            wait = (d.ejectConfirmed === false && fresh) ? 4000 : 15000;
          }
          if (d.state === 'ended') {
            setSessionStartMs(d.startTs * 1000 - off);
            setSessionEndMs(d.endTs * 1000 - off);
            setStep(6);
            return;
          }
          if (d.state === 'failed') return;
        }
      } catch (e) { wait = 8000; }
      if (alive) timer = setTimeout(poll, wait);
    };
    poll();
    return () => { alive = false; clearTimeout(timer); };
  }, [order && order.orderId]);

  const [sessionStartMs, setSessionStartMs] = React.useState(() => route.paid === 'succeeded' ? Date.now() : null);
  // After a payment redirect, clean the URL so a refresh doesn't replay it.
  React.useEffect(() => {
    if (!route.paid) return;
    if (route.paid !== 'succeeded') setStripeError('payment_failed');
    try { window.history.replaceState(null, '', window.location.pathname + (route.qr ? '?s=' + route.qr : '')); } catch (e) {}
  }, []);
  const [sessionEndMs, setSessionEndMs] = React.useState(null);

  const fmtCard = (v) => v.replace(/\\D/g, '').slice(0, 16).replace(/(\\d{4})(?=\\d)/g, '$1  ');
  const fmtExp = (v) => {
    const d = v.replace(/\\D/g, '').slice(0, 4);
    return d.length > 2 ? d.slice(0, 2) + '/' + d.slice(2) : d;
  };

  const goto = (i) => setStep(i);
  const [speedo, setSpeedo] = React.useState(null);
  const SPEEDS = [0, 98, 196, 294];
  const next = () => {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    goto(Math.min(step + 1, 6));
  };
  const back = null;   // v4: no back navigation (rent is the first screen)

  // Prepare the Stripe payment in the background while the customer reads the
  // terms (step 2), so the card form opens instantly when they tap "Pay".
  const prefetchRef = React.useRef(null);
  const startCheckout = async () => {
    const ts = await getTurnstileToken();   // null when Turnstile is off
    const r = await fetch(API_BASE + '/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ qr: payQR, plan: plan === 'daily' ? '24h' : '1h', lang, ...(ts ? { ts } : {}) }),
    });
    return { ok: r.ok, data: await r.json() };
  };
  // v2: the rent screen (step 1) shows Apple/Google Pay right away, so the
  // PaymentIntent is created as soon as the customer lands on it.
  const [walletFlow, setWalletFlow] = React.useState(null);
  const [loadingFlow, setLoadingFlow] = React.useState(false);
  React.useEffect(() => {
    if (!isHome && !demoMode && step === 1 && !prefetchRef.current && !walletFlow) {
      setLoadingFlow(true);
      try { if (typeof window.Stripe === 'function' && !window.__goatStripe) window.__goatStripe = window.Stripe(STRIPE_PUBLISHABLE_KEY); } catch (e) {}
      prefetchRef.current = startCheckout().catch(() => null);
      prefetchRef.current.then((res) => {
        setLoadingFlow(false);
        if (res && res.ok && res.data && res.data.clientSecret) {
          setWalletFlow(res.data);
          saveOrder({ orderId: res.data.orderId, qr: payQR, ts: Date.now(), paid: false });
        } else if (res && res.data && res.data.error) {
          setStripeError(res.data.error);
        }
      });
    }
  }, [step]);

  const [demoNote, setDemoNote] = React.useState(false);
  const goPay = async () => {
    if (demoMode) { setDemoNote(true); return; }   // demo: never pays
    setPaying(true);
    setStripeError(null);
    try {
      let res = walletFlow ? { ok: true, data: walletFlow } : (prefetchRef.current ? await prefetchRef.current : null);
      if (!res || !res.ok || !res.data?.clientSecret) res = await startCheckout();
      const data = res.data;
      if (!res.ok || !data.clientSecret) {
        setStripeError(data.error || 'checkout_failed');
        setPaying(false);
        return;
      }
      // Remember the order BEFORE paying: bank / MB WAY redirects reload the page.
      saveOrder({ orderId: data.orderId, qr: payQR, ts: Date.now(), paid: false });
      setStripeFlow(data);
    } catch (e) {
      setStripeError('network: ' + e.message);
      setPaying(false);
    }
  };

  const onStripeSuccess = () => {
    const o = { ...(loadOrder() || {}), paid: true };
    saveOrder(o);
    setRental(null);
    setOrder(o);
    setStripeFlow(null);
    setPaying(false);
    setSessionStartMs(Date.now());
    goto(4);
  };

  const onStripeCancel = () => {
    setStripeFlow(null);
    setPaying(false);
  };

  const goToLiveSession = () => {
    if (!sessionStartMs) setSessionStartMs(Date.now());
    goto(5);
  };
  const simulateReturn = () => {
    setSessionEndMs(Date.now());
    goto(6);
  };
  const restart = () => {
    if (!demoMode) clearOrder(); setOrder(null); setRental(null); restoredRef.current = false;
    prefetchRef.current = null; setWalletFlow(null);
    setAgreed(false); setPaying(false);
    setSessionStartMs(null); setSessionEndMs(null);
    goto(1);
  };

  // goatcharge.com without a QR (and no rental on this phone): brand website.
  if (isHome) {
    const pth = window.location.pathname.replace(/\.html$/, '').replace(/\/+$/, '').toLowerCase();
    const sol = pth.match(/^\/powerbanks-para-([a-z]+)$/);
    if (sol && SOLUTION_PAGES[sol[1]]) return <SolutionPage lang={lang} setLang={setLang} slug={sol[1]} />;
    if (pth === '/solucoes') return <SolutionsIndex lang={lang} setLang={setLang} />;
    if (pth === '/pedir-estacao') return <RequestStationPage lang={lang} setLang={setLang} />;
    if (pth === '/powerbank-sharing') return <SharingPage lang={lang} setLang={setLang} />;
    return /^\/franchis/.test(pth)
      ? <FranchisePage lang={lang} setLang={setLang} />
      : <BrandHome lang={lang} setLang={setLang} />;
  }

  // Full-page white surface: content keeps a 480 px column on wide screens,
  // with no frame or shadow (looks like a normal page, not a phone mock-up).
  return (
    <div style={{
      minHeight: '100vh', minHeight: '100dvh',
      background: '#FFFFFF',
      display: 'flex', justifyContent: 'center',
      fontFamily: '"Inter", system-ui',
      color: PAL.bone,
    }}>
      <div className="goat-shell" style={{
        width: '100%', maxWidth: 480,
        minHeight: '100vh', minHeight: '100dvh',
        background: PAL.ink,
        display: 'flex', flexDirection: 'column',
        position: 'relative',
      }}>
        {showNotFound ? (
          <NoCabinetScreen accent={accent} qr={route.qr} lang={lang} setLang={setLang} />
        ) : (
        <>
        <div style={{ paddingTop: 'env(safe-area-inset-top, 18px)' }}>
          {step >= 4 && (
            <div style={{ paddingTop: 18 }}>
              <TopBar accent={accent} step={step} onBack={back} lang={lang} />
            </div>
          )}
        </div>

        {/* Sliding screens */}
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
          <SlidingTrack step={step} count={7}>
            <PanelWrap>{null}</PanelWrap>
            <PanelWrap>
              <ScreenRent accent={accent} t={t} lang={lang} setLang={setLang} active={step === 1} cabinet={cabinet} cabStatus={cabStatus} demoMode={demoMode}
                flow={walletFlow} loadingFlow={loadingFlow} cardBusy={paying && !stripeFlow}
                onCard={paying ? null : goPay}
                onWalletSuccess={onStripeSuccess}
                onWalletError={(m) => setStripeError(m)} />
              {stripeFlow && (
                <StripePayOverlay
                  accent={accent}
                  t={t}
                  lang={lang}
                  flow={stripeFlow}
                  onSuccess={onStripeSuccess}
                  onCancel={onStripeCancel}
                />
              )}
              {demoNote && (
                <div role="dialog" onClick={() => setDemoNote(false)} style={{ position: 'absolute', inset: 0, zIndex: 30, background: 'rgba(17,17,17,0.35)', display: 'flex', alignItems: 'flex-end' }}>
                  <div style={{ background: '#fff', width: '100%', borderRadius: '22px 22px 0 0', padding: '26px 22px 30px', fontFamily: '"Inter", system-ui, sans-serif' }}>
                    <div style={{ fontSize: 19, fontWeight: 700, color: '#111' }}>{lang === 'en' ? 'This is a demo' : lang === 'es' ? 'Esto es una demostración' : 'Isto é uma demonstração'}</div>
                    <div style={{ fontSize: 14.5, color: '#555', marginTop: 8, lineHeight: 1.5 }}>{lang === 'en' ? 'Nothing is charged here. To rent a powerbank, scan the QR on a GOAT Charge station.' : lang === 'es' ? 'Aquí no se cobra nada. Para alquilar una powerbank, escanea el QR de una estación GOAT Charge.' : 'Aqui não é cobrado nada. Para alugar uma powerbank, lê o QR numa estação GOAT Charge.'}</div>
                    <button onClick={() => setDemoNote(false)} style={{ marginTop: 18, width: '100%', height: 50, borderRadius: 14, border: 0, background: '#111', color: '#fff', fontSize: 15, fontWeight: 600, cursor: 'pointer' }}>OK</button>
                  </div>
                </div>)}
              {stripeError && !stripeFlow && (
                <StripeErrorBanner
                  message={stripeError}
                  lang={lang}
                  onDismiss={() => setStripeError(null)}
                />
              )}
            </PanelWrap>
            <PanelWrap>{null}</PanelWrap>
            <PanelWrap>{null}</PanelWrap>
            <PanelWrap><ScreenSuccess accent={accent} restart={restart} onGoToLive={goToLiveSession} t={t} lang={lang} demoMode={demoMode} rental={rental} /></PanelWrap>
            <PanelWrap>
              <ScreenLive accent={accent} t={t} lang={lang}
                demoMode={demoMode}
                rental={rental}
                onReturn={simulateReturn}
                sessionStartMs={sessionStartMs || Date.now()} />
            </PanelWrap>
            <PanelWrap>
              <ScreenFinal accent={accent} t={t} lang={lang}
                sessionStartMs={sessionStartMs || Date.now()}
                sessionEndMs={sessionEndMs || Date.now()}
                rental={rental}
                restart={restart} />
            </PanelWrap>
          </SlidingTrack>
        </div>
        </>)}
      </div>
    </div>
  );
}


// ── Speedometer burst: plays on each forward step (Start → Deposit → Payment) ──
const SPEEDO_MAX = 300;
function Speedometer({ from, to, accent, onDone }) {
  const [v, setV] = React.useState(from);
  const [out, setOut] = React.useState(false);
  React.useEffect(() => {
    let raf, t0;
    const dur = 950;
    const tick = (ts) => {
      if (!t0) t0 = ts;
      const p = Math.min(1, (ts - t0) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      setV(from + (to - from) * e);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    try { navigator.vibrate && navigator.vibrate([18, 40, 18]); } catch (e) {}
    const a = setTimeout(() => setOut(true), 1150);
    const b = setTimeout(() => onDone && onDone(), 1500);
    return () => { cancelAnimationFrame(raf); clearTimeout(a); clearTimeout(b); };
  }, []);
  const R = 96, C = 2 * Math.PI * R, ARC = C * (2 / 3);
  const frac = Math.max(0, Math.min(1, v / SPEEDO_MAX));
  const ang = -120 + frac * 240;
  const ticks = [];
  for (let s = 0; s <= SPEEDO_MAX; s += 15) {
    const a = (-120 + (s / SPEEDO_MAX) * 240) * Math.PI / 180;
    const major = s % 60 === 0;
    const r1 = major ? 76 : 81, r2 = 87;
    ticks.push(
      <line key={s} x1={120 + r1 * Math.sin(a)} y1={120 - r1 * Math.cos(a)} x2={120 + r2 * Math.sin(a)} y2={120 - r2 * Math.cos(a)}
        stroke={s >= 260 ? '#FF5B2E' : s <= v ? accent : 'rgba(17,17,17,0.35)'} strokeWidth={major ? 2.4 : 1.2} strokeLinecap="round" />
    );
    if (major) ticks.push(
      <text key={'l' + s} x={120 + 64 * Math.sin(a)} y={120 - 64 * Math.cos(a) + 3.5} textAnchor="middle"
        style={{ fontFamily: '"Inter", system-ui, sans-serif', fontSize: 9, fill: 'rgba(17,17,17,0.55)' }}>{s}</text>
    );
  }
  return (
    <div aria-hidden="true" style={{
      position: 'absolute', inset: 0, zIndex: 50, pointerEvents: 'none',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.78), rgba(255,255,255,0.55) 70%)',
      backdropFilter: 'blur(3px)', WebkitBackdropFilter: 'blur(3px)',
      opacity: out ? 0 : 1, transition: 'opacity 340ms ease',
      animation: 'speedoIn 220ms ease-out both'
    }}>
      <div style={{ position: 'relative', width: 240, height: 240, transform: out ? 'scale(1.08)' : 'scale(1)', transition: 'transform 340ms ease' }}>
        <svg width="240" height="240" viewBox="0 0 240 240" style={{ display: 'block', overflow: 'visible' }}>
          <circle cx="120" cy="120" r={R} fill="none" stroke="rgba(17,17,17,0.10)" strokeWidth="7"
            strokeDasharray={`${ARC} ${C}`} transform="rotate(150 120 120)" strokeLinecap="round" />
          <circle cx="120" cy="120" r={R} fill="none" stroke={accent} strokeWidth="7"
            strokeDasharray={`${ARC * frac} ${C}`} transform="rotate(150 120 120)" strokeLinecap="round"
            style={{ filter: `drop-shadow(0 0 8px ${accent})` }} />
          {ticks}
          <g transform={`rotate(${ang} 120 120)`}>
            <line x1="120" y1="132" x2="120" y2="44" stroke="#FF5B2E" strokeWidth="3" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 6px rgba(255,91,46,0.8))' }} />
          </g>
          <circle cx="120" cy="120" r="8" fill="#FFFFFF" stroke="#FF5B2E" strokeWidth="2.5" />
        </svg>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center' }}>
          <div style={{ fontFamily: '"Inter", system-ui, sans-serif', fontSize: 40, fontWeight: 600, lineHeight: 1, color: PAL.bone, letterSpacing: '-0.04em', fontVariantNumeric: 'tabular-nums', textShadow: `0 0 18px ${accent}66` }}>{Math.round(v)}</div>
          <div style={{ fontFamily: '"Inter", system-ui, sans-serif', fontSize: 10, letterSpacing: '0.2em', color: accent, marginTop: 4 }}>KM/H</div>
        </div>
      </div>
    </div>
  );
}

// ── Not-found / no-QR screen ────────────────────────────────
function NoCabinetScreen({ accent, qr, lang, setLang }) {
  const isPT = lang === 'pt'; const isES = lang === 'es';
  return (
    <div style={{
      flex: 1, display: 'flex', flexDirection: 'column',
      color: PAL.bone, fontFamily: '"Inter", system-ui',
      paddingTop: 'env(safe-area-inset-top, 18px)',
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        gap: 8, padding: '22px 24px 0',
      }}>
        <Mono style={{ color: PAL.bone3 }}>
          {!qr ? 'Goat Spaces' : isES ? 'Goat Spaces · error' : isPT ? 'Goat Spaces · erro' : 'Goat Spaces · error'}
        </Mono>
        <LangSwitcher lang={lang} setLang={setLang} />
      </div>

      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'flex-start',
        padding: '0 28px',
      }}>
        <div style={{
          width: 56, height: 56, borderRadius: 18,
          background: 'rgba(255,91,46,0.10)',
          border: '1px solid rgba(255,91,46,0.35)',
          color: '#FF5B2E',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginBottom: 22,
        }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <path d="M12 8v5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
            <circle cx="12" cy="16.5" r="1.2" fill="currentColor"/>
            <path d="M12 3 L22 20 H2 Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" fill="none"/>
          </svg>
        </div>

        <div style={{
          fontFamily: '"Inter", system-ui',
          fontSize: 30, fontWeight: 600, letterSpacing: '-0.025em',
          lineHeight: 1.1, marginBottom: 14,
        }}>
          {!qr ? (isES ? 'Escanea el código QR de la estación.' : isPT ? 'Lê o QR code da estação.' : 'Scan the station QR code.') : isES ? 'Estación no reconocida.' : isPT ? 'Estação não reconhecida.' : 'Station not recognised.'}
        </div>
        <div style={{
          fontSize: 14, color: PAL.bone2, lineHeight: 1.5,
          letterSpacing: '-0.005em', marginBottom: 18,
          maxWidth: 360,
        }}>
          {!qr ? (isES ? 'Para alquilar una powerbank, apunta la cámara del móvil al código QR de una estación Goat Spaces.' : isPT ? 'Para alugar uma powerbank, aponta a câmara do telemóvel para o QR code numa estação Goat Spaces.' : 'To rent a powerbank, point your phone camera at the QR code on a Goat Spaces station.') : isES ? 'El código QR que has leído no corresponde a ninguna estación Goat Spaces activa. Comprueba que estás usando una de nuestras estaciones.' : isPT
            ? 'O QR code que leste não corresponde a nenhuma das estações Goat Spaces ativas. Verifica se estás a usar uma das nossas estações.'
            : 'The QR code you scanned doesn’t match any active Goat Spaces station. Make sure you scanned a code on one of our stations.'}
        </div>

        {qr && <div style={{
          padding: '10px 14px', borderRadius: 12,
          background: 'rgba(17,17,17,0.04)',
          border: `1px solid ${PAL.line2}`,
          fontFamily: '"Inter", system-ui, sans-serif',
          fontSize: 11, color: PAL.bone3,
          letterSpacing: '0.04em',
        }}>
          {isES || isPT ? 'Código:' : 'Code:'} <span style={{ color: PAL.bone }}>{qr}</span>
        </div>}
      </div>

      <div style={{ padding: '18px 22px 30px', flexShrink: 0 }}>
        <a href="https://goatcharge.com" style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '16px 18px', borderRadius: 22,
          background: accent, color: PAL.ink, textDecoration: 'none',
          fontFamily: '"Inter", system-ui',
          fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em',
        }}>
          {isES ? 'Ir a goatcharge.com' : isPT ? 'Ir para goatcharge.com' : 'Go to goatcharge.com'}
        </a>
      </div>
    </div>
  );
}

// SlidingTrack — shows only the active panel. (CSS transitions cause computed
// styles to never settle in this sandbox iframe, so we render abrupt switches
// rather than animated ones — content composition still feels fine.)
function SlidingTrack({ step, count, children }) {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      {React.Children.map(children, (child, i) => {
        const active = i === step;
        return (
          <div key={i} style={{
            position: 'absolute', inset: 0,
            display: active ? 'block' : 'none'
          }}>
            {child}
          </div>);

      })}
    </div>);

}

function PanelWrap({ children }) {
  return (
    <div style={{ width: '100%', height: '100%', flexShrink: 0, position: 'relative' }}>
      {children}
    </div>);

}

function PayingOverlay({ accent, t }) {
  return (
    <div style={{
      position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.85)',
      backdropFilter: 'blur(6px)', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', gap: 16
    }}>
      <Spinner color={accent} size={36} />
      <Mono style={{ fontSize: 11, color: PAL.bone2 }}>{t.confirming}</Mono>
    </div>);

}

// ── Stripe Payment Element overlay ──────────────────────────
// Mounts the Stripe Payment Element with the clientSecret returned by
// /checkout. The customer enters their card (or MBWay / Apple Pay,
// auto-detected) and confirms. On success → onSuccess(); on cancel → onCancel().
function StripePayOverlay({ accent, t, lang, flow, onSuccess, onCancel }) {
  const mountRef = React.useRef(null);
  const stripeRef = React.useRef(null);
  const elementsRef = React.useRef(null);
  const [loading, setLoading] = React.useState(true);
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState(null);

  // Stripe.js loads live from js.stripe.com; wait for it (up to 15s) before mounting.
  const [stripeReady, setStripeReady] = React.useState(typeof window.Stripe === 'function');
  React.useEffect(() => {
    if (stripeReady) return;
    const t0 = Date.now();
    const iv = setInterval(() => {
      if (typeof window.Stripe === 'function') { clearInterval(iv); setStripeReady(true); }
      else if (Date.now() - t0 > 15000) {
        clearInterval(iv); setLoading(false);
        setError(lang === 'es' ? 'No se pudo cargar el pago. Comprueba tu conexión y vuelve a intentarlo.' : lang === 'pt' ? 'Não foi possível carregar o pagamento. Verifica a tua ligação à internet e tenta outra vez.' : 'Could not load the payment. Check your connection and try again.');
      }
    }, 200);
    return () => clearInterval(iv);
  }, [stripeReady]);

  React.useEffect(() => {
    if (!stripeReady) return;
    const stripe = window.__goatStripe || (window.__goatStripe = window.Stripe(STRIPE_PUBLISHABLE_KEY));
    stripeRef.current = stripe;
    const elements = stripe.elements({
      clientSecret: flow.clientSecret,
      appearance: {
        theme: 'stripe',
        variables: {
          colorPrimary:      '#161616',
          colorBackground:   '#FFFFFF',
          colorText:         '#111111',
          colorTextSecondary:'#5F5F5A',
          colorDanger:       '#D14343',
          fontFamily:        '"Inter", system-ui, sans-serif',
          fontSizeBase:      '15px',
          spacingUnit:       '4px',
          borderRadius:      '12px',
        },
        rules: {
          '.Input': {
            backgroundColor: 'rgba(17,17,17,0.04)',
            border:          '1px solid rgba(17,17,17,0.10)',
            color:           '#111111',
          },
          '.Input:focus': {
            borderColor: '#161616',
            boxShadow:   '0 0 0 1px #161616',
          },
          '.Label': {
            color:         '#5F5F5A',
            fontSize:      '11px',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            fontWeight:    '500',
          },
        },
      },
    });
    elementsRef.current = elements;
    const paymentElement = elements.create('payment', {
      layout: 'tabs',
      wallets: { applePay: 'never', googlePay: 'never' },
      fields: { billingDetails: { email: 'never' } },
    });
    let ready = false;
    paymentElement.on('ready', () => { ready = true; setLoading(false); });
    paymentElement.on('loaderror', e => {
      setError(e.error?.message || 'Failed to load payment form');
      setLoading(false);
    });
    paymentElement.mount(mountRef.current);
    // If the form never shows up (weak network, blocked Stripe), stop the spinner and say so.
    const to = setTimeout(() => {
      if (ready) return;
      setLoading(false);
      setError(lang === 'es' ? 'El formulario de pago está tardando demasiado. Comprueba tu conexión y vuelve a intentarlo.' : lang === 'pt' ? 'O formulário de pagamento está a demorar demasiado. Verifica a tua ligação à internet e tenta outra vez.' : 'The payment form is taking too long. Check your connection and try again.');
    }, 15000);
    return () => { clearTimeout(to); try { paymentElement.unmount(); } catch {} };
  }, [flow.clientSecret, stripeReady]);

  const submit = async () => {
    if (submitting) return;
    setSubmitting(true);
    setError(null);
    const stripe = stripeRef.current;
    const elements = elementsRef.current;
    if (!stripe || !elements) {
      setSubmitting(false);
      setError('Stripe not ready');
      return;
    }
    const result = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: window.location.origin + window.location.pathname + '?s=' + encodeURIComponent((new URL(window.location.href)).searchParams.get('s') || flow.qr || localStorage.getItem('goat_last_qr') || ''),
        payment_method_data: { billing_details: { email: null } },
      },
      redirect: 'if_required',
    });
    if (result.error) {
      setError(result.error.message || 'Payment failed');
      setSubmitting(false);
      return;
    }
    // PaymentIntent is now requires_capture (deposit on hold). The Worker's
    // /webhook/stripe will call Bajie /rent to release the powerbank.
    onSuccess(result.paymentIntent);
  };

  const depEur = (flow.deposit / 100).toFixed(2).replace('.', ',') + ' €';
  const depEurEn = '€' + (flow.deposit / 100).toFixed(2);
  const priceLabel = lang === 'es' ? 'PowerBank GOAT · 1 € / 30 min' : lang === 'pt' ? 'PowerBank GOAT · 1 € / 30 min' : 'PowerBank GOAT · €1 / 30 min';
  const depositLabel = lang === 'es'
    ? `Reservamos ${depEur} en tu tarjeta (no es un cobro). Al final cobramos solo el tiempo usado y liberamos el resto.`
    : lang === 'pt'
    ? `Reservamos ${depEur} no teu cartão (não é uma cobrança). No fim cobramos só o tempo usado e libertamos o resto.`
    : `We hold ${depEurEn} on your card (not a charge). At the end we only charge the time used and release the rest.`;

  return (
    <div style={{
      position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.95)',
      backdropFilter: 'blur(10px)', display: 'flex', flexDirection: 'column',
      zIndex: 50, animation: 'pop 220ms ease',
    }}>
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '18px 22px 12px', borderBottom: '1px solid rgba(17,17,17,0.08)',
      }}>
        <div>
          <Mono style={{ display: 'block', marginBottom: 4 }}>
            {lang === 'es' ? 'Pago' : lang === 'pt' ? 'Pagamento' : 'Payment'}
          </Mono>
          <div style={{
            fontFamily: '"Inter", system-ui', fontSize: 18, fontWeight: 500,
            color: PAL.bone, letterSpacing: '-0.02em',
          }}>{priceLabel}</div>
        </div>
        <button onClick={onCancel} disabled={submitting} style={{
          background: 'transparent', border: 0, padding: 8, cursor: 'pointer',
          color: PAL.bone2, opacity: submitting ? 0.4 : 1,
        }} aria-label="Close">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M6 6 L18 18 M6 18 L18 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      {/* Stripe Element mount + loading */}
      <div style={{
        flex: 1, overflowY: 'auto', padding: '18px 22px',
        WebkitOverflowScrolling: 'touch',
      }}>
        {loading && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, padding: '40px 0' }}>
            <Spinner color={accent} size={32} />
            <Mono style={{ color: PAL.bone3 }}>
              {lang === 'es' ? 'Cargando formulario seguro…' : lang === 'pt' ? 'A carregar formulário seguro…' : 'Loading secure form…'}
            </Mono>
          </div>
        )}
        <div ref={mountRef} style={{ display: loading ? 'none' : 'block' }} />

        {error && (
          <div style={{
            marginTop: 14, padding: '12px 14px', borderRadius: 12,
            background: 'rgba(209,67,67,0.08)',
            border: '1px solid rgba(209,67,67,0.35)',
            color: '#C0392B', fontSize: 13,
          }}>{error}</div>
        )}

        <div style={{
          marginTop: 16, padding: '12px 14px', borderRadius: 12, background: 'rgba(43,154,72,0.08)',
          fontSize: 13.5, color: PAL.bone2, lineHeight: 1.45,
        }}>
          {depositLabel}
        </div>
      </div>

      {/* CTA */}
      <div style={{ padding: '10px 22px 30px', flexShrink: 0 }}>
        <button onClick={submit} disabled={submitting || loading} style={{
          width: '100%', padding: '16px 18px', borderRadius: 16,
          background: (submitting || loading) ? 'rgba(43,154,72,0.4)' : accent,
          color: PAL.ink, border: 0, cursor: (submitting || loading) ? 'wait' : 'pointer',
          fontFamily: '"Inter", system-ui', fontSize: 16, fontWeight: 600,
          letterSpacing: '-0.01em', display: 'flex', alignItems: 'center',
          justifyContent: 'center', gap: 10, transition: 'all 180ms',
        }}>
          {submitting ? (
            <>
              <Spinner color={PAL.ink} size={16} />
              <span>{lang === 'es' ? 'Confirmando…' : lang === 'pt' ? 'A confirmar…' : 'Confirming…'}</span>
            </>
          ) : (
            <>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <rect x="5" y="11" width="14" height="10" rx="2" stroke={PAL.ink} strokeWidth="2"/>
                <path d="M8 11 V8 a4 4 0 018-0" stroke={PAL.ink} strokeWidth="2"/>
              </svg>
              <span>
                {lang === 'en' ? 'Hold ' + depEurEn : 'Reservar ' + depEur}
              </span>
            </>
          )}
        </button>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: 8, marginTop: 12,
        }}>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
            <rect x="5" y="11" width="14" height="10" rx="2" stroke={PAL.bone3} strokeWidth="2"/>
            <path d="M8 11 V8 a4 4 0 018-0" stroke={PAL.bone3} strokeWidth="2"/>
          </svg>
          <Mono style={{ fontSize: 9 }}>
            {lang === 'es' ? 'Pago seguro · Stripe' : lang === 'pt' ? 'Pagamento seguro · Stripe' : 'Secured by Stripe'}
          </Mono>
        </div>
      </div>
    </div>
  );
}

function StripeErrorBanner({ message, lang, onDismiss }) {
  return (
    <div style={{
      position: 'absolute', left: 18, right: 18, bottom: 110,
      padding: '14px 16px', borderRadius: 14,
      background: 'rgba(209,67,67,0.08)',
      border: '1px solid rgba(209,67,67,0.4)',
      backdropFilter: 'blur(6px)', display: 'flex', gap: 10, alignItems: 'flex-start',
      animation: 'pop 220ms ease',
    }}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0, marginTop: 1 }}>
        <circle cx="12" cy="12" r="9" stroke="#C0392B" strokeWidth="2"/>
        <path d="M12 8 V13 M12 16 V17" stroke="#C0392B" strokeWidth="2" strokeLinecap="round"/>
      </svg>
      <div style={{ flex: 1 }}>
        <div style={{
          fontFamily: '"Inter", system-ui', fontSize: 13, color: '#C0392B',
          letterSpacing: '-0.005em', lineHeight: 1.4, fontWeight: 500,
        }}>
          {friendlyError(message, lang)}
        </div>
        <Mono style={{ marginTop: 4, color: PAL.bone3, fontSize: 9 }}>{String(message)}</Mono>
      </div>
      <button onClick={onDismiss} style={{
        background: 'transparent', border: 0, padding: 4, cursor: 'pointer', color: '#C0392B',
      }} aria-label="Dismiss">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
          <path d="M6 6 L18 18 M6 18 L18 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </button>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);