# Arquitectura Técnica — ComoCobrar.com

> **Documento de especificación de arquitectura de software, infraestructura y decisiones de ingeniería.**  
> *Ecosistema Xiknal — Diciembre 2026*

---

## 1. Visión General del Sistema

**ComoCobrar.com** opera bajo una **arquitectura híbrida**:

1. **Calculadoras y futuro Kit WhatsApp (`Local-First / Zero-PII`):** Cero persistencia en servidor de datos financieros o CLABEs, respuesta instantánea en navegador y costo cercano a `$0` para tráfico orgánico masivo.
2. **Bóveda de Entregables con Cobro CoDi (`Serverless Transaccional`):** Route Handlers de Next.js sobre Vercel conectados a **Neon Postgres** (`@neondatabase/serverless`), **Vercel Blob Private Store** (`@vercel/blob`) y la API de **Pey.mx** con verificación criptográfica de webhooks (*Standard Webhooks*).

```mermaid
graph TD
    User([Usuario / Freelancer]) -->|Calculadoras / Guías| CDN[Edge CDN / Vercel]
    CDN -->|SSG HTML/CSS/JS| Browser[Navegador del Cliente]

    subgraph "Runtime en Navegador (Zero-PII en Servidor)"
        UI[4 Calculadoras MX / Futuro Kit WhatsApp]
        CalcEngine[Motor Matemático MX: Tarifas, RESICO, Pasarelas, USD]
        UI <--> CalcEngine
    end

    subgraph "Bóveda CoDi 0% (Serverless en Vercel)"
        VaultUI[/nuevo • /p/slug • /demo] --> API[Route Handlers /api/charges/* & /api/demo/reset]
        API --> Neon[(Neon Postgres: charges & webhook_events)]
        API --> Blob[(Vercel Blob Private Store + Watermark Preview)]
        API -->|QR / Push CoDi| Pey[Pey.mx CoDi API]
        Pey -->|POST /api/webhooks/pey firmado| API
    end

    UI -->|Monto + Concepto| VaultUI
    UI -->|Handoff| CotizaGratis[CotizaGratis.com]
    UI -->|Waitlist / Handoff con UTMs| Xiknal[Xiknal.com]
```

---

## 2. Stack Tecnológico Seleccionado

| Capa | Tecnología | Justificación Técnica |
| --- | --- | --- |
| **Framework Base** | **Next.js `16.5.0` (App Router) + React `19.3.1` + TypeScript estricto** | Generación estática (SSG) para calculadoras/guías y Route Handlers dinámicos para Bóveda CoDi y webhooks. |
| **Diseño y Estilos** | **Tailwind CSS v4 + Tokens Swiss Precision Minimal (`by Xiknal`)** | Consistencia visual con `Xiknal` y `CotizaGratis`, superficies limpias (`#F8FAFC`/`#FFFFFF`), bordes `#CBD5E1`, isotipo verde **`#16A34A`**, acento `#e73f11` en CTAs Xiknal y cifras `tabular-nums`. |
| **Base de Datos (Bóveda CoDi)** | **Neon Postgres (`@neondatabase/serverless`)** | Almacena estado de cobros (`public.charges`) y registro idempotente de webhooks (`public.webhook_events`). |
| **Almacenamiento Privado** | **Vercel Blob (`@vercel/blob`, store `private`)** | Resguarda entregables privados y vistas previas con marca de agua sin exponer URLs directas al navegador. |
| **Pagos CoDi y Seguridad Webhook** | **Pey.mx API + `standardwebhooks` + `qrcode`** | Genera QR / Push CoDi sin comisiones y valida firmas criptográficas en `POST /api/webhooks/pey`. |
| **Iconografía** | **Lucide React** | Consistencia con ambos repositorios hermanos y bundle ligero mediante tree-shaking. |
| **Motor Matemático** | **Funciones puras TypeScript (`src/lib/calculators/*`)** | Cero dependencias externas pesadas, determinismo total y pruebas unitarias directas. |
| **Generación de Ficha PNG** | **Canvas 2D nativo del navegador (2x HiDPI)** | Renderizado instantáneo offline, cero costo de Puppeteer/serverless y la CLABE nunca toca la red. |
| **Persistencia Local** | **`localStorage` opcional (solo preferencias del emisor)** | Recuerda nombre comercial, banco o CLABE localmente si el usuario lo desea, con botón explícito de borrado. |
| **Conversión PLG (Zero-Ads)** | **Puentes nativos + Afiliados USD opcionales** | Cero scripts de anuncios ni fugas a competidores; CTAs hacia Bóveda CoDi, `CotizaGratis.com` y `Xiknal.com` garantizando `CLS = 0`. |

---

## 3. Estrategia Zero-Backend y Privacidad Local-First

