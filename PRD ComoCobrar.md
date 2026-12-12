# Product Requirements Document (PRD): ComoCobrar.com

| Metadatos del Documento | Detalle |
| --- | --- |
| **Producto** | ComoCobrar.com |
| **Ecosistema / Relación** | Herramienta gratuita *Top-of-Funnel* (TOFU / Lead Magnet PLG) de la familia **Xiknal** |
| **Mercado Inicial** | México (Fase 1) → Hispanoamérica (Fase 2) |
| **Modelo de Negocio** | 100% PLG sin anuncios display: derivación cualificada hacia **CotizaGratis.com** y **Xiknal.com**, upsell natural de la Bóveda CoDi y afiliados contextuales opcionales no competidores |
| **Plataforma** | Web App *Mobile-First* / Next.js `16.5.0` App Router (*Local-First* para calculadoras + Serverless transaccional para Bóveda CoDi sin cuentas) |

---

## 1. Visión y Resumen Ejecutivo

**ComoCobrar.com** es una plataforma gratuita, sin registro y orientada a intención de búsqueda orgánica (*exact-match*) que resuelve el problema previo y posterior a cotizar: **saber cuánto cobrar exactamente (considerando costos, impuestos y comisiones) y cómo pedir el pago con profesionalismo sin incomodidad**, inicialmente enfocada en freelancers, consultores y prestadores de servicios en México.

Mientras que **CotizaGratis.com** resuelve la creación inmediata de una cotización en PDF y **Xiknal.com** opera el ciclo completo (*propuesta interactiva → contrato vinculante → cobro SPEI/tarjeta → facturación CFDI 4.0*), **ComoCobrar.com** captura a los usuarios un paso antes (cuando aún no saben qué precio fijar o cómo calcular retenciones) y en el momento de fricción del cobro por WhatsApp o transferencia.

### Fronteras de la Familia Xiknal (Cero Solapamiento)

| Propiedad | Etapa del Funnel | Pregunta que Resuelve | Límite de Responsabilidad |
| --- | --- | --- | --- |
| **`comocobrar.com`** | **TOFU + Entrega Inmediata** (Descubrimiento, claridad y cobro puntual) | *"¿Cuánto debo cobrar y cómo cobro o entrego un archivo sin perder comisiones?"* | Calculadoras de tarifas/impuestos/comisiones, Bóveda de Entregables con cobro CoDi `0%` vía `pey.mx` (`/nuevo`, `/p/[slug]`, `/demo`) sin registro, kit WhatsApp y guías SEO. No genera PDFs de cotización, ni administra cuentas, contratos SHA-256 o CFDI 4.0. |
| **`cotizagratis.com`** | **MOFU** (Acción transaccional inmediata) | *"Ya sé cuánto cobrar, necesito mandar una cotización PDF ya."* | Generador local-first de cotizaciones PDF en menos de 90s. Delega las calculadoras fiscales y de tarifas a `comocobrar.com`. |
| **`xiknal.com` / `app.xiknal.com`** | **Core OS** (Cierre, cobro y retención) | *"Quiero propuesta interactiva, firma legal, cobro SPEI 0% / tarjeta y factura CFDI 4.0."* | Núcleo operativo con SSO (`.xiknal.com`), contratos SHA-256, pagos multi-canal y timbrado SAT automático. |
| **`scrapista.com` / `revisa.lat`** | **Outbound B2B** (Prospección) | *"¿A qué negocios locales puedo venderles mis servicios?"* | Prospección geoespacial y auditorías web que envían prospectos a Xiknal vía `api.xiknal.com`. |

---

## 2. Objetivos del Producto

