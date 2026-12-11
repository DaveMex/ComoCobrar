# Modelo de Datos y Motor de Cálculo — ComoCobrar.com

> **Especificación formal de contratos TypeScript, fórmulas matemáticas para México y constructores de URL del ecosistema.**  
> *Ecosistema Xiknal — Diciembre 2026*

---

## 1. Reglas de Precisión y Redondeo

Todo cálculo monetario utiliza redondeo bancario estándar a 2 decimales (`roundCurrency(value)`):

```typescript
export function roundCurrency(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.round((value + Number.EPSILON) * 100) / 100;
}
```

---

## 2. Contratos TypeScript de Calculadoras (Pilar A)

### 2.1 Calculadora de Tarifa Freelance (`src/lib/calculators/freelanceRate.ts`)

```typescript
export interface FreelanceRateInput {
  desiredMonthlyNet: number; // Meta mensual libre deseada (MXN)
  monthlyFixedCosts: number; // Renta, internet, software, contador, etc.
  workingDaysPerMonth: number; // Ej. 20 días
  billableHoursPerDay: number; // Horas reales facturables (ej. 5h, no 8h)
  contingencyBufferPercent: number; // Colchón vacaciones, enfermedad, impuestos (ej. 20%)
  projectHoursEstimate: number; // Horas estimadas del proyecto puntual
}

export interface FreelanceRateResult {
  requiredMonthlyGross: number;
  monthlyBillableHours: number;
  hourlyRate: number;
  dailyRate: number;
  suggestedProjectPrice: number;
  conservativeProjectPrice: number; // -10%
  urgentProjectPrice: number; // +25%
}
```

### 2.2 Calculadora Fiscal México: Bruto ↔ Neto y Retenciones (`src/lib/calculators/mxTax.ts`)

```typescript
export type MxTaxRegime = 'RESICO' | 'PFAE';
export type MxClientType = 'PERSONA_MORAL' | 'PERSONA_FISICA' | 'EXTRANJERO';
export type MxTaxDirection =
  | 'subtotal_to_net'
  | 'bank_net_to_subtotal'
  | 'free_net_to_subtotal';

export interface MxTaxInput {
  amount: number;
  direction: MxTaxDirection;
  regime: MxTaxRegime;
  clientType: MxClientType;
  vatRate: 0.16 | 0.08 | 0; // 16% general, 8% frontera, 0% exportación/exento
  applyTwoThirdsVatRetention: boolean; // Aplica típicamente de Persona Moral a Persona Física
  estimatedMonthlyIsrRate?: number; // Referencia RESICO (0.01 a 0.025) o PFAE editable
}

export interface MxTaxResult {
  subtotal: number;
  vatAmount: number;
  retentionIsrRate: number; // 0.0125 (RESICO a PM) | 0.10 (PFAE a PM) | 0
  retentionIsrAmount: number;
  retentionVatRate: number; // 2/3 del IVA (ej. 0.106667 cuando IVA = 16%) | 0
  retentionVatAmount: number;
  bankDepositNet: number; // Total que deposita el cliente en cuenta bancaria
  estimatedOwnIsrToReserve: number; // Reserva orientativa mensual adicional
  estimatedFreeCash: number; // Liquidez libre estimada tras reserva fiscal
}
```

#### Casos de Verificación Fiscal (Subtotal `$10,000.00 MXN`, IVA `16%`, Cliente Persona Moral)

1. **RESICO (626) a Persona Moral con retención `2/3` de IVA:**
   - Subtotal: `$10,000.00`
   - IVA (`+16%`): `+$1,600.00`
   - Retención ISR (`-1.25%` sobre subtotal): `-$125.00`
   - Retención IVA (`-2/3` de `$1,600.00` = `10.6667%` sobre subtotal): `-$1,066.67`
   - **Total neto depositado en banco:** **`$10,408.33`**
   - *(Referencia sin retención de IVA, solo ISR `1.25%`: `$10,000.00 + $1,600.00 - $125.00 = $11,475.00`)*
2. **PFAE / Honorarios (612) a Persona Moral con retención `2/3` de IVA:**
   - Subtotal: `$10,000.00`
   - IVA (`+16%`): `+$1,600.00`
   - Retención ISR (`-10.00%` sobre subtotal): `-$1,000.00`
   - Retención IVA (`-2/3` de `$1,600.00`): `-$1,066.67`
   - **Total neto depositado en banco:** **`$9,533.33`**
