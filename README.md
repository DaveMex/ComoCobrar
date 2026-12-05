# ComoCobrar.com

> **Calculadoras fiscales, tarifas, kit de cobro por WhatsApp y guías prácticas para cobrar bien en México y Latinoamérica.**  
> *Una herramienta gratuita de la familia [Xiknal.com](https://www.xiknal.com) (by Xiknal).*

[![Status](https://img.shields.io/badge/Status-Planificaci%C3%B3n%20%2F%20PRD%20Listo-blue.svg)](#)
[![Target](https://img.shields.io/badge/Target-M%C3%A9xico%20%7C%20LatAm-success.svg)](#)
[![Architecture](https://img.shields.io/badge/Architecture-Local--First%20%7C%20Zero--PII-lightgrey.svg)](#)

---

## Visión y Rol en la Familia Xiknal

**ComoCobrar.com** es la propiedad *Top-of-Funnel* (TOFU) del ecosistema **Xiknal**, diseñada para resolver sin registro y en menos de 30 segundos las dudas previas y posteriores a una cotización:

- **ComoCobrar.com (*¿Cuánto y cómo cobrar?*):** Calcula tarifas, impuestos en México (RESICO, PFAE, IVA y retenciones), comisiones de pasarelas vs. SPEI `0%`, y quita la incomodidad de cobrar por WhatsApp con mensajes y fichas visuales PNG.
- **CotizaGratis.com (*Ya sé cuánto cobrar*):** Convierte el monto calculado en una cotización PDF vectorial en menos de 90 segundos, sin solapamiento funcional.
- **Xiknal.com (*Quiero cerrar y cobrar en serio*):** Sistema operativo integral con propuestas interactivas, contratos digitales SHA-256, cobros SPEI/tarjeta y timbrado CFDI 4.0 automático.

---

## Pilares del MVP (Fase 1 México)

1. **Calculadoras de Pricing, Impuestos y Comisiones:**
   - Tarifa Freelance (por hora, día y proyecto).
   - Calculadora Fiscal México Bruto ↔ Neto (RESICO `1.25%` ISR, PFAE `10%` ISR, IVA `16%`/`8%`/`0%`, retención `2/3` IVA y Gross-Up).
   - Comparador de Comisiones (SPEI `0%` vs. Stripe, Mercado Pago, PayPal y Clip).
   - Calculadora de Cobro en Dólares (USD a MXN y exportación de servicios tasa `0%` IVA).
2. **Kit Anti-Incomodidad para Cobrar por WhatsApp:**
   - Generador de mensajes de cobro y seguimiento (`6` escenarios × `3` tonos) para WhatsApp y correo.
   - Generador de Ficha Visual de Cobro en PNG (Canvas 2D en navegador, sin subir la CLABE a ningún servidor).
3. **Hub SEO Programático (`/como-cobrar/[slug]`):**
   - `12` guías iniciales (`6` por oficio sincronizadas 1:1 con `CotizaGratis.com` + `6` situacionales en México) con herramienta interactiva incrustada *above the fold*.

---

## Estructura del Repositorio

```text
ComoCobrar/
├── .editorconfig                         # Reglas de formato de editor (UTF-8, LF, 2 espacios)
├── .env.example                          # Plantilla de variables de entorno (waitlist/direct)
├── .gitattributes
├── .gitignore                            # Exclusiones Next.js / Node / env / IDE / OS
├── .markdownlint.json                    # Reglas de estilo Markdown alineadas con Xiknal
├── PRD ComoCobrar.md                     # Documento maestro de Requisitos de Producto
├── README.md                             # Este archivo
└── docs/                                 # Documentación técnica y de planificación
    ├── ARQUITECTURA_TECNICA.md           # Arquitectura Zero-Backend, Canvas 2D y seguridad
    ├── ESTRATEGIA_SEO.md                 # Árbol de URLs, 12 guías iniciales y Schema.org
    ├── MODELO_DE_DATOS.md                # Contratos TS, fórmulas MX y builders de URLs
    ├── NOTAS_INTEGRACION_ECOSISTEMA.md   # Contratos cruzados con Xiknal y CotizaGratis
    ├── PLAN_DE_IMPLEMENTACION.md         # Roadmap de 5 sprints y Definition of Done
    └── borrador-rutas-iniciales.md       # Borrador original de las 5 rutas estratégicas
```

---

## Stack Tecnológico Objetivo y Configuración

- **Framework:** Next.js 16 (App Router, SSG) / React 19 / TypeScript estricto
- **Estilos:** Tailwind CSS v4 + tokens *Swiss Precision Minimal* (`#e73f11`, `#0D1117`, `#16A34A`, `#F8FAFC`, `#CBD5E1`)
- **Persistencia:** 100% *Local-First* en navegador (`localStorage` opcional con borrado explícito)
- **Variables de entorno:** Copia `.env.example` a `.env.local` al iniciar la fase de código (`NEXT_PUBLIC_XIKNAL_HANDOFF_MODE=waitlist` por defecto mientras Xiknal permanezca en acceso anticipado).

---

## Documentación del Proyecto

1. [PRD ComoCobrar.md](PRD%20ComoCobrar.md) — Documento maestro de producto y alcance MVP.
2. [docs/NOTAS_INTEGRACION_ECOSISTEMA.md](docs/NOTAS_INTEGRACION_ECOSISTEMA.md) — Fronteras y contratos vigentes con `Xiknal` y `CotizaGratis`.
3. [docs/ARQUITECTURA_TECNICA.md](docs/ARQUITECTURA_TECNICA.md) — Diseño Zero-Backend, Canvas PNG, cabeceras HTTP y rendimiento.
4. [docs/MODELO_DE_DATOS.md](docs/MODELO_DE_DATOS.md) — Tipos TypeScript, casos de prueba fiscales MX y fórmula Gross-Up.
5. [docs/ESTRATEGIA_SEO.md](docs/ESTRATEGIA_SEO.md) — Matriz de guías pSEO, reglas anti-canibalización y JSON-LD.
6. [docs/PLAN_DE_IMPLEMENTACION.md](docs/PLAN_DE_IMPLEMENTACION.md) — Sprints detallados y criterios de aceptación.
7. [docs/borrador-rutas-iniciales.md](docs/borrador-rutas-iniciales.md) — Exploración inicial de rutas estratégicas.

---

## Licencia

Este proyecto es propiedad del ecosistema **Xiknal**. Todos los derechos reservados.