1. **Captación Masiva de Tráfico Orgánico (SEO Exact-Match):** Posicionarse en el Top 3 de búsquedas de alta intención en México (*"cómo cobrar por [oficio]"*, *"calculadora RESICO retenciones"*, *"cómo cobrar por transferencia SPEI"*, *"mensaje para cobrar a un cliente por WhatsApp"*).
2. **Time-to-Value Menor a 30 Segundos:** Cero muros de registro (*no sign-up wall*). El usuario entra, calcula o genera su mensaje/ficha y se lleva el resultado al instante.
3. **Confianza Institucional y Cero Anuncios Display (*Zero-Leakage PLG*):** Evitar banners programáticos que fuguen tráfico de alta intención hacia competidores de facturación o pasarelas, preservando la credibilidad financiera y el rendimiento máximo (CWV) al costo de servidor prácticamente `$0`.
4. **Puente Cualificado hacia CotizaGratis y Xiknal:**
   - Derivar usuarios con precio ya calculado hacia **CotizaGratis.com** con pre-llenado automático (sin PII).
   - Derivar usuarios con dolor en cobros recurrentes, comisiones de pasarelas o facturación hacia **Xiknal.com** (modo `waitlist` durante prelanzamiento y modo `direct` tras apertura).

---

## 3. Perfiles de Usuario (Target Personas — Fase 1 México)

| Perfil | Dolor Principal | Uso en ComoCobrar.com | Siguiente Paso en el Ecosistema |
| --- | --- | --- | --- |
| **1. Freelancer Creativo / Digital (RESICO o iniciando)** | No sabe calcular cuánto cobrar por hora o proyecto sin perder margen; duda si cobrar con IVA o cuánto retienen. | Usa la Calculadora de Tarifa Freelance, lee guías por oficio (*diseño gráfico*, *desarrollo web*) y usa mensajes de anticipo. | Pasa el precio calculado a **CotizaGratis.com** en 1 clic para enviar cotización formal. |
| **2. Consultor / Profesionista que Factura a Empresas (Personas Morales)** | Se confunde con el cálculo inverso de retención de ISR (`1.25%` RESICO o `10%` PFAE) y `2/3` de IVA (`10.6667%`) y termina cobrando menos de lo esperado. | Usa la Calculadora Fiscal Bruto ↔ Neto y Gross-Up para saber cuánto facturar y cuánto cae en banco. | Entra a **Xiknal.com** para automatizar cobro y timbrado **CFDI 4.0** con retenciones sin portal del SAT. |
| **3. Prestador de Servicios / Oficios por WhatsApp** | Le da pena pedir el anticipo o recordar una deuda vencida por WhatsApp; manda su CLABE en texto plano sin formato profesional. | Genera mensajes listos para enviar y descarga una **Ficha Visual de Cobro (PNG)** limpia con su CLABE y concepto. | Evoluciona a **Xiknal.com** cuando quiere contratos digitales y links de pago SPEI/tarjeta. |
| **4. Exportador de Servicios Digitales (USD desde México)** | Pierde dinero entre tipo de cambio, comisiones de PayPal/Wise/SWIFT y desconoce cuándo aplica tasa `0%` de IVA. | Usa la Calculadora de Cobro en USD y el Comparador de Comisiones de Pasarelas. | Usa **CotizaGratis.com** / **Xiknal.com** para emitir cotizaciones y *Commercial Invoices* en USD. |

---

## 4. Estrategia de Integración con el Ecosistema (ComoCobrar → CotizaGratis → Xiknal)

La transición entre las tres propiedades debe sentirse como una continuación lógica del flujo de trabajo del usuario, sin fricción ni duplicidad de pantallas.

### Puente A: Pre-llenado sin PII hacia `CotizaGratis.com`

Al terminar un cálculo en la **Calculadora de Tarifa** o en la **Calculadora Fiscal México**, el usuario ve el botón primario **"Crear cotización formal con este monto"**:

- **Mecanismo técnico:** Redirección mediante query parameters seguros (sin nombres, correos ni RFCs del cliente) hacia `https://cotizagratis.com/`:
  - `?concepto=<texto_url>&monto=<subtotal_o_tarifa>&moneda=MXN&iva=<1|0>&regimen=<resico|pfae>&utm_source=comocobrar`
