// Comentou a palavra no post do Instagram, recebe a mensagem com o link no direct.
// Webhook do Instagram. Segredos: IG_TOKEN e IG_APP_SECRET.
import { createClient } from "npm:@supabase/supabase-js@2";

// Token do Instagram (começa com "IG") usa graph.instagram.com; token do Facebook (EAA...) usa graph.facebook.com
const GRAPH = "https://graph.facebook.com/v21.0";
const IG_GRAPH = "https://graph.instagram.com/v21.0";
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const TOKEN = (Deno.env.get("IG_TOKEN") ?? "").trim();
const TOKEN_IG = TOKEN.startsWith("IG");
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

// Descobre por onde sai o direct: o próprio Instagram (token IG) ou a Página ligada a ele (token do Facebook)
type Conta = { igId: string; paginaId: string; paginaToken: string; api: string };
const contas = new Map<string, Conta>();
async function conta(igId: string): Promise<Conta | null> {
  if (contas.has(igId)) return contas.get(igId)!;
  if (TOKEN_IG) return { igId, paginaId: igId, paginaToken: TOKEN, api: IG_GRAPH };
  const campos = "id,access_token,instagram_business_account{id}";
  let lista: any[] = [];
  const r = await (await fetch(`${GRAPH}/me/accounts?fields=${campos}&limit=100&access_token=${TOKEN}`)).json();
  if (Array.isArray(r.data)) lista = r.data;
  else {
    const eu = await (await fetch(`${GRAPH}/me?fields=${campos}&access_token=${TOKEN}`)).json();
    if (eu?.id) lista = [{ ...eu, access_token: eu.access_token ?? TOKEN }];
  }
  for (const p of lista) {
    const ig = p.instagram_business_account?.id;
    if (ig) contas.set(String(ig), { igId: String(ig), paginaId: String(p.id), paginaToken: p.access_token ?? TOKEN, api: GRAPH });
  }
  // Login unificado (token do usuário do sistema, sem Página): o direct sai pelo próprio Instagram
  if (!contas.has(igId)) contas.set(igId, { igId, paginaId: igId, paginaToken: TOKEN, api: GRAPH });
  return contas.get(igId)!;
}

async function tratarComentario(igId: string, v: Record<string, any>) {
  const comentarioId = String(v.id ?? "");
  const texto = String(v.text ?? "");
  const de = v.from ?? {};
  if (!comentarioId || !texto) return;
  if (de.id && String(de.id) === igId) return; // não responde a si mesma
  const c = await conta(igId);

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

  let erro: string | null = c ? null : `conta do Instagram ${igId} não encontrada no token`;
  const r = erro ? null : await fetch(`${c!.api}/${c!.paginaId}/messages`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${c!.paginaToken}` },
    body: JSON.stringify({ recipient: { comment_id: comentarioId }, message: { text: regra.mensagem } }),
  });
  if (r && !r.ok) erro = (await r.text()).slice(0, 500);

  if (!erro && regra.resposta_publica) {
    await fetch(`${c!.api}/${comentarioId}/replies`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${c!.paginaToken}` },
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
    // Diagnóstico (só com o token de verificação): mostra a conta e as assinaturas, sem expor o token
    if (url.searchParams.get("diag") && url.searchParams.get("diag") === data?.valor) {
      const api = TOKEN_IG ? IG_GRAPH : GRAPH;
      const q = async (path: string, init?: RequestInit) => {
        const r = await fetch(`${api}${path}${path.includes("?") ? "&" : "?"}access_token=${TOKEN}`, init);
        return { status: r.status, body: await r.json().catch(() => null) };
      };
      const out: Record<string, unknown> = { tipo_token: TOKEN ? (TOKEN_IG ? "instagram" : "facebook") : "sem token", segredo_app: !!APP_SECRET };
      const ig = url.searchParams.get("ig") ?? "17841463862634350";
      // Chamadas de teste exigidas pela Meta antes da análise do app (uma por permissão)
      if (url.searchParams.get("testes") === "1") {
        const t: Record<string, unknown> = {};
        t.instagram_basic = await q(`/${ig}?fields=id,username,followers_count,media_count`);
        const midias = await q(`/${ig}/media?fields=id,caption,timestamp&limit=3`);
        t.midias = { status: midias.status, total: (midias.body as any)?.data?.length ?? 0, erro: (midias.body as any)?.error?.message };
        const m = (midias.body as any)?.data?.[0]?.id;
        t.instagram_manage_comments = m ? await q(`/${m}/comments?fields=id,text,username`) : "sem post";
        t.instagram_content_publish = await q(`/${ig}/content_publishing_limit?fields=quota_usage,config`);
        t.instagram_manage_messages = await q(`/${ig}/conversations?platform=instagram&limit=1`);
        t.ads_read = await q(`/me/adaccounts?fields=id,name`);
        const contaAds = (t.ads_read as any)?.body?.data?.[0]?.id;
        t.ads_management = contaAds ? await q(`/${contaAds}/campaigns?fields=id,name,status&limit=1`) : "sem conta de anúncios ligada";
        return new Response(JSON.stringify(t, null, 2), { headers: { "Content-Type": "application/json" } });
      }
      out.eu = await q("/me?fields=id,name");
      out.permissoes = await q("/me/permissions");
      out.paginas = await q("/me/accounts?fields=id,name,instagram_business_account{id,username}");
      out.instagram = await q(`/${ig}?fields=id,username`);
      out.assinaturas_antes = await q(`/${ig}/subscribed_apps`);
      if (url.searchParams.get("assinar") === "1") out.assinar = await q(`/${ig}/subscribed_apps?subscribed_fields=comments`, { method: "POST" });
      out.assinaturas = await q(`/${ig}/subscribed_apps`);
      // tira tokens de página da resposta
      const p = (out.paginas as any)?.body?.data;
      if (Array.isArray(p)) p.forEach((x: any) => delete x.access_token);
      return new Response(JSON.stringify(out, null, 2), { headers: { "Content-Type": "application/json" } });
    }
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
      if (ch.field === "comments" || ch.field === "live_comments") tarefas.push(tratarComentario(String(entry.id ?? ""), ch.value ?? {}));
    }
  }
  await Promise.allSettled(tarefas);
  return new Response("ok", { status: 200 });
});