3. **Cálculo Inverso (*Gross-Up* de Neto en Banco a Subtotal):**
   - Factor neto por cada peso de subtotal: `k = 1 + vatRate - retentionIsrRate - retentionVatRate`
   - Ejemplo RESICO a PM (`k = 1 + 0.16 - 0.0125 - 0.106667 = 1.040833`): si quiero que entren `$10,408.33` en banco, `subtotal = 10408.33 / 1.040833 = $10,000.00`.

### 2.3 Comparador de Comisiones de Pasarelas (`src/lib/calculators/gatewayFees.ts`)

```typescript
export type GatewayId = 'spei' | 'stripe_mx' | 'mercadopago' | 'paypal_mx' | 'clip';

export interface GatewayRule {
  id: GatewayId;
  name: string;
  percentageRate: number; // ej. 0.036 para 3.6%
  fixedFeeMxn: number; // ej. 3.00 MXN
  applyVatOnFee: boolean; // En México las comisiones de pasarela causan 16% IVA
  note: string;
}

export interface GatewayComparisonInput {
  targetAmount: number;
  mode: 'absorb_fee' | 'pass_fee_to_client'; // ¿Cuánto recibo vs. cuánto cobrar (Gross-Up)?
  monthlyTransactions?: number; // Para calcular ahorro anual frente a SPEI 0%
  customRules?: Partial<Record<GatewayId, { percentageRate: number; fixedFeeMxn: number }>>;
}

export interface GatewayFeeBreakdown {
  gatewayId: GatewayId;
  name: string;
  chargeToClient: number;
  baseFee: number;
  feeVat: number;
  totalFee: number;
  netReceived: number;
  effectiveFeePercent: number;
  annualSavingsWithSpei: number;
}
```

#### Fórmula Exacta de *Gross-Up* en Pasarelas con IVA (`16%` sobre comisión)

Cuando el usuario desea recibir exactamente `$M` netos (`pass_fee_to_client`), con tasa porcentual `p`, cuota fija `f` e IVA de `16%` sobre la comisión (`vatFactor = 1.16` si `applyVatOnFee`, o `1` en caso contrario):

$$C = \frac{M + f \times 1.16}{1 - p \times 1.16}$$

- **Ejemplo verificado (Stripe MX `3.6% + $3.00 MXN + IVA`, meta `M = $10,000.00`):**
  - `C = (10000 + 3.00 * 1.16) / (1 - 0.036 * 1.16) = 10003.48 / 0.95824 = $10,439.43`
  - Comisión base: `$10,439.43 * 0.036 + $3.00 = $378.82`
  - IVA de comisión (`16%`): `$60.61`
  - Total descontado: `$439.43` → **Neto exacto recibido:** **`$10,000.00`**

### 2.4 Calculadora de Cobro en Dólares desde México (`src/lib/calculators/usdCollection.ts`)

```typescript
export type UsdChannelId = 'wise' | 'payoneer' | 'paypal_intl' | 'bank_swift';

export interface UsdCollectionInput {
  amountUsd: number;
  exchangeRateMxn: number; // Tipo de cambio spot de referencia
  channel: UsdChannelId;
  channelSpreadPercent: number; // Pérdida cambiaria estimada vs spot
  channelFixedUsdFee: number;
  channelPercentFee: number;
  isExportOfServicesZeroVat: boolean; // Art. 29 LIVA (aprovechamiento en el extranjero)
}

export interface UsdCollectionResult {
  grossUsd: number;
  channelFeeUsd: number;
  netUsdAfterFees: number;
  effectiveExchangeRate: number;
  netMxnEstimated: number;
  appliedVatRate: 0 | 0.16;
}
```

---

## 3. Contratos del Kit WhatsApp (Pilar B)

### 3.1 Generador de Mensajes (`src/lib/whatsapp/templates.ts`)

```typescript
export type PaymentScenario =
  | 'anticipo'
  | 'entrega_saldo'
  | 'recordatorio_suave'
  | 'seguimiento_firme'
  | 'cliente_conocido'
  | 'pausa_servicio';

export type MessageTone = 'cercano' | 'profesional' | 'firme';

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
  bodyTemplate: string; // Plantilla con placeholders {{clientName}}, {{amountFormatted}}, etc.
}
```