- **En guías por oficio:** Enlace contextual directo a la plantilla homóloga en CotizaGratis (`/plantilla/<slug>?utm_source=comocobrar`).

### Puente B: Triggers Contextuales y Modo `waitlist` / `direct` hacia `Xiknal.com`

ComoCobrar implementa el mismo interruptor de entorno que CotizaGratis (`NEXT_PUBLIC_XIKNAL_HANDOFF_MODE=waitlist|direct`):

- **En modo `waitlist` (estado actual):** Ningún dato del usuario sale del navegador. Los CTAs dirigen a `https://www.xiknal.com/?waitlist=true` con atribución completa:
  - `utm_source=comocobrar`
  - `utm_medium=<tool|guide|modal|footer>`
  - `utm_campaign=waitlist_early_access`
  - `trigger_id=<tool_slug>` (ej. `comparador_spei`, `calculadora_resico`, `ficha_whatsapp`)
  - `regime=<626|612|605>` (opcional, para preseleccionar régimen en el `WaitlistDialog` de Xiknal).
- **En modo `direct` (post-lanzamiento):** Los CTAs conectan directo con `https://app.xiknal.com` (onboarding, propuesta con contrato y cobro SPEI `0%` comisión / CFDI 4.0) manteniendo el consentimiento explícito LFPDPPP si en el futuro se transfiere un borrador.

### Puente C: Enlazado Recíproco por Oficio (1:1 con CotizaGratis)

Los slugs iniciales del Hub SEO de ComoCobrar se sincronizan exactamente con `CotizaGratis/src/data/templates.ts`:

- `diseno-grafico`
- `desarrollo-web`
- `fotografia-y-video`
- `marketing-digital`
- `arquitectura-y-planos`
- `remodelacion-y-albanileria`

### Puente D: Identidad Visual Respaldada (*Endorsed Brand "by Xiknal"*)

- **Header y Footer:** Descriptor visible **"by Xiknal"** (mismo patrón visual de `CotizaGratis.com`) con enlace recíproco entre `ComoCobrar.com`, `CotizaGratis.com` y `Xiknal.com`.
- **Diferenciación del Isotipo:** Para distinguir claramente las herramientas gratuitas de la familia, **ComoCobrar.com** utiliza el isotipo de Xiknal en **verde suizo `#16A34A`** (`icon-xiknal.svg` / `XiknalIcon`), mientras que **CotizaGratis.com** conserva el naranja `#e73f11`.
- **Lenguaje visual (*Swiss Precision Minimal*):** Superficies `#F8FAFC` / `#FFFFFF`, bordes `#CBD5E1`, carbón `#0D1117` / `#0f172a`, verde suizo `#16A34A` / `#059669` para marca, ahorros SPEI/CoDi `0%` y desbloqueos pagados, naranja `#e73f11` para CTAs hacia Xiknal y tipografía monoespaciada (`tabular-nums`) para toda cifra monetaria, tasa y CLABE.

---

## 5. Alcance Funcional del MVP (Fase 1 México — 3 Pilares)

### 5.1 Pilar A — Calculadoras de Pricing, Impuestos y Comisiones (4 Herramientas)

1. **Calculadora de Tarifa Freelance (`/calculadoras/tarifa-freelance`):**
   - Inputs: meta de ingreso mensual neto deseado, gastos fijos operativos, días laborables/mes, horas facturables reales/día, porcentaje de imprevistos/vacaciones y duración estimada del proyecto (horas o días).
   - Salida: tarifa mínima por hora, tarifa diaria y precio sugerido del proyecto, con rango recomendado (base / estándar / urgente) y botón **"Cotizar este precio en CotizaGratis.com"**.
