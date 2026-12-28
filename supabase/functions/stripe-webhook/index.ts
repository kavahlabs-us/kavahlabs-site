// Recebe os avisos do Stripe: compra feita, checkout abandonado, assinatura atualizada ou cancelada.
import { createClient } from "npm:@supabase/supabase-js@2";

// Link de pagamento -> plano e moeda
const LINKS: Record<string, [string, string]> = {
  plink_1Ui5jAE5g65BHp3X0J5nMVsq: ["whatsapp", "brl"], plink_1Ui5jRE5g65BHp3XSih9Ub6p: ["whatsapp", "usd"],
  plink_1Ui5jSE5g65BHp3Xw15wDtbD: ["essencial", "brl"], plink_1Ui5jTE5g65BHp3Xola8n0UF: ["essencial", "usd"],
  plink_1Ui5jTE5g65BHp3XyJUIFW9z: ["time", "brl"], plink_1Ui5jUE5g65BHp3XgLw3Ygyb: ["time", "usd"],
  plink_1Ui5jVE5g65BHp3X6Zz4cwaG: ["premium", "brl"], plink_1Ui5jWE5g65BHp3XaMb2TwKP: ["premium", "usd"],
  // dez/2026: plataforma própria com login (premium = Completo)
  plink_1UiiruE5g65BHp3Xd4C3SOZL: ["whatsapp", "brl"], plink_1UiirvE5g65BHp3Xfl6EVII2: ["whatsapp", "usd"],
  plink_1UiirwE5g65BHp3XINdDmkAx: ["time", "brl"], plink_1UiirwE5g65BHp3XuImpoK5s: ["time", "usd"],
  plink_1UiirxE5g65BHp3XbcGYVfvt: ["premium", "brl"], plink_1UiiryE5g65BHp3XFYDaj7r9: ["premium", "usd"],
  plink_1UiirzE5g65BHp3XYVTaTflV: ["gestao", "brl"], plink_1UiirzE5g65BHp3Xw6oLcYIu: ["gestao", "usd"],
  // Completo com sistema de gestão incluso
  plink_1UikBPE5g65BHp3X9N2rJACe: ["premium", "brl"], plink_1UikBQE5g65BHp3XWJl2kqxf: ["premium", "usd"],
  // Completo com site incluso
  plink_1UimS7E5g65BHp3XKDmc50gr: ["premium", "brl"], plink_1UimS8E5g65BHp3XRl8nhoUH: ["premium", "usd"],
  // Site profissional
  plink_1UimLfE5g65BHp3XZENQ7sgu: ["site", "brl"], plink_1UimLfE5g65BHp3XxEI5om1z: ["site", "usd"],
  // Preços de 28/12/2026: site e pacote atendente + gestão
  plink_1UrmMzE5g65BHp3XdMpKoSmu: ["site", "brl"], plink_1UrmMzE5g65BHp3XlOORDLBF: ["site", "usd"],
  plink_1UrmP6E5g65BHp3Xdr0tPu3q: ["gestao", "brl"], plink_1UrmN0E5g65BHp3XqVONHYID: ["gestao", "usd"],
  // Recepcionista de voz (Ava)
  plink_1UjJ20E5g65BHp3XzfszidjQ: ["voz", "brl"], plink_1UjJ1zE5g65BHp3XMLPE8PgJ: ["voz", "usd"],
  // Completo com recepcionista de voz (dez/2026)
  plink_1UjJ22E5g65BHp3XBhPn5buA: ["premium", "brl"], plink_1UjJ21E5g65BHp3XTXWwA2XX: ["premium", "usd"],
};
// Preço da mensalidade -> plano (para trocas de plano feitas depois)
const PRECOS: Record<string, string> = {
  price_1Ui5igE5g65BHp3XqFDxE6yn: "whatsapp", price_1Ui5ihE5g65BHp3XWJHLxOVP: "whatsapp",
  price_1Ui5iiE5g65BHp3Xa6tVBjA0: "essencial", price_1Ui5iiE5g65BHp3XukdIRUd6: "essencial",
  price_1Ui5ijE5g65BHp3X6oVjI2pO: "time", price_1Ui5ijE5g65BHp3XdrPJk8Xj: "time",
  price_1Ui5ikE5g65BHp3Xm2pfDgy3: "premium", price_1Ui5ikE5g65BHp3XidPoocYf: "premium",
  price_1Uiir5E5g65BHp3XehKyxWDj: "whatsapp", price_1Uiir5E5g65BHp3XIfc90XP3: "whatsapp",
  price_1Uiir6E5g65BHp3XFY4PkpFo: "time", price_1Uiir6E5g65BHp3XyvNAd7PZ: "time",
  price_1Uiir7E5g65BHp3XXCcUWfj5: "premium", price_1Uiir7E5g65BHp3XS4UcQXnR: "premium",
  price_1Uiir8E5g65BHp3XHlYgRvt3: "gestao", price_1Uiir8E5g65BHp3XKHnyvidR: "gestao",
  price_1UikBHE5g65BHp3XK2UKS0sZ: "premium", price_1UikBIE5g65BHp3XpThCR0ZA: "premium",
  price_1UimLWE5g65BHp3Xa0r26vmu: "site", price_1UimLVE5g65BHp3X2bh1faQe: "site",
  price_1UrmMzE5g65BHp3XBL04YDgj: "site", price_1UrmMzE5g65BHp3XqMmdWa5U: "site",
  price_1UrmP6E5g65BHp3Xl3d6Jlv6: "gestao", price_1UrmN0E5g65BHp3XMNVUIYr7: "gestao",
  price_1UimRwE5g65BHp3XTFMw3K97: "premium", price_1UimRxE5g65BHp3XF8kWQaeH: "premium",
  price_1UjJ1iE5g65BHp3XmslDuZbz: "voz", price_1UjJ1iE5g65BHp3XiEu4vdLX: "voz",
  price_1UjJ1kE5g65BHp3X7hbfKYIf: "premium", price_1UjJ1kE5g65BHp3XpQvnGO1A: "premium",
};
const STATUS: Record<string, string> = {
  active: "ativo", trialing: "ativo", past_due: "atrasado", unpaid: "atrasado",
  canceled: "cancelado", incomplete_expired: "cancelado", incomplete: "pendente", paused: "atrasado",
};