1. **Cero PII en tránsito y en servidor:**
   - Ninguna calculadora ni herramienta del Kit WhatsApp realiza peticiones `POST` con datos del usuario, cliente, montos o CLABE.
   - Los enlaces hacia `cotizagratis.com` únicamente transfieren parámetros comerciales no identificables (`concepto`, `monto`, `moneda`, `iva`, `regimen`, `utm_source`).
2. **Persistencia local controlada (`localStorage`):**
   - Clave sugerida: `comocobrar_sender_prefs_v1` (nombre comercial, banco, titular, CLABE y régimen fiscal preferido).
   - Incluye control visible **"Limpiar datos guardados"** que elimina al instante el registro local.
   - Se maneja de forma defensiva ante modos privados o `QuotaExceededError`.

---

## 4. Motor de Ficha Visual de Cobro (Canvas 2D)

Para evitar el envío de datos bancarios a APIs de generación de imágenes:

1. **Previsualización en vivo:** Tarjeta HTML/CSS responsiva que refleja en tiempo real los cambios del formulario.
2. **Exportación PNG 2x:** Un renderizador dedicado sobre `<canvas>` dibuja la tarjeta a resolución `1080x1350` (formato vertical óptimo para WhatsApp) con tipografía clara, jerarquía del monto a pagar, fecha límite, banco, CLABE en bloques legibles de 4 dígitos y pie discreto *"Ficha creada gratis en ComoCobrar.com • by Xiknal"*.
3. **Distribución móvil:** Uso de `navigator.share({ files: [pngFile] })` cuando `navigator.canShare` lo soporta, con fallback automático a descarga directa `.png`.

---

## 5. Integración con CotizaGratis y Xiknal

### 5.1 Interruptor de Entorno `waitlist` vs `direct`

```env
NEXT_PUBLIC_SITE_URL=https://comocobrar.com
NEXT_PUBLIC_XIKNAL_HANDOFF_MODE=waitlist
NEXT_PUBLIC_XIKNAL_WAITLIST_URL=https://www.xiknal.com/?waitlist=true
NEXT_PUBLIC_XIKNAL_API_URL=https://api.xiknal.com
NEXT_PUBLIC_XIKNAL_APP_URL=https://app.xiknal.com
NEXT_PUBLIC_COTIZAGRATIS_URL=https://cotizagratis.com

# Bóveda CoDi (Server-Side Only — Vercel / .env.local)
DATABASE_URL=postgresql://...
BLOB_READ_WRITE_TOKEN=vercel_blob_rw_...
PEY_API_URL=https://api.pey.mx
PEY_API_KEY=...
PEY_WEBHOOK_SECRET=whsec_...
PEY_BANK_ACCOUNT_ID=
```

- **`waitlist` (default):** Todos los triggers hacia Xiknal construyen URLs hacia `NEXT_PUBLIC_XIKNAL_WAITLIST_URL` agregando `utm_source=comocobrar`, `utm_medium`, `utm_campaign=waitlist_early_access`, `trigger_id` y opcionalmente `regime=626|612|605`.
- **`direct` (post-lanzamiento):** Redirige a `app.xiknal.com` o, si se habilita envío de borradores en etapas posteriores, requerirá registro previo en `lib/security/cors.ts` y `imported_drafts` dentro de Xiknal además de consentimiento explícito LFPDPPP.

### 5.2 Puente sin PII hacia `CotizaGratis.com`

Constructor centralizado (`buildCotizaGratisUrl` con `sanitizeNonPiiConcept`) que elimina correos electrónicos o secuencias numéricas de 16–18 dígitos y limita la longitud de query params:

- `concepto` (string recortado a <= 140 caracteres)
- `monto` (número positivo redondeado a 2 decimales)
- `moneda` (`MXN` | `USD`)
- `iva` (`1` | `0`)
- `regimen` (`resico` | `pfae`)
- `utm_source=comocobrar`

---

## 6. Seguridad, Cabeceras HTTP y Rendimiento

1. **Cabeceras de seguridad (en `next.config.ts`):**
   - `X-Content-Type-Options: nosniff`
   - `X-Frame-Options: DENY`
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
   - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
   - `Content-Security-Policy` estricta (`'self'`, sin hosts ni scripts publicitarios de terceros).
2. **Sanitización de entradas:** Validación y escape de textos antes de construir URLs `wa.me`, query params hacia CotizaGratis (`sanitizeNonPiiConcept`) o texto dibujado en Canvas (`fillText` no interpreta HTML).
3. **Objetivos Core Web Vitals:**
   - `LCP < 1.2s`
   - `CLS = 0` (sin inyecciones publicitarias ni saltos de layout)
   - `INP < 100ms`
