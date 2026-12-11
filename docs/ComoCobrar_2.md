En lugar de armar un proyecto desechable solo para el fin de semana, usar **comocobrar.com** te da dos ventajas inmediatas: el dominio ya comunica el problema y todo el código que escribas te sirve como producto real después del 15 de diciembre.

Para que no se perciba como "una calculadora más con un QR pegado", el pivot ideal para el hackatón es convertirlo en una **bóveda de entregas protegidas y cobros por hitos sin capturas de SPEI**.

**El problema concreto que resuelve:** En México, los freelancers, consultores y estudios enfrentan dos fricciones al cobrar un entregable: si cobran con tarjeta pierden entre 3.6% y 4.5% en comisiones (en un proyecto de $15,000 MXN son más de $600 MXN tirados a la basura), y si cobran por transferencia SPEI tienen que perseguir comprobantes por WhatsApp, verificar manualmente en su banco y luego mandar los archivos finales.

**El flujo de la demo en `comocobrar.com`:**

1. **Creación del cobro:** El profesional entra a `comocobrar.com`, ingresa el monto del hito (opcionalmente apoyado en una calculadora rápida que desglosa subtotal, IVA y retenciones) y sube el entregable final (un PDF, un paquete de diseño, un enlace privado o un archivo comprimido).
    
2. **Enlace con vista previa protegida:** La plataforma genera una liga limpia (por ejemplo, `[comocobrar.com/p/entrega-final](https://comocobrar.com/p/entrega-final)`). Cuando el cliente la abre, ve el desglose claro y una vista previa bloqueada o con marca de agua del entregable, junto a un dato visual de alto impacto: _"Pagando con CoDi ahorras $X MXN en comisiones"_.
    
3. **Cobro con QR o Push CoDi:** El cliente elige escanear el QR o ingresar su número celular para recibir la notificación Push de CoDi generada vía API de pey.
    
4. **Desbloqueo en vivo por webhook:** En cuanto el cliente acepta en su app bancaria, pey dispara el webhook hacia tu backend. Sin recargar la página, la interfaz de `comocobrar.com` quita el candado (o remueve la marca de agua), habilita la descarga del archivo original y genera un comprobante de pago conciliado automáticamente.
    

**Por qué funciona tan bien ante el jurado:** En una evaluación de 2 minutos, cualquier juez puede abrir tu demo pública, pagar **$1.00 MXN** (o $0.01 MXN) desde su banco y ver en su pantalla cómo el archivo bloqueado se libera al instante. Demuestra de forma visual el valor de los webhooks, ataca un mercado real en México y justifica por qué CoDi (0% comisión y 0 contracargos) es superior a cualquier pasarela de tarjetas para servicios profesionales.

### Hoja de ruta realista (4 días)

1. **Hoy viernes 11:** Regístrate en `pey.build`, confirma el estado de la postulación, genera tus llaves de API y valida en local un ciclo completo de creación de QR + recepción de webhook firmado (puedes probarlo con $0.01 MXN).
    
2. **Sábado 12 y domingo 13:** Construye el flujo núcleo de `comocobrar.com`: formulario para crear el enlace con archivo protegido, generación de QR/Push vía `api.pey.mx`, endpoint de webhook con verificación de firma y actualización en tiempo real del estado en el cliente (por polling ligero o Realtime).
    
3. **Lunes 14 y martes 15:** Despliega la demo pública en `comocobrar.com` con un enlace de prueba de $1 MXN listo para que los jueces lo prueben sin registrarse, graba un video corto mostrando el teléfono pagando y el archivo desbloqueándose en pantalla, y envía la entrega antes del cierre.
---
## PRD Exprés: `comocobrar.com` (MVP Hackatón México 2026)

