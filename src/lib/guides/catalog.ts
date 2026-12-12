export type EmbeddedToolId =
  | "freelance_rate"
  | "mx_tax"
  | "gateway_fees"
  | "usd_collection"
  | "whatsapp_messages"
  | "payment_card";

export interface GuidePricingModel {
  model: string;
  typicalRangeMxn: string;
  whenToUse: string;
}

export interface GuideHowToStep {
  title: string;
  detail: string;
}

export interface GuideFaq {
  question: string;
  answer: string;
}

export interface GuidePageData {
  slug: string;
  category: "oficio" | "situacion";
  title: string;
  h1: string;
  metaDescription: string;
  targetKeyword: string;
  introSummary: string;
  embeddedTool: EmbeddedToolId;
  defaultConcept?: string;
  defaultAmount?: number;
  defaultHours?: number;
  priceRangeMx: string;
  recommendedAdvanceScheme: string;
  pricingModels: GuidePricingModel[];
  howToSteps: GuideHowToStep[];
  checklist: string[];
  commonMistakes: string[];
  cotizaGratisSlug?: string;
  xiknalTriggerId: string;
  xiknalRegime?: "626" | "612" | "605";
  xiknalPitchTitle: string;
  xiknalPitchDescription: string;
  relatedSlugs: string[];
  faqs: GuideFaq[];
  orientativeLegalNote?: string;
}