2. **Calculadora Fiscal México: Bruto ↔ Neto y Retenciones (`/calculadoras/impuestos-resico-retenciones`):**
   - Soporta 3 direcciones de cálculo:
     1. *Subtotal → Neto* (tengo el precio antes de impuestos y quiero ver desglose).
     2. *Neto en banco → Subtotal* (Gross-Up: quiero que me depositen exactamente `$X` en cuenta).
     3. *Neto libre después de ISR → Subtotal* (estimación orientativa descontando el ISR mensual estimado de RESICO).
   - Soporta regímenes **RESICO (626)** (`1.25%` ISR retención a PM) y **PFAE / Honorarios (612)** (`10%` ISR retención a PM), tipo de cliente (**Persona Física**, **Persona Moral**, **Extranjero**), IVA (`16%`, frontera `8%`, exento/tasa `0%`) y retención de `2/3` de IVA (`10.6667%`) o parámetro editable.
   - Muestra desglose tipo factura CFDI (Subtotal, `+ IVA`, `- Retención ISR`, `- Retención IVA`, **Total neto a depositar**) + trigger contextual hacia **Xiknal.com** (timbrado automático CFDI 4.0) y botón **"Crear cotización en CotizaGratis.com"**.
3. **Comparador de Comisiones de Pasarelas en México (`/calculadoras/comisiones-pasarelas`):**
   - Compara lo que recibe el usuario (y cuánto tendría que cobrar haciendo *Gross-Up*) al cobrar `$X` MXN vía:
     - **SPEI Directo (`0%` comisión)**
     - **Stripe México** (`3.6% + $3.00 MXN + IVA sobre comisión`, tasas editables)
     - **Mercado Pago** (`3.49% + $4.00 MXN + IVA sobre comisión`, tasas editables)
     - **PayPal México** (`3.95% + $4.00 MXN + IVA` / internacional `5.4% + $0.30 USD`, tasas editables)
     - **Clip** (`3.6% + IVA`, tasa editable)
   - Incluye simulador de **ahorro anual proyectado** al migrar cobros frecuentes a SPEI directo → puente directo hacia **Xiknal.com** (cobros SPEI sin comisión y conciliación).
4. **Calculadora de Cobro en Dólares desde México (`/calculadoras/cobrar-en-dolares`):**
   - Inputs: monto en USD, tipo de cambio de referencia editable (MXN/USD), método de recepción (Wise, Payoneer, PayPal, transferencia SWIFT bancaria) y escenario fiscal (exportación de servicios tasa `0%` IVA conforme al Art. 29 LIVA vs. cliente nacional en USD).
   - Salida: neto estimado en MXN, impacto de spread cambiario y comisiones, y checklist de requisitos básicos para facturar exportación al extranjero.

### 5.2 Pilar B — Kit Anti-Incomodidad para Cobrar por WhatsApp (2 Herramientas sin Pasarela)

1. **Generador de Mensajes de Cobro para WhatsApp y Correo (`/herramientas/mensajes-cobro-whatsapp`):**
   - Selector de **6 escenarios reales:**
     1. Pedir anticipo para iniciar proyecto.
     2. Entregar avance/proyecto final y solicitar liquidación.
     3. Recordatorio amable de pago (1–3 días de vencimiento).
     4. Segundo seguimiento firme (7–15 días de vencimiento).
     5. Cobrar a un amigo, conocido o cliente de confianza.
     6. Aviso profesional de pausa de servicio o entrega por falta de pago.
   - Selector de **3 tonos:** *Cercano*, *Profesional*, *Firme*.
   - Variables dinámicas editables en vivo: nombre del cliente, nombre/negocio del emisor, proyecto/concepto, monto, moneda, fecha límite y datos opcionales de pago.
   - Acciones instantáneas: **Copiar texto**, **Abrir en WhatsApp (`wa.me`)** y **Copiar asunto + cuerpo para correo**.
