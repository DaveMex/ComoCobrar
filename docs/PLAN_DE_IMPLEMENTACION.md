# Plan de Implementación y Roadmap de Sprints — ComoCobrar.com

> **Plan de ejecución técnica y desglose de tareas para la fase de construcción y despliegue (Fase 1 México + Bóveda CoDi Hackathon `pey.build`).**  
> *Ecosistema Xiknal — Diciembre 2026*

---

## 1. Resumen de Fases y Dependencias

```mermaid
gantt
    title Roadmap de Construcción - ComoCobrar.com
    dateFormat  YYYY-MM-DD
    section Sprint 1: Cimientos
    Scaffolding Next.js 16.5 & Design System Xiknal :done, s1, 2026-12-05, 1d
    Layout Base, Header, Footer & Seguridad          :done, s2, after s1, 1d
    section Sprint 2: Motor y Calculadoras
    Motor Matemático MX + Pruebas Unitarias          :done, s3, after s2, 1d
    4 Calculadoras Interactivas (Pilar A)            :done, s4, after s3, 1d
    section Sprint 2.5: Bóveda CoDi (Hackathon pey.build)
    Esquema Neon + Blob Privado + API Pey.mx         :done, s4b, 2026-12-11, 1d
    UI /nuevo, /p/[slug], /demo & Dominio Live       :done, s4c, after s4b, 1d
    section Sprint 3: Kit WhatsApp
    Generador de Mensajes (18 plantillas)           :done, s5, after s4c, 1d
    Ficha Visual PNG Canvas 2D + Web Share           :done, s6, after s5, 1d
    section Sprint 4: Puentes y Privacidad
    Prefill CotizaGratis & Triggers Xiknal           :done, s7, after s6, 1d
    CSP Estricta Zero-Ads & Privacidad LFPDPPP       :done, s8, after s7, 1d
    section Sprint 5: Hub pSEO PLG y Confianza
    12 Guías PLG + Página /acerca (E-E-A-T)          :done, s9, after s8, 1d
    Afiliados USD Opcionales & Sitemap Completo      :done, s10, after s9, 1d
```

---

## 2. Desglose Detallado por Sprint

### Sprint 1: Cimientos, Tokens y Arquitectura Base

- [x] Inicializar proyecto Next.js (actualizado a `16.5.0` App Router) con TypeScript estricto y Tailwind CSS v4.
- [x] Configurar tokens *Swiss Precision Minimal* (`#e73f11`, `#0D1117`, `#16A34A`, `#F8FAFC`, `#CBD5E1`) y tipografía `Geist` + `Geist Mono` (`tabular-nums`).
- [x] Diferenciar visualmente el isotipo de **ComoCobrar.com** en verde Xiknal (**`#16A34A`**) frente al naranja de `CotizaGratis.com` (`#e73f11`).
- [x] Construir `Header` con branding respaldado **«ComoCobrar.com by Xiknal»**, navegación clara y `Footer` con enlaces a `CotizaGratis.com`, `Xiknal.com` y `/terminos-y-privacidad`.
- [x] Configurar cabeceras de seguridad HTTP en `next.config.ts` (HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, CSP).

### Sprint 2: Motor Matemático México y Calculadoras (Pilar A)

- [x] Implementar y probar con tests unitarios `src/lib/calculators/freelanceRate.ts`, `mxTax.ts`, `gatewayFees.ts` y `usdCollection.ts` (redondeo bancario exacto y fórmulas Gross-Up verificadas).
- [x] Construir `/calculadoras/tarifa-freelance` (tarifa hora/día/proyecto con rango sugerido).
- [x] Construir `/calculadoras/impuestos-resico-retenciones` (RESICO `1.25%` / PFAE `10%`, IVA `16%`/`8%`/`0%`, retención `2/3` IVA `10.6667%` y cálculo inverso).
- [x] Construir `/calculadoras/comisiones-pasarelas` (SPEI `0%` vs Stripe, Mercado Pago, PayPal y Clip, modo absorber vs trasladar al cliente y ahorro anual).
- [x] Construir `/calculadoras/cobrar-en-dolares` (USD a MXN, comisiones y exportación tasa `0%` IVA).

### Sprint 2.5: Bóveda de Entregables Protegidos con CoDi `0%` (Hackathon `pey.build`)

- [x] Provisionar base de datos **Neon Postgres** en Vercel (`db/schema.sql` con tablas `public.charges` y `public.webhook_events`, inicializable vía `npm run db:init`) y **Vercel Blob Private Store** (`comocobrar-vault`).
- [x] Implementar integración completa con **Pey.mx** (`src/lib/pey.ts` y `src/lib/pey-parser.ts`) para generación de QR CoDi, envío de Push CoDi a celular y verificación criptográfica con `standardwebhooks`.
- [x] Construir rutas de API (`/api/charges`, `/api/charges/[slug]/pay`, `/api/charges/[slug]/status`, `/api/charges/[slug]/preview`, `/api/charges/[slug]/download`, `/api/webhooks/pey`, `/api/demo/reset`).
- [x] Construir generador de vista previa con marca de agua (`src/lib/watermark.ts`) para proteger imágenes antes del pago sin exponer `storage_path` ni `target_url` al cliente.
- [x] Construir rutas UI `/nuevo`, `/p/[slug]` y `/demo` (`$1.00 MXN` en vivo) + puente opcional desde calculadoras hacia `/nuevo?monto=...&concepto=...`.
- [x] Conectar dominio propio `comocobrar.com` / `www.comocobrar.com` en Vercel con SSL válido, registrar webhook en `pey.mx` y verificar pruebas unitarias (`tests/calculators.test.ts` + `tests/vault-pey.test.ts`).

