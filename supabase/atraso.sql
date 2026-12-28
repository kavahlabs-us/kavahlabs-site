-- Kavah: mensalidade atrasada. 14 dias depois do atraso o serviço pausa; pagou, volta sozinho.
-- Não precisa de rotina: a data fica no cadastro e a agente da cliente pergunta a situação.
alter table public.clientes
  add column if not exists atrasado_desde date,
  add column if not exists pausar_em date,                                        -- a Brenda pode mudar para dar mais prazo; vazio = não pausa
  add column if not exists chave_servico uuid not null default gen_random_uuid(); -- vai na ficha da agente da cliente
create unique index if not exists clientes_chave_servico on public.clientes (chave_servico);

create or replace function public.marcar_atraso() returns trigger language plpgsql set search_path = '' as $$
declare hoje date := (now() at time zone 'America/New_York')::date;
begin
  if new.status = 'atrasado' then
    if tg_op = 'INSERT' or old.status is distinct from 'atrasado' then
      new.atrasado_desde := hoje;
      new.pausar_em := hoje + 14;
    end if;
  elsif new.status is distinct from 'cancelado' then
    new.atrasado_desde := null;
    new.pausar_em := null;
  end if;
  return new;
end $$;
revoke all on function public.marcar_atraso() from public, anon, authenticated;
drop trigger if exists clientes_atraso on public.clientes;
create trigger clientes_atraso before insert or update on public.clientes for each row execute function public.marcar_atraso();

-- Responde só 'ativo' ou 'pausado' para quem tem a chave da cliente; chave desconhecida devolve vazio.
create or replace function public.servico_situacao(p_chave uuid) returns text language sql stable security definer set search_path = '' as $$
  select case when status = 'cancelado' or (status = 'atrasado' and pausar_em <= (now() at time zone 'America/New_York')::date) then 'pausado' else 'ativo' end
  from public.clientes where chave_servico = p_chave
$$;
revoke all on function public.servico_situacao(uuid) from public;
grant execute on function public.servico_situacao(uuid) to anon, authenticated, service_role;