2. **Generador de Ficha Visual de Cobro (`/herramientas/ficha-visual-cobro`):**
   - Permite llenar en pantalla: nombre comercial o profesional, concepto del servicio, monto y moneda, fecha límite de pago, banco, titular/beneficiario, CLABE interbancaria (18 dígitos con validación básica de longitud) o tarjeta/referencia opcional, y color de acento.
   - **Renderizado 100% en cliente (Canvas 2D a resolución 2x):** genera una tarjeta visual limpia y legible en formato **PNG** lista para enviarse como imagen por WhatsApp, con botón de **Descarga PNG** y **Compartir por WhatsApp / Web Share API** en móvil.
   - **Restricción crítica:** No procesa dinero, no genera ligas de pago hospedadas y **no envía ni almacena la CLABE ni datos del cliente en ningún servidor**.

### 5.3 Pilar C — Hub SEO Programático *"Cómo cobrar [X]"* (`/como-cobrar/[slug]`)

Lanzamiento inicial con **12 guías prácticas hiper-específicas** (estructura anti-*thin-content*, con una herramienta del Pilar A o B incrustada *above the fold*):

1. **6 Guías por Oficio (sincronizadas 1:1 con `CotizaGratis.com`):**
   - `/como-cobrar/diseno-grafico`
   - `/como-cobrar/desarrollo-web`
   - `/como-cobrar/fotografia-y-video`
   - `/como-cobrar/marketing-digital`
   - `/como-cobrar/arquitectura-y-planos`
   - `/como-cobrar/remodelacion-y-albanileria`
2. **6 Guías Situacionales de Alta Demanda en México:**
   - `/como-cobrar/por-spei-sin-comisiones` *(destino natural del enlace «Guía de pagos SPEI» desde `xiknal.com`)*
   - `/como-cobrar/con-resico-y-retenciones`
   - `/como-cobrar/en-dolares-desde-mexico`
   - `/como-cobrar/anticipo-por-whatsapp`
   - `/como-cobrar/factura-vencida-sin-perder-cliente`
   - `/como-cobrar/un-pagare-en-mexico`

### 5.4 Pilar D — Bóveda de Entregables Protegidos con Cobro CoDi `0%` (`pey.mx` / Hackathon `pey.build`)

Extensión práctica que permite pasar del cálculo al cobro puntual en **CoDi (`0%` comisión)** sin crear cuenta ni pasarelas de tarjeta:

1. **Creador sin registro (`/nuevo`):**
   - El freelancer define concepto, creador, monto en MXN (validando tope recomendado CoDi de `$8,000.00 MXN`), desglose fiscal opcional RESICO/PFAE heredado desde las calculadoras (`/calculadoras/impuestos-resico-retenciones`, `/calculadoras/tarifa-freelance`), y adjunta un **archivo entregable** (imagen, PDF, ZIP u oficina almacenado en **Vercel Blob Private Store**) o una **URL oculta** (Figma, Drive, Notion, repositorio).
   - Si el entregable es imagen, se genera automáticamente en servidor una **vista previa con marca de agua** (`src/lib/watermark.ts`) para proteger el trabajo antes del pago.
2. **Bóveda Pública de Pago y Desbloqueo (`/p/[slug]`):**
   - Muestra resumen del proyecto, total a pagar, desglose fiscal si aplica y vista previa protegida. El cliente elige **QR CoDi** (escaneo desde app bancaria) o **Push CoDi** (notificación directa al celular mediante `PEY_API_KEY`).
   - Los cobros se confirman vía webhook firmado con *Standard Webhooks* (`POST /api/webhooks/pey`) registrado con idempotencia en **Neon Postgres** (`public.webhook_events`) y actualización automática del estado en vivo.
   - Hasta que `status = 'paid'`, el backend nunca expone `storage_path`, `target_url` ni `manage_token`; una vez pagado, habilita descarga directa segura (`/api/charges/[slug]/download`) o redirección al enlace oculto + puente hacia **Xiknal** para timbrar CFDI 4.0.
3. **Demo Interactivo en Vivo (`/demo`):**
   - Crea y reinicia cobros reales de **`$1.00 MXN`** con entregable de muestra (`/api/demo/reset`) para probar el flujo completo de CoDi en producción.

