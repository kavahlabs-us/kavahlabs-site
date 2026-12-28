// Abre a página de pagamento do Stripe com o preço do site, sem o botão que converte a moeda pelo câmbio.
// Uso: /functions/v1/pagar?plano=time&moeda=usd&lang=pt
// Na contratação cobra só a implantação; a mensalidade começa 30 dias depois.
// Se algo falhar, a cliente cai no link de pagamento comum: a venda nunca para.
type Moeda = "brl" | "usd";
type Item = { mes: string; implantacao: string; link: string };

const PLANOS: Record<string, Record<Moeda, Item>> = {
  whatsapp: {
    brl: { mes: "price_1Uiir5E5g65BHp3XehKyxWDj", implantacao: "price_1Ui5iyE5g65BHp3XQ75gqLlH", link: "dRmfZhe2BcsD3FqgJ23gk08" },
    usd: { mes: "price_1Uiir5E5g65BHp3XIfc90XP3", implantacao: "price_1Ui5izE5g65BHp3XXLeCZ65w", link: "4gMcN5bUt9gra3O9gA3gk09" },
  },
  time: {
    brl: { mes: "price_1Uiir6E5g65BHp3XFY4PkpFo", implantacao: "price_1Uiir9E5g65BHp3XKLeJ38cT", link: "8x2aEXcYx2S3cbW0K43gk0a" },
    usd: { mes: "price_1Uiir6E5g65BHp3XyvNAd7PZ", implantacao: "price_1Uiir9E5g65BHp3X7un5FTzu", link: "eVq4gzbUt50bek4gJ23gk0b" },
  },
  premium: {
    brl: { mes: "price_1UimRwE5g65BHp3XTFMw3K97", implantacao: "price_1UimRxE5g65BHp3X16bNr149", link: "eVq8wP0bLakvb7SboI3gk0k" },
    usd: { mes: "price_1UimRxE5g65BHp3XF8kWQaeH", implantacao: "price_1UimRyE5g65BHp3XTcLJk4Dn", link: "5kQ9AT9MlgIT1xi8cw3gk0l" },
  },
  voz: {
    brl: { mes: "price_1UjJ1iE5g65BHp3XmslDuZbz", implantacao: "price_1UjJ1jE5g65BHp3X7orCKYXj", link: "6oUcN50bL8cn0tecsM3gk0n" },
    usd: { mes: "price_1UjJ1iE5g65BHp3XiEu4vdLX", implantacao: "price_1UjJ1jE5g65BHp3Xy7jRMUCL", link: "6oUbJ1e2BdwH7VG3Wg3gk0m" },
  },
  // atendente no WhatsApp + sistema de gestão (pacote)
  gestao: {
    brl: { mes: "price_1UrmP6E5g65BHp3Xl3d6Jlv6", implantacao: "price_1UrmP6E5g65BHp3XMdx5NlKk", link: "8x29AT0bLbozcbW64o3gk0t" },
    usd: { mes: "price_1UrmN0E5g65BHp3XMNVUIYr7", implantacao: "price_1UrmN0E5g65BHp3XLcFXGIrJ", link: "4gM6oH7Ed3W75Ny0K43gk0s" },
  },
  site: {
    brl: { mes: "price_1UrmMzE5g65BHp3XBL04YDgj", implantacao: "price_1UimLWE5g65BHp3XoiF4uVnn", link: "5kQfZh9MlfEP2BmgJ23gk0r" },
    usd: { mes: "price_1UrmMzE5g65BHp3XqMmdWa5U", implantacao: "price_1UimLVE5g65BHp3X7el7PQen", link: "6oUaEXcYxcsDek42Sc3gk0q" },
  },
};
const SITE = "https://www.kavahlabs.com";

export function dadosDaSessao(plano: string, moeda: Moeda, lang: "pt" | "en") {
  const p = PLANOS[plano][moeda];
  const versao = lang === "en" ? "/us" : moeda === "brl" ? "/br" : "/eua";
  return new URLSearchParams({
    mode: "subscription",
    "line_items[0][price]": p.mes,
    "line_items[0][quantity]": "1",
    "line_items[1][price]": p.implantacao,
    "line_items[1][quantity]": "1",
    "subscription_data[trial_period_days]": "30",
    "subscription_data[metadata][plano]": plano,
    "subscription_data[metadata][moeda]": moeda,
    "metadata[plano]": plano,
    "metadata[moeda]": moeda,
    "adaptive_pricing[enabled]": "false",
    locale: lang === "en" ? "en" : "pt-BR",
    allow_promotion_codes: "true",
    "phone_number_collection[enabled]": "true",
    payment_method_collection: "always",
    success_url: `${SITE}/bem-vindo.html?plano=${plano}&lang=${lang}&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: SITE + versao,
  });
}

const vai = (url: string) => new Response(null, { status: 303, headers: { Location: url, "Cache-Control": "no-store" } });

Deno.serve(async (req) => {
  const q = new URL(req.url).searchParams;
  const plano = q.get("plano") ?? "";
  if (!Object.hasOwn(PLANOS, plano)) return vai(SITE + "/#planos");
  // Real só existe na versão em português
  const lang = q.get("lang") === "en" ? "en" : "pt";
  const moeda: Moeda = q.get("moeda") === "brl" && lang === "pt" ? "brl" : "usd";
  const reserva = `https://buy.stripe.com/${PLANOS[plano][moeda].link}?locale=${lang === "en" ? "en" : "pt-BR"}`;

  const chave = Deno.env.get("STRIPE_CHECKOUT_KEY");
  if (req.method !== "GET" || !chave) return vai(reserva);
  try {
    const r = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: { Authorization: `Bearer ${chave}`, "Content-Type": "application/x-www-form-urlencoded" },
      body: dadosDaSessao(plano, moeda, lang),
      signal: AbortSignal.timeout(8000),
    });
    const s = await r.json();
    if (r.ok && typeof s.url === "string" && s.url.startsWith("https://")) return vai(s.url);
    console.error("stripe recusou", r.status, s.error?.code ?? s.error?.type ?? "");
  } catch (e) {
    console.error("stripe não respondeu", (e as Error).name);
  }
  return vai(reserva);
});
