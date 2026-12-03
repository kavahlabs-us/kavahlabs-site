-- Kavah Labs: clientes, cérebro do negócio e eventos do Stripe
create table if not exists public.clientes (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  nome text,
  telefone text,
  plano text check (plano in ('whatsapp','essencial','time','premium','gestao')),
  moeda text,
  status text not null default 'pendente', -- pendente | ativo | atrasado | cancelado
  stripe_customer_id text,
  stripe_subscription_id text,
  etapa text not null default 'aguardando_cerebro', -- aguardando_cerebro | reuniao | montagem | testes | no_ar
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

create table if not exists public.cerebros (
  id uuid primary key default gen_random_uuid(),
  cliente_id uuid references public.clientes(id) on delete cascade,
  email text not null,
  negocio text,
  segmento text,
  site text,
  instagram text,
  publico text,
  tom_de_voz text,
  produtos text,
  politicas text,
  horario text,
  perguntas_frequentes text,
  whatsapp_negocio text,
  nome_agente text,
  quando_passar_humano text,
  observacoes text,
  idioma text,
  plano_informado text,
  stripe_session text,
  criado_em timestamptz not null default now()
);
create index if not exists cerebros_email_idx on public.cerebros (lower(email));

create table if not exists public.eventos_stripe (
  id text primary key,
  tipo text not null,
  payload jsonb not null,
  recebido_em timestamptz not null default now()
);

create or replace function public.tocar_atualizado_em() returns trigger
language plpgsql set search_path = '' as $$
begin new.atualizado_em := now(); return new; end $$;

drop trigger if exists clientes_atualizado on public.clientes;
create trigger clientes_atualizado before update on public.clientes
for each row execute function public.tocar_atualizado_em();

-- Só as funções do servidor (service role) leem e gravam; o público não acessa nada.
alter table public.clientes enable row level security;
alter table public.cerebros enable row level security;
alter table public.eventos_stripe enable row level security;

-- Segredo do webhook do Stripe guardado no banco (só o servidor lê)
create table if not exists public.config (chave text primary key, valor text not null);
alter table public.config enable row level security;
revoke all on public.clientes, public.cerebros, public.eventos_stripe, public.config from anon, authenticated;
grant select, insert, update, delete on public.clientes, public.cerebros, public.eventos_stripe, public.config to service_role;
