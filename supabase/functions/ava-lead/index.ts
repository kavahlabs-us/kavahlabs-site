// Ferramenta da Ava (recepcionista de voz da Kavah): grava o lead da ligação no CRM.
import { createClient } from "npm:@supabase/supabase-js@2";

const PLANOS = ["whatsapp", "essencial", "time", "premium", "gestao", "site", "voz"];
const json = (o: unknown, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { "Content-Type": "application/json" } });

function normalizaTelefone(t?: string) {
  if (!t) return null;
  const d = String(t).replace(/[^\d+]/g, "");
  if (!d) return null;
  return d.startsWith("+") ? d : `+${d}`;
}
function plano(p?: string) {
  if (!p) return null;
  const x = p.toLowerCase();
  if (PLANOS.includes(x)) return x;
  if (/voz|voice|liga|telefone|recepcion/.test(x)) return "voz";
  if (/whats/.test(x)) return "whatsapp";
  if (/complet|premium/.test(x)) return "premium";
  if (/time|team|agentes/.test(x)) return "time";
  if (/gest/.test(x)) return "gestao";
  if (/site|web/.test(x)) return "site";
  return null;
}
const amanha = () => new Date(Date.now() + 86400000).toISOString().slice(0, 10);

Deno.serve(async (req) => {
  if (req.method !== "POST") return json({ erro: "método não permitido" }, 405);
  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

  // Só a Ava (com a chave secreta) pode gravar
  const url = new URL(req.url);
  const enviado = req.headers.get("x-ava-token") ?? url.searchParams.get("token") ?? "";
  const { data: cfg } = await db.from("config").select("valor").eq("chave", "ava_token").maybeSingle();
  if (!cfg?.valor || enviado !== cfg.valor) return json({ erro: "não autorizado" }, 401);

  let b: Record<string, string> = {};
  try { b = await req.json(); } catch { return json({ erro: "corpo inválido" }, 400); }

  const telefone = normalizaTelefone(b.telefone);
  const email = b.email ? String(b.email).trim().toLowerCase() : null;
  if (!telefone && !email) return json({ ok: false, mensagem: "Preciso do telefone ou do e-mail do cliente." });

  const quer = /compr|fechar|sim|agora|link/i.test(b.intencao ?? "");
  const proximo = quer
    ? "Confirmar se recebeu e pagou o link enviado pela Ava"
    : "Follow-up da ligação com a Ava" + (b.melhor_horario ? ` (melhor horário: ${b.melhor_horario})` : "");

  // Procura se a pessoa já está no CRM (pelo telefone ou e-mail)
  let existente: { id: string; etapa: string } | null = null;
  if (telefone) {
    const { data } = await db.from("clientes").select("id, etapa").eq("telefone", telefone).limit(1).maybeSingle();
    existente = data;
  }
  if (!existente && email) {
    const { data } = await db.from("clientes").select("id, etapa").eq("email", email).limit(1).maybeSingle();
    existente = data;
  }

  const dados: Record<string, unknown> = {
    proximo_passo: proximo, proximo_em: amanha(), atualizado_em: new Date().toISOString(),
  };
  if (b.nome) dados.nome = b.nome;
  if (b.negocio) dados.negocio = b.negocio;
  if (telefone) dados.telefone = telefone;
  if (email) dados.email = email;
  const p = plano(b.plano_interesse);
  if (p) dados.plano = p;
  if (b.moeda) dados.moeda = String(b.moeda).toLowerCase();

  let id: string;
  if (existente) {
    // Não rebaixa quem já é cliente: só atualiza contato e próximo passo
    if (existente.etapa !== "lead") { delete dados.plano; }
    const { error } = await db.from("clientes").update(dados).eq("id", existente.id);
    if (error) return json({ ok: false, mensagem: "Não consegui salvar agora." }, 500);
    id = existente.id;
  } else {
    const { data, error } = await db.from("clientes")
      .insert({ ...dados, etapa: "lead", origem: "ligação (Ava)", status: "pendente", etapa_desde: new Date().toISOString() })
      .select("id").single();
    if (error || !data) return json({ ok: false, mensagem: "Não consegui salvar agora." }, 500);
    id = data.id;
  }

  // Resumo da ligação vira uma nota no CRM
  const nota = [
    `Ligação com a Ava${b.idioma ? ` (${b.idioma})` : ""}.`,
    b.intencao ? `Intenção: ${b.intencao}.` : "",
    b.plano_interesse ? `Interesse: ${b.plano_interesse}.` : "",
    b.resumo ?? "",
  ].filter(Boolean).join(" ");
  await db.from("notas").insert({ cliente_id: id, texto: nota });

  return json({ ok: true, mensagem: "Lead salvo no CRM da Kavah." });
});