### Sprint 3: Kit Anti-Incomodidad WhatsApp (Pilar B)

- [x] Construir `/herramientas/mensajes-cobro-whatsapp` con 6 escenarios × 3 tonos (`18` plantillas base editables en `src/lib/whatsapp/templates.ts`), copiar en 1 clic, copiar para correo y apertura directa en `wa.me`.
- [x] Construir `/herramientas/ficha-visual-cobro` (`src/lib/canvas/paymentCard.ts`) con vista previa en vivo, validación de CLABE Banxico (18 dígitos), persistencia local opcional en `localStorage` (`comocobrar_sender_prefs_v1`) con botón de borrado y exportación PNG 2x (`1080×1350`) vía Canvas 2D + Web Share API.

### Sprint 4: Puentes del Ecosistema, Privacidad y Cero Anuncios (Zero-Ads PLG)

- [x] Endurecer `buildCotizaGratisUrl` (`sanitizeNonPiiConcept` en `src/lib/ecosystem.ts` removiendo correos y secuencias CLABE/tarjeta) y `buildXiknalUrl` (`NEXT_PUBLIC_XIKNAL_HANDOFF_MODE=waitlist|direct`, UTMs y triggers contextuales) con pruebas unitarias en `tests/ecosystem.test.ts`. *(Nota: la lectura receptora de query params en `QuoteContext.tsx` corresponde al repositorio hermano `CotizaGratis`)*.
- [x] Definir estrategia 100% PLG libre de anuncios display (removiendo Google AdSense/Consent Mode y dejando la CSP estrictamente limitada a `'self'` en `next.config.ts`) para evitar fuga de tráfico a competidores y preservar `CLS = 0`.
- [x] Actualizar `/terminos-y-privacidad` cubriendo herramientas `Local-First` Zero-PII, Bóveda CoDi (`pey.mx`/Neon/Blob), puentes hacia CotizaGratis/Xiknal, modelo libre de anuncios display y alcance orientativo.

### Sprint 5: Hub SEO Programático PLG (`/como-cobrar/[slug]`), E-E-A-T y Cierre

- [x] Definir catálogo tipado para las **12 guías iniciales** (`src/lib/guides/catalog.ts`: `6` oficios sincronizados 1:1 con `CotizaGratis` + `6` situacionales MX, incluyendo `/como-cobrar/por-spei-sin-comisiones`), orientadas a conversión PLG con herramienta incrustada *above the fold* (`src/components/guides/GuideEmbeddedTool.tsx`) y triple puente (`/nuevo` CoDi `0%` → `CotizaGratis` → `Xiknal`).
- [x] Crear página institucional **`/acerca`** (`src/app/acerca/page.tsx`) con identidad editorial Xiknal Digital, metodología de cálculos fiscales MX y transparencia del modelo 100% libre de anuncios display para fortalecer señales E-E-A-T en temática financiera.
- [x] Agregar soporte opcional de afiliados contextuales no competidores (`NEXT_PUBLIC_AFFILIATE_WISE_URL`, `NEXT_PUBLIC_AFFILIATE_PAYONEER_URL`) en `UsdCollectionCalculator.tsx` (`/calculadoras/cobrar-en-dolares` y `/como-cobrar/en-dolares-desde-mexico`), sin banners ni scripts de rastreo externos.
- [x] Actualizar `src/app/sitemap.ts` dinámicamente con las 12 guías y `/acerca`, emitir datos estructurados JSON-LD (`HowTo`, `FAQPage`, `BreadcrumbList` en `/como-cobrar/[slug]` y `AboutPage` en `/acerca`), enlazar todas las guías en Home/Footer y verificar con pruebas unitarias (`tests/guides.test.ts`).

---

## 3. Criterios de Aceptación (Definition of Done)

1. **Exactitud matemática:** Los casos de prueba de RESICO (`$10,000 -> $10,408.33`), PFAE (`$10,000 -> $9,533.33`) y Gross-Up de Stripe (`$10,000 neto -> $10,439.43`) pasan al centavo.
2. **Privacidad y seguridad de Bóveda CoDi:** Las calculadoras no transmiten PII ni CLABEs; la Bóveda CoDi jamás expone `storage_path`, `target_url` ni `manage_token` antes de que el webhook firmado de Pey.mx confirme el pago en PostgreSQL (`status = 'paid'`).
3. **Time-to-Value:** Un usuario puede calcular un cobro o crear una Bóveda CoDi en `/nuevo` y compartir su liga `/p/[slug]` en menos de 30 segundos sin registro.
4. **Integración limpia:** Los enlaces hacia `xiknal.com` y `cotizagratis.com` conservan atribución UTM y el dominio productivo responde con HTTPS válido en `https://comocobrar.com`.