**Producto:** Bóveda de entregas protegidas con cobro y liberación automática vía CoDi (API de pey).**Propuesta de valor:** Elimina las comisiones de tarjeta (3.6% a 4.5%) y la validación manual de capturas de SPEI. El profesional sube un entregable, envía una liga y el archivo se desbloquea al instante cuando el cliente aprueba el pago CoDi en su banco.**Ventana de ejecución:** Viernes 11 al martes 15 de diciembre de 2026 (sprint de 4 días).

  

### 1. Alcance del MVP (Qué entra y qué se pospone)

Para llegar con una demo pública en ambiente productivo el martes 15, el alcance debe ser estricto:

  

|**Dentro del MVP (Obligatorio)**|**Fuera del MVP (Post-hackatón)**|
|---|---|
|Creación de cobro con archivo protegido (PDF, PNG/JPG o ZIP hasta 25 MB) o enlace privado.|Sistema completo de registro, perfiles complejos o KYC para múltiples vendedores.|
|Calculadora rápida opcional de desglose (subtotal, IVA 16% y retenciones) integrada al monto.|Timbrado de facturas CFDI ante el SAT (queda mapeado para fase Xiknal).|
|Generación real de cobro CoDi vía API de pey en dos modalidades: **código QR** y **notificación Push** (celular).|Carrito de compras, suscripciones recurrentes o cobros parciales en múltiples pagos.|
|Recepción de webhook firmado de pey con idempotencia y desbloqueo en tiempo real en el navegador sin recargar.|Panel contable histórico, exportación a Excel o notificaciones por WhatsApp/SMS.|
|Descarga segura mediante URL firmada temporal tras acreditarse el pago + comprobante web imprimible.|Reembolsos automáticos o soporte multi-moneda.|
|**Enlace de demo pública precargado ($1.00 MXN o $0.01 MXN)** en la portada para evaluación inmediata del jurado.|Integraciones externas (Zapier, Slack, etc.).|

### 2. Flujos de usuario clave

#### Flujo A: Creador genera una entrega protegida (`/nuevo`)

1. El usuario ingresa título del entregable, nombre/estudio emisor, correo para aviso, monto en MXN (con opción rápida para calcular subtotal + IVA) y sube el archivo final (o pega una URL privada de entrega).
    
2. Opcionalmente sube una imagen de vista previa (o el sistema muestra una tarjeta de archivo bloqueado con metadatos: nombre, peso y formato).
    
3. Al confirmar, el sistema guarda el archivo en almacenamiento privado y devuelve dos ligas:
    
    - **Liga pública de cobro:** `[comocobrar.com/p/](https://comocobrar.com/p/)[slug]` (para enviar al cliente).
        
    - **Liga privada de seguimiento:** `[comocobrar.com/p/](https://comocobrar.com/p/)[slug]?key=[manage_token]` (para ver estado y cancelar/editar antes del pago).
        

#### Flujo B: Cliente paga y desbloquea en vivo (`/p/[slug]`)

1. El cliente abre la liga sobre una interfaz limpia en tonos claros donde destacan el resumen del entregable, el estado **Bloqueado** y un indicador visual del ahorro real (_"Con CoDi ahorras $X MXN en comisiones frente a tarjeta"_).
    
2. El cliente selecciona cómo pagar:
    
    - **Escanear QR CoDi:** El frontend pide al backend un QR activo vía API de pey y muestra temporizador de vigencia.
        
    - **Notificación Push:** El cliente escribe su número celular a 10 dígitos para recibir la solicitud directo en su app bancaria.
        
3. El cliente aprueba el pago en su banco.
    
4. Pey envía el webhook de pago acreditado al backend. La base de datos cambia el estado a `paid`.
    
5. Mediante suscripción en tiempo real (Realtime), la pantalla del cliente cambia automáticamente de **Bloqueado** a **Desbloqueado** sin recargar la página, habilita el botón de descarga segura y muestra el comprobante conciliado con folio y fecha/hora.
    

#### Flujo C: Evaluador del hackatón (`/demo`)

