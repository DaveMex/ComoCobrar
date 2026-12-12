export type PaymentScenario =
  | "anticipo"
  | "entrega_saldo"
  | "recordatorio_suave"
  | "seguimiento_firme"
  | "cliente_conocido"
  | "pausa_servicio";

export type MessageTone = "cercano" | "profesional" | "firme";

export interface MessageVariables {
  clientName: string;
  senderName: string;
  concept: string;
  amountFormatted: string;
  dueDateLabel?: string;
  paymentInstructions?: string;
}

export interface WhatsAppMessageTemplate {
  id: string;
  scenario: PaymentScenario;
  tone: MessageTone;
  emailSubject: string;
  bodyTemplate: string;
}

export const PAYMENT_SCENARIOS: ReadonlyArray<{
  id: PaymentScenario;
  label: string;
  shortLabel: string;
  description: string;
}> = [
  {
    id: "anticipo",
    label: "1. Pedir anticipo para iniciar",
    shortLabel: "Pedir anticipo",
    description: "Confirma fecha de arranque y reserva agenda con el pago inicial.",
  },
  {
    id: "entrega_saldo",
    label: "2. Entregar avance y pedir saldo",
    shortLabel: "Entrega y saldo",
    description: "Envía el entregable o avance y solicita la liquidación pactada.",
  },
  {
    id: "recordatorio_suave",
    label: "3. Recordatorio amable (1–3 días)",
    shortLabel: "Recordatorio amable",
    description: "Primer seguimiento cordial cuando venció la fecha acordada.",
  },
  {
    id: "seguimiento_firme",
    label: "4. Segundo seguimiento (7–15 días)",
    shortLabel: "Seguimiento firme",
    description: "Reitera el adeudo con claridad de monto, fecha y confirmación.",
  },
  {
    id: "cliente_conocido",
    label: "5. Cobrar a amigo o conocido",
    shortLabel: "Amigo / conocido",
    description: "Separa la amistad del trabajo sin sonar frío ni apenado.",
  },
  {
    id: "pausa_servicio",
    label: "6. Aviso de pausa por falta de pago",
    shortLabel: "Pausa de servicio",
    description: "Comunica de forma profesional que las entregas quedan en pausa.",
  },
];

export const MESSAGE_TONES: ReadonlyArray<{
  id: MessageTone;
  label: string;
  description: string;
}> = [
  {
    id: "cercano",
    label: "Cercano",
    description: "Cordial y natural, ideal para trato directo por WhatsApp.",
  },
  {
    id: "profesional",
    label: "Profesional",
    description: "Equilibrado y claro, apto para clientes corporativos o Pymes.",
  },
  {
    id: "firme",
    label: "Firme",
    description: "Directo y puntual sobre fechas y condiciones sin perder respeto.",
  },
];