export const GUIDES_CATALOG: readonly GuidePageData[] = [
  {
    slug: "diseno-grafico",
    category: "oficio",
    title: "Cómo cobrar diseño gráfico y logotipos en México",
    h1: "Cómo cobrar diseño gráfico y logotipos en México (tarifas 2026)",
    metaDescription:
      "Calcula cuánto cobrar por diseño gráfico, identidad de marca o logotipos en México. Rangos reales MXN, esquema de anticipo, retenciones RESICO y cobro CoDi 0%.",
    targetKeyword: "cómo cobrar diseño gráfico y logotipos en México",
    introSummary:
      "Evita cotizar logotipos al tanteo o regalar rondas infinitas de cambios. Calcula tu tarifa real por hora o proyecto, protege tus archivos editables contra pago CoDi y factura sin perder retenciones.",
    embeddedTool: "freelance_rate",
    defaultConcept: "Identidad visual y manual de marca",
    defaultAmount: 18000,
    defaultHours: 24,
    priceRangeMx: "$8,000 – $45,000 MXN",
    recommendedAdvanceScheme: "50% anticipo / 50% contra entrega de editables",
    pricingModels: [
      {
        model: "Logotipo + guía básica de uso",
        typicalRangeMxn: "$6,500 – $14,000 MXN",
        whenToUse: "Emprendedores o negocios locales que arrancan.",
      },
      {
        model: "Identidad visual completa (manual + papelería)",
        typicalRangeMxn: "$15,000 – $35,000 MXN",
        whenToUse: "Pymes en crecimiento que requieren consistencia de marca.",
      },
      {
        model: "Iguala mensual de piezas / social media",
        typicalRangeMxn: "$9,000 – $22,000 MXN/mes",
        whenToUse: "Clientes con volumen constante de campañas y banners.",
      },
    ],
    howToSteps: [
      {
        title: "Calcula tu hora mínima rentable",
        detail:
          "Incluye software creativo, depreciación de equipo, días no facturables de prospección y margen de utilidad antes de poner precio.",
      },
      {
        title: "Acota alcances y rondas de ajuste por escrito",
        detail:
          "Define claramente número de propuestas iniciales (ej. 2 rutas conceptuales) y máximo 2 rondas de cambios incluidos.",
      },
      {
        title: "Cobra 50% de anticipo antes de bocetar",
        detail:
          "Nunca inicies la etapa creativa de palabra; reserva fechas de estudio una vez reflejado el depósito.",
      },
      {
        title: "Protege los editables finales en Bóveda CoDi",
        detail:
          "Comparte vista previa con marca de agua y libera el ZIP (.ai, .svg, fuentes y manual) automáticamente al pagarse el saldo por CoDi 0%.",
      },
    ],
    checklist: [
      "Especificar que los archivos editables (.AI/.SVG/.FIG) se entregan únicamente al liquidar el 100%.",
      "Cobrar rondas extra de cambios por hora o bloque fijo previamente autorizado.",
      "Si el cliente es Persona Moral y estás en RESICO, sumar IVA 16% y contemplar retención 1.25% ISR + 2/3 IVA.",
      "Separar licencias de tipografías de pago o bancos de stock del honorario creativo.",
    ],
    commonMistakes: [
      "Cotizar un «logo rápido» en $800 MXN sin contemplar horas de juntas y correcciones.",
      "Enviar los vectores finales en alta resolución antes de que caiga la transferencia del saldo.",
      "No aclarar que el costo no incluye registro de marca ante el IMPI ni impresión física.",
    ],
    cotizaGratisSlug: "diseno-grafico",
    xiknalTriggerId: "guide_diseno_grafico",
    xiknalPitchTitle: "Cierra proyectos de branding con contrato y propiedad intelectual clara",
    xiknalPitchDescription:
      "Con Xiknal envías propuesta visual, firmas contrato SHA-256 que protege tus derechos de autor hasta liquidar, cobras por SPEI 0% y timbras CFDI 4.0.",
    relatedSlugs: ["desarrollo-web", "anticipo-por-whatsapp", "con-resico-y-retenciones"],
    faqs: [
      {
        question: "¿Cuánto cobrar por un logotipo profesional en México?",
        answer:
          "Para un freelancer independiente, un paquete básico de logotipo suele ir de $6,500 a $14,000 MXN, mientras que una identidad visual completa para Pyme oscila entre $15,000 y $45,000 MXN según entregables y experiencia.",
      },
      {
        question: "¿Los diseños se entregan antes o después de cobrar?",
        answer:
          "Durante revisiones se comparten únicamente vistas previas en baja resolución o con marca de agua. Los archivos vectoriales finales se liberan solo tras confirmar el saldo total.",
      },
      {
        question: "¿Debo cobrar IVA si diseño para una empresa?",
        answer:
          "Sí. Si estás en RESICO o PFAE y facturas en México, el servicio causa 16% de IVA y la Persona Moral retendrá 2/3 del IVA más 1.25% (RESICO) o 10% (PFAE) de ISR.",
      },
    ],
  },
  {
    slug: "desarrollo-web",
    category: "oficio",
    title: "Cómo cobrar desarrollo web y software en México",
    h1: "Cómo cobrar por hacer una página web o software en México",
    metaDescription:
      "Guía práctica de tarifas para desarrollo web, landing pages, ecommerce y software a la medida en México. Esquemas 40/30/30, entregables protegidos y cálculo fiscal.",
    targetKeyword: "cómo cobrar por hacer una página web en México",
    introSummary:
      "El desarrollo web falla financieramente cuando mezclas horas de soporte infinito, dominios pagados de tu bolsa o cambios de alcance gratis. Estructura hitos claros y cobra sin ceder márgenes en comisiones.",
    embeddedTool: "freelance_rate",
    defaultConcept: "Desarrollo de sitio web corporativo en Next.js",
    defaultAmount: 32000,
    defaultHours: 45,
    priceRangeMx: "$15,000 – $90,000+ MXN",
    recommendedAdvanceScheme: "40% inicio / 30% staging aprobado / 30% pase a producción",
    pricingModels: [
      {
        model: "Landing page de alta conversión",
        typicalRangeMxn: "$9,500 – $22,000 MXN",
        whenToUse: "Campañas específicas, validaciones MVP o servicios locales.",
      },
      {
        model: "Sitio corporativo CMS / Ecommerce",
        typicalRangeMxn: "$22,000 – $55,000 MXN",
        whenToUse: "Empresas con catálogo, blog o pasarela integrada.",
      },
      {
        model: "Aplicación web / sistema a medida",
        typicalRangeMxn: "$50,000 – $180,000+ MXN",
        whenToUse: "Flujos internos, integraciones API o paneles multiusuario.",
      },
    ],
    howToSteps: [
      {
        title: "Estima horas por módulo + 20% de colchón QA",
        detail:
          "Divide diseño UI, desarrollo frontend/backend, integraciones y pruebas responsivas antes de dar una cifra cerrada.",
      },
      {
        title: "Divide en 3 hitos ligados a entregas verificables",
        detail:
          "Trabaja con 40% al arrancar, 30% al aprobar el ambiente de pruebas (staging) y 30% antes de publicar en dominio productivo.",
      },
      {
        title: "Separa licencias y hosting a nombre del cliente",
        detail:
          "Registra dominio, Vercel/AWS, pasarelas o correos corporativos con la tarjeta del cliente desde el día uno.",
      },
      {
        title: "Publica o entrega credenciales solo al liquidar",
        detail:
          "Usa una Bóveda CoDi (/nuevo) para liberar el enlace de repositorio o credenciales de producción justo al recibir el último hito.",
      },
    ],
    checklist: [
      "Fijar fecha límite para que el cliente entregue textos, logos y fotos (evita proyectos atorados meses).",
      "Definir ventana de garantía técnica post-lanzamiento (ej. 15 días sobre bugs del alcance original).",
      "Cotizar mantenimiento mensual o bolsa de horas aparte de la entrega inicial.",
      "Evitar pasarelas con tarjeta en montos altos: ahorrarás 3.6%+ cobrando vía SPEI o CoDi.",
    ],
    commonMistakes: [
      "Migrar el sitio al dominio del cliente antes de recibir el pago final.",
      "Aceptar «agregar un carrito o panel administrativo rápido» dentro de una landing page cerrada.",
      "Absorber en tu precio comisiones de PayPal/Stripe sobre proyectos de $30,000+ MXN.",
    ],
    cotizaGratisSlug: "desarrollo-web",
    xiknalTriggerId: "guide_desarrollo_web",
    xiknalPitchTitle: "Formaliza hitos de software con contratos digitales y cobros SPEI 0%",
    xiknalPitchDescription:
      "Xiknal automatiza tus hitos 40/30/30, firma electrónica con validez legal en México y facturación CFDI 4.0 sin portales complejos.",
    relatedSlugs: ["por-spei-sin-comisiones", "en-dolares-desde-mexico", "diseno-grafico"],
    faqs: [
      {
        question: "¿Cuánto cuesta desarrollar una página web profesional en México?",
        answer:
          "Una landing page profesional ronda entre $9,500 y $22,000 MXN; un sitio corporativo o tienda en línea entre $22,000 y $55,000 MXN; y software a la medida parte generalmente desde $50,000 MXN.",
      },
      {
        question: "¿Quién debe pagar el dominio y el hosting?",
        answer:
          "Siempre es recomendable que el cliente pague directamente su dominio y hosting con su propia tarjeta para evitar adeudos recurrentes y problemas de propiedad.",
      },
      {
        question: "¿Conviene cobrar desarrollo web por hora o por proyecto?",
        answer:
          "Para alcance muy claro conviene precio cerrado por hitos calculado internamente con tu tarifa por hora; para soporte evolutivo o proyectos con requerimientos cambiantes, iguala mensual o bolsa de horas.",
      },
    ],
  },
  {
    slug: "fotografia-y-video",
    category: "oficio",
    title: "Cómo cobrar fotografía y video en México",
    h1: "Cómo cobrar sesión de fotos y producción de video en México",
    metaDescription:
      "Tarifas reales de fotografía y video en México (eventos, producto, corporativo). Cómo cobrar anticipos, derechos de uso, viáticos y entrega protegida CoDi.",
    targetKeyword: "cómo cobrar sesión de fotos y video para eventos",
    introSummary:
      "En foto y video no solo vendes las horas con cámara en mano: cobras traslado, desgaste de equipo, selección, edición y entrega. Aprende a blindar tu fecha y entregar galerías solo tras liquidar.",
    embeddedTool: "freelance_rate",
    defaultConcept: "Cobertura fotográfica y video resumen de evento",
    defaultAmount: 14500,
    defaultHours: 16,
    priceRangeMx: "$6,000 – $35,000 MXN",
    recommendedAdvanceScheme: "50% apartado de fecha / 50% antes de liberar galería final",
    pricingModels: [
      {
        model: "Sesión comercial / retrato o producto (media jornada)",
        typicalRangeMxn: "$4,500 – $12,000 MXN",
        whenToUse: "Marcas personales, restaurantes, ecommerce o catálogos.",
      },
      {
        model: "Cobertura de evento (foto + reel vertical)",
        typicalRangeMxn: "$10,000 – $28,000 MXN",
        whenToUse: "Eventos corporativos, lanzamientos o celebraciones privadas.",
      },
      {
        model: "Video institucional / campaña publicitaria",
        typicalRangeMxn: "$18,000 – $55,000 MXN",
        whenToUse: "Producción con guion, iluminación, audio y colorización.",
      },
    ],
    howToSteps: [
      {
        title: "Suma horas de shooting + horas de edición",
        detail:
          "Una jornada de 4 horas grabando suele implicar entre 6 y 12 horas de respaldo, selección, retoque y render.",
      },
      {
        title: "Bloquea la fecha únicamente con anticipo pagado",
        detail:
          "Sin el 50% depositado la fecha sigue abierta; aclara política de reagendamiento o cancelación en tu cotización.",
      },
      {
        title: "Muestra galería con marca de agua o baja resolución",
        detail:
          "Permite que el cliente apruebe selección sin descargar fotos limpias antes del segundo pago.",
      },
      {
        title: "Libera el enlace de descarga original al liquidar",
        detail:
          "Sube tu carpeta de Drive/Dropbox o archivo ZIP en Bóveda CoDi (/nuevo) para que el cliente pague y descargue al segundo.",
      },
    ],
    checklist: [
      "Cotizar aparte viáticos, renta de equipo especializado, locación o maquillista.",
      "Definir cantidad exacta de fotos editadas y duración/formatos del video final.",
      "Aclarar tiempo de almacenamiento en la nube tras la entrega (ej. 30 días).",
      "Si son clientes frecuentes por WhatsApp, envía una Ficha Visual PNG limpia con tu CLABE.",
    ],
    commonMistakes: [
      "Apartar un sábado completo de palabra y que el cliente cancele un día antes.",
      "Entregar todas las fotos RAW sin costo adicional ni límite de ediciones.",
      "Mandar el link abierto de Google Drive confiando en «el lunes te deposito».",
    ],
    cotizaGratisSlug: "fotografia-y-video",
    xiknalTriggerId: "guide_fotografia_video",
    xiknalPitchTitle: "Aparta fechas con anticipo y cláusulas de cancelación firmadas",
    xiknalPitchDescription:
      "Xiknal protege tu calendario con contratos electrónicos vinculantes, cobro de anticipo sin comisiones y facturación lista para agencias o empresas.",
    relatedSlugs: ["anticipo-por-whatsapp", "diseno-grafico", "factura-vencida-sin-perder-cliente"],
    faqs: [
      {
        question: "¿Qué porcentaje de anticipo pedir para una sesión o evento?",
        answer:
          "El estándar profesional en México es 50% no reembolsable para bloquear la fecha en agenda y el 50% restante el día del evento o previo a entregar los archivos finales editados.",
      },
      {
        question: "¿Cómo entrego fotos o videos sin miedo a que no me liquiden?",
        answer:
          "Sube una selección previa con marca de agua o usa la Bóveda CoDi de ComoCobrar.com para ocultar el enlace final de Drive/WeTransfer hasta que el webhook confirme el pago.",
      },
      {
        question: "¿Conviene entregar los archivos RAW?",
        answer:
          "Por regla general se entregan únicamente las fotografías finales procesadas en JPG alta resolución; los archivos RAW son material de trabajo y solo se venden con tarifa y licencia específica.",
      },
    ],
  },
  {
    slug: "marketing-digital",
    category: "oficio",
    title: "Cómo cobrar marketing digital y redes sociales en México",
    h1: "Cómo cobrar gestión de redes sociales y marketing digital en México",
    metaDescription:
      "Modelos de cobro para community managers, pauta en Meta/Google Ads e igualas mensuales en México. Evita mezclar tu honorario con la inversión publicitaria.",
    targetKeyword: "cómo cobrar gestión de redes sociales y ads",
    introSummary:
      "El error más costoso en marketing digital es mezclar tu honorario con el presupuesto de pauta o trabajar meses vencidos sin fecha fija de corte. Aprende a estructurar igualas claras y cobrar en tiempo.",
    embeddedTool: "freelance_rate",
    defaultConcept: "Iguala mensual de marketing digital y gestión de pauta",
    defaultAmount: 14000,
    defaultHours: 25,
    priceRangeMx: "$9,000 – $40,000 MXN/mes",
    recommendedAdvanceScheme: "Pago mensual anticipado (primeros 5 días de cada mes)",
    pricingModels: [
      {
        model: "Gestión orgánica básica (redes + calendario)",
        typicalRangeMxn: "$7,500 – $15,000 MXN/mes",
        whenToUse: "Negocios locales que buscan presencia y contenido constante.",
      },
      {
        model: "Performance Ads (Meta + Google Ads + reportes)",
        typicalRangeMxn: "$10,000 – $28,000 MXN/mes (o fijo + % ad spend)",
        whenToUse: "Empresas enfocadas en generación de leads o ventas online.",
      },
      {
        model: "Estrategia integral (contenido, pauta y automatización)",
        typicalRangeMxn: "$25,000 – $55,000 MXN/mes",
        whenToUse: "Pymes consolidadas con objetivos comerciales mensuales.",
      },
    ],
    howToSteps: [
      {
        title: "Calcula horas mensuales reales de operación",
        detail:
          "Cuenta planeación, copies, diseño/edición, optimización de campañas, juntas semanales y reporte de métricas.",
      },
      {
        title: "Desacopla 100% la tarjeta de pauta publicitaria",
        detail:
          "La inversión de Meta/Google Ads siempre debe cargarse directo a la tarjeta o cuenta fiscal del cliente para evitar distorsionar tus ingresos ante el SAT.",
      },
      {
        title: "Establece cobro mensual por adelantado",
        detail:
          "Cobra entre los días 1 y 5 del mes en curso antes de publicar o activar campañas nuevas.",
      },
      {
        title: "Define seguimiento amable si hay atrasos",
        detail:
          "Apóyate en plantillas escalonadas para WhatsApp y pausas ordenadas si un cliente acumula 15 días de mora.",
      },
    ],
    checklist: [
      "Nunca factures como ingreso propio el presupuesto de pauta de tu cliente (te sube impuestos y tope RESICO).",
      "Acotar horario de respuesta en gestión de mensajes y número máximo de campañas mensuales.",
      "Pedir permanencia mínima sugerida de 3 meses para madurar aprendizaje de algoritmos.",
      "Considerar retenciones ISR/IVA si entregas factura a Personas Morales.",
    ],
    commonMistakes: [
      "Pagar anuncios de Meta Ads con tu propia tarjeta esperando que el cliente te reembolse.",
      "Cobrar a mes vencido: si el cliente decide no renovar, pierdes tu trabajo de 30 días.",
      "No aclarar si la producción presencial de video/fotos en sitio se cotiza aparte.",
    ],
    cotizaGratisSlug: "marketing-digital",
    xiknalTriggerId: "guide_marketing_digital",
    xiknalPitchTitle: "Cobra tus igualas mensuales puntualmente y factura con retenciones exactas",
    xiknalPitchDescription:
      "Con Xiknal gestionas contratos de iguala mensual, envías ligas de cobro SPEI 0% y automatizas recordatorios + CFDI 4.0.",
    relatedSlugs: ["con-resico-y-retenciones", "factura-vencida-sin-perder-cliente", "diseno-grafico"],
    faqs: [
      {
        question: "¿Cuánto cobrar por llevar redes sociales en México?",
        answer:
          "Un manejo básico profesional para Pyme parte de $7,500 a $15,000 MXN mensuales. Si incluye grabación de video, diseño avanzado o gestión de pauta en Meta y Google Ads, suele ubicarse entre $15,000 y $40,000 MXN/mes.",
      },
      {
        question: "¿Por qué no debo recibir el dinero de la pauta en mi cuenta bancaria?",
        answer:
          "Para el SAT todo depósito en tu cuenta puede considerarse ingreso acumulable y además consumiría tu límite anual de RESICO innecesariamente. La pauta debe pagarla el cliente directo a la plataforma.",
      },
      {
        question: "¿Cómo cobrar porcentaje sobre inversión publicitaria?",
        answer:
          "En cuentas medianas o grandes suele fijarse un fee base mínimo (ej. $12,000 MXN) o un 10%–15% sobre la inversión mensual en anuncios, lo que resulte mayor.",
      },
    ],
  },
  {
    slug: "arquitectura-y-planos",
    category: "oficio",
    title: "Cómo cobrar proyectos arquitectónicos y planos en México",
    h1: "Cómo cobrar arquitectura, planos y renders en México",
    metaDescription:
      "Guía para arquitectos en México: cómo cobrar por m², porcentaje de obra o proyecto ejecutivo. Esquemas de pago por etapas, entregas protegidas y retenciones.",
    targetKeyword: "cómo cobrar proyecto arquitectónico por m2",
    introSummary:
      "Un proyecto arquitectónico atraviesa levantamiento, anteproyecto, renders y proyecto ejecutivo. Si entregas planos constructivos antes de cobrar el cierre, pierdes palanca de cobranza. Estructura hitos por etapa.",
    embeddedTool: "freelance_rate",
    defaultConcept: "Proyecto arquitectónico ejecutivo residencial (180 m²)",
    defaultAmount: 63000,
    defaultHours: 90,
    priceRangeMx: "$250 – $650 MXN/m² (o 6% – 12% de obra)",
    recommendedAdvanceScheme: "35% inicio / 35% anteproyecto aprobado / 30% proyecto ejecutivo",
    pricingModels: [
      {
        model: "Anteproyecto + renders arquitectónicos",
        typicalRangeMxn: "$150 – $320 MXN/m²",
        whenToUse: "Clientes en fase conceptual o prevención de presupuesto.",
      },
      {
        model: "Proyecto ejecutivo completo (planos + ingenierías)",
        typicalRangeMxn: "$350 – $750 MXN/m²",
        whenToUse: "Obra lista para licitar o construir con catálogo de conceptos.",
      },
      {
        model: "Supervisión y administración de obra",
        typicalRangeMxn: "8% – 15% sobre costo directo de obra",
        whenToUse: "Dirección técnica semanal y control de contratistas.",
      },
    ],
    howToSteps: [
      {
        title: "Determina alcance: conceptual vs ejecutivo vs obra",
        detail:
          "Desglosa claramente si incluye cálculo estructural, instalaciones hidráulicas/eléctricas, gestoría municipal o únicamente diseño arquitectónico.",
      },
      {
        title: "Estima tus horas reales de taller y visitas",
        detail:
          "Valida tu costo por m² contra tus horas de modelado BIM/CAD, juntas con cliente y revisiones para no quedar por debajo de tu tarifa mínima.",
      },
      {
        title: "Liga cada pago a una fase entregable",
        detail:
          "No avances al proyecto ejecutivo si el anteproyecto no está aprobado y pagado al 100%.",
      },
      {
        title: "Libera planos DWG y memorias únicamente al liquidar",
        detail:
          "Comparte PDFs con marca de agua durante revisiones y usa Bóveda CoDi (/nuevo) para liberar el paquete final o enlace BIM tras confirmarse el último depósito.",
      },
    ],
    checklist: [
      "Excluir expresamente derechos de licencia municipal, peritos (DRO) y estudios de mecánica de suelos si no están cotizados.",
      "Limitar cambios mayores una vez aprobado el anteproyecto (rehacer distribución se cotiza aparte).",
      "Calcular retenciones si facturas como persona física a constructora o Persona Moral.",
      "Documentar minutas de aprobación por etapa por correo o WhatsApp.",
    ],
    commonMistakes: [
      "Mandar archivos .DWG editables al aprobar el anteproyecto sin haber cobrado el resto.",
      "Incluir sin costo modificaciones estructurales cuando el cliente cambia de idea a mitad de etapa.",
      "No separar honorarios de diseño de la administración o compra de materiales.",
    ],
    cotizaGratisSlug: "arquitectura-y-planos",
    xiknalTriggerId: "guide_arquitectura",
    xiknalPitchTitle: "Estructura etapas de arquitectura con contratos claros y facturación MX",
    xiknalPitchDescription:
      "Xiknal te permite formalizar aprobaciones por etapa con firma electrónica SHA-256, recibir pagos SPEI sin comisión y emitir CFDI 4.0.",
    relatedSlugs: ["remodelacion-y-albanileria", "con-resico-y-retenciones", "por-spei-sin-comisiones"],
    faqs: [
      {
        question: "¿Cuánto se cobra por metro cuadrado de diseño arquitectónico en México?",
        answer:
          "Dependiendo de la complejidad y zona del país, un anteproyecto oscila entre $150 y $320 MXN/m², y un proyecto ejecutivo integral entre $350 y $750+ MXN/m².",
      },
      {
        question: "¿Conviene cobrar por m² o por porcentaje del costo de la obra?",
        answer:
          "Para diseño y planos conviene tarifa por m² o monto fijo por etapa; para dirección y administración de obra suele manejarse entre 8% y 15% del presupuesto ejecutado.",
      },
      {
        question: "¿Qué pasa si el cliente pide cambios después de aprobar el anteproyecto?",
        answer:
          "Debe estipularse por escrito que cualquier cambio sustancial posterior a la aprobación escrita genera un ajuste de honorarios calculado por hora o porcentaje de rediseño.",
      },
    ],
  },
  {
    slug: "remodelacion-y-albanileria",
    category: "oficio",
    title: "Cómo cobrar remodelación, albañilería y oficios en México",
    h1: "Cómo cobrar mano de obra de remodelación y albañilería en México",
    metaDescription:
      "Cómo cobrar trabajos de remodelación, pintura, plomería, electricidad o albañilería sin poner dinero de tu bolsa. Anticipo de materiales, avances semanales y Ficha PNG.",
    targetKeyword: "cómo cobrar mano de obra de albañilería y remodelación",
    introSummary:
      "En obra y remodelación el riesgo principal es financiar materiales de tu bolsillo o quedarte sin flujo a mitad de la semana. Usa fichas claras por WhatsApp y estructura pagos por avance verificable.",
    embeddedTool: "payment_card",
    defaultConcept: "Anticipo materiales y primera semana — Remodelación",
    defaultAmount: 12000,
    priceRangeMx: "Por destajo / m² / avance semanal",
    recommendedAdvanceScheme: "100% materiales + 40% mano de obra / avances semanales",
    pricingModels: [
      {
        model: "Mano de obra por m² o concepto (pintura, loseta, muro)",
        typicalRangeMxn: "$180 – $650 MXN/m² (según partida)",
        whenToUse: "Trabajos repetitivos fáciles de medir en sitio.",
      },
      {
        model: "Presupuesto cerrado con catálogo de conceptos",
        typicalRangeMxn: "Variable según alcance",
        whenToUse: "Remodelaciones completas de cocina, baño o local.",
      },
      {
        model: "Administración por semana + lista de materiales",
        typicalRangeMxn: "Nómina semanal + % supervisión",
        whenToUse: "Reparaciones con alcance difícil de descubrir hasta demoler.",
      },
    ],
    howToSteps: [
      {
        title: "Separa siempre materiales de mano de obra",
        detail:
          "Pide el 100% de la lista inicial de materiales (o que el cliente pague directo a la tienda de materiales) antes de empezar.",
      },
      {
        title: "Define cortes semanales (ej. viernes 14:00)",
        detail:
          "Acuerda avances semanales ligados a partidas visibles para cubrir nómina y utilidad cada semana.",
      },
      {
        title: "Envía Ficha Visual PNG limpia por WhatsApp",
        detail:
          "Evita mandar tu CLABE en un mensaje suelto entre audios: manda una Ficha PNG ordenada con monto, concepto, beneficiario y CLABE.",
      },
      {
        title: "Documenta trabajos extra antes de ejecutarlos",
        detail:
          "Si surge una tubería oculta o cambio pedido en sitio, envía monto adicional por WhatsApp y pide confirmación antes de hacerlo.",
      },
    ],
    checklist: [
      "Nunca financies con tu dinero la compra de cemento, pisos o muebles de baño.",
      "Aclarar si el presupuesto incluye retiro de escombro, acarreos o limpieza final.",
      "Confirmar datos bancarios con dígito verificador CLABE antes de recibir transferencias.",
      "Conservar comprobantes de avances fotográficos cada viernes de corte.",
    ],
    commonMistakes: [
      "Cotizar verbalmente sin desglosar qué partidas están incluidas.",
      "Hacer «ya que estás aquí» gratis sin cobrar adicionales fuera del alcance.",
      "Dejar que se acumulen 3 semanas de atraso esperando al final de la obra.",
    ],
    cotizaGratisSlug: "remodelacion-y-albanileria",
    xiknalTriggerId: "guide_remodelacion",
    xiknalPitchTitle: "Entrega presupuestos de obra ordenados y cobra por transferencia sin comisiones",
    xiknalPitchDescription:
      "Empieza gratis con CotizaGratis para entregar tu presupuesto en PDF y evoluciona a Xiknal cuando requieras contratos de obra y facturación.",
    relatedSlugs: ["arquitectura-y-planos", "anticipo-por-whatsapp", "por-spei-sin-comisiones"],
    faqs: [
      {
        question: "¿Cómo evitar poner dinero de mi bolsa en una remodelación?",
        answer:
          "Solicita el pago directo de los materiales desde el inicio (o que el dueño compre la nota en mostrador) y cobra un 40%–50% de anticipo sobre la mano de obra más cortes semanales.",
      },
      {
        question: "¿Cómo mando mi cuenta bancaria de forma profesional a un cliente?",
        answer:
          "Con el Generador de Ficha Visual PNG de ComoCobrar.com puedes crear una tarjeta limpia en segundos con tu monto, concepto y CLABE en bloques legibles lista para WhatsApp.",
      },
      {
        question: "¿Qué pasa si el cliente pide trabajos adicionales durante la obra?",
        answer:
          "Detén un momento la partida extra, envíale el costo adicional escrito por WhatsApp y espera su «Autorizado» en el chat antes de comprar material o invertir horas.",
      },
    ],
  },
  {
    slug: "por-spei-sin-comisiones",
    category: "situacion",
    title: "Cómo cobrar por transferencia SPEI y CoDi sin comisiones en México",
    h1: "Cómo cobrar por SPEI y CoDi con 0% de comisión en México",
    metaDescription:
      "Compara cuánto pierdes usando Stripe, Mercado Pago, PayPal o Clip frente a SPEI y CoDi (0% comisión) en México. Calcula el Gross-Up y protege entregas al instante.",
    targetKeyword: "cómo cobrar por transferencia SPEI sin comisiones",
    introSummary:
      "Cada vez que cobras con pasarela de tarjeta o link tradicional pierdes entre 4.1% y 5.8% considerando el 16% de IVA sobre la comisión. Con SPEI y CoDi en México recibes el 100% íntegro en segundos.",
    embeddedTool: "gateway_fees",
    defaultAmount: 10000,
    priceRangeMx: "0% comisión (ahorro $430 – $580 MXN c/$10k)",
    recommendedAdvanceScheme: "CoDi QR/Push (<= $8,000) o SPEI directo por monto mayor",
    pricingModels: [
      {
        model: "CoDi vía Pey.mx en Bóveda (/nuevo)",
        typicalRangeMxn: "0% comisión • Confirmación automática por webhook",
        whenToUse: "Cobros hasta $8,000 MXN donde quieres liberar archivo o URL al instante.",
      },
      {
        model: "Transferencia SPEI con Ficha Visual PNG",
        typicalRangeMxn: "0% comisión • Sin límite de monto",
        whenToUse: "Anticipos o liquidaciones mayores por WhatsApp.",
      },
      {
        model: "Pasarela tarjeta (Stripe, MP, PayPal)",
        typicalRangeMxn: "3.49% – 4.5% + fijo + 16% IVA sobre comisión",
        whenToUse: "Únicamente cuando el cliente exige meses sin intereses o tarjeta.",
      },
    ],
    howToSteps: [
      {
        title: "Compara el costo real incluyendo el IVA sobre comisión",
        detail:
          "Usa la calculadora de abajo para ver cuánto te quita cada pasarela sobre tu ticket promedio y cuánto ahorras al año con SPEI.",
      },
      {
        title: "Ofrece SPEI / CoDi como opción por defecto",
        detail:
          "En México prácticamente toda app bancaria permite pagar vía CLABE SPEI o escanear CoDi en 15 segundos sin comisiones.",
      },
      {
        title: "Traslada comisión (Gross-Up) solo si piden tarjeta",
        detail:
          "Si el cliente insiste en tarjeta o PayPal, calcula exactamente cuánto sumar usando la fórmula Gross-Up para no perder tu neto.",
      },
      {
        title: "Automatiza entregas con CoDi o conciliación con Xiknal",
        detail:
          "Usa /nuevo en ComoCobrar.com para desbloquear entregables vía CoDi hoy mismo, o Xiknal para cuentas empresariales con SPEI y CFDI.",
      },
    ],
    checklist: [
      "Recordar que en México el tope recomendado por operación CoDi es de $8,000 MXN; montos mayores van por SPEI estándar.",
      "Incluir siempre el 16% de IVA que las pasarelas cobran sobre su comisión al hacer cuentas.",
      "Proporcionar CLABE en bloques legibles o QR CoDi directo para evitar errores de dedo.",
      "Verificar abono real en tu banca (o webhook CoDi) y no solo capturas editables.",
    ],
    commonMistakes: [
      "Multiplicar solo «3.6%» sin sumar cuota fija ni el 16% de IVA sobre la comisión de la pasarela.",
      "Ofrecer liga de tarjeta como única forma de pago para facturas de $20,000+ MXN.",
      "Entregar archivos fiándose de capturas de transferencia sin verificar el estado liquidado.",
    ],
    xiknalTriggerId: "guide_spei_sin_comisiones",
    xiknalPitchTitle: "Concilia SPEI 0% automáticamente y timbra tu factura CFDI 4.0",
    xiknalPitchDescription:
      "Xiknal conecta cobros SPEI con contratos electrónicos y timbrado SAT automático, eliminando capturas de pantalla y comisiones de pasarela.",
    relatedSlugs: ["con-resico-y-retenciones", "anticipo-por-whatsapp", "desarrollo-web"],
    faqs: [
      {
        question: "¿Realmente cuesta 0% cobrar por SPEI o CoDi en México?",
        answer:
          "Sí. Tanto CoDi (infraestructura de Banxico) como la recepción de transferencias SPEI no cobran comisión porcentual al receptor en cuentas bancarias estándar en México.",
      },
      {
        question: "¿Cuál es la diferencia entre CoDi y SPEI normal?",
        answer:
          "CoDi opera sobre la misma red SPEI de Banxico pero genera un QR o notificación Push con monto y concepto prellenados (ideal hasta $8,000 MXN), evitando errores manuales y permitiendo confirmación automática.",
      },
      {
        question: "¿Es legal trasladar la comisión de tarjeta si el cliente no quiere pagar por SPEI?",
        answer:
          "En servicios profesionales independientes puedes fijar un descuento por pago vía transferencia SPEI/CoDi o un precio de lista diferenciado para pago con tarjeta, siempre informándolo con claridad previa al cliente.",
      },
    ],
  },
  {
    slug: "con-resico-y-retenciones",
    category: "situacion",
    title: "Cómo cobrar en RESICO y PFAE con retenciones en México",
    h1: "Cómo cobrar con RESICO y calcular retenciones de ISR e IVA en México",
    metaDescription:
      "Calcula paso a paso cuánto depositará una Persona Moral en tu cuenta si estás en RESICO (1.25% ISR) o PFAE (10% ISR) más retención de 2/3 de IVA y Gross-Up.",
    targetKeyword: "cómo cobrar en RESICO a persona moral retenciones",
    introSummary:
      "Uno de los sustos más comunes al facturarle a una empresa en México es recibir menos dinero del esperado por las retenciones. Aprende la fórmula exacta Bruto ↔ Neto para RESICO (626) y PFAE (612).",
    embeddedTool: "mx_tax",
    defaultAmount: 10000,
    priceRangeMx: "RESICO: $10,408.33 neto c/$10k | PFAE: $9,533.33",
    recommendedAdvanceScheme: "Cotizar siempre en Subtotal + IVA aclarando retenciones aplicables",
    pricingModels: [
      {
        model: "RESICO (626) facturando a Persona Moral",
        typicalRangeMxn: "+16% IVA − 1.25% ISR − 10.6667% IVA",
        whenToUse: "Servicios profesionales o independientes prestados a empresas (S.A., S.A.S., S. de R.L.).",
      },
      {
        model: "PFAE / Honorarios (612) a Persona Moral",
        typicalRangeMxn: "+16% IVA − 10% ISR − 10.6667% IVA",
        whenToUse: "Servicios profesionales bajo régimen general de actividad empresarial y profesional.",
      },
      {
        model: "Facturando a Persona Física (RESICO o PFAE)",
        typicalRangeMxn: "+16% IVA (sin retenciones)",
        whenToUse: "Clientes particulares o profesionistas independientes.",
      },
    ],
    howToSteps: [
      {
        title: "Aclara siempre si tu cotización es «más IVA» o «neto»",
        detail:
          "Nunca digas un monto cerrado sin especificar que los impuestos y retenciones aplican conforme a ley.",
      },
      {
        title: "Identifica si tu cliente es Persona Moral o Física",
        detail:
          "Solo las Personas Morales están obligadas por ley a retenerte el 1.25% de ISR (RESICO) o 10% (PFAE) y las 2/3 partes del IVA en servicios profesionales.",
      },
      {
        title: "Usa el cálculo inverso (Gross-Up) si pactaste neto en banco",
        detail:
          "En RESICO a Persona Moral con IVA 16%, cada $1.00 de subtotal genera $1.040833 netos en banco; divide tu meta libre entre 1.040833 para obtener el subtotal exacto.",
      },
      {
        title: "Pide constancia o revisa el complemento de retenciones",
        detail:
          "Esas retenciones no son dinero perdido: son pagos provisionales a cuenta de tu impuesto anual o mensual.",
      },
    ],
    checklist: [
      "Validar régimen fiscal del receptor antes de timbrar el CFDI 4.0.",
      "Recordar que 2/3 de IVA (cuando tasa es 16%) equivalen exactamente al 10.6667% del subtotal.",
      "En RESICO recordar el límite anual de $3.5 millones de pesos de ingresos efectivamente cobrados.",
      "Usar nuestra calculadora para pasar el desglose exacto a tu Bóveda CoDi o cotización PDF.",
    ],
    commonMistakes: [
      "Calcular el 1.25% de retención de ISR sobre el Total con IVA incluido en lugar de hacerlo sobre el Subtotal.",
      "Olvidar la retención de 2/3 de IVA al cotizarle a una empresa y quedarte corto de liquidez.",
      "Aplicar retenciones cuando el cliente es Persona Física (no proceden).",
    ],
    xiknalTriggerId: "guide_resico_retenciones",
    xiknalRegime: "626",
    xiknalPitchTitle: "Timbra CFDI 4.0 con cálculo automático de retenciones RESICO y PFAE",
    xiknalPitchDescription:
      "Xiknal calcula automáticamente 1.25% / 10% ISR y 2/3 de IVA en cada factura ligada a tu cobro SPEI, sin errores en el portal del SAT.",
    relatedSlugs: ["por-spei-sin-comisiones", "en-dolares-desde-mexico", "desarrollo-web"],
    faqs: [
      {
        question: "Si cobro $10,000 + IVA en RESICO a una empresa, ¿cuánto me depositan?",
        answer:
          "Con retención de 1.25% ISR (-$125.00) y 2/3 de IVA (-$1,066.67), sobre $10,000 de subtotal + $1,600 de IVA te depositarán exactamente $10,408.33 MXN en tu cuenta.",
      },
      {
        question: "¿Sobre qué base se calcula el 1.25% de retención de ISR en RESICO?",
        answer:
          "Siempre sobre el Subtotal antes de IVA (conforme al Art. 113-J de la Ley del ISR), nunca sobre el total con IVA incluido.",
      },
      {
        question: "¿Las Personas Físicas me hacen retenciones de RESICO o IVA?",
        answer:
          "No. La obligación de retener el 1.25% de ISR RESICO o las 2/3 partes del IVA aplica únicamente cuando quien paga el servicio es una Persona Moral.",
      },
    ],
  },
  {
    slug: "en-dolares-desde-mexico",
    category: "situacion",
    title: "Cómo cobrar en dólares desde México (tasa 0% IVA y canales)",
    h1: "Cómo cobrar en dólares (USD) desde México sin perder en comisiones",
    metaDescription:
      "Compara Wise, Payoneer, PayPal Internacional y transferencia SWIFT al cobrar en USD desde México. Requisitos Art. 29 LIVA para aplicar tasa 0% de IVA.",
    targetKeyword: "cómo cobrar en dólares desde México sin perder comisiones",
    introSummary:
      "Trabajar para clientes en Estados Unidos o Europa puede dejarte entre 4% y 8% menos si cobras directo con PayPal o transferencias bancarias SWIFT tradicionales. Compara canales y cumple con la exportación tasa 0% IVA.",
    embeddedTool: "usd_collection",
    defaultAmount: 1500,
    priceRangeMx: "Tasa 0% IVA exportación • Ahorro 3% – 6% en canal",
    recommendedAdvanceScheme: "Cuentas receptoras USD (Wise / Payoneer) + CFDI tasa 0% IVA",
    pricingModels: [
      {
        model: "Cuentas locales USD (Wise / similares)",
        typicalRangeMxn: "~0.5% – 1.2% costo total + mejor tipo de cambio",
        whenToUse: "Clientes en EE. UU. que prefieren pagar por ACH local sin SWIFT.",
      },
      {
        model: "Payoneer / plataformas freelance",
        typicalRangeMxn: "~1.5% – 2.5% recepción y retiro",
        whenToUse: "Agencias o marketplaces globales integrados.",
      },
      {
        model: "Transferencia SWIFT bancaria directa a México",
        typicalRangeMxn: "$25 – $45 USD fijos + spread cambiario bancario (2.5% – 4%)",
        whenToUse: "Tickets altos (+$4,000 USD) de corporativos que solo pagan vía wire.",
      },
    ],
    howToSteps: [
      {
        title: "Evalúa el costo combinado: comisión + spread cambiario",
        detail:
          "Algunos servicios anuncian «baja comisión» pero aplican un tipo de cambio 4% abajo del spot; usa nuestra calculadora para medir el neto real en MXN.",
      },
      {
        title: "Verifica si calificas a exportación tasa 0% de IVA",
        detail:
          "Conforme al Art. 29 de la Ley del IVA, los servicios digitales, desarrollo o consultoría aprovechados exclusivamente en el extranjero pueden causar tasa 0%.",
      },
      {
        title: "Emite Commercial Invoice en USD y factura ante el SAT",
        detail:
          "Para el cliente extranjero envía una Invoice clara en USD; para tu contabilidad mexicana timbra el CFDI con RFC genérico extranjero XEXX010101000 y objeto de impuesto 02.",
      },
      {
        title: "Documenta contrato y origen extranjero del pago",
        detail:
          "Conserva contrato o correo donde conste que el servicio se aprovecha fuera de México y el comprobante de depósito proveniente de institución en el extranjero.",
      },
    ],
    checklist: [
      "Verificar con tu contador si el aprovechamiento ocurre 100% en el extranjero (Art. 29 LIVA).",
      "Recordar que los ingresos en USD también pagan ISR en México (conforme a RESICO o PFAE al tipo de cambio DOF).",
      "Si el cliente es empresa extranjera SIN establecimiento en México, no aplica retención mexicana de ISR/IVA.",
      "Evitar PayPal para tickets grandes en USD salvo que traslades el costo financiero (~5.4% + spread).",
    ],
    commonMistakes: [
      "Creer que cobrar en dólares por internet está «exento de declarar impuestos» en México.",
      "Dejar que PayPal convierta automáticamente a MXN con su tipo de cambio castigado.",
      "Facturar con IVA 16% o RFC incorrecto a un cliente extranjero cuando procedía tasa 0%.",
    ],
    xiknalTriggerId: "guide_cobrar_usd",
    xiknalPitchTitle: "Genera Commercial Invoices bilingües y controla tus ingresos internacionales",
    xiknalPitchDescription:
      "Xiknal soporta propuestas y contratos bilingües en USD/MXN y facturación lista para exportadores de servicios en México.",
    relatedSlugs: ["con-resico-y-retenciones", "desarrollo-web", "por-spei-sin-comisiones"],
    faqs: [
      {
        question: "¿Debo cobrar IVA a un cliente en Estados Unidos desde México?",
        answer:
          "Si prestas servicios desde México que se aprovechan exclusivamente en el extranjero y el pago proviene de una institución fuera del país, generalmente aplica tasa 0% de IVA conforme al Art. 29 de la LIVA (confírmalo con tu contador).",
      },
      {
        question: "¿Qué RFC uso para facturar en el SAT a un cliente extranjero?",
        answer:
          "Se utiliza el RFC genérico para residentes en el extranjero: XEXX010101000, indicando país de residencia fiscal y clave de impuesto tasa 0% si cumple exportación.",
      },
      {
        question: "¿Puedo estar en RESICO si cobro en dólares a clientes de EE. UU.?",
        answer:
          "Sí, las Personas Físicas en RESICO pueden prestar servicios al extranjero siempre que cumplan los requisitos generales del régimen y emitan sus CFDI al tipo de cambio oficial.",
      },
    ],
  },
  {
    slug: "anticipo-por-whatsapp",
    category: "situacion",
    title: "Cómo pedir un anticipo a un cliente por WhatsApp sin incomodidad",
    h1: "Cómo pedir anticipo a un cliente por WhatsApp (mensajes y guiones)",
    metaDescription:
      "Guiones listos y mensajes profesionales para pedir anticipo por WhatsApp sin sonar desesperado ni incómodo. Adapta entre tono cercano, profesional o firme.",
    targetKeyword: "cómo pedir anticipo a un cliente por WhatsApp",
    introSummary:
      "Pedir dinero al inicio de un proyecto no te hace menos amable: protege tu agenda y da certidumbre al cliente. Usa mensajes probados por tono y acompaña con ficha visual limpia o link CoDi.",
    embeddedTool: "whatsapp_messages",
    defaultConcept: "Anticipo 50% de proyecto",
    defaultAmount: 7500,
    priceRangeMx: "40% – 50% de anticipo estándar",
    recommendedAdvanceScheme: "Confirmación de inicio condicionada a depósito previo",
    pricingModels: [
      {
        model: "Proyectos creativos o servicios cortos",
        typicalRangeMxn: "50% anticipo / 50% contra entrega",
        whenToUse: "Diseño, sesiones, landings, campañas iniciales.",
      },
      {
        model: "Proyectos largos o ingeniería",
        typicalRangeMxn: "40% inicio / 30% avance / 30% cierre",
        whenToUse: "Software, arquitectura, remodelaciones extensas.",
      },
      {
        model: "Igualas recurrentes mensuales",
        typicalRangeMxn: "100% del mes por adelantado (días 1–5)",
        whenToUse: "Redes sociales, mantenimiento o consultoría recurrente.",
      },
    ],
    howToSteps: [
      {
        title: "Enmarca el anticipo como «apartado de fechas»",
        detail:
          "En lugar de pedir un favor («¿me podrías depositar?»), comunícalo como el paso natural que activa tu calendario de trabajo.",
      },
      {
        title: "Elige el tono según tu relación con el cliente",
        detail:
          "Usa tono cercano para conocidos o clientes recurrentes, y tono profesional o firme para clientes nuevos o empresas.",
      },
      {
        title: "Entrega los datos de pago en el mismo mensaje",
        detail:
          "Incluye monto exacto, fecha límite y tu CLABE o liga CoDi en un solo envío para evitar idas y vueltas.",
      },
      {
        title: "Refuerza con una Ficha Visual PNG",
        detail:
          "Acompaña el texto con una tarjeta descargable (/herramientas/ficha-visual-cobro) para que no tenga que copiar números a mano entre textos.",
      },
    ],
    checklist: [
      "Nunca inicies trabajo creativo ni compres insumos esperando un «el viernes te transfiero».",
      "Aclara explícitamente que el conteo de días hábiles empieza cuando queda el anticipo.",
      "Si el cliente es amigo o familiar, deja escrito desde el principio qué incluye el trato.",
      "Evita disculparte por cobrar («perdón la molestia» resta profesionalismo).",
    ],
    commonMistakes: [
      "Empezar a diseñar o programar «para ir adelantando» sin haber recibido el anticipo.",
      "Mandar el mensaje largo con disculpas y sin poner la CLABE ni el monto exacto.",
      "No fijar un día límite claro para recibir el depósito inicial.",
    ],
    xiknalTriggerId: "guide_anticipo_whatsapp",
    xiknalPitchTitle: "Deja de pedir anticipos manualmente: cobra al aceptarse la propuesta",
    xiknalPitchDescription:
      "En Xiknal el cliente acepta tu propuesta, firma contrato y paga el anticipo SPEI en el mismo flujo antes de que empieces a trabajar.",
    relatedSlugs: ["factura-vencida-sin-perder-cliente", "diseno-grafico", "fotografia-y-video"],
    faqs: [
      {
        question: "¿Qué hago si un cliente nuevo me dice que su empresa «paga hasta el final»?",
        answer:
          "Puedes dividir en hitos más cortos (ej. 30% de arranque, 40% avance y 30% cierre) o proteger la entrega final con Bóveda CoDi. En clientes corporativos serios, presentar orden de compra y contrato formal da la confianza mutua necesaria.",
      },
      {
        question: "¿Conviene pedir 50% de anticipo en servicios freelance?",
        answer:
          "Sí. El 50% al inicio y 50% contra entrega es el estándar más sano para cubrir costos operativos iniciales y asegurar compromiso de ambas partes.",
      },
      {
        question: "¿Es mejor mandar texto o una imagen por WhatsApp para cobrar?",
        answer:
          "Lo ideal es combinar un mensaje breve y amable con una Ficha Visual PNG o liga CoDi, ya que las tarjetas visuales lucen más formales y evitan errores al capturar la CLABE.",
      },
    ],
  },
  {
    slug: "factura-vencida-sin-perder-cliente",
    category: "situacion",
    title: "Cómo cobrar una factura vencida por WhatsApp sin perder al cliente",
    h1: "Cómo cobrar una factura vencida en México sin dañar la relación",
    metaDescription:
      "Protocolo de cobranza escalonada por WhatsApp y correo (días 1–3, 7–15 y pausa de servicio). Recupera pagos atrasados manteniendo profesionalismo.",
    targetKeyword: "cómo cobrar una factura vencida por WhatsApp",
    introSummary:
      "La mayoría de los pagos atrasados no son mala fe, sino desorden administrativo del cliente —hasta que dejas pasar semanas sin decir nada. Sigue una escalera clara de 3 contactos sin confrontación.",
    embeddedTool: "whatsapp_messages",
    defaultConcept: "Liquidación factura pendiente",
    defaultAmount: 11600,
    priceRangeMx: "Escala 1–3d / 7–15d / Pausa ordenada",
    recommendedAdvanceScheme: "Seguimiento escalonado en 3 pasos con evidencia de entrega",
    pricingModels: [
      {
        model: "Días 1 a 3 de atraso — Recordatorio amable",
        typicalRangeMxn: "Asume olvido administrativo",
        whenToUse: "Primer contacto cordial reenviando monto y ficha/CLABE.",
      },
      {
        model: "Días 7 a 15 — Segundo seguimiento firme",
        typicalRangeMxn: "Pide fecha compromiso exacta",
        whenToUse: "Solicita respuesta concreta de tesorería o programación de pago.",
      },
      {
        model: "Más de 15 días — Pausa administrativa de servicio",
        typicalRangeMxn: "Detiene entregas nuevas sin romper trato",
        whenToUse: "Cuando existen entregables activos o igualas en curso.",
      },
    ],
    howToSteps: [
      {
        title: "Envía el primer recordatorio entre las 48 y 72 horas",
        detail:
          "No esperes un mes sintiendo frustración; un mensaje breve y cordial resuelve más del 70% de los atrasos por simple olvido.",
      },
      {
        title: "Adjunta nuevamente los datos de transferencia o liga CoDi",
        detail:
          "Muchos clientes no pagan al instante porque no encuentran el correo con tu CLABE o factura entre tantos hilos.",
      },
      {
        title: "Escala el tono pidiendo día específico de pago",
        detail:
          "En el segundo contacto evita preguntas abiertas: pide «¿me confirmas qué día de esta semana queda programado?».",
      },
      {
        title: "Aplica pausa preventiva antes de acumular más deuda",
        detail:
          "Si llevas trabajo continuo, suspende nuevas entregas con aviso escrito respetuoso hasta regularizar el saldo vencido.",
      },
    ],
    checklist: [
      "Siempre respaldar entregas parciales y aceptaciones por correo o WhatsApp.",
      "No enviar mensajes de cobro en tono agresivo a las 11 de la noche; hazlo en horario hábil (9:30 a 17:00).",
      "Verificar si la empresa tiene días específicos de pago a proveedores (ej. viernes o días 15 y 30).",
      "Si el monto futuro vuelve a repetirse, cambia el próximo proyecto a entregas protegidas CoDi.",
    ],
    commonMistakes: [
      "Dejar pasar 45 días sin cobrar por pena y explotar en el último mensaje.",
      "Seguir entregando avances nuevos gratis mientras te deben facturas anteriores.",
      "Cambiar tus condiciones de crédito sin avisar o pedir descuentos innecesarios para que te paguen.",
    ],
    xiknalTriggerId: "guide_factura_vencida",
    xiknalPitchTitle: "Evita la cobranza incómoda con recordatorios automáticos",
    xiknalPitchDescription:
      "Xiknal envía seguimiento automático antes y después de la fecha límite junto con ligas SPEI directas para que no tengas que perseguir a tus clientes.",
    relatedSlugs: ["anticipo-por-whatsapp", "un-pagare-en-mexico", "marketing-digital"],
    faqs: [
      {
        question: "¿Cuántos días debo esperar después del vencimiento para recordar un pago?",
        answer:
          "Lo más sano es enviar un recordatorio cordial de 1 a 3 días hábiles después de la fecha límite. Entre más pronto escribas, más natural se percibe como seguimiento administrativo.",
      },
      {
        question: "¿Puedo pausar un proyecto si el cliente lleva dos semanas sin pagarme un hito?",
        answer:
          "Sí, siempre que hayas comunicado previamente las fechas de pago y envíes un aviso formal y respetuoso informando que las siguientes entregas se reanudan en cuanto se cubra el saldo.",
      },
      {
        question: "¿Conviene cobrar intereses moratorios por WhatsApp a un cliente frecuente?",
        answer:
          "Solo si estaba expresamente pactado en el contrato previo. En relaciones comerciales continuas suele funcionar mejor pausar nuevos entregables y exigir liquidación del hito vencido.",
      },
    ],
  },
  {
    slug: "un-pagare-en-mexico",
    category: "situacion",
    title: "Cómo respaldar y cobrar un pagaré en México (guía práctica)",
    h1: "Cómo funciona y cómo cobrar un pagaré en México (guía orientativa)",
    metaDescription:
      "Requisitos legales de un pagaré en México (Art. 170 LGTOC), cálculo de montos y pasos prácticos antes de llegar a cobro extrajudicial o juicio ejecutivo mercantil.",
    targetKeyword: "cómo cobrar un pagaré en México pasos y requisitos",
    introSummary:
      "En México, el pagaré es un título de crédito regulado por la Ley General de Títulos y Operaciones de Crédito (LGTOC). Conoce los 6 requisitos indispensables para que sea válido y cómo abordar su cobro de forma ordenada.",
    embeddedTool: "mx_tax",
    defaultAmount: 25000,
    priceRangeMx: "Título ejecutivo mercantil (Art. 170 LGTOC)",
    recommendedAdvanceScheme: "Prevención con contrato + cobro anticipado mejor que litigio",
    pricingModels: [
      {
        model: "Cobro amistoso / reestructura por escrito",
        typicalRangeMxn: "0% costo legal • Acuerdo en parcialidades",
        whenToUse: "Primeros 30 días de atraso cuando el deudor muestra disposición.",
      },
      {
        model: "Requerimiento extrajudicial formal",
        typicalRangeMxn: "Carta formal / mediación privada",
        whenToUse: "Cuando el cliente dejó de contestar WhatsApp pero tiene solvencia.",
      },
      {
        model: "Vía ejecutiva mercantil (abogado)",
        typicalRangeMxn: "Requiere pagaré original íntegro y asesoría legal",
        whenToUse: "Adeudos significativos (> $25,000–$40,000 MXN) tras agotar conciliación.",
      },
    ],
    howToSteps: [
      {
        title: "Verifica los 6 requisitos del Art. 170 LGTOC",
        detail:
          "Debe contener: mención de ser «Pagaré», promesa incondicional de pagar suma determinada, nombre del beneficiario, época y lugar de pago, fecha/lugar de suscripción y firma del suscriptor.",
      },
      {
        title: "Conserva el documento original intacto",
        detail:
          "Sin el pagaré físico original firmado (o título electrónico válido con firma electrónica avanzada certificada) no procede la vía ejecutiva mercantil.",
      },
      {
        title: "Intenta primero un convenio de pago extrajudicial",
        detail:
          "Notifica por escrito el vencimiento, plantea un calendario realista en parcialidades o quita si conviene económicamente.",
      },
      {
        title: "Consulta a un abogado mercantil antes de prescribir",
        detail:
          "La acción cambiaria directa suele prescribir a los 3 años a partir del vencimiento; evalúa costo-beneficio legal frente al monto adeudado.",
      },
    ],
    checklist: [
      "Nunca entregues el pagaré original al deudor hasta tener el depósito confirmado en firme en tu cuenta.",
      "Anotar correctamente lugar de pago, fecha de vencimiento y tasa de interés moratorio razonable (evitar usura).",
      "Si son servicios digitales continuos, reemplaza el pagaré en papel por cobros anticipados o Bóveda CoDi.",
      "Consultar siempre a un abogado titulado en materia mercantil antes de iniciar demanda.",
    ],
    commonMistakes: [
      "Dejar en blanco el nombre del beneficiario o la firma autógrafa creyendo que una foto de WhatsApp tiene la misma fuerza.",
      "Poner intereses moratorios excesivos (ej. 20% mensual) que un juez puede reducir por usura.",
      "Dejar pasar más de 3 años tras el vencimiento sin presentar demanda.",
    ],
    xiknalTriggerId: "guide_pagare_mexico",
    xiknalPitchTitle: "Mejor previene impagos con contratos digitales y cobros SPEI previos",
    xiknalPitchDescription:
      "Xiknal reduce la necesidad de perseguir pagarés: firma contratos electrónicos vinculados a hitos de pago anticipado y entregas controladas.",
    relatedSlugs: ["factura-vencida-sin-perder-cliente", "anticipo-por-whatsapp", "remodelacion-y-albanileria"],
    faqs: [
      {
        question: "¿Sirve un pagaré de papelería lleno a mano en México?",
        answer:
          "Sí puede ser válido legalmente siempre que cumpla sin tachaduras ni alteraciones con los 6 requisitos del artículo 170 de la LGTOC, incluyendo la firma autógrafa del deudor y entrega del original.",
      },
      {
        question: "¿Qué pasa si no anotamos tasa de interés moratorio en el pagaré?",
        answer:
          "Si no se pacta interés moratorio expreso, generalmente aplica el interés legal mercantil (6% anual conforme al Código de Comercio), además de las actualizaciones que determine el juez.",
      },
      {
        question: "¿En cuánto tiempo prescribe un pagaré vencido?",
        answer:
          "Por regla general, la acción cambiaria directa prescribe en 3 años contados desde el día del vencimiento del pagaré (Art. 165 LGTOC). Consulta a un abogado mercantil para revisar tu caso particular.",
      },
    ],
    orientativeLegalNote:
      "Aviso orientativo: La información sobre pagarés y la Ley General de Títulos y Operaciones de Crédito (LGTOC) es meramente educativa y no sustituye la revisión de documentos ni el patrocinio de un abogado en materia mercantil.",
  },
];

export function getGuideBySlug(slug: string): GuidePageData | undefined {
  return GUIDES_CATALOG.find((guide) => guide.slug === slug);
}

export function getGuidesByCategory(category: "oficio" | "situacion"): GuidePageData[] {
  return GUIDES_CATALOG.filter((guide) => guide.category === category);
}

export function getAllGuideSlugs(): string[] {
  return GUIDES_CATALOG.map((guide) => guide.slug);
}