### 3.2 Ficha Visual de Cobro (`src/lib/canvas/paymentCard.ts`)

```typescript
export interface PaymentCardData {
  issuerName: string;
  concept: string;
  amount: number;
  currency: 'MXN' | 'USD';
  dueDate?: string; // ISO YYYY-MM-DD
  bankName: string;
  beneficiary: string;
  clabe: string; // 18 dígitos (formateada visualmente en grupos de 4-4-4-4-2)
  reference?: string;
  notes?: string;
  themeAccent: '#0D1117' | '#e73f11' | '#16A34A';
}
```

---

## 4. Contrato de Guías pSEO (Pilar C)

```typescript
export type EmbeddedToolId =
  | 'freelance_rate'
  | 'mx_tax'
  | 'gateway_fees'
  | 'usd_collection'
  | 'whatsapp_messages'
  | 'payment_card';

export interface GuidePageData {
  slug: string;
  category: 'oficio' | 'situacion';
  title: string;
  h1: string;
  metaDescription: string;
  targetKeyword: string;
  embeddedTool: EmbeddedToolId;
  defaultToolPreset?: Record<string, string | number | boolean>;
  priceRangeMx?: string;
  recommendedAdvanceScheme: string; // Ej. "50% anticipo / 50% contra entrega"
  checklist: string[];
  commonMistakes: string[];
  cotizaGratisSlug?: string; // Debe existir en CotizaGratis/src/data/templates.ts si es oficio
  xiknalTriggerId: string;
  faqs: Array<{ question: string; answer: string }>;
}
```

---

## 5. Constructores de Enlaces del Ecosistema

```typescript
export interface CotizaGratisPrefillParams {
  concepto: string;
  monto: number;
  moneda?: 'MXN' | 'USD';
  iva?: 1 | 0;
  regimen?: 'resico' | 'pfae';
  plantillaSlug?: string;
}

export interface XiknalAttributionParams {
  utmMedium: 'tool' | 'guide' | 'modal' | 'footer';
  triggerId: string;
  regime?: '626' | '612' | '605';
}
```

- **Salida hacia CotizaGratis:** `https://cotizagratis.com/?concepto=...&monto=...&moneda=MXN&iva=1&regimen=resico&utm_source=comocobrar` (o `/plantilla/<plantillaSlug>?utm_source=comocobrar`).
- **Salida hacia Xiknal (modo `waitlist`):** `https://www.xiknal.com/?waitlist=true&utm_source=comocobrar&utm_medium=...&utm_campaign=waitlist_early_access&trigger_id=...`.

---

## 6. Esquema PostgreSQL y Contratos de la Bóveda CoDi (`db/schema.sql`, `src/lib/vault-types.ts`)

Para los cobros puntuales con entregable protegido en Neon Postgres (`npm run db:init`):

### 6.1 Tablas en `db/schema.sql`

- **`public.charges`:** Registra cada cobro identificado por `slug` único, `manage_token`, `amount_mxn`, `tax_breakdown` (`jsonb`), `delivery_type` (`'file' | 'url'`), `storage_path`, `preview_storage_path`, `target_url`, estado (`'pending' | 'awaiting_payment' | 'paid' | 'expired'`), metadatos de Pey (`pey_charge_id`, `pey_transaction_id`, `pey_num_ref`, `pey_payment_method` `'qr' | 'push'`, `pey_qr_data`, `pey_qr_image`, `pey_expires_at`, `paid_at`) y bandera `is_demo`.
- **`public.webhook_events`:** Almacena eventos verificados de `POST /api/webhooks/pey` con llave única `provider_event_id` para garantizar procesamiento idempotente (`ON CONFLICT (provider_event_id) DO NOTHING`).

### 6.2 Contratos TypeScript y Vista Pública Segura (`src/lib/vault-types.ts`, `src/lib/pey-parser.ts`)

- `toPublicChargeView(row: ChargeRow): PublicChargeView` filtra campos sensibles antes de enviar JSON al navegador: **nunca expone `storage_path`, `target_url` ni `manage_token`**, y oculta `pey_transaction_id` mientras `status !== 'paid'`.
- `parsePeyPaymentWebhook(rawPayload)` normaliza los eventos `codi.qr.payment_received` / `codi.pn.payment_received` y `sanitizeCodiConcept(text)` limpia acentos/caracteres especiales respetando el límite de `40` caracteres de CoDi.