export const WHATSAPP_TEMPLATES: readonly WhatsAppMessageTemplate[] = [
  // 1. Anticipo
  {
    id: "anticipo_cercano",
    scenario: "anticipo",
    tone: "cercano",
    emailSubject: "Anticipo para arrancar: {{concept}}",
    bodyTemplate: [
      "Hola {{clientName}}, qué gusto saludarte.",
      "",
      "Ya tengo todo listo para arrancar con {{concept}}. Para apartar las fechas en agenda y comenzar, te comparto el anticipo acordado de {{amountFormatted}}{{dueDateSentence}}.",
      "",
      "{{paymentInstructionsBlock}}",
      "",
      "En cuanto quede me mandas el comprobante por aquí y arrancamos de inmediato. Quedo al pendiente, {{senderName}}.",
    ].join("\n"),
  },
  {
    id: "anticipo_profesional",
    scenario: "anticipo",
    tone: "profesional",
    emailSubject: "Confirmación de inicio y anticipo — {{concept}}",
    bodyTemplate: [
      "Hola {{clientName}}, buen día.",
      "",
      "Confirmamos el arranque del proyecto {{concept}}. Conforme a lo acordado, te comparto los datos para cubrir el anticipo por {{amountFormatted}}{{dueDateSentence}}.",
      "",
      "{{paymentInstructionsBlock}}",
      "",
      "Una vez recibido el pago iniciaremos la primera etapa y te compartiremos el calendario de avances. Saludos cordiales, {{senderName}}.",
    ].join("\n"),
  },
  {
    id: "anticipo_firme",
    scenario: "anticipo",
    tone: "firme",
    emailSubject: "Requerimiento de anticipo para iniciar {{concept}}",
    bodyTemplate: [
      "Hola {{clientName}}, buen día.",
      "",
      "Para liberar la producción y respetar la fecha de entrega de {{concept}}, es indispensable contar primero con el anticipo por {{amountFormatted}}{{dueDateSentence}}.",
      "",
      "{{paymentInstructionsBlock}}",
      "",
      "El conteo de días hábiles comienza una vez confirmado el depósito. Gracias por confirmarme por esta vía. Atte., {{senderName}}.",
    ].join("\n"),
  },

  // 2. Entrega y saldo
  {
    id: "entrega_saldo_cercano",
    scenario: "entrega_saldo",
    tone: "cercano",
    emailSubject: "Entrega lista y saldo pendiente: {{concept}}",
    bodyTemplate: [
      "Hola {{clientName}}, te tengo excelentes noticias: ya quedó listo {{concept}}.",
      "",
      "Para enviarte los archivos finales y cerrar el proyecto, te comparto el saldo restante por {{amountFormatted}}{{dueDateSentence}}.",
      "",
      "{{paymentInstructionsBlock}}",
      "",
      "En cuanto quede confirmado te libero todo de inmediato. Un saludo, {{senderName}}.",
    ].join("\n"),
  },
  {
    id: "entrega_saldo_profesional",
    scenario: "entrega_saldo",
    tone: "profesional",
    emailSubject: "Entrega de {{concept}} y solicitud de liquidación",
    bodyTemplate: [
      "Estimado/a {{clientName}}, buen día.",
      "",
      "Te informo que hemos concluido {{concept}} según los alcances pactados. Adjunto/envío la vista previa y comparto el detalle para liquidar el saldo de {{amountFormatted}}{{dueDateSentence}}.",
      "",
      "{{paymentInstructionsBlock}}",
      "",
      "Al confirmarse el pago te haremos llegar la entrega final completa. Quedo atento/a, {{senderName}}.",
    ].join("\n"),
  },
  {
    id: "entrega_saldo_firme",
    scenario: "entrega_saldo",
    tone: "firme",
    emailSubject: "Liquidación contra entrega — {{concept}}",
    bodyTemplate: [
      "Hola {{clientName}}, buen día.",
      "",
      "El entregable correspondiente a {{concept}} está terminado y listo para liberación. Conforme a las condiciones del servicio, la entrega final se habilita al cubrir el saldo de {{amountFormatted}}{{dueDateSentence}}.",
      "",
      "{{paymentInstructionsBlock}}",
      "",
      "Por favor compárteme la confirmación en cuanto quede aplicado para enviar los archivos definitivos. Atte., {{senderName}}.",
    ].join("\n"),
  },

  // 3. Recordatorio suave (1-3 días)
  {
    id: "recordatorio_suave_cercano",
    scenario: "recordatorio_suave",
    tone: "cercano",
    emailSubject: "Seguimiento rápido: {{concept}}",
    bodyTemplate: [
      "Hola {{clientName}}, ¿cómo vas? Paso a saludarte rapidísimo.",
      "",
      "Sé que la semana anda movida; solo te recuerdo el pago de {{concept}} por {{amountFormatted}}{{dueDateSentence}}, por si se pasó entre pendientes.",
      "",
      "{{paymentInstructionsBlock}}",
      "",
      "Cualquier duda me dices por aquí. Mil gracias, {{senderName}}.",
    ].join("\n"),
  },
  {
    id: "recordatorio_suave_profesional",
    scenario: "recordatorio_suave",
    tone: "profesional",
    emailSubject: "Recordatorio cordial de pago — {{concept}}",
    bodyTemplate: [
      "Hola {{clientName}}, buen día.",
      "",
      "Te escribo para dar un seguimiento cordial al pago correspondiente a {{concept}} por un monto de {{amountFormatted}}{{dueDateSentence}}.",
      "",
      "{{paymentInstructionsBlock}}",
      "",
      "Si el pago ya fue programado o aplicado, te agradeceré confirmarme con el comprobante para actualizar nuestro registro. Saludos, {{senderName}}.",
    ].join("\n"),
  },
  {
    id: "recordatorio_suave_firme",
    scenario: "recordatorio_suave",
    tone: "firme",
    emailSubject: "Recordatorio de pago vencido — {{concept}}",
    bodyTemplate: [
      "Hola {{clientName}}, buen día.",
      "",
      "Te recuerdo que el pago de {{concept}} por {{amountFormatted}}{{dueDateSentence}} aún aparece pendiente en nuestros registros.",
      "",
      "{{paymentInstructionsBlock}}",
      "",
      "Te pido por favor confirmarme hoy en qué horario queda cubierto para mantener al corriente la cuenta. Gracias, {{senderName}}.",
    ].join("\n"),
  },

  // 4. Seguimiento firme (7-15 días)
  {
    id: "seguimiento_firme_cercano",
    scenario: "seguimiento_firme",
    tone: "cercano",
    emailSubject: "Seguimiento pendiente: {{concept}}",
    bodyTemplate: [
      "Hola {{clientName}}, espero que estés bien.",
      "",
      "Retomo nuestro mensaje anterior porque sigo con el saldo pendiente de {{concept}} por {{amountFormatted}}{{dueDateSentence}} y necesito cerrar mis cuentas de este mes.",
      "",
      "{{paymentInstructionsBlock}}",
      "",
      "¿Me ayudas confirmándome qué día de esta semana queda listo? Te lo agradezco mucho, {{senderName}}.",
    ].join("\n"),
  },
  {
    id: "seguimiento_firme_profesional",
    scenario: "seguimiento_firme",
    tone: "profesional",
    emailSubject: "Segundo seguimiento de saldo pendiente — {{concept}}",
    bodyTemplate: [
      "Estimado/a {{clientName}}, buen día.",
      "",
      "Damos segundo seguimiento al saldo vencido por {{concept}} con importe de {{amountFormatted}}{{dueDateSentence}}, del cual no hemos recibido confirmación.",
      "",
      "{{paymentInstructionsBlock}}",
      "",
      "Agradecemos nos indiques la fecha exacta de programación o nos compartas el comprobante para cerrar este pendiente administrativo. Atte., {{senderName}}.",
    ].join("\n"),
  },
  {
    id: "seguimiento_firme_firme",
    scenario: "seguimiento_firme",
    tone: "firme",
    emailSubject: "Requerimiento de liquidación inmediata — {{concept}}",
    bodyTemplate: [
      "Hola {{clientName}}, buen día.",
      "",
      "A la fecha persiste el adeudo vencido correspondiente a {{concept}} por {{amountFormatted}}{{dueDateSentence}}. Necesitamos regularizar este saldo a la brevedad para no afectar la continuidad administrativa.",
      "",
      "{{paymentInstructionsBlock}}",
      "",
      "Por favor realiza la transferencia y envíanos el comprobante o clave de rastreo hoy mismo. Atentamente, {{senderName}}.",
    ].join("\n"),
  },

  // 5. Cliente conocido o amigo
  {
    id: "cliente_conocido_cercano",
    scenario: "cliente_conocido",
    tone: "cercano",
    emailSubject: "Datos de pago de {{concept}}",
    bodyTemplate: [
      "Qué tal {{clientName}}, un abrazo. Qué padre poder apoyarte con {{concept}}.",
      "",
      "Para llevar en orden mis cuentas y no mezclar las cosas, te paso por aquí el dato del pago de {{amountFormatted}}{{dueDateSentence}}.",
      "",
      "{{paymentInstructionsBlock}}",
      "",
      "Cualquier cosa lo vamos platicando con confianza. ¡Gracias por el apoyo!, {{senderName}}.",
    ].join("\n"),
  },
  {
    id: "cliente_conocido_profesional",
    scenario: "cliente_conocido",
    tone: "profesional",
    emailSubject: "Resumen y datos de transferencia — {{concept}}",
    bodyTemplate: [
      "Hola {{clientName}}, qué gusto saludarte.",
      "",
      "Como lo comentamos, te comparto por escrito el resumen formal de {{concept}} por {{amountFormatted}}{{dueDateSentence}} para que lo tengas a la mano en tu administración.",
      "",
      "{{paymentInstructionsBlock}}",
      "",
      "En cuanto quede aplicado me avisas por este medio y seguimos avanzando. Un saludo, {{senderName}}.",
    ].join("\n"),
  },
  {
    id: "cliente_conocido_firme",
    scenario: "cliente_conocido",
    tone: "firme",
    emailSubject: "Cierre administrativo pendiente — {{concept}}",
    bodyTemplate: [
      "Hola {{clientName}}, espero estés muy bien.",
      "",
      "Aunque tenemos la confianza de siempre, necesito mantener al día la cobranza de mi estudio y cerrar el monto de {{concept}} por {{amountFormatted}}{{dueDateSentence}}.",
      "",
      "{{paymentInstructionsBlock}}",
      "",
      "Te encargo mucho confirmarme hoy con el comprobante para cerrarlo de mi lado. Gracias, {{senderName}}.",
    ].join("\n"),
  },

  // 6. Pausa de servicio
  {
    id: "pausa_servicio_cercano",
    scenario: "pausa_servicio",
    tone: "cercano",
    emailSubject: "Pausa temporal mientras regularizamos {{concept}}",
    bodyTemplate: [
      "Hola {{clientName}}, espero que todo vaya bien.",
      "",
      "Te escribo con toda honestidad para avisarte que voy a poner en pausa temporal las entregas de {{concept}} mientras queda cubierto el saldo pendiente de {{amountFormatted}}{{dueDateSentence}}.",
      "",
      "{{paymentInstructionsBlock}}",
      "",
      "Apenas quede confirmado retomamos de inmediato el ritmo normal. Quedo al pendiente, {{senderName}}.",
    ].join("\n"),
  },
  {
    id: "pausa_servicio_profesional",
    scenario: "pausa_servicio",
    tone: "profesional",
    emailSubject: "Aviso de suspensión temporal de servicio — {{concept}}",
    bodyTemplate: [
      "Estimado/a {{clientName}}, buen día.",
      "",
      "Conforme a nuestras condiciones de trabajo, te informamos que el servicio y nuevas entregas de {{concept}} quedan temporalmente en pausa hasta registrar el pago de {{amountFormatted}}{{dueDateSentence}}.",
      "",
      "{{paymentInstructionsBlock}}",
      "",
      "Tan pronto recibamos el comprobante reactivaremos las actividades sin contratiempos. Saludos cordiales, {{senderName}}.",
    ].join("\n"),
  },
  {
    id: "pausa_servicio_firme",
    scenario: "pausa_servicio",
    tone: "firme",
    emailSubject: "Suspensión de actividades por saldo vencido — {{concept}}",
    bodyTemplate: [
      "Hola {{clientName}}, buen día.",
      "",
      "Debido a que el saldo de {{concept}} por {{amountFormatted}}{{dueDateSentence}} permanece vencido, las actividades, accesos y nuevas entregas quedan suspendidos a partir de hoy hasta liquidar el adeudo.",
      "",
      "{{paymentInstructionsBlock}}",
      "",
      "Una vez validado el pago notificaremos la reanudación del servicio. Atte., {{senderName}}.",
    ].join("\n"),
  },
];

