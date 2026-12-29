-- Controle por empresa cliente (29/12/2026). Já aplicado no projeto kavah-labs.
alter table public.clientes
  add column if not exists agentes text[] not null default '{}' check (agentes <@ array['nina','maya','iris','sofia','lia','davi','theo']::text[]),
  add column if not exists valor_mensal numeric(10,2) check (valor_mensal >= 0),        -- vazio = preço do plano
  add column if not exists valor_implantacao numeric(10,2) check (valor_implantacao >= 0),
  add column if not exists painel_url text check (painel_url ~ '^https://[^\s"<>]+$');

-- Ficha única de cada empresa. Cada linha é uma versão; vale a mais nova. Só o servidor grava, só a admin lê.
create table if not exists public.fichas (
  id bigint generated always as identity primary key,
  cliente_id uuid not null references public.clientes(id) on delete cascade,
  ficha jsonb not null check (jsonb_typeof(ficha) = 'object'),
  mudanca text not null check (length(trim(mudanca)) > 0),
  criado_em timestamptz not null default now()
);
create index if not exists fichas_cliente_idx on public.fichas (cliente_id, id desc);
alter table public.fichas enable row level security;
revoke all on public.fichas from anon, authenticated;
grant select on public.fichas to authenticated;
grant select, insert on public.fichas to service_role;
drop policy if exists crm_fichas_ler on public.fichas;
create policy crm_fichas_ler on public.fichas for select to authenticated using ((select public.eh_admin()));

create or replace function public.ficha_agentes() returns trigger language plpgsql security invoker set search_path = '' as $$
begin
  if jsonb_typeof(new.ficha->'equipe') = 'object' then
    update public.clientes set agentes = coalesce((select array_agg(e.key order by e.key) from jsonb_each(new.ficha->'equipe') e where e.value->>'ligado' = 'true'), '{}') where id = new.cliente_id;
  end if;
  return new;
end $$;
revoke execute on function public.ficha_agentes() from public, anon, authenticated;
drop trigger if exists fichas_agentes on public.fichas;
create trigger fichas_agentes after insert on public.fichas for each row execute function public.ficha_agentes();
