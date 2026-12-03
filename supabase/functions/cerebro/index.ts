// Recebe o formulário "cérebro do negócio" da página de boas-vindas e guarda no banco da Kavah.
import { createClient } from "npm:@supabase/supabase-js@2";

const ORIGENS = ["https://www.kavahlabs.com", "https://kavahlabs.com"];
const CAMPOS = ["negocio", "segmento", "site", "instagram", "publico", "tom_de_voz", "produtos", "politicas",
  "horario", "perguntas_frequentes", "whatsapp_negocio", "nome_agente", "quando_passar_humano", "observacoes", "idioma"];

function cors(origem: string | null) {
  const ok = origem && (ORIGENS.includes(origem) || origem.endsWith(".vercel.app"));
  return {
    "Access-Control-Allow-Origin": ok ? origem! : ORIGENS[0],
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "content-type",
    "Vary": "Origin",
  };
}

const texto = (v: unknown, max = 5000) => (typeof v === "string" ? v.trim().slice(0, max) : "") || null;

Deno.serve(async (req) => {
  const h = cors(req.headers.get("origin"));
  if (req.method === "OPTIONS") return new Response(null, { headers: h });
  if (req.method !== "POST") return new Response("método não permitido", { status: 405, headers: h });

  let d: Record<string, unknown>;
  try { d = await req.json(); } catch { return new Response("json inválido", { status: 400, headers: h }); }

  const email = texto(d.email, 200)?.toLowerCase();
  if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return new Response("e-mail inválido", { status: 400, headers: h });
  if (!texto(d.nome) || !texto(d.negocio)) return new Response("faltam campos", { status: 400, headers: h });

  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

  // Cliente: cria se ainda não existe (o Stripe pode chegar antes ou depois do formulário)
  const { data: cli, error: e1 } = await db.from("clientes")
    .upsert({ email, nome: texto(d.nome, 200), telefone: texto(d.whatsapp, 40) }, { onConflict: "email" })
    .select("id, etapa").single();
  if (e1) return new Response("erro ao salvar cliente", { status: 500, headers: h });

  const linha: Record<string, unknown> = { cliente_id: cli.id, email, plano_informado: texto(d.plano, 20), stripe_session: texto(d.stripe_session, 200) };
  for (const c of CAMPOS) linha[c] = texto(d[c]);
  const { error: e2 } = await db.from("cerebros").insert(linha);
  if (e2) return new Response("erro ao salvar cérebro", { status: 500, headers: h });

  if (cli.etapa === "aguardando_cerebro" || cli.etapa === "lead") await db.from("clientes").update({ etapa: "reuniao" }).eq("id", cli.id);

  return new Response(JSON.stringify({ ok: true }), { headers: { ...h, "Content-Type": "application/json" } });
});