export function getTemplateByScenarioAndTone(
  scenario: PaymentScenario,
  tone: MessageTone
): WhatsAppMessageTemplate {
  return (
    WHATSAPP_TEMPLATES.find((t) => t.scenario === scenario && t.tone === tone) ??
    WHATSAPP_TEMPLATES[0]
  );
}

export function renderMessageTemplate(
  template: WhatsAppMessageTemplate,
  vars: MessageVariables
): { subject: string; body: string } {
  const clientName = vars.clientName.trim() || "Cliente";
  const senderName = vars.senderName.trim() || "Tu proveedor";
  const concept = vars.concept.trim() || "Servicios profesionales";
  const amountFormatted = vars.amountFormatted.trim() || "$0.00 MXN";
  const dueDate = vars.dueDateLabel?.trim();
  const instructions = vars.paymentInstructions?.trim();

  const dueDateSentence = dueDate ? ` (fecha límite: ${dueDate})` : "";
  const paymentInstructionsBlock = instructions
    ? `Datos de pago:\n${instructions}`
    : "";

  const replaceTokens = (input: string) =>
    input
      .replaceAll("{{clientName}}", clientName)
      .replaceAll("{{senderName}}", senderName)
      .replaceAll("{{concept}}", concept)
      .replaceAll("{{amountFormatted}}", amountFormatted)
      .replaceAll("{{dueDateSentence}}", dueDateSentence)
      .replaceAll("{{paymentInstructionsBlock}}", paymentInstructionsBlock)
      .replace(/\n{3,}/g, "\n\n")
      .trim();

  return {
    subject: replaceTokens(template.emailSubject),
    body: replaceTokens(template.bodyTemplate),
  };
}

export function sanitizeWhatsAppPhone(phone?: string): string {
  if (!phone) return "";
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) {
    return `52${digits}`;
  }
  if (digits.length >= 11 && digits.length <= 15) {
    return digits;
  }
  return "";
}

export function buildWhatsAppDeepLink(message: string, phone?: string): string {
  const cleanPhone = sanitizeWhatsAppPhone(phone);
  const encoded = encodeURIComponent(message.trim());
  if (cleanPhone) {
    return `https://wa.me/${cleanPhone}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}

export function formatEmailCopy(subject: string, body: string): string {
  const cleanSubject = subject.trim();
  const cleanBody = body.trim();
  return cleanSubject ? `Asunto: ${cleanSubject}\n\n${cleanBody}` : cleanBody;
}
