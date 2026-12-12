# ComoCobrar.com

> **Calculadoras fiscales, bóveda de entregables con cobro CoDi `0%` vía Pey.mx, kit de cobro y guías prácticas para cobrar bien en México y Latinoamérica.**  
> *Una herramienta gratuita de la familia [Xiknal.com](https://www.xiknal.com) (by Xiknal).*

[![Live](https://img.shields.io/badge/Live-comocobrar.com-16A34A.svg)](https://comocobrar.com)
![Target](https://img.shields.io/badge/Target-M%C3%A9xico%20%7C%20LatAm-success.svg)
![Architecture](https://img.shields.io/badge/Architecture-Local--First%20%2B%20B%C3%B3veda%20CoDi%200%25-0D1117.svg)

---

## Visión y Rol en la Familia Xiknal

**ComoCobrar.com** es la propiedad *Top-of-Funnel* (TOFU) del ecosistema **Xiknal**, diseñada para resolver sin registro y en menos de 30 segundos qué monto cobrar, cómo absorber o trasladar retenciones y cómo entregar o cobrar un trabajo al instante con **CoDi `0%` comisión**:

- **ComoCobrar.com (*¿Cuánto y cómo cobrar?*):** Calculadoras fiscales/tarifas *Local-First* + **Kit Anti-Incomodidad WhatsApp** (`/herramientas/*`) + **Bóveda de Entregables con Cobro CoDi (`pey.mx`)** (`/nuevo`, `/p/[slug]`, `/demo`) sin registro previo + futuro Hub SEO.
- **CotizaGratis.com (*Ya sé cuánto cobrar*):** Convierte el monto calculado en una cotización PDF vectorial en menos de 90 segundos, sin solapamiento funcional.
- **Xiknal.com (*Quiero cerrar y cobrar en serio*):** Sistema operativo integral con propuestas interactivas, contratos digitales SHA-256, conciliación SPEI/tarjeta y timbrado CFDI 4.0 automático.

---

## Capacidades Implementadas y Roadmap (Fase 1 México)

1. **Calculadoras de Pricing, Impuestos y Comisiones (`Local-First` — Implementadas):**
   - [`/calculadoras/tarifa-freelance`](https://comocobrar.com/calculadoras/tarifa-freelance): Tarifa por hora, día y proyecto con rango sugerido.
   - [`/calculadoras/impuestos-resico-retenciones`](https://comocobrar.com/calculadoras/impuestos-resico-retenciones): Cálculo Bruto ↔ Neto y *Gross-Up* México (RESICO `1.25%` ISR, PFAE `10%` ISR, IVA `16%`/`8%`/`0%`, retención `2/3` IVA).
   - [`/calculadoras/comisiones-pasarelas`](https://comocobrar.com/calculadoras/comisiones-pasarelas): Comparador SPEI/CoDi `0%` vs. Stripe, Mercado Pago, PayPal y Clip + ahorro anual.
   - [`/calculadoras/cobrar-en-dolares`](https://comocobrar.com/calculadoras/cobrar-en-dolares): Cobro en USD a MXN con tasa `0%` IVA por exportación de servicios (Art. 29 LIVA).
2. **Bóveda de Entregables con Cobro CoDi `0%` vía Pey.mx (`Hackathon pey.build` — Implementada):**
   - [`/nuevo`](https://comocobrar.com/nuevo): Crea un cobro con o sin entregable (archivo en almacenamiento privado con vista previa con marca de agua o URL oculta) sin crear cuenta.
   - [`/p/[slug]`](https://comocobrar.com/p/[slug]): Bóveda pública para el cliente con desglose fiscal transparente, generación de QR CoDi o envío de notificación Push CoDi vía **Pey.mx**, verificación criptográfica por webhook (*Standard Webhooks*) y desbloqueo automático del archivo o enlace tras confirmarse el pago.
   - [`/demo`](https://comocobrar.com/demo): Demo interactivo de `$1.00 MXN` con entregable de muestra y reinicio rápido para pruebas reales en producción.
3. **Kit Anti-Incomodidad para Cobrar por WhatsApp (`Local-First` — Implementado):**
   - [`/herramientas/mensajes-cobro-whatsapp`](https://comocobrar.com/herramientas/mensajes-cobro-whatsapp): `18` plantillas editables (`6` escenarios × `3` tonos) para WhatsApp (`wa.me`) y correo electrónico.
   - [`/herramientas/ficha-visual-cobro`](https://comocobrar.com/herramientas/ficha-visual-cobro): Ficha Visual de Cobro en PNG (`1080×1350` Canvas 2D) con validación Banxico de CLABE (18 dígitos), persistencia local opcional y Web Share API.
4. **Hub SEO Programático PLG `/como-cobrar/[slug]` y Confianza E-E-A-T (Implementado):**
   - **12 guías prácticas iniciales** (`6` de oficios sincronizadas 1:1 con `CotizaGratis.com` + `6` situacionales para México) generadas estáticamente (`SSG`) con herramienta interactiva incrustada *above the fold*, `HowTo`/`FAQPage` JSON-LD y triple puente PLG (`/nuevo`, `CotizaGratis.com`, `Xiknal.com`), modelo **100% libre de anuncios display**.
   - Página institucional [`/acerca`](https://comocobrar.com/acerca) (metodología fiscal MX, identidad Xiknal Digital y transparencia Zero-Ads) + soporte opcional para afiliados USD contextuales (`Wise`/`Payoneer`).

---

## Identidad Visual de Marca

- **Diferenciación en la familia Xiknal:** El isotipo de **ComoCobrar.com** utiliza el verde institucional de Xiknal (**`#16A34A`**) para distinguirse visualmente de **CotizaGratis.com**, que utiliza el naranja **`#e73f11`**. Se mantienen las superficies limpias (`#F8FAFC` / `#FFFFFF`), carbón `#0D1117`, bordes `#CBD5E1` y tipografía `Geist` / `Geist Mono` (`tabular-nums`).

---

## Estructura del Repositorio

```text
ComoCobrar/
├── db/
│   └── schema.sql                        # Esquema Neon Postgres (charges, webhook_events)
├── docs/                                 # Documentación técnica, PRD y notas del ecosistema
│   ├── ARQUITECTURA_TECNICA.md           # Arquitectura híbrida (Local-First + Bóveda CoDi)
│   ├── ComoCobrar_2.md                   # Propuesta de pivote para Hackathon pey.build
│   ├── ESTRATEGIA_SEO.md                 # Árbol de URLs, 12 guías iniciales y Schema.org
│   ├── MODELO_DE_DATOS.md                # Contratos TS, fórmulas MX y esquema PostgreSQL
│   ├── NOTAS_INTEGRACION_ECOSISTEMA.md   # Contratos cruzados con Xiknal y CotizaGratis
│   ├── PLAN_DE_IMPLEMENTACION.md         # Roadmap por sprints y Definition of Done
│   └── borrador-rutas-iniciales.md       # Borrador original de las rutas estratégicas
├── public/
│   ├── icon-xiknal.svg                   # Isotipo oficial de ComoCobrar en verde (#16A34A)
│   └── icon-xiknal-white.svg             # Variante blanca para botones oscuros/naranjas
├── scripts/
│   └── init-db.mjs                       # Inicializador idempotente del esquema en Neon
├── src/
│   ├── app/
│   │   ├── acerca/                       # Identidad editorial Xiknal, metodología y Zero-Ads E-E-A-T
│   │   ├── api/charges/                  # Creación, pago CoDi QR/Push, status, preview y descarga
│   │   ├── api/demo/reset/               # Reinicio del cobro demo $1.00 MXN
│   │   ├── api/webhooks/pey/             # Receptor Standard Webhooks de Pey.mx
│   │   ├── calculadoras/                 # 4 calculadoras Local-First para México
│   │   ├── como-cobrar/[slug]/           # Hub SEO: 12 guías prácticas SSG con herramienta incrustada
│   │   ├── demo/                         # Lanzador del demo CoDi $1.00 MXN
│   │   ├── herramientas/                 # Kit WhatsApp (mensajes-cobro-whatsapp y ficha-visual-cobro)
│   │   ├── nuevo/                        # Creador de bóveda de cobro CoDi
│   │   ├── p/[slug]/                     # Página pública de pago y desbloqueo de entregable
│   │   └── terminos-y-privacidad/        # Aviso legal y privacidad LFPDPPP
│   ├── components/
│   │   ├── calculators/                  # Componentes interactivos de calculadoras y CTA bar
│   │   ├── guides/                       # Wrapper de herramientas incrustadas en guías pSEO
│   │   ├── tools/                        # Componentes del Kit WhatsApp y shell compartido
│   │   ├── vault/                        # Formularios y vista cliente de Bóveda CoDi
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   └── XiknalIcon.tsx                # Isotipo SVG React (default #16A34A)
│   └── lib/
│       ├── calculators/                  # Motor matemático MX (tarifa, RESICO/PFAE, pasarelas, USD)
│       ├── canvas/                       # Validación CLABE Banxico y render PNG 2x (Canvas 2D)
│       ├── whatsapp/                     # Motor de 18 plantillas WhatsApp y deep links wa.me
│       ├── db.ts                         # Cliente Neon Serverless y consultas transaccionales
│       ├── ecosystem.ts                  # Builders UTM y pre-llenado hacia Xiknal y CotizaGratis
│       ├── guides/                       # Catálogo tipado de 12 guías pSEO MX (oficios + situacionales)
│       ├── pey-parser.ts                 # Parser y sanitización de conceptos/webhooks Pey.mx
│       ├── pey.ts                        # Cliente Pey.mx CoDi y verificación Standard Webhooks
│       ├── vault-types.ts                # Contratos y sanitización de vista pública
│       ├── vault.ts                      # Slugs, validaciones y helpers de almacenamiento Blob
│       └── watermark.ts                  # Generación de vista previa protegida con marca de agua
├── tests/
│   ├── calculators.test.ts               # Pruebas unitarias del motor matemático MX
│   ├── ecosystem.test.ts                 # Pruebas de puentes sin PII hacia CotizaGratis/Xiknal
│   ├── guides.test.ts                    # Validación del catálogo pSEO de 12 guías
│   ├── vault-pey.test.ts                 # Pruebas de parsing/sanitización CoDi y Pey.mx
│   └── whatsapp-kit.test.ts              # Pruebas del Kit WhatsApp (18 plantillas, CLABE, wa.me)
├── .env.example                          # Plantilla de variables de entorno
├── PRD ComoCobrar.md                     # Documento maestro de Requisitos de Producto
└── README.md                             # Este archivo
```

---

## Stack Tecnológico y Setup Local

- **Framework:** Next.js `16.5.0` (App Router, SSG + Route Handlers) / React `19.3.1` / TypeScript estricto
- **Estilos:** Tailwind CSS v4 + tokens *Swiss Precision Minimal* (`#16A34A`, `#0D1117`, `#e73f11`, `#F8FAFC`, `#CBD5E1`)
- **Base de datos y archivos (Bóveda CoDi):** Neon Postgres (`@neondatabase/serverless`) + Vercel Blob Private Store (`@vercel/blob`)
- **Pagos CoDi:** API de **Pey.mx** + `standardwebhooks` + `qrcode`

### Comandos principales

```bash
# 1. Configurar .env.local a partir de .env.example (DATABASE_URL, BLOB_READ_WRITE_TOKEN, PEY_*)
cp .env.example .env.local

# 2. Inicializar tablas e índices en Neon Postgres
npm run db:init

# 3. Ejecutar pruebas unitarias, typecheck y linter
npm test
npm run typecheck
npm run lint

# 4. Desarrollo local y build de producción
npm run dev
npm run build
```

---

## Documentación del Proyecto

1. [PRD ComoCobrar.md](PRD%20ComoCobrar.md) — Documento maestro de producto y alcance.
2. [docs/NOTAS_INTEGRACION_ECOSISTEMA.md](docs/NOTAS_INTEGRACION_ECOSISTEMA.md) — Fronteras y contratos vigentes con `Xiknal` y `CotizaGratis`.
3. [docs/ARQUITECTURA_TECNICA.md](docs/ARQUITECTURA_TECNICA.md) — Diseño híbrido (*Local-First* + Bóveda CoDi Serverless), seguridad y rendimiento.
4. [docs/MODELO_DE_DATOS.md](docs/MODELO_DE_DATOS.md) — Contratos TypeScript, fórmulas MX y esquema PostgreSQL.
5. [docs/ESTRATEGIA_SEO.md](docs/ESTRATEGIA_SEO.md) — Matriz de guías pSEO, reglas anti-canibalización y JSON-LD.
6. [docs/PLAN_DE_IMPLEMENTACION.md](docs/PLAN_DE_IMPLEMENTACION.md) — Sprints completados y pendientes.
7. [docs/ComoCobrar_2.md](docs/ComoCobrar_2.md) — Propuesta estratégica de la Bóveda CoDi para el hackathon `pey.build`.

---

## Licencia

Este proyecto es propiedad del ecosistema **Xiknal**. Todos los derechos reservados.
