# Plan de Implementación y Roadmap de Sprints — ComoCobrar.com

> **Plan de ejecución técnica y desglose de tareas para la fase de construcción del MVP (Fase 1 México).**  
> *Ecosistema Xiknal — Diciembre 2026*

---

## 1. Resumen de Fases y Dependencias

```mermaid
gantt
    title Roadmap de Construcción - ComoCobrar.com MVP
    dateFormat  YYYY-MM-DD
    section Sprint 1: Cimientos
    Scaffolding Next.js & Design System Xiknal :s1, 2026-12-07, 3d
    Layout Base, Header & Navegación          :s2, after s1, 2d
    section Sprint 2: Motor y Calculadoras
    Motor Matemático MX + Pruebas Unitarias   :s3, after s2, 4d
    4 Calculadoras Interactivas (Pilar A)     :s4, after s3, 4d
    section Sprint 3: Kit WhatsApp
    Generador de Mensajes (18+ plantillas)    :s5, after s4, 3d
    Ficha Visual PNG Canvas 2D + Web Share    :s6, after s5, 3d
    section Sprint 4: Puentes y Monetización
    Prefill CotizaGratis & Triggers Xiknal    :s7, after s6, 3d
    Slots AdSense UX-Safe & Consent Mode      :s8, after s7, 2d
    section Sprint 5: Hub pSEO y Lanzamiento
    12 Guías SSG + Schema.org + Sitemap       :s9, after s8, 4d
    Auditoría CWV/A11y/Seguridad & Vercel     :s10, after s9, 2d
```

---

## 2. Desglose Detallado por Sprint

### Sprint 1: Cimientos, Tokens y Arquitectura Base

- [x] Inicializar proyecto Next.js 16 (App Router) con TypeScript estricto y Tailwind CSS v4.
- [x] Configurar tokens *Swiss Precision Minimal* (`#e73f11`, `#0D1117`, `#16A34A`, `#F8FAFC`, `#CBD5E1`) y tipografía `Geist` + `Geist Mono` (`tabular-nums`).
- [x] Construir `Header` con branding respaldado **«ComoCobrar.com by Xiknal»**, navegación clara a Calculadoras, Kit WhatsApp y Guías, y `Footer` con enlaces a `CotizaGratis.com`, `Xiknal.com` y `/terminos-y-privacidad`.
- [x] Configurar cabeceras de seguridad HTTP en `next.config.ts` (HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, CSP).

### Sprint 2: Motor Matemático México y Calculadoras (Pilar A)

- [ ] Implementar y probar con tests unitarios `src/lib/calculators/freelanceRate.ts`, `mxTax.ts`, `gatewayFees.ts` y `usdCollection.ts` (redondeo bancario exacto y fórmulas Gross-Up verificadas).
- [ ] Construir `/calculadoras/tarifa-freelance` (tarifa hora/día/proyecto con rango sugerido).
- [ ] Construir `/calculadoras/impuestos-resico-retenciones` (RESICO `1.25%` / PFAE `10%`, IVA `16%`/`8%`/`0%`, retención `2/3` IVA `10.6667%` y cálculo inverso).
- [ ] Construir `/calculadoras/comisiones-pasarelas` (SPEI `0%` vs Stripe, Mercado Pago, PayPal y Clip, modo absorber vs trasladar al cliente y ahorro anual).
- [ ] Construir `/calculadoras/cobrar-en-dolares` (USD a MXN, comisiones y exportación tasa `0%` IVA).

### Sprint 3: Kit Anti-Incomodidad WhatsApp (Pilar B)

- [ ] Construir `/herramientas/mensajes-cobro-whatsapp` con 6 escenarios × 3 tonos (`18` plantillas base editables), copiar en 1 clic, copiar para correo y apertura directa en `wa.me`.
- [ ] Construir `/herramientas/ficha-visual-cobro` con vista previa en vivo, validación de CLABE (18 dígitos), persistencia local opcional en `localStorage` con botón de borrado y exportación PNG 2x vía Canvas 2D + Web Share API.

### Sprint 4: Puentes del Ecosistema y Monetización UX-Safe

- [ ] Implementar `buildCotizaGratisPrefillUrl` (sin PII) en calculadoras y guías de oficio.
- [ ] Implementar `buildXiknalHandoffUrl` con lectura de `NEXT_PUBLIC_XIKNAL_HANDOFF_MODE=waitlist|direct`, UTMs completos (`utm_source=comocobrar`, `trigger_id`, `regime`) y tarjetas de triggers contextuales (ahorro SPEI, retenciones CFDI 4.0, anticipos con contrato).
- [ ] Crear componente de slot reservado para Google AdSense (`min-height` fijo para `CLS = 0`) ubicado únicamente debajo del bloque de resultado y CTA nativo.
- [ ] Implementar página `/terminos-y-privacidad` con aviso LFPDPPP, nota Zero-PII y disclaimer fiscal/legal orientativo.

### Sprint 5: Hub SEO Programático (`/como-cobrar/[slug]`) y Despliegue

- [ ] Definir catálogo tipado para las **12 guías iniciales** (6 oficios sincronizados 1:1 con `CotizaGratis` + 6 guías situacionales MX, incluyendo `/como-cobrar/por-spei-sin-comisiones`).
- [ ] Generar rutas estáticas SSG con herramienta incrustada *above the fold* y datos estructurados JSON-LD (`WebApplication`, `HowTo`, `FAQPage`, `BreadcrumbList`).
- [ ] Configurar `src/app/sitemap.ts`, `src/app/robots.ts` e imagen Open Graph dinámica.
- [ ] Ejecutar auditoría Lighthouse (Desktop 100 / Móvil >= 95, `CLS = 0`, Accesibilidad 100) y desplegar en Vercel con variables de `.env.example`.

---

## 3. Criterios de Aceptación (Definition of Done)

1. **Exactitud matemática:** Los casos de prueba de RESICO (`$10,000 -> $10,408.33`), PFAE (`$10,000 -> $9,533.33`) y Gross-Up de Stripe (`$10,000 neto -> $10,439.43`) pasan al centavo.
2. **Privacidad verificada:** Ninguna herramienta envía nombres, montos o CLABEs a servidores propios ni de terceros (salvo apertura explícita del usuario hacia `wa.me`, `cotizagratis.com` sin PII o `xiknal.com`).
3. **Time-to-Value:** Un usuario puede calcular un cobro, copiar un mensaje de WhatsApp o descargar su ficha PNG en menos de 30 segundos sin registro.
4. **Integración limpia:** Los enlaces de `comocobrar.com` aterrizan correctamente en `https://www.xiknal.com/?waitlist=true` y `https://cotizagratis.com/` con sus UTMs intactos.
