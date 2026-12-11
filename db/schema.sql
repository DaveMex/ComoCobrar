-- Esquema Neon Postgres para la Bóveda de Entregas Protegidas CoDi (ComoCobrar.com)

create table if not exists public.charges (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  manage_token text not null,
  title text not null,
  description text,
  creator_name text not null,
  creator_email text,
  amount_mxn numeric(12, 2) not null check (amount_mxn > 0),
  tax_breakdown jsonb,
  delivery_type text not null check (delivery_type in ('file', 'url')),
  storage_path text,
  preview_storage_path text,
  target_url text,
  file_name text,
  file_mime_type text,
  file_size_bytes bigint,
  status text not null default 'pending' check (status in ('pending', 'awaiting_payment', 'paid', 'expired')),
  pey_charge_id text,
  pey_transaction_id text,
  pey_num_ref text,
  pey_payment_method text check (pey_payment_method in ('qr', 'push')),
  pey_qr_data text,
  pey_qr_image text,
  pey_expires_at timestamptz,
  paid_at timestamptz,
  is_demo boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_charges_pey_charge_id
  on public.charges (pey_charge_id)
  where pey_charge_id is not null;

create index if not exists idx_charges_created_at
  on public.charges (created_at desc);

create table if not exists public.webhook_events (
  id uuid primary key default gen_random_uuid(),
  provider_event_id text not null unique,
  event_type text not null,
  pey_charge_id text,
  pey_transaction_id text,
  payload jsonb not null,
  processed_at timestamptz not null default now()
);

create index if not exists idx_webhook_events_pey_charge_id
  on public.webhook_events (pey_charge_id)
  where pey_charge_id is not null;