---

## 6. Exclusiones Explícitas (Qué NO Construye ComoCobrar.com)

Para proteger el foco, el presupuesto de ingeniería y la arquitectura limpia de la familia Xiknal, quedan **fuera de alcance**:

- Generador de cotizaciones o presupuestos en PDF (vive en **`cotizagratis.com`**).
- Cuentas de usuario, autenticación, contraseñas o paneles privados multi-cliente en servidor.
- CRM, tablero Kanban o seguimiento automatizado de cartera vencida (pertenece a **`xiknal.com`**).
- Generación o firma de contratos digitales vinculantes (pertenece a **`xiknal.com`**).
- Procesamiento de tarjetas de crédito/débito, suscripciones o conciliación bancaria multi-canal; `ComoCobrar.com` solo habilita links puntuales **CoDi `0%`** mediante **Pey.mx** para desbloquear un entregable sin cuenta.
- Timbrado fiscal CFDI o validación directa ante el SAT (pertenece a **`xiknal.com`**).

---

## 7. Estrategia de Conversión PLG (Cero Anuncios Display)

Para proteger la confianza financiera del usuario y evitar fugar tráfico cualificado hacia competidores de facturación o pasarelas, **ComoCobrar.com opera 100% libre de anuncios display (sin Google AdSense ni scripts de rastreo publicitario)**:

| Superficie | Estrategia de Conversión | Siguiente Paso Nativo |
| --- | --- | --- |
| **Calculadoras MX (`/calculadoras/*`)** | Resultados exactos con *Zero-PII* y cero distracciones visuales dentro de formularios. | Botón hacia **Bóveda CoDi (`/nuevo`)**, prefill sin PII a **CotizaGratis.com** y trigger UTM a **Xiknal.com**. |
| **Calculadora USD (`/calculadoras/cobrar-en-dolares`)** | Comparador transparente de comisiones y spread cambiario al recibir dólares desde México. | Afiliado contextual opcional no competidor (ej. **Wise** / **Payoneer** por env) + puente a **Xiknal.com**. |
| **Bóveda CoDi (`/nuevo`, `/p/[slug]`)** | Cobro inmediato sin registro ni comisiones (`0%` CoDi vía Pey.mx) como gancho práctico. | Upsell natural tras recibir pago hacia **Xiknal.com** (timbrado **CFDI 4.0**, contratos SHA-256 y marca propia). |
| **Guías SEO (`/como-cobrar/[slug]`)** | Herramienta incrustada *above the fold* + contenido accionable respaldado por página institucional `/acerca` (E-E-A-T). | Triple puente contextual (`Bóveda CoDi` / `CotizaGratis` / `Xiknal`) sin banners externos. |

---

## 8. Privacidad, Cumplimiento LFPDPPP y Aviso Legal

1. **Separación de Privacidad (*Zero-PII* en calculadoras vs. almacenamiento mínimo en Bóveda CoDi):**
   - **Calculadoras y Kit WhatsApp (`/calculadoras/*`, `/herramientas/*`):** 100% *Local-First* en navegador; no transmiten ni almacenan nombres de clientes, montos ni CLABEs en servidor. Cualquier persistencia de conveniencia vive en `localStorage` con borrado explícito.
   - **Bóveda CoDi (`/nuevo`, `/p/[slug]`):** Únicamente persiste en **Neon Postgres** y **Vercel Blob Private Store** los metadatos mínimos del cobro y el entregable protegido; nunca expone `storage_path`, `target_url` ni `manage_token` antes de confirmarse el pago por webhook firmado.