1. Desde un botón destacado en la portada (_"Probar flujo real por $1 MXN"_), el jurado entra a una entrega real de ejemplo (por ejemplo, una guía o paquete de plantillas en PDF) sin necesidad de crear cuenta.
    
2. Escanea el QR real en producción con su celular, paga $1.00 MXN (o el mínimo habilitado en tus credenciales productivas) y comprueba en vivo el desbloqueo inmediato del archivo.
    
3. El sistema permite generar una nueva instancia de prueba con un clic para que el siguiente juez repita la experiencia limpia.
    

### 3. Arquitectura y stack técnico (Optimizado para 96 horas)

- **Frontend y API Routes:** Next.js (App Router) desplegado en Vercel bajo el dominio `comocobrar.com` (DNS y SSL en Cloudflare).
    
- **Base de datos, Storage y Realtime:** Supabase.
    
    - **PostgreSQL:** Persistencia de cobros y bitácora de webhooks.
        
    - **Supabase Storage (Bucket privado `deliverables`):** Garantiza que el archivo nunca sea accesible inspeccionando el código fuente o la red antes del pago.
        
    - **Supabase Realtime (Postgres Changes):** Escucha cambios en la fila específica del cobro (`status = 'paid'`) para destrabar el frontend al instante.
        
- **Pasarela CoDi:** API de pey en ambiente productivo (solicitud de mensaje de cobro QR/Push y endpoint receptor de webhooks con validación de firma HMAC/secreto según la documentación oficial de pey).
    

### 4. Esquema mínimo de base de datos (PostgreSQL / Supabase)

Dos tablas cubren el ciclo completo, incluida la idempotencia de webhooks para evitar procesamientos duplicados:

  

SQL

```sql
-- Tabla principal de cobros y entregables protegidos
create table public.charges (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  manage_token text not null,
  title text not null,
  description text,
  creator_name text not null,
  creator_email text,
  amount_mxn numeric(12, 2) not null check (amount_mxn > 0),
  tax_breakdown jsonb, -- opcional: { subtotal, iva, retencion_isr, retencion_iva }
  delivery_type text not null check (delivery_type in ('file', 'url')),
  storage_path text,   -- ruta interna en bucket privado 'deliverables'
  target_url text,     -- solo si delivery_type = 'url'
  file_name text,
  file_size_bytes bigint,
  status text not null default 'pending' check (status in ('pending', 'awaiting_payment', 'paid', 'expired')),
  pey_charge_id text,
  pey_payment_method text check (pey_payment_method in ('qr', 'push')),
  pey_expires_at timestamptz,
  paid_at timestamptz,
  is_demo boolean not null default false,
  created_at timestamptz not null default now()
);

create index idx_charges_slug on public.charges (slug);
create index idx_charges_pey_charge_id on public.charges (pey_charge_id);

-- Bitácora de webhooks para auditoría e idempotencia
create table public.webhook_events (
  id uuid primary key default gen_random_uuid(),
  provider_event_id text unique not null,
  event_type text not null,
  pey_charge_id text,
  payload jsonb not null,
  processed_at timestamptz not null default now()
);
```

**Regla crítica de seguridad (RLS y Storage):**

- Mantener el bucket `deliverables` en modo **privado** (sin acceso público por URL).
    
- Las consultas públicas desde el navegador solo deben leer columnas no sensibles de `charges` (nunca exponer `storage_path`, `target_url` ni `manage_token` antes de confirmar el pago en servidor). Lo más rápido y seguro en Next.js es consultar y firmar URLs desde Server Components / Route Handlers usando la `SERVICE_ROLE_KEY` en el servidor, y exponer únicamente el cambio de `status` vía Realtime o una vista/canal seguro.
    

### 5. Rutas y endpoints del sistema

