// Comentou a palavra no post do Instagram, recebe a mensagem com o link no direct.
// Webhook do Instagram (API com login do Instagram). Segredos: IG_TOKEN e IG_APP_SECRET.
import { createClient } from "npm:@supabase/supabase-js@2";

const GRAPH = "https://graph.instagram.com/v21.0";
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const TOKEN = Deno.env.get("IG_TOKEN") ?? "";
const APP_SECRET = Deno.env.get("IG_APP_SECRET") ?? "";

const normal = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase().replace(/\s+/g, " ").trim();
const hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");

async function assinaturaOk(corpo: string, cab: string | null) {
  if (!APP_SECRET) return true; // sem segredo cadastrado ainda: aceita (só durante a configuração)
  if (!cab?.startsWith("sha256=")) return false;
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(APP_SECRET), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const esperado = hex(await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(corpo)));
  const v = cab.slice(7);
  return v.length === esperado.length && [...v].every((c, i) => c === esperado[i]);
}

let meuId: string | null = null;
async function contaId() {
  if (meuId) return meuId;
  const r = await fetch(`${GRAPH}/me?fields=user_id,username&access_token=${TOKEN}`);
  const j = await r.json();
  meuId = String(j.user_id ?? j.id ?? "");
  return meuId;
}

async function tratarComentario(v: Record<string, any>) {
  const comentarioId = String(v.id ?? "");
  const texto = String(v.text ?? "");
  const de = v.from ?? {};
  if (!comentarioId || !texto) return;
  const eu = await contaId();
  if (de.id && String(de.id) === eu) return; // não responde a si mesma

  const { data: regras } = await db.from("ig_regras").select("palavra, mensagem, resposta_publica").eq("ativo", true);
  const t = ` ${normal(texto)} `;
  const regra = (regras ?? []).find((r) => t.includes(` ${normal(r.palavra)} `) || normal(texto) === normal(r.palavra));
  if (!regra) return;

  // Cada comentário é tratado uma vez só
  const { error: dup } = await db.from("ig_interacoes").insert({
    comentario_id: comentarioId, usuario: de.username ?? null, usuario_id: de.id ?? null,
    post_id: v.media?.id ?? null, texto: texto.slice(0, 500), palavra: regra.palavra,
  });
  if (dup) return;

  let erro: string | null = null;
  const r = await fetch(`${GRAPH}/${eu}/messages`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${TOKEN}` },
    body: JSON.stringify({ recipient: { comment_id: comentarioId }, message: { text: regra.mensagem } }),
  });
  if (!r.ok) erro = (await r.text()).slice(0, 500);

  if (!erro && regra.resposta_publica) {
    await fetch(`${GRAPH}/${comentarioId}/replies`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${TOKEN}` },
      body: JSON.stringify({ message: regra.resposta_publica }),
    }).catch(() => {});
  }
  await db.from("ig_interacoes").update({ enviado: !erro, erro }).eq("comentario_id", comentarioId);
}

Deno.serve(async (req) => {
  const url = new URL(req.url);

  // Verificação do webhook pela Meta
  if (req.method === "GET") {
    const { data } = await db.from("config").select("valor").eq("chave", "ig_verify_token").maybeSingle();
    if (url.searchParams.get("hub.mode") === "subscribe" && url.searchParams.get("hub.verify_token") === data?.valor) {
      return new Response(url.searchParams.get("hub.challenge") ?? "", { status: 200 });
    }
    return new Response("não autorizado", { status: 403 });
  }
  if (req.method !== "POST") return new Response("método não permitido", { status: 405 });

  const corpo = await req.text();
  if (!(await assinaturaOk(corpo, req.headers.get("x-hub-signature-256")))) return new Response("assinatura inválida", { status: 401 });
  if (!TOKEN) return new Response("sem token", { status: 200 });

  let ev: any;
  try { ev = JSON.parse(corpo); } catch { return new Response("ok", { status: 200 }); }
  const tarefas: Promise<void>[] = [];
  for (const entry of ev.entry ?? []) {
    for (const ch of entry.changes ?? []) {
      if (ch.field === "comments" || ch.field === "live_comments") tarefas.push(tratarComentario(ch.value ?? {}));
    }
  }
  await Promise.allSettled(tarefas);
  return new Response("ok", { status: 200 });
});
