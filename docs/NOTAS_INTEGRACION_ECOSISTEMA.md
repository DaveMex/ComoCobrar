# Notas de Integración y Arquitectura del Ecosistema — ComoCobrar.com

> **Documento previo al PRD** | **Fecha:** Diciembre 2026  
> **Estado de referencia:** `comocobrar.com` en producción sobre Vercel (`xiknal/como-cobrar`) con 4 calculadoras México y Bóveda CoDi `0%` vía Pey.mx; `xiknal.com` en prelanzamiento con *waitlist* (`https://www.xiknal.com/?waitlist=true`); `cotizagratis.com` en producción en modo `NEXT_PUBLIC_XIKNAL_HANDOFF_MODE=waitlist`.

---

## 1. Enfoque Acordado y Alcance

- **Posicionamiento:** Enfoque **híbrido** orientado a adquisición orgánica (Top-of-Funnel / PLG) bajo la arquitectura de marca respaldada **«by Xiknal»**:
  1. **Calculadoras de Pricing, Impuestos y Comisiones (MX — Implementadas):** tarifa por hora/proyecto, cálculo bruto ↔ neto con IVA 16% y retenciones RESICO (`1.25%` ISR + `10.6667%` 2/3 IVA) / PFAE (`10%` ISR + `10.6667%` 2/3 IVA), cobro en USD desde México y comparador de comisiones (PayPal, Stripe, Mercado Pago, Clip vs. **SPEI 0% comisión**).
  2. **Bóveda de Entregables con Cobro CoDi `0%` vía Pey.mx (Implementada en `/nuevo`, `/p/[slug]`, `/demo`):** permite proteger un archivo o URL oculta y desbloquearlo al instante al confirmarse el pago por CoDi sin registro previo ni comisiones de tarjeta.
  3. **Kit Anti-Incomodidad WhatsApp y Hub SEO Programático (*"Cómo cobrar [X]"*) (En roadmap):** generador de mensajes por escenario/tono, ficha visual PNG en navegador y guías prácticas sincronizadas con `CotizaGratis.com`.
- **Restricciones estrictas (cero canibalización):**
  - **Sin cuentas ni login en ComoCobrar.com** (calculadoras 100% *Local-First*; bóveda puntual CoDi sin registro).
  - **Sin generador de cotizaciones PDF** (se deriva a `cotizagratis.com`).
  - **Sin contratos digitales SHA-256, pasarelas de tarjeta ni timbrado CFDI** (se deriva a `xiknal.com`).
- **Alcance geográfico:**
  - **Fase 1 (MVP):** 100% México (RESICO, PFAE, retenciones ISR/IVA, SPEI, CFDI 4.0).
  - **Fase 2:** Expansión progresiva a Hispanoamérica (monedas, impuestos y terminología local, alineada con la Fase 5 de Xiknal y Fase 3 de CotizaGratis).

---

## 2. Mapa de Fronteras de la Familia Xiknal

| Propiedad | Etapa del Funnel | Pregunta que Resuelve | Límite de Responsabilidad |
| :--- | :--- | :--- | :--- |
| **`comocobrar.com`** | **TOFU + Cobro puntual CoDi** | *"¿Cuánto cobrar, cómo pido el pago o cómo cobro un entregable por CoDi `0%`?"* | Calcula precios/impuestos/comisiones, protege entregables contra pago CoDi (`pey.mx`) sin registro y prepara mensajes/guías. No genera cotizaciones PDF ni contratos/CFDI. |
| **`cotizagratis.com`** | **MOFU** (Acción inmediata) | *"Ya sé cuánto cobrar, necesito mandar una cotización PDF ya."* | Genera cotizaciones PDF vectoriales sin registro en < 90s. Delega calculadoras fiscales/de tarifa a `comocobrar.com`. |
| **`xiknal.com` / `app.xiknal.com`** | **Core OS** (Cierre, cobro y retención) | *"Quiero enviar propuesta interactiva, firmar contrato, cobrar por SPEI/tarjeta y timbrar CFDI 4.0."* | Ciclo completo con identidad SSO (`.xiknal.com`), firma electrónica SHA-256, cobros y facturación SAT. |
| **`scrapista.com` / `revisa.lat`** | **Outbound B2B** (Prospección) | *"¿A qué negocios locales puedo venderles mis servicios?"* | Prospección geoespacial y auditorías web que alimentan prospectos a Xiknal vía `api.xiknal.com`. |

---

## 3. Contratos de Integración desde el Día 1

### 3.1 Variables de Entorno e Interruptor Waitlist / Direct

Mantener el mismo patrón operativo ya implementado en `CotizaGratis`:

```env
NEXT_PUBLIC_XIKNAL_HANDOFF_MODE=waitlist
NEXT_PUBLIC_XIKNAL_WAITLIST_URL=https://www.xiknal.com/?waitlist=true
NEXT_PUBLIC_XIKNAL_API_URL=https://api.xiknal.com
NEXT_PUBLIC_XIKNAL_APP_URL=https://app.xiknal.com
NEXT_PUBLIC_COTIZAGRATIS_URL=https://cotizagratis.com
```

- En modo **`waitlist`** (actual): ningún dato del usuario sale de su navegador; los CTAs hacia Xiknal abren la lista de espera con atribución UTM.
- En modo **`direct`** (post-lanzamiento): habilita envío explícito con consentimiento LFPDPPP o deep-links hacia `app.xiknal.com`.