2. **Transparencia Orientativa:** Todas las calculadoras muestran la fecha/año de tasas de referencia y aclaran que los cálculos fiscales (RESICO, PFAE, IVA, retenciones) y guías sobre pagarés son **informativos/orientativos** y no sustituyen asesoría contable o legal personalizada.
3. **Cero Trackers Publicitarios ni Cookies de Terceros:** `ComoCobrar.com` no carga redes de anuncios ni cookies publicitarias; mantiene `/terminos-y-privacidad` y se complementará con `/acerca` para reforzar transparencia institucional (E-E-A-T).

---

## 9. Métricas de Éxito (KPIs — Mes 1 a 6)

| Categoría | Métrica (KPI) | Objetivo Inicial |
| --- | --- | --- |
| **Adquisición (SEO)** | Visitas orgánicas mensuales en `/como-cobrar/*` y `/calculadoras/*` | Crecimiento >= 25% MoM desde el mes 2 tras indexación. |
| **Activación (Producto)** | *Tool Completion Rate* (usuarios que calculan, copian mensaje o descargan ficha PNG) | Mayor al 55% en herramientas interactivas. |
| **Puente a CotizaGratis** | CTR en *"Crear cotización en CotizaGratis"* desde calculadoras y guías | Entre 8% y 15% de los cálculos completados. |
| **Puente a Xiknal (North Star)** | CTR hacia `xiknal.com` (waitlist / registro) con atribución `utm_source=comocobrar` | Entre 3% y 6% de usuarios activos en herramientas clave. |
| **Salud Técnica** | Core Web Vitals en móvil y escritorio | Rendimiento >= 95, CLS = 0, Accesibilidad 100. |

---

## 10. Roadmap de Lanzamiento (Fases)

1. **Fase 1A — Cimientos y Calculadoras México (Completada):**
   - Setup Next.js `16.5.0` App Router + Design System *Swiss Precision Minimal* (`by Xiknal`, isotipo verde `#16A34A`).
   - Motor matemático fiscal y de tarifas México con pruebas unitarias verificadas + lanzamiento de las 4 calculadoras del Pilar A (`/calculadoras/*`).
   - Puentes hacia `CotizaGratis.com` y `Xiknal.com` (`NEXT_PUBLIC_XIKNAL_HANDOFF_MODE=waitlist`).
2. **Fase 1B — Bóveda CoDi `0%` con Pey.mx / Hackathon `pey.build` (Completada):**
   - Integración de Neon Postgres, Vercel Blob Private Store y API CoDi de Pey.mx con verificación *Standard Webhooks* (`/nuevo`, `/p/[slug]`, `/demo`).
   - Despliegue productivo en dominio propio `https://comocobrar.com`.
3. **Fase 1C — Kit Anti-Incomodidad WhatsApp (Completada):**
   - Publicación del Kit WhatsApp (`/herramientas/mensajes-cobro-whatsapp` con 18 plantillas y `/herramientas/ficha-visual-cobro` con validación CLABE Banxico y exportación PNG `1080×1350` en Canvas 2D).
4. **Fase 2 — Hub pSEO PLG y Confianza E-E-A-T (Completada en ComoCobrar; pendiente cierre en repos hermanos):**
   - Publicadas las 12 guías iniciales `/como-cobrar/[slug]` (`6` de oficios + `6` situacionales MX) con Schema.org (`HowTo`, `FAQPage`, `BreadcrumbList`) orientadas 100% a conversión hacia Bóveda CoDi, CotizaGratis y Xiknal.
   - Publicada la página institucional `/acerca` (identidad editorial Xiknal Digital, metodología de tasas MX y modelo libre de anuncios) + soporte opcional de afiliados contextuales no competidores en calculadora USD.
   - Pendiente en repos hermanos: lectura de pre-llenado en `CotizaGratis` (`QuoteContext.tsx`) y preservación de UTMs / link guía SPEI en `Xiknal`.
5. **Fase 3 — Expansión a Hispanoamérica:**
   - Localización progresiva de calculadoras, monedas, impuestos locales (Colombia, Argentina, Chile, Perú, España) y guías regionales alineadas con las fases internacionales de `Xiknal` y `CotizaGratis`.
