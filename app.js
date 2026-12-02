// Kavah Labs — idioma (PT/reais principal, EN/dólar opcional), robozinhos dos agentes, demos e WhatsApp
(function () {
  var WHATSAPP = "19785957089";
  var root = document.documentElement;

  // ---------- Agentes ----------
  var ICON = {
    headset: '<path d="M-14 4v-4a14 14 0 0 1 28 0v4" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><rect x="-18" y="2" width="8" height="12" rx="3" fill="#fff"/><rect x="10" y="2" width="8" height="12" rx="3" fill="#fff"/><path d="M14 14q0 8-10 8" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>',
    chat: '<path d="M-16-12h32a5 5 0 0 1 5 5v14a5 5 0 0 1-5 5h-18l-9 8v-8h-5a5 5 0 0 1-5-5v-14a5 5 0 0 1 5-5z" fill="#fff"/><circle cx="-8" cy="0" r="2.6" fill="C"/><circle cx="0" cy="0" r="2.6" fill="C"/><circle cx="8" cy="0" r="2.6" fill="C"/>',
    box: '<path d="M0-16L17-8V10L0 18L-17 10V-8z" fill="#fff"/><path d="M-17-8L0 0L17-8M0 0V18" fill="none" stroke="C" stroke-width="2.5" stroke-linejoin="round"/>',
    camera: '<rect x="-18" y="-10" width="36" height="25" rx="5" fill="#fff"/><rect x="-7" y="-15" width="14" height="7" rx="2" fill="#fff"/><circle cx="0" cy="2.5" r="8" fill="C"/><circle cx="0" cy="2.5" r="4" fill="#fff"/>',
    pen: '<g transform="rotate(-45)"><rect x="-5" y="-20" width="10" height="30" rx="2" fill="#fff"/><path d="M-5 10L0 20L5 10z" fill="#fff"/><rect x="-5" y="-14" width="10" height="3" fill="C"/></g>',
    megaphone: '<path d="M-16-6h8l18-10v32l-18-10h-8z" fill="#fff"/><rect x="-12" y="6" width="6" height="11" rx="2" fill="#fff"/><path d="M15-6q5 6 0 12" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>',
    coin: '<circle r="17" fill="#fff"/><text y="7" text-anchor="middle" font-family="Sora,sans-serif" font-weight="700" font-size="20" fill="C">$</text>',
    check: '<rect x="-14" y="-17" width="28" height="35" rx="4" fill="#fff"/><rect x="-6" y="-20" width="12" height="6" rx="2" fill="#fff" stroke="C" stroke-width="2"/><path d="M-8-5l3 3l5-6M-8 7l3 3l5-6" fill="none" stroke="C" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M3-4h5M3 8h5" stroke="C" stroke-width="2.4" stroke-linecap="round"/>'
  };

  var AGENTS = {
    coordinator: { c: "#8B74FF", l: "#EEEAFF", i: "headset",
      en: { n: "Coordinator", r: "Your single point of contact", d: "Receives what you ask, calls the right agent and brings back the answer or a draft for you to approve.", does: ["Routes each request to the right agent", "Gathers drafts waiting for approval", "Keeps every agent on the same page"], ask: "What needs my attention today?", out: "3 things: 2 posts waiting for approval, stock is low on the black leggings in M, and 1 customer asked for you." },
      pt: { n: "Coordenador", r: "Seu único contato com o time", d: "Recebe o que você pede, chama o agente certo e devolve a resposta ou um rascunho para você aprovar.", does: ["Passa cada pedido para o agente certo", "Junta os rascunhos que esperam aprovação", "Mantém todos os agentes alinhados"], ask: "O que precisa da minha atenção hoje?", out: "3 coisas: 2 posts esperando aprovação, a legging preta M está acabando e 1 cliente pediu para falar com você." } },
    organization: { c: "#C08A5E", l: "#F5ECE5", i: "check",
      en: { n: "Organization", r: "Routine, meetings and tasks", d: "Makes sure nothing is forgotten: meeting agendas, tasks with owners and deadlines, reminders.", does: ["Weekly meeting agenda", "Task list with owner and deadline", "Reminders and follow-ups"], ask: "Prepare Monday's meeting with my partner.", out: "Agenda ready: last week's sales, 4 open tasks, new collection photos, and 2 decisions for you both." },
      pt: { n: "Organização", r: "Rotina, reuniões e tarefas", d: "Cuida para que nada fique esquecido: pauta de reunião, tarefas com dona e prazo, lembretes.", does: ["Pauta da reunião da semana", "Tarefas com responsável e prazo", "Lembretes e cobrança de prazos"], ask: "Prepara a reunião de segunda com a minha sócia.", out: "Pauta pronta: vendas da semana, 4 tarefas abertas, fotos da coleção nova e 2 decisões para vocês." } },
    content: { c: "#F59A3C", l: "#FEF0E2", i: "camera",
      en: { n: "Content", r: "Instagram and calendar", d: "Plans your week of posts from what sells, what's in stock and what's launching.", does: ["Weekly content calendar", "Reel scripts and shot lists", "Launch ideas"], ask: "Plan next week's Instagram.", out: "5 posts: 2 Reels (try-on and behind the scenes), 1 carousel of best sellers, 2 stories with a poll. Scripts included." },
      pt: { n: "Conteúdo", r: "Instagram e calendário", d: "Planeja a semana de posts a partir do que vende, do que tem estoque e dos lançamentos.", does: ["Calendário semanal de conteúdo", "Roteiros de Reels e lista de fotos", "Ideias para lançamentos"], ask: "Planeja o Instagram da semana que vem.", out: "5 posts: 2 Reels (provador e bastidores), 1 carrossel dos mais vendidos, 2 stories com enquete. Roteiros inclusos." } },
    copy: { c: "#4B93E6", l: "#E5F0FC", i: "pen",
      en: { n: "Copy", r: "Words that sell", d: "Writes every text in your brand's voice. The other agents ask it for words too.", does: ["Product descriptions", "Captions and ad copy", "Campaign messages and emails"], ask: "Write the description for the new set.", out: "“Double-layer, zero see-through. The set that goes from the gym to coffee without changing.” + full description and sizes." },
      pt: { n: "Copy", r: "Textos que vendem", d: "Escreve todos os textos no tom da sua marca. Os outros agentes também pedem texto para ele.", does: ["Descrições de produto", "Legendas e textos de anúncio", "Mensagens de campanha e e-mails"], ask: "Escreve a descrição do conjunto novo.", out: "“Dupla camada, zero transparência. O conjunto que vai do treino ao café sem trocar.” + descrição completa e medidas." } },
    sales: { c: "#E85A5A", l: "#FCE8E8", i: "megaphone",
      en: { n: "Sales", r: "Campaigns, goals and ads", d: "Brings customers back and tracks whether you're on the way to this month's goal.", does: ["Win-back and launch campaigns", "Monthly goal tracking", "Ad performance report"], ask: "Who hasn't bought in 60 days?", out: "42 customers. Draft message ready with early access to the new collection. Approve to send." },
      pt: { n: "Comercial", r: "Campanhas, metas e anúncios", d: "Faz quem já comprou voltar e acompanha se você está no caminho da meta do mês.", does: ["Campanhas de recompra e lançamento", "Acompanhamento da meta do mês", "Relatório dos anúncios"], ask: "Quem não compra há 60 dias?", out: "42 clientes. Mensagem pronta com acesso antecipado à coleção nova. Aprova para enviar." } },
    finance: { c: "#3DB065", l: "#E4F5E9", i: "coin",
      en: { n: "Finance", r: "Cash, fees and weekly close", d: "Shows what really came in, after payment fees, and has your weekly close ready.", does: ["Daily and monthly cash", "Net value after card and platform fees", "Weekly close and bills to pay"], ask: "How did we do this week?", out: "Gross $4,120, fees $187, net $3,933. 12% above last week. 2 bills due Friday." },
      pt: { n: "Financeiro", r: "Caixa, taxas e fechamento", d: "Mostra quanto entrou de verdade, já sem as taxas, e deixa o fechamento da semana pronto.", does: ["Caixa do dia e do mês", "Valor líquido depois das taxas", "Fechamento semanal e contas a pagar"], ask: "Como fomos essa semana?", out: "Bruto R$ 12.400, taxas R$ 560, líquido R$ 11.840. 12% acima da semana passada. 2 contas vencem sexta." } },
    operations: { c: "#22B39C", l: "#E3F6F2", i: "box",
      en: { n: "Operations", r: "Stock, orders and store", d: "Watches the business all day and warns you before small things become problems.", does: ["Low-stock alerts by color and size", "Orders to pack, without tracking or unpaid", "Products missing price, photo or weight"], ask: "What's pending in the store?", out: "4 orders to pack, 1 without tracking, 2 sizes running out, 3 products with no description on the site." },
      pt: { n: "Operação", r: "Estoque, pedidos e loja", d: "Vigia o negócio o dia todo e avisa antes que coisa pequena vire problema.", does: ["Alerta de estoque por cor e tamanho", "Pedidos para embalar, sem rastreio ou sem pagamento", "Produtos sem preço, foto ou peso"], ask: "O que está pendente na loja?", out: "4 pedidos para embalar, 1 sem rastreio, 2 tamanhos acabando, 3 produtos sem descrição no site." } },
    whatsapp: { c: "#E2568A", l: "#FDEAF0", i: "chat", premium: true,
      en: { n: "WhatsApp", r: "Serves customers 24/7", d: "Answers customers on WhatsApp in your brand's voice, closes orders and sends you a daily summary.", does: ["Answers questions and shows products", "Closes orders with a payment link", "Sends order updates and tracking"], ask: "(a customer) Do you have it in M?", out: "“Yes, 3 left in M! Want me to set one aside? Here's the payment link 👇”" },
      pt: { n: "WhatsApp", r: "Atende clientes 24h", d: "Responde as clientes no WhatsApp no tom da sua marca, fecha pedidos e te manda um resumo diário.", does: ["Tira dúvidas e mostra produtos", "Fecha pedidos com link de pagamento", "Manda atualizações e rastreio"], ask: "(uma cliente) Tem no M?", out: "“Tem sim, restam 3 no M! Quer que eu separe? Aqui está o link de pagamento 👇”" } }
  };
  var ORDER = ["coordinator", "organization", "content", "copy", "sales", "finance", "operations", "whatsapp"];

  function robot(key) {
    var a = AGENTS[key], c = a.c, l = a.l;
    var ic = ICON[a.i].replace(/"C"/g, '"' + c + '"');
    return '<svg class="robot" viewBox="0 0 200 220" aria-hidden="true">' +
      '<ellipse cx="100" cy="212" rx="56" ry="6" fill="#000" opacity=".35"/>' +
      '<line x1="100" y1="34" x2="100" y2="16" stroke="' + c + '" stroke-width="4" stroke-linecap="round"/>' +
      '<circle class="bulb" cx="100" cy="13" r="8" fill="' + c + '"/>' +
      '<rect x="34" y="62" width="14" height="28" rx="6" fill="' + c + '"/><rect x="152" y="62" width="14" height="28" rx="6" fill="' + c + '"/>' +
      '<rect x="44" y="32" width="112" height="86" rx="30" fill="' + l + '" stroke="' + c + '" stroke-width="4"/>' +
      '<rect x="58" y="46" width="84" height="56" rx="20" fill="#1b1a20"/>' +
      '<g class="eyes"><ellipse cx="82" cy="70" rx="8" ry="10" fill="#fff"/><ellipse cx="118" cy="70" rx="8" ry="10" fill="#fff"/>' +
      '<circle cx="84" cy="67" r="3" fill="#1b1a20"/><circle cx="120" cy="67" r="3" fill="#1b1a20"/></g>' +
      '<path d="M88 88q12 9 24 0" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>' +
      '<circle cx="68" cy="86" r="5" fill="' + c + '" opacity=".6"/><circle cx="132" cy="86" r="5" fill="' + c + '" opacity=".6"/>' +
      '<rect x="88" y="116" width="24" height="10" rx="3" fill="' + c + '"/>' +
      '<path class="arm-l" d="M54 140q-18 8-20 34" fill="none" stroke="' + c + '" stroke-width="11" stroke-linecap="round"/>' +
      '<path class="arm-r" d="M146 140q18 8 20 34" fill="none" stroke="' + c + '" stroke-width="11" stroke-linecap="round"/>' +
      '<circle cx="34" cy="178" r="9" fill="' + l + '" stroke="' + c + '" stroke-width="3.5"/><circle cx="166" cy="178" r="9" fill="' + l + '" stroke="' + c + '" stroke-width="3.5"/>' +
      '<rect x="56" y="124" width="88" height="80" rx="26" fill="' + l + '" stroke="' + c + '" stroke-width="4"/>' +
      '<circle cx="100" cy="163" r="27" fill="' + c + '"/><g transform="translate(100 163)">' + ic + '</g></svg>';
  }

  function lang() { return root.getAttribute("data-lang") || "en"; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]; }); }

  // robozinhos soltos
  document.querySelectorAll(".bot-slot").forEach(function (el) { el.innerHTML = robot(el.getAttribute("data-bot")); });
  document.querySelectorAll(".plan-bots").forEach(function (el) {
    el.innerHTML = el.getAttribute("data-bots").split(",").map(function (k) { return '<span title="' + k + '">' + robot(k) + "</span>"; }).join("");
  });
  ["brainBots", "contactBots"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.innerHTML = ORDER.map(function (k, i) { return '<span style="--d:' + (i * 0.25) + 's">' + robot(k) + "</span>"; }).join("");
  });

  // ---------- Time clicável ----------
  var current = "coordinator";
  var roster = document.getElementById("roster"), detail = document.getElementById("detail");
  function renderRoster() {
    var L = lang();
    roster.innerHTML = ORDER.map(function (k) {
      var a = AGENTS[k], t = a[L];
      return '<button type="button" role="tab" class="agent-btn' + (k === current ? " on" : "") + '" data-k="' + k + '" aria-selected="' + (k === current) + '" style="--c:' + a.c + '">' +
        '<span class="ab-bot">' + robot(k) + "</span><span class=\"ab-name\">" + esc(t.n) + "</span>" +
        (a.premium ? '<span class="ab-prem">Premium</span>' : "") + "</button>";
    }).join("");
  }
  function renderDetail() {
    var a = AGENTS[current], t = a[lang()], pt = lang() === "pt";
    detail.style.setProperty("--c", a.c);
    detail.innerHTML =
      '<div class="d-head"><div class="d-bot">' + robot(current) + "</div><div>" +
      (a.premium ? '<p class="tag">Premium</p>' : "") +
      "<h3>" + esc(t.n) + '</h3><p class="d-role">' + esc(t.r) + "</p><p>" + esc(t.d) + "</p></div></div>" +
      '<div class="d-cols"><div><p class="d-lbl">' + (pt ? "O que faz" : "What it does") + '</p><ul>' +
      t.does.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>" +
      '<div class="d-ex"><p class="d-lbl">' + (pt ? "Exemplo" : "Example") + '</p>' +
      '<p class="bub me">' + esc(t.ask) + '</p><p class="bub it"><small>' + esc(t.n) + "</small>" + esc(t.out) + "</p></div></div>";
    detail.classList.remove("swap"); void detail.offsetWidth; detail.classList.add("swap");
  }
  roster.addEventListener("click", function (e) {
    var b = e.target.closest(".agent-btn"); if (!b) return;
    current = b.getAttribute("data-k"); renderRoster(); renderDetail();
  });

  // ---------- Conversa animada do herói ----------
  var SCENES = [
    { k: "content", en: ["Plan next week's posts.", "Calling Content…", "5 posts planned: 2 Reels, 1 carousel, 2 stories. Want to see the scripts?"], pt: ["Planeja os posts da semana que vem.", "Chamando Conteúdo…", "5 posts planejados: 2 Reels, 1 carrossel, 2 stories. Quer ver os roteiros?"] },
    { k: "finance", en: ["How much did we make this week?", "Calling Finance…", "Net $3,933 after fees, 12% above last week."], pt: ["Quanto a gente fez essa semana?", "Chamando Financeiro…", "Líquido de R$ 11.840 depois das taxas, 12% acima da semana passada."] },
    { k: "sales", en: ["Bring back customers who stopped buying.", "Calling Sales…", "42 customers found. Message drafted with early access. Approve to send?"], pt: ["Traz de volta quem parou de comprar.", "Chamando Comercial…", "42 clientes encontradas. Mensagem pronta com acesso antecipado. Aprova o envio?"] },
    { k: "copy", en: ["Write the caption for the new set.", "Calling Copy…", "“From the gym to coffee, no change needed.” Two more options inside."], pt: ["Escreve a legenda do conjunto novo.", "Chamando Copy…", "“Do treino ao café, sem trocar de roupa.” Mais duas opções aqui."] }
  ];
  var demo = document.getElementById("demo"), scene = 0, timers = [];
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function clearTimers() { timers.forEach(clearTimeout); timers = []; }
  function playScene() {
    clearTimers();
    var s = SCENES[scene], t = s[lang()], a = AGENTS[s.k];
    demo.innerHTML = "";
    document.querySelectorAll(".orbit .bot-slot").forEach(function (el) { el.classList.toggle("active", el.getAttribute("data-bot") === s.k); });
    function add(html, cls, delay) {
      timers.push(setTimeout(function () { var p = document.createElement("div"); p.className = "msg " + cls; p.innerHTML = html; demo.appendChild(p); }, reduce ? 0 : delay));
    }
    add(esc(t[0]), "me", 200);
    add('<span class="spin" style="--c:' + a.c + '"></span>' + esc(t[1]), "sys", 1100);
    add('<span class="av">' + robot(s.k) + '</span><span><small style="color:' + a.c + '">' + esc(a[lang()].n) + "</small>" + esc(t[2]) + "</span>", "agent", 2400);
    if (!reduce) timers.push(setTimeout(function () { scene = (scene + 1) % SCENES.length; playScene(); }, 6500));
  }

  // ---------- Idioma ----------
  function savedLang() { try { return localStorage.getItem("kavah-lang-choice"); } catch (e) { return null; } }
  function setLang(l, remember) {
    root.setAttribute("data-lang", l);
    root.setAttribute("lang", l === "pt" ? "pt-BR" : "en");
    if (remember) { try { localStorage.setItem("kavah-lang-choice", l); } catch (e) {} }
    updateLinks(); renderRoster(); renderDetail(); playScene();
  }
  function wpp(msg) { return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg); }
  // Links de pagamento do Stripe: "pt" em reais, "en" em dólar. Enquanto vazio, o botão abre o WhatsApp.
  var CHECKOUT = {
    whatsapp: { pt: "https://buy.stripe.com/4gM14n7Edbozb7ScsM3gk00", en: "https://buy.stripe.com/3cIaEX2jTdwH3FqdwQ3gk01" },
    essencial: { pt: "https://buy.stripe.com/5kQdR91fPbozb7S8cw3gk02", en: "https://buy.stripe.com/8x27sL2jT9gr1xi64o3gk03" },
    time: { pt: "https://buy.stripe.com/7sY7sL0bL50bfo8dwQ3gk04", en: "https://buy.stripe.com/4gM4gzgaJboz8ZKdwQ3gk05" },
    premium: { pt: "https://buy.stripe.com/3cIeVdbUtcsD1xiakE3gk06", en: "https://buy.stripe.com/bJedR92jT0JVek4dwQ3gk07" }
  };
  function updateLinks() {
    document.querySelectorAll(".js-buy").forEach(function (a) {
      var link = (CHECKOUT[a.getAttribute("data-plan")] || {})[lang()];
      a.href = link || wpp(a.getAttribute("data-" + lang()) || "Hi!");
      a.target = "_blank"; a.rel = "noopener";
    });
    var l = lang();
    document.querySelectorAll(".js-wpp").forEach(function (a) {
      a.href = wpp(a.getAttribute("data-" + l) || a.getAttribute("data-en") || "Hi!");
      a.target = "_blank"; a.rel = "noopener";
    });
  }
  setLang(savedLang() === "en" ? "en" : "pt", false);
  document.getElementById("lang").addEventListener("click", function () { setLang(lang() === "en" ? "pt" : "en", true); });

  // ---------- Aparecer ao rolar ----------
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: 0.12 });
    document.querySelectorAll("section .wrap > *").forEach(function (el) { el.classList.add("reveal"); io.observe(el); });
  }

  // ---------- Volta do pagamento ----------
  if (/[?&]compra=ok/.test(location.search)) {
    var bar = document.createElement("div");
    bar.className = "thanks";
    bar.innerHTML = lang() === "pt"
      ? "<b>Pagamento recebido!</b> Obrigada por escolher a Kavah Labs. Vamos te chamar no WhatsApp para montar o seu time."
      : "<b>Payment received!</b> Thank you for choosing Kavah Labs. We'll reach out on WhatsApp to set up your team.";
    document.body.insertBefore(bar, document.body.firstChild);
  }

  // ---------- Formulário ----------
  var form = document.getElementById("form"), note = document.getElementById("form-note");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("f-name").value.trim();
    var biz = document.getElementById("f-biz").value.trim();
    var need = document.getElementById("f-need").value;
    var pt = lang() === "pt";
    if (!name) { note.textContent = pt ? "Escreva seu nome." : "Please enter your name."; return; }
    var msg = pt
      ? "Oi! Sou " + name + (biz ? " (" + biz + ")" : "") + ". Tenho interesse no plano: " + need + "."
      : "Hi! I'm " + name + (biz ? " (" + biz + ")" : "") + ". I'm interested in the plan: " + need + ".";
    window.open(wpp(msg), "_blank", "noopener");
    note.textContent = pt ? "Abrimos o WhatsApp com a sua mensagem. É só tocar em enviar." : "WhatsApp opened with your message. Just tap send.";
  });
})();
