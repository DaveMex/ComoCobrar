# Estrategia de SEO Programático y Adquisición Orgánica — ComoCobrar.com

> **Plan de posicionamiento orgánico en Google (México en Fase 1 → Hispanoamérica en Fase 2) sin contenido duplicado y con enlazado limpio dentro de la familia Xiknal.**  
> *Ecosistema Xiknal — Diciembre 2026*

---

## 1. Arquitectura Oficial de URLs

```text
/                                              -> Hub principal + acceso directo a Bóveda CoDi, calculadoras y kit WhatsApp
/nuevo                                         -> Creador de Bóveda de Entregables con Cobro CoDi 0% (Pey.mx)
/demo                                          -> Demo en vivo de $1.00 MXN con CoDi
/p/[slug]                                      -> Página pública de pago CoDi y desbloqueo de entregable
/calculadoras/tarifa-freelance                 -> Calculadora de tarifa por hora / proyecto (Pilar A)
/calculadoras/impuestos-resico-retenciones     -> Calculadora bruto/neto RESICO, PFAE e IVA 2/3 (Pilar A)
/calculadoras/comisiones-pasarelas             -> Comparador SPEI 0% vs Stripe, Mercado Pago, PayPal y Clip (Pilar A)
/calculadoras/cobrar-en-dolares                -> Calculadora USD a MXN y exportación de servicios 0% IVA (Pilar A)
/herramientas/mensajes-cobro-whatsapp          -> Generador de mensajes de cobro y seguimiento (Pilar B)
/herramientas/ficha-visual-cobro               -> Generador de tarjeta PNG con CLABE y monto sin servidor (Pilar B)
/como-cobrar/[slug]                            -> Guías programáticas anti-thin-content con herramienta incrustada (Pilar C)
/acerca                                        -> Identidad editorial Xiknal, metodología fiscal MX y modelo Zero-Ads (E-E-A-T)
/terminos-y-privacidad                         -> Aviso legal orientativo, LFPDPPP y transparencia libre de anuncios display
```

### Regla de No Canibalización con `CotizaGratis.com`

- `comocobrar.com` captura las intenciones **"¿cuánto cobrar?"**, **"¿qué impuestos o comisiones aplican?"** y **"¿cómo pedir el pago?"**.
- `cotizagratis.com` captura las intenciones **"plantilla/formato de cotización PDF"** y **"hacer cotización gratis"**.
- Las antiguas rutas `/calculadora-iva-retenciones-mexico` y `/cuanto-cobrar-por-proyecto` planeadas originalmente en `CotizaGratis` fueron delegadas oficialmente a `comocobrar.com` para evitar competencia entre dos dominios del mismo ecosistema.

---

## 2. Marco Anti-Thin-Content para `/como-cobrar/[slug]`

Cada guía programática debe aportar utilidad inmediata y diferenciada desde el primer segundo:

1. **Herramienta interactiva incrustada *above the fold*:** Preconfigurada con un preset realista del rubro o situación.
2. **Rangos de tarifas reales y modelos de cobro en México:** Por hora, por proyecto, iguala mensual (*retainer*) o por metro cuadrado.
3. **Esquema recomendado de anticipo y pagos:** Ej. `50% anticipo / 50% entrega` o `40/30/30`.
4. **Checklist anti-impago y errores frecuentes:** Puntos concretos que provocan retrasos o pérdidas en ese servicio.
5. **Preguntas frecuentes reales (`FAQPage`)** + **puente directo** hacia la plantilla homóloga en `cotizagratis.com` o cierre completo en `xiknal.com`.

---

## 3. Matriz Inicial de 12 Guías (Fase 1 México)

### 3.1 Seis Guías por Oficio (Sincronizadas 1:1 con `CotizaGratis`)