|**Ruta**|**Tipo**|**Responsabilidad**|
|---|---|---|
|`/`|Página|Landing minimalista: explica el problema en 10 segundos, incluye botón directo a `/nuevo` y botón a `/demo` para el jurado.|
|`/nuevo`|Página|Formulario de creación de entrega protegida con calculadora opcional de IVA/retenciones y subida de archivo.|
|`/p/[slug]`|Página|Pantalla pública del cliente: tarjeta del entregable, comparador de ahorro CoDi, selector QR/Push, estado en vivo y descarga al pagar.|
|`POST /api/charges`|API|Valida inputs, sube archivo al bucket privado, crea fila en `charges` y retorna `slug` y `manage_token`.|
|`POST /api/charges/[slug]/pay`|API|Recibe `{ method: 'qr' \| 'push', phone?: string }`, llama a la API de pey en producción, actualiza `pey_charge_id` y `status = 'awaiting_payment'`, y devuelve los datos del QR o confirmación de Push.|
|`POST /api/webhooks/pey`|API|Verifica firma de pey, registra `provider_event_id` en `webhook_events` (ignora duplicados con `200 OK`), actualiza `charges.status = 'paid'` y guarda `paid_at`.|
|`GET /api/charges/[slug]/download`|API|Verifica en base de datos que `status === 'paid'`. Si es archivo, genera una Signed URL de Supabase válida por 15 minutos y redirige o la devuelve; si es enlace, entrega `target_url`. Si no está pagado, responde `403 Forbidden`.|
|`POST /api/demo/reset`|API|Clona una entrega de prueba limpia ($1.00 MXN) y redirige a su nuevo `/p/[slug]` para pruebas repetibles del jurado.|

### 6. Criterios de aceptación (Definición de terminado)

1. **Seguridad de la bóveda:** Ningún usuario puede obtener la URL de descarga ni el archivo original inspeccionando el HTML, las respuestas JSON o la pestaña Network antes de que `status` sea `paid`.
    
2. **Idempotencia:** Si pey envía el mismo webhook dos o más veces, el endpoint responde `200 OK` sin arrojar error ni alterar el registro ya liquidado.
    
3. **Resiliencia del QR:** Si un código QR CoDi expira sin pagarse, el cliente puede hacer clic en _"Generar nuevo QR"_ y obtener uno vigente sin crear una nueva liga.
    
4. **Latencia percibida:** Desde que el banco confirma el pago CoDi hasta que aparece el botón de descarga en pantalla pasan menos de 5 segundos sin recarga manual.
    
5. **Entregables de `pey.build` listos antes del martes 15:**
    
    - Sitio en vivo en `[https://comocobrar.com](https://comocobrar.com)` conectado a ambiente productivo de pey.
        
    - Video demo de 90 a 120 segundos (grabación dividida: pantalla de computadora con el archivo bloqueado + mano con celular aceptando el pago CoDi y liberación inmediata).
        
    - Descripción clara de arquitectura, problema resuelto y enlace al flujo `/demo`.
        

### 7. Plan de ejecución día por día

- **Viernes 11 (tarde/noche):** Registro y postulación en `pey.build`, alta de proyecto en Supabase con las 2 tablas y bucket privado, prueba aislada de generación de QR CoDi y recepción de webhook local (vía túnel o preview en Vercel).
    
- **Sábado 12:** Backend completo (`/api/charges`, `/api/charges/[slug]/pay`, `/api/webhooks/pey`, `/api/charges/[slug]/download`) + flujo `/nuevo` funcional.
    
- **Domingo 13:** Interfaz `/p/[slug]` con vista previa bloqueada, comparador de ahorro de comisión, QR/Push CoDi, suscripción Realtime y descarga firmada. Prueba real end-to-end con tu propia app bancaria.
    
- **Lunes 14:** Portada `/`, flujo `/demo` con reseteo en un clic, pulido visual (estados de carga, errores y expiración de QR) y despliegue final en `comocobrar.com`.
    
- **Martes 15 (mañana):** Prueba en vivo desde otro dispositivo/red, grabación del video demo de 2 minutos y envío oficial en el portal `pey.build` con margen de horas antes del cierre.