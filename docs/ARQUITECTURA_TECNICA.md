# Arquitectura Técnica — ComoCobrar.com

> **Documento de especificación de arquitectura de software, infraestructura y decisiones de ingeniería.**  
> *Ecosistema Xiknal — Diciembre 2026*

---

## 1. Visión General del Sistema

**ComoCobrar.com** opera bajo un modelo **Zero-Backend / Local-First** para todas sus calculadoras, generadores y guías SEO: cero base de datos de usuarios, costo de infraestructura cercano a `$0` para tráfico orgánico masivo y respuesta instantánea en navegador.

```mermaid
graph TD
    User([Usuario / Freelancer]) -->|Acceso Web / Mobile-First| CDN[Edge CDN / Vercel]
    CDN -->|SSG HTML/CSS/JS| Browser[Navegador del Cliente]

    subgraph "Runtime en Navegador (Zero-PII en Servidor)"
        UI[Calculadoras / Kit WhatsApp / Guías pSEO]
        CalcEngine[Motor Matemático MX: Tarifas, RESICO, Pasarelas, USD]
        WaEngine[Motor de Plantillas WhatsApp / Correo]
        CanvasEngine[Generador PNG en Canvas 2D 2x]
        LocalPrefs[(localStorage opcional - Borrable)]

        UI <--> CalcEngine
        UI <--> WaEngine
        UI --> CanvasEngine
        UI <--> LocalPrefs
    end

    CanvasEngine -->|Descarga / Web Share API| PNG[Ficha Visual de Cobro PNG]
    WaEngine -->|Deep Link wa.me| WhatsApp[WhatsApp]

    UI -->|Prefill sin PII vía Query Params| CotizaGratis[CotizaGratis.com]
    UI -->|Waitlist / Handoff con UTMs| Xiknal[Xiknal.com]
```

---

## 2. Stack Tecnológico Seleccionado

|Capa|Tecnología|Justificación Técnica|
|---|---|---|
|**Framework Base**|**Next.js 16 (App Router) + React 19 + TypeScript estricto**|Generación estática (SSG) para el hub pSEO `/como-cobrar/[slug]`, metadatos dinámicos, `sitemap.ts` y tipado estricto en cálculos fiscales.|
|**Diseño y Estilos**|**Tailwind CSS v4 + Tokens Swiss Precision Minimal (`by Xiknal`)**|Consistencia visual con `Xiknal` y `CotizaGratis`, superficies limpias (`#F8FAFC`/`#FFFFFF`), bordes `#CBD5E1`, acento `#e73f11` y cifras `tabular-nums`.|
|**Iconografía**|**Lucide React**|Consistencia con ambos repositorios hermanos y bundle ligero mediante tree-shaking.|
|**Motor Matemático**|**Funciones puras TypeScript (`src/lib/calculators/*`)**|Cero dependencias externas pesadas, determinismo total y pruebas unitarias directas.|
|**Generación de Ficha PNG**|**Canvas 2D nativo del navegador (2x HiDPI)**|Renderizado instantáneo offline, cero costo de Puppeteer/serverless y la CLABE nunca toca la red.|
|**Persistencia Local**|**`localStorage` opcional (solo preferencias del emisor)**|Recuerda nombre comercial, banco o CLABE localmente si el usuario lo desea, con botón explícito de borrado.|
|**Monetización AdSense**|**Carga asíncrona diferida + slots reservados**|`min-height` fijo para garantizar `CLS = 0` y prioridad visual a los CTAs del ecosistema.|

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
NEXT_PUBLIC_XIKNAL_HANDOFF_MODE=waitlist
NEXT_PUBLIC_XIKNAL_WAITLIST_URL=https://www.xiknal.com/?waitlist=true
NEXT_PUBLIC_XIKNAL_API_URL=https://api.xiknal.com
NEXT_PUBLIC_XIKNAL_APP_URL=https://app.xiknal.com
NEXT_PUBLIC_COTIZAGRATIS_URL=https://cotizagratis.com
```

- **`waitlist` (default):** Todos los triggers hacia Xiknal construyen URLs hacia `NEXT_PUBLIC_XIKNAL_WAITLIST_URL` agregando `utm_source=comocobrar`, `utm_medium`, `utm_campaign=waitlist_early_access`, `trigger_id` y opcionalmente `regime=626|612|605`.
- **`direct` (post-lanzamiento):** Redirige a `app.xiknal.com` o, si se habilita envío de borradores en etapas posteriores, requerirá registro previo en `lib/security/cors.ts` y `imported_drafts` dentro de Xiknal además de consentimiento explícito LFPDPPP.

### 5.2 Puente sin PII hacia `CotizaGratis.com`

Constructor centralizado (`buildCotizaGratisPrefillUrl`) que valida y limita longitud de query params:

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
   - `Content-Security-Policy` estricta (actualizada si se habilita AdSense y Consent Mode v2).
2. **Sanitización de entradas:** Validación y escape de textos antes de construir URLs `wa.me`, query params hacia CotizaGratis o texto dibujado en Canvas (`fillText` no interpreta HTML).
3. **Objetivos Core Web Vitals:**
   - `LCP < 1.2s`
   - `CLS = 0` (especialmente en bloques reservados de AdSense y resultados reactivos)
   - `INP < 100ms`