### 3.2 Contrato UTM y Preselección hacia Xiknal

Todo enlace o CTA desde `comocobrar.com` hacia `https://www.xiknal.com/?waitlist=true` debe incluir:

- `utm_source=comocobrar`
- `utm_medium=<tool|guide|modal|footer>`
- `utm_campaign=<waitlist_early_access|direct_handoff>`
- `trigger_id=<tool_slug>` (ej. `calculadora_resico`, `comparador_spei`, `ficha_whatsapp`)
- `regime=626|612|605` (opcional, cuando el usuario venga de una calculadora fiscal para preseleccionar régimen en `WaitlistDialog`)

### 3.3 Contrato de Pre-llenado sin PII hacia CotizaGratis

Para transferir el resultado de una calculadora hacia el generador de cotizaciones sin enviar datos personales sensibles:

- **Generador principal:**
  `https://cotizagratis.com/?concepto=<texto_url>&monto=<numero>&moneda=MXN&iva=<1|0>&regimen=<resico|pfae>&utm_source=comocobrar`
- **Plantilla específica por oficio:**
  `https://cotizagratis.com/plantilla/<slug>?utm_source=comocobrar`

### 3.4 Catálogo Inicial de Slugs Sincronizados (pSEO)

Alineación 1:1 con `CotizaGratis/src/data/templates.ts` para crear enlaces bidireccionales limpios entre guías *"Cómo cobrar [oficio]"* y plantillas de cotización:

- `diseno-grafico`
- `desarrollo-web`
- `fotografia-y-video`
- `marketing-digital`
- `arquitectura-y-planos`
- `remodelacion-y-albanileria`

### 3.5 Identidad Visual Compartida (*Endorsed Brand "by Xiknal"* / *Swiss Precision Minimal*)

- **Paleta base y diferenciación de marca:** Isotipo **verde Xiknal `#16A34A`** en **ComoCobrar.com** para diferenciarse del isotipo naranja `#e73f11` usado en **CotizaGratis.com**; naranja institucional `#e73f11` en CTAs hacia Xiknal, carbón `#0D1117` / `#0f172a`, verde suizo `#16A34A` / `#059669` para ahorros SPEI/CoDi `0%`, lienzo `#F8FAFC` / `#FFFFFF` y bordes estructurales `#CBD5E1`.
- **Tipografía:** Sans limpia (`Geist` / `Inter` / `Outfit`) para UI y editorial, combinada con monoespaciada (`Geist Mono` / tabular-nums) para cifras, tasas, retenciones y CLABE.
- **Header / Footer:** Descriptor visible **"by Xiknal"** (mismo patrón visual de `CotizaGratis`) y enlace recíproco entre `ComoCobrar.com`, `CotizaGratis.com` y `Xiknal.com`.

---

## 4. Dependencias Registradas en Repositorios Hermanos

Quedaron documentadas las acciones requeridas en los otros dos repositorios para cerrar la integración sin fricción:

- **En `Xiknal` ([ECOSISTEMA_API_Y_SPRINT_INTEGRACION.md](../../Xiknal/docs/ECOSISTEMA_API_Y_SPRINT_INTEGRACION.md), sección 5):**
  1. Abrir `WaitlistDialog` también con `#waitlist` (además de `?waitlist=true`) y aceptar `?regime=626|612|605`.
  2. Verificar preservación de query params en la redirección `308` de `xiknal.com` → `www.xiknal.com` y estandarizar el host canónico.
  3. Persistir `trigger_id` / `utm_content` en `public.waitlist` para medir conversión por herramienta.
  4. Al salir de waitlist, agregar `https://comocobrar.com` y `https://www.comocobrar.com` a `lib/security/cors.ts` (`DEFAULT_ALLOWED_ORIGINS`) y extender `lead_source` / `imported_drafts.source` si se usa el gateway `api.xiknal.com/v1/*`.
  5. Enlazar a `CotizaGratis.com` y `ComoCobrar.com` desde el footer de `xiknal.com` (incluyendo *"Guía de pagos SPEI"*).
- **En `CotizaGratis` ([PLAN_DE_IMPLEMENTACION.md](../../CotizaGratis/docs/PLAN_DE_IMPLEMENTACION.md) sección 4 y [ESTRATEGIA_SEO.md](../../CotizaGratis/docs/ESTRATEGIA_SEO.md) sección 5):**
  1. Cambiar `NEXT_PUBLIC_XIKNAL_WAITLIST_URL` de `https://xiknal.com/#waitlist` a `https://www.xiknal.com/?waitlist=true` (hoy el `#waitlist` no abre automáticamente el modal en `xiknal.com`).
  2. Implementar lectura de query params de pre-llenado sin PII (`concepto`, `monto`, `moneda`, `iva`, `regimen`, `utm_source=comocobrar`) en `QuoteContext.tsx`.
  3. Retirar del backlog `/calculadora-iva-retenciones-mexico` y `/cuanto-cobrar-por-proyecto` (delegadas oficialmente a `comocobrar.com`).
  4. Agregar enlaces contextuales en `QuoteEditor.tsx`, `ThankYouModal.tsx` y footer hacia las herramientas de `comocobrar.com`.