| Slug URL | Target Keyword Principal | Herramienta Incrustada | Puente en Ecosistema |
| --- | --- | --- | --- |
| `/como-cobrar/diseno-grafico` | *cómo cobrar diseño gráfico y logotipos en México* | Calculadora de Tarifa Freelance | Enlace a `/plantilla/diseno-grafico` en CotizaGratis + Xiknal |
| `/como-cobrar/desarrollo-web` | *cómo cobrar por hacer una página web en México* | Calculadora de Tarifa + Retenciones | Enlace a `/plantilla/desarrollo-web` en CotizaGratis + Xiknal |
| `/como-cobrar/fotografia-y-video` | *cómo cobrar sesión de fotos y video para eventos* | Calculadora de Tarifa + Mensajes Anticipo | Enlace a `/plantilla/fotografia-y-video` en CotizaGratis |
| `/como-cobrar/marketing-digital` | *cómo cobrar gestión de redes sociales y ads* | Calculadora de Tarifa / Iguala Mensual | Enlace a `/plantilla/marketing-digital` en CotizaGratis + Xiknal |
| `/como-cobrar/arquitectura-y-planos` | *cómo cobrar proyecto arquitectónico por m2* | Calculadora de Tarifa + Hitos | Enlace a `/plantilla/arquitectura-y-planos` en CotizaGratis |
| `/como-cobrar/remodelacion-y-albanileria` | *cómo cobrar mano de obra de albañilería y remodelación* | Ficha Visual de Cobro + Mensajes Anticipo | Enlace a `/plantilla/remodelacion-y-albanileria` en CotizaGratis |

### 3.2 Seis Guías Situacionales de Alta Demanda en México

| Slug URL | Target Keyword Principal | Herramienta Incrustada | Puente en Ecosistema |
| --- | --- | --- | --- |
| `/como-cobrar/por-spei-sin-comisiones` | *cómo cobrar por transferencia SPEI sin comisiones* | Comparador SPEI vs Pasarelas + Ficha Visual | Destino del enlace «Guía de pagos SPEI» desde `xiknal.com` |
| `/como-cobrar/con-resico-y-retenciones` | *cómo cobrar en RESICO a persona moral retenciones* | Calculadora Fiscal RESICO/PFAE | Prefill hacia `cotizagratis.com` + CFDI 4.0 en `xiknal.com` |
| `/como-cobrar/en-dolares-desde-mexico` | *cómo cobrar en dólares desde México sin perder comisiones* | Calculadora de Cobro en USD | Cotización USD en `cotizagratis.com` / Commercial Invoice en `xiknal.com` |
| `/como-cobrar/anticipo-por-whatsapp` | *cómo pedir anticipo a un cliente por WhatsApp* | Generador de Mensajes + Ficha PNG | Contrato + cobro anticipo en `xiknal.com` |
| `/como-cobrar/factura-vencida-sin-perder-cliente` | *cómo cobrar una factura vencida por WhatsApp* | Generador de Mensajes (Recordatorios 1–30d) | Seguimiento formal y pagos en `xiknal.com` |
| `/como-cobrar/un-pagare-en-mexico` | *cómo cobrar un pagaré en México pasos y requisitos* | Calculadora de intereses moratorios / aviso | Contenido informativo + aviso legal orientativo |

---

## 4. Datos Estructurados (Schema.org JSON-LD)

Cada tipo de página incluirá JSON-LD validado:

1. **Home y páginas de calculadoras/herramientas:** `WebApplication` (`applicationCategory: "BusinessApplication"`, `offers.price: "0"`) + `BreadcrumbList`.
2. **Páginas `/como-cobrar/[slug]`:** `HowTo` (pasos claros para estructurar el cobro del servicio o escenario), `FAQPage` (3 a 5 preguntas frecuentes reales) y `BreadcrumbList`.

---

## 5. Arquitectura de Enlazado Cruzado

- **Interno:** Cada calculadora enlaza a las 2–3 guías situacionales relacionadas y al kit de WhatsApp; cada guía enlaza al hub de calculadoras.
- **Saliente hacia `cotizagratis.com`:** Botón de pre-llenado con resultado de cálculo y enlace contextual a `/plantilla/[slug]` en las 6 guías de oficio.
- **Saliente hacia `xiknal.com`:** Triggers contextuales por dolor detectado (retenciones CFDI 4.0, ahorro SPEI `0%`, necesidad de contrato antes de cobrar) usando `utm_source=comocobrar`.
- **Entrante desde hermanos:** `CotizaGratis` enlaza desde `QuoteEditor` (calculadoras) y `ThankYouModal` (mensajes WhatsApp); `Xiknal` enlaza desde su footer (incluyendo *"Guía de pagos SPEI"*).