// Compra pelo link traz o payment_link; pela página de pagamento própria (função "pagar") traz metadata
// deno-lint-ignore no-explicit-any
const planoDaCompra = (o: any): [string | null, string] =>
  LINKS[o.payment_link] ?? [o.metadata?.plano ?? null, o.metadata?.moeda ?? o.currency];

const hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");

async function assinaturaValida(corpo: string, cabecalho: string | null, segredo: string) {
  if (!cabecalho || !segredo) return false;
  const partes = Object.fromEntries(cabecalho.split(",").map((p) => p.split("=") as [string, string]));
  const t = partes["t"];
  const v1s = cabecalho.split(",").filter((p) => p.startsWith("v1=")).map((p) => p.slice(3));
  if (!t || !v1s.length || Math.abs(Date.now() / 1000 - Number(t)) > 300) return false;
  const chave = await crypto.subtle.importKey("raw", new TextEncoder().encode(segredo), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const esperado = hex(await crypto.subtle.sign("HMAC", chave, new TextEncoder().encode(`${t}.${corpo}`)));
  return v1s.some((v) => v.length === esperado.length && [...v].every((c, i) => c === esperado[i]));
}

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("método não permitido", { status: 405 });
  const corpo = await req.text();
  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  // O segredo do Stripe fica numa tabela privada (só o servidor lê)
  let segredo = Deno.env.get("STRIPE_WEBHOOK_SECRET") ?? "";
  if (!segredo) {
    const { data } = await db.from("config").select("valor").eq("chave", "stripe_webhook_secret").maybeSingle();
    segredo = data?.valor ?? "";
  }
  if (!(await assinaturaValida(corpo, req.headers.get("stripe-signature"), segredo))) {
    return new Response("assinatura inválida", { status: 400 });
  }
  const ev = JSON.parse(corpo);

  // Cada aviso só é processado uma vez
  const { error: dup } = await db.from("eventos_stripe").insert({ id: ev.id, tipo: ev.type, payload: ev });
  if (dup) return new Response("já recebido", { status: 200 });

  const o = ev.data.object;

  if (ev.type === "checkout.session.completed") {
    const email = (o.customer_details?.email ?? o.customer_email ?? "").toLowerCase();
    if (!email) return new Response("sem e-mail", { status: 200 });
    const [plano, moeda] = planoDaCompra(o);
    const { error } = await db.from("clientes").upsert({
      email,
      nome: o.customer_details?.name ?? null,
      telefone: o.customer_details?.phone ?? null,
      plano, moeda,
      status: o.payment_status === "paid" ? "ativo" : "pendente",
      stripe_customer_id: o.customer ?? null,
      stripe_subscription_id: o.subscription ?? null,
    }, { onConflict: "email" });
    if (error) return new Response("erro ao salvar", { status: 500 });
    // Quem era lead e pagou vai para "Pagou"
    await db.from("clientes").update({ etapa: "aguardando_cerebro" }).eq("email", email).eq("etapa", "lead");
  }

  // Começou a pagar e não terminou: vira lead no CRM (sem mexer em quem já é cliente)
  if (ev.type === "checkout.session.expired") {
    const email = (o.customer_details?.email ?? o.customer_email ?? "").toLowerCase();
    if (email) {
      const [plano, moeda] = planoDaCompra(o);
      await db.from("clientes").upsert({
        email, nome: o.customer_details?.name ?? null, telefone: o.customer_details?.phone ?? null,
        plano, moeda, etapa: "lead", origem: "checkout abandonado",
      }, { onConflict: "email", ignoreDuplicates: true });
    }
  }

  if (ev.type === "customer.subscription.updated" || ev.type === "customer.subscription.deleted") {
    const plano = PRECOS[o.items?.data?.[0]?.price?.id];
    const mudanca: Record<string, unknown> = { status: STATUS[o.status] ?? o.status };
    if (plano) mudanca.plano = plano;
    const { error } = await db.from("clientes").update(mudanca).eq("stripe_subscription_id", o.id);
    if (error) return new Response("erro ao salvar", { status: 500 });
  }

  // Nas versões novas do Stripe a assinatura vem dentro de "parent"
  const assinatura = o.subscription ?? o.parent?.subscription_details?.subscription;
  if (ev.type === "invoice.payment_failed" && assinatura) {
    const { error } = await db.from("clientes").update({ status: "atrasado" }).eq("stripe_subscription_id", assinatura);
    if (error) return new Response("erro ao salvar", { status: 500 });
  }

  return new Response("ok", { status: 200 });
});
