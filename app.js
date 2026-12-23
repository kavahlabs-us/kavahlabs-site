/* Kavah Labs — site do time de agentes */
(function(){
"use strict";
var WHATSAPP="19785957089";
var CHECKOUT={
  whatsapp:{pt:"https://buy.stripe.com/dRmfZhe2BcsD3FqgJ23gk08",en:"https://buy.stripe.com/4gMcN5bUt9gra3O9gA3gk09"},
  time:{pt:"https://buy.stripe.com/8x2aEXcYx2S3cbW0K43gk0a",en:"https://buy.stripe.com/eVq4gzbUt50bek4gJ23gk0b"},
  voz:{pt:"https://buy.stripe.com/6oUcN50bL8cn0tecsM3gk0n",en:"https://buy.stripe.com/6oUbJ1e2BdwH7VG3Wg3gk0m"},
  premium:{pt:"https://buy.stripe.com/eVq8wP0bLakvb7SboI3gk0k",en:"https://buy.stripe.com/5kQ9AT9MlgIT1xi8cw3gk0l"},
  gestao:{pt:"https://buy.stripe.com/aFaeVdbUt78jfo864o3gk0e",en:"https://buy.stripe.com/5kQ14n9Ml1NZek4dwQ3gk0f"},
  site:{pt:"https://buy.stripe.com/5kQ5kDgaJ78j5Ny78s3gk0i",en:"https://buy.stripe.com/5kQcN51fPboz0te1O83gk0j"}
};

/* cada agente: cor, acessório do robô e textos */
var AGENTS=[
 {id:"tessa",n:"Tessa",c:"#9C6F57",acc:"crown",
  r:{pt:"Coordenadora",en:"Coordinator"},
  d:{pt:"Fala com você e com a sua equipe pelo WhatsApp. Junta o que cada agente sabe e responde em uma mensagem só.",en:"Talks to you and your team on WhatsApp. Gathers what every agent knows and answers in a single message."},
  p:{pt:["Seu número e os da equipe cadastrados","Suas perguntas e pedidos, por mensagem"],en:["Your number and your team's registered","Your questions and requests, by message"]},
  f:{pt:["Reconhece quem está falando","Consulta vendas, pedidos, estoque e tarefas","Chama o agente certo para cada assunto"],en:["Recognizes who is talking","Checks sales, orders, stock and tasks","Calls the right agent for each subject"]},
  e:{pt:["Respostas na hora, no WhatsApp","Resumos e alertas do que precisa de você","Tarefas anotadas na sua agenda"],en:["Instant answers on WhatsApp","Summaries and alerts on what needs you","Tasks saved to your planner"]},
  q:{pt:"Sempre que você chamar",en:"Whenever you call"},
  a:{pt:["“Como foram as vendas?”","“Anota pra mim…”","“O que falta essa semana?”"],en:["“How were sales?”","“Note this…”","“What's left this week?”"]}},
 {id:"luisa",n:"Luísa",c:"#B5836A",acc:"headset",
  r:{pt:"Atendimento",en:"Customer service"},
  d:{pt:"A única que fala com os seus clientes. Atende no WhatsApp 24h, mostra produtos e fecha pedidos.",en:"The only one who talks to your customers. Serves on WhatsApp 24/7, shows products and closes orders."},
  p:{pt:["Catálogo, preços e políticas da loja","Tom de voz da sua marca","Quem da equipe chamar em cada caso"],en:["Catalog, prices and store policies","Your brand's tone of voice","Who on your team to call for each case"]},
  f:{pt:["Responde dúvidas e manda fotos","Monta o pedido e gera o link de pagamento","Passa para uma pessoa quando precisa"],en:["Answers questions and sends photos","Builds the order and creates the payment link","Hands over to a person when needed"]},
  e:{pt:["Cliente atendido a qualquer hora","Vendas fechadas fora do horário","Conversas marcadas para a equipe"],en:["Customers served at any hour","Sales closed after hours","Chats flagged for your team"]},
  q:{pt:"24 horas por dia",en:"24 hours a day"},
  a:{pt:["Atende sozinha","Chama a equipe em troca, atacado e parceria"],en:["Works on her own","Calls your team for returns, wholesale and partnerships"]}},
 {id:"olivia",n:"Olívia",c:"#7E8C74",acc:"box",
  r:{pt:"Operação e site",en:"Operations & store"},
  d:{pt:"Cuida dos pedidos, do estoque e da organização do site: peso, medidas e categorias.",en:"Takes care of orders, stock and the store's organization: weight, measurements and categories."},
  p:{pt:["Acesso à loja virtual","Mensagem quando chega ou sai produto"],en:["Access to your online store","A message when products arrive or leave"]},
  f:{pt:["Confere pedidos parados toda hora","Atualiza estoque por mensagem","Completa peso, medidas e categorias"],en:["Checks stuck orders every hour","Updates stock by message","Fills in weight, measurements and categories"]},
  e:{pt:["Alertas de pedido atrasado","Estoque sempre certo no site","Produtos organizados"],en:["Late-order alerts","Stock always right on the store","Organized products"]},
  q:{pt:"De hora em hora",en:"Every hour"},
  a:{pt:["“Chegaram 10 tops M”","“Quais produtos estão incompletos?”"],en:["“10 tops size M arrived”","“Which products are incomplete?”"]}},
 {id:"cora",n:"Cora",c:"#A9746E",acc:"camera",
  r:{pt:"Conteúdo",en:"Content"},
  d:{pt:"Planeja os posts da semana e organiza o que precisa ser gravado.",en:"Plans the week's posts and organizes what needs to be filmed."},
  p:{pt:["O que você quer destacar na semana","Fotos e vídeos que você gravar"],en:["What you want to highlight this week","Photos and videos you film"]},
  f:{pt:["Monta o calendário de posts","Diz o que gravar e quando","Agenda no Instagram depois do seu ok"],en:["Builds the post calendar","Says what to film and when","Schedules on Instagram after your OK"]},
  e:{pt:["Semana de conteúdo planejada","Lista do que gravar","Posts agendados"],en:["A planned content week","A shot list","Scheduled posts"]},
  q:{pt:"Toda semana",en:"Every week"},
  a:{pt:["“Monta a semana que vem”"],en:["“Plan next week”"]}},
 {id:"clara",n:"Clara",c:"#C29A6B",acc:"pen",
  r:{pt:"Textos",en:"Copy"},
  d:{pt:"Escreve legendas e as descrições dos produtos do site, no tom da sua marca.",en:"Writes captions and product descriptions for your store, in your brand's voice."},
  p:{pt:["Informações do produto","Seu jeito de falar"],en:["Product information","Your way of speaking"]},
  f:{pt:["Escreve legendas dos posts","Escreve descrições de produto","Ajusta o texto quando você corrige"],en:["Writes post captions","Writes product descriptions","Adjusts the copy when you correct it"]},
  e:{pt:["Textos prontos para aprovar","Site com descrições completas"],en:["Copy ready to approve","A store with complete descriptions"]},
  q:{pt:"Quando tem post ou produto novo",en:"With every new post or product"},
  a:{pt:["“Escreve a legenda do post de sexta”"],en:["“Write Friday's caption”"]}},
 {id:"vivi",n:"Vivi",c:"#8E6C88",acc:"chart",
  r:{pt:"Anúncios",en:"Ads"},
  d:{pt:"Lê os números das campanhas e manda o relatório todo dia às 8h. Sugere, mas não mexe.",en:"Reads your campaign numbers and sends the report every day at 8am. Suggests, never touches."},
  p:{pt:["Acesso de leitura à conta de anúncios"],en:["Read access to your ad account"]},
  f:{pt:["Lê gasto, vendas e retorno","Compara com os dias anteriores","Aponta o que está bom e o que não está"],en:["Reads spend, sales and return","Compares with previous days","Points out what works and what doesn't"]},
  e:{pt:["Relatório das 8h no WhatsApp","Sugestões para você decidir"],en:["8am report on WhatsApp","Suggestions for you to decide"]},
  q:{pt:"Todo dia às 8h",en:"Every day at 8am"},
  a:{pt:["“Como estão os anúncios?”"],en:["“How are the ads doing?”"]}},
 {id:"fina",n:"Fina",c:"#6F8A8C",acc:"coin",
  r:{pt:"Financeiro",en:"Finance"},
  d:{pt:"Organiza entradas, saídas e contas a pagar, e prepara os números do mês.",en:"Organizes income, expenses and bills, and prepares the month's numbers."},
  p:{pt:["Lançamentos e contas da empresa"],en:["Your business's entries and bills"]},
  f:{pt:["Junta vendas e despesas","Avisa contas perto do vencimento","Fecha os números do mês"],en:["Brings sales and expenses together","Warns about bills coming due","Closes the month's numbers"]},
  e:{pt:["Resumo financeiro da semana","Lista do que pagar"],en:["Weekly finance summary","List of what to pay"]},
  q:{pt:"Toda segunda",en:"Every Monday"},
  a:{pt:["“Quanto entrou esse mês?”"],en:["“How much came in this month?”"]}},
 {id:"orla",n:"Orla",c:"#9A8A70",acc:"clip",
  r:{pt:"Organização",en:"Organization"},
  d:{pt:"Cuida da agenda, das tarefas e da pauta da reunião da semana.",en:"Handles the calendar, tasks and the weekly meeting agenda."},
  p:{pt:["Suas tarefas e compromissos"],en:["Your tasks and appointments"]},
  f:{pt:["Organiza tarefas por prioridade","Monta a pauta da reunião","Lembra do que ficou pendente"],en:["Prioritizes tasks","Builds the meeting agenda","Reminds you what's pending"]},
  e:{pt:["Semana organizada","Pauta pronta para a reunião"],en:["An organized week","A ready meeting agenda"]},
  q:{pt:"Toda segunda",en:"Every Monday"},
  a:{pt:["“Monta a pauta da reunião”"],en:["“Build the meeting agenda”"]}}
];
var BY={};AGENTS.forEach(function(a){BY[a.id]=a;});
/* Ava, a recepcionista de voz: aparece nos planos, fora do time de 8 */
BY.ava={id:"ava",n:"Ava",c:"#5F7A94",acc:"wave"};

function acc(t,c){
  switch(t){
    case"crown":return '<path d="M38 18l6 8 6-10 6 10 6-8-2 12H40z" fill="#E3B85C"/>';
    case"headset":return '<path d="M30 46a20 20 0 0140 0" fill="none" stroke="'+c+'" stroke-width="4"/><rect x="25" y="44" width="8" height="14" rx="4" fill="'+c+'"/><rect x="67" y="44" width="8" height="14" rx="4" fill="'+c+'"/>';
    case"box":return '<rect x="64" y="66" width="20" height="16" rx="2" fill="#C9A56B"/><path d="M64 72h20M74 66v6" stroke="#8C6E3F" stroke-width="2"/>';
    case"camera":return '<rect x="62" y="66" width="22" height="15" rx="3" fill="#3A2E28"/><circle cx="73" cy="73.5" r="4.5" fill="#CDBFB4"/>';
    case"pen":return '<path d="M66 84l14-18 4 3-14 18-5 1z" fill="#3A2E28"/>';
    case"chart":return '<rect x="64" y="70" width="5" height="12" fill="'+c+'"/><rect x="71" y="64" width="5" height="18" fill="'+c+'"/><rect x="78" y="60" width="5" height="22" fill="'+c+'"/>';
    case"coin":return '<circle cx="74" cy="73" r="9" fill="#E3B85C"/><text x="74" y="77" font-size="11" text-anchor="middle" fill="#8C6E3F" font-family="sans-serif" font-weight="700">$</text>';
    case"wave":return '<path d="M66 64q6 9 0 18M72 60q9 13 0 26M78 56q12 17 0 34" fill="none" stroke="'+c+'" stroke-width="3" stroke-linecap="round"/>';
    case"clip":return '<rect x="64" y="62" width="18" height="22" rx="2" fill="#FFFDFA" stroke="#3A2E28" stroke-width="2"/><path d="M68 70h10M68 75h10M68 80h6" stroke="'+c+'" stroke-width="2"/>';
  }return"";
}
function robot(id,size){
  var a=BY[id],c=a.c,s=size||56;
  return '<span class="rb" style="--rbc:'+c+';background:'+c+'22;width:'+s+'px;height:'+s+'px"><svg viewBox="0 0 100 100" width="'+(s*.86)+'" height="'+(s*.86)+'" aria-hidden="true">'+
    '<line x1="50" y1="14" x2="50" y2="24" stroke="'+c+'" stroke-width="3"/><circle cx="50" cy="12" r="4" fill="'+c+'"/>'+
    '<rect x="26" y="24" width="48" height="38" rx="14" fill="#FFFDFA" stroke="'+c+'" stroke-width="3"/>'+
    '<rect x="33" y="33" width="34" height="20" rx="9" fill="#2B211C"/>'+
    '<circle cx="43" cy="43" r="3.4" fill="#F3D9C6"/><circle cx="57" cy="43" r="3.4" fill="#F3D9C6"/>'+
    '<path d="M45 49q5 3 10 0" stroke="#F3D9C6" stroke-width="1.8" fill="none" stroke-linecap="round"/>'+
    '<rect x="32" y="64" width="36" height="24" rx="10" fill="'+c+'"/><circle cx="50" cy="76" r="4" fill="#FFFDFA"/>'+
    acc(a.acc,c)+'</svg></span>';
}

var lang="pt",moeda="usd";
function T(o){return o[lang]||o.pt;}

/* topo: idioma */
/* versão: "eua" (português, dólar), "br" (português, real), "us" (inglês, dólar) */
function setLang(l,m){
  lang=l;moeda=l==="en"?"usd":m;document.documentElement.setAttribute("data-moeda",moeda);
  document.documentElement.setAttribute("data-lang",l);
  document.documentElement.lang=l==="pt"?"pt-BR":"en";
  try{localStorage.setItem("kv_versao",l==="en"?"us":moeda==="brl"?"br":"eua");}catch(e){}
  updateLinks();renderDetail(cur,true);renderMap();renderDuo();restartHero();
}
function updateLinks(){
  document.querySelectorAll(".js-buy").forEach(function(b){var p=CHECKOUT[b.dataset.plan];if(p){b.href=moeda==="brl"?p.pt:p.en+"?locale="+(lang==="pt"?"pt-BR":"en");b.target="_blank";b.rel="noopener";}});
  document.querySelectorAll(".js-wpp").forEach(function(b){b.href="https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(b.dataset[lang]||"");b.target="_blank";b.rel="noopener";});
}

/* linhas de robôs */
function teamRow(el,size){if(!el)return;el.innerHTML=AGENTS.map(function(a){return '<figure>'+robot(a.id,size).replace('class="rb"','class="rb float" style="animation-delay:'+(Math.random()*2).toFixed(2)+'s;'+'"').replace('" style="--rbc','; --rbc')+'<figcaption>'+a.n+'</figcaption></figure>';}).join("");}
function planBots(){document.querySelectorAll("[data-bots]").forEach(function(el){el.innerHTML=el.dataset.bots.split(",").map(function(id){return robot(id,34);}).join("");});}

/* conversa do herói */
var HERO={
  eua:[["eu","Hi! Do you have an opening this Saturday?"],["ela","Hi! Yes, 9am or 1pm. Which one works better for you?"],["eu","9am please"],["ela","Done! Saturday at 9am. I'll remind you the day before."],["voce","Novo horário marcado: sábado, 9h. Cliente nova, conversa em inglês."]],
  br:[["eu","Oi! Tem horário no sábado?"],["ela","Oi! Tenho às 9h e às 13h. Qual fica melhor para você?"],["eu","9h"],["ela","Marcado! Sábado, às 9h. Eu te lembro um dia antes."],["voce","Novo horário marcado: sábado, 9h. Cliente nova."]],
  us:[["eu","Hi! Do you have an opening this Saturday?"],["ela","Hi! Yes, 9am or 1pm. Which one works better for you?"],["eu","9am please"],["ela","Done! Saturday at 9am. I'll remind you the day before."],["voce","New booking: Saturday, 9am. New customer."]]};
var heroT=[];
function restartHero(){
  heroT.forEach(clearTimeout);heroT=[];
  var box=document.getElementById("heroChat");if(!box)return;
  var msgs=HERO[lang==="en"?"us":moeda==="brl"?"br":"eua"];
  box.innerHTML=msgs.map(function(m){return '<div class="bl '+m[0]+'">'+(m[0]==="voce"?'<small>'+(lang==="pt"?"Aviso para você":"Your alert")+'</small>':'')+m[1]+'</div>';}).join("");
  var els=box.querySelectorAll(".bl");
  var red=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
  els.forEach(function(e,i){if(red){e.classList.add("on");}else heroT.push(setTimeout(function(){e.classList.add("on");},400+i*1100));});
}

/* um número, duas assistentes */
function phone(who,sub,msgs){
  return '<div class="ph-top">'+robot(who,36)+'<div><b>'+BY[who].n+'</b><span>'+sub+'</span></div></div><div class="ph-body">'+msgs.map(function(m){return '<div class="bl '+m[0]+'">'+m[1]+'</div>';}).join("")+'</div>';
}
function renderDuo(){
  var a=document.getElementById("duoA"),b=document.getElementById("duoB");if(!a)return;
  if(lang==="pt"){
    a.innerHTML=phone("tessa","você → coordenadora",[["eu","Tem cliente esperando a gente?"],["ela","Sim, 2: uma troca de tamanho e um pedido de atacado. Quer que eu te mande os contatos?"]]);
    b.innerHTML=phone("luisa","cliente → atendente",[["eu","Oi! Tem a legging preta no P?"],["ela","Oi! Tem sim 😊 Quer que eu te mande as fotos e o link para finalizar?"]]);
  }else{
    a.innerHTML=phone("tessa","you → coordinator",[["eu","Is any customer waiting for us?"],["ela","Yes, 2: a size exchange and a wholesale request. Want their contacts?"]]);
    b.innerHTML=phone("luisa","customer → service agent",[["eu","Hi! Do you have the black leggings in S?"],["ela","Hi! Yes we do 😊 Want photos and the link to check out?"]]);
  }
}

/* mapa do time */
function renderMap(){
  var box=document.getElementById("mapa-svg");if(!box)return;
  var W=1100,H=520,cx=550,cy=250,R=205;
  var ring=["olivia","cora","clara","vivi","fina","orla"];
  var out='<svg viewBox="0 0 '+W+' '+H+'" xmlns="http://www.w3.org/2000/svg" font-family="DM Sans,sans-serif">';
  var you=lang==="pt"?"Você e a equipe":"You and your team",cli=lang==="pt"?"Seus clientes":"Your customers";
  var pts=ring.map(function(id,i){return{id:id,x:cx+((i%3)-1)*230,y:i<3?92:418};});
  pts.forEach(function(p){out+='<line x1="'+cx+'" y1="'+cy+'" x2="'+p.x+'" y2="'+p.y+'" stroke="#E6DBD0" stroke-width="2" stroke-dasharray="5 6"/>';});
  out+='<line x1="110" y1="'+cy+'" x2="'+(cx-60)+'" y2="'+cy+'" stroke="#9C6F57" stroke-width="2.5"/>';
  out+='<line x1="'+(W-110)+'" y1="'+cy+'" x2="'+(cx+60)+'" y2="'+cy+'" stroke="#C9A08A" stroke-width="2.5"/>';
  out+='<text x="110" y="'+(cy-14)+'" font-size="15" fill="#6E5D52" font-weight="600">'+you+'</text><text x="110" y="'+(cy+26)+'" font-size="13" fill="#8A7B70">WhatsApp</text>';
  out+='<text x="'+(W-110)+'" y="'+(cy-14)+'" font-size="15" fill="#6E5D52" font-weight="600" text-anchor="end">'+cli+'</text><text x="'+(W-110)+'" y="'+(cy+26)+'" font-size="13" fill="#8A7B70" text-anchor="end">WhatsApp 24h</text>';
  out+='</svg>';
  var html='<div style="position:relative">'+out;
  function node(id,x,y,s,big){var a=BY[id];return '<div style="position:absolute;left:'+(x/W*100)+'%;top:'+(y/H*100)+'%;transform:translate(-50%,-50%);text-align:center;width:'+(big?160:130)+'px">'+robot(id,s)+'<div style="font-family:Cormorant Garamond,serif;font-size:'+(big?26:20)+'px;line-height:1.1;margin-top:4px">'+a.n+'</div><div style="font-size:12px;color:#8A7B70">'+T(a.r)+'</div></div>';}
  html+=node("tessa",cx,cy,92,true);
  html+=node("luisa",cx+250,cy,64);
  pts.forEach(function(p){html+=node(p.id,p.x,p.y,56);});
  html+='</div>';
  box.innerHTML=html;
  if(window.innerWidth<700){box.innerHTML='<div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;padding:8px">'+AGENTS.map(function(a){return '<div style="text-align:center">'+robot(a.id,56)+'<div style="font-family:Cormorant Garamond,serif;font-size:21px">'+a.n+'</div><div style="font-size:12.5px;color:#8A7B70">'+T(a.r)+'</div></div>';}).join("")+'</div>';}
}

/* time: abas e detalhe */
var cur="tessa";
function renderRoster(){
  var r=document.getElementById("roster");if(!r)return;
  r.innerHTML=AGENTS.map(function(a){return '<button class="ag'+(a.id===cur?' on':'')+'" role="tab" aria-selected="'+(a.id===cur)+'" data-ag="'+a.id+'">'+robot(a.id,34)+a.n+'</button>';}).join("");
}
function li(arr){return '<ul>'+arr.map(function(x){return '<li>'+x+'</li>';}).join("")+'</ul>';}
function renderDetail(id,quiet){
  cur=id;renderRoster();
  var a=BY[id],d=document.getElementById("detail");if(!d)return;
  var L=lang==="pt"?{p:"O que precisa de você",f:"O que faz",e:"O que entrega",q:"Quando trabalha",a:"Você pode pedir"}:{p:"What it needs from you",f:"What it does",e:"What it delivers",q:"When it works",a:"You can ask"};
  d.innerHTML='<div class="swap"><div class="d-head">'+robot(id,96)+'<div><p class="tag">'+T(a.r)+'</p><h3>'+a.n+'</h3><p>'+T(a.d)+'</p></div></div>'+
   '<div class="flow"><div class="fc c1"><h4>'+L.p+'</h4>'+li(T(a.p))+'</div><div class="arrow">→</div><div class="fc"><h4>'+L.f+'</h4>'+li(T(a.f))+'</div><div class="arrow">→</div><div class="fc c3"><h4>'+L.e+'</h4>'+li(T(a.e))+'</div></div>'+
   '<div class="d-foot"><div><b>'+L.q+'</b>'+T(a.q)+'</div><div><b>'+L.a+'</b>'+T(a.a).map(function(x){return '<span class="chip">'+x+'</span>';}).join("")+'</div></div></div>';
}

document.addEventListener("click",function(e){
  var b=e.target.closest("[data-ag]");if(b){renderDetail(b.dataset.ag);return;}
});

/* aparecer ao rolar */
function reveal(){
  var els=document.querySelectorAll("section .wrap > *");
  if(!("IntersectionObserver" in window))return;
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target);}});},{rootMargin:"0px 0px -40px 0px"});
  els.forEach(function(el){if(el.closest(".hero"))return;el.classList.add("reveal");io.observe(el);});
}

/* início */
/* sem nada no link: português com dólar. /us = inglês. /br (lang=pt) = português com real */
var q=new URLSearchParams(location.search).get("lang");
document.getElementById("phAv").innerHTML=robot("luisa",36);
teamRow(document.getElementById("heroTeam"),52);
teamRow(document.getElementById("finalTeam"),52);
planBots();
reveal();
var rt;window.addEventListener("resize",function(){clearTimeout(rt);rt=setTimeout(renderMap,200);});
setLang(q==="en"?"en":"pt",q==="pt"?"brl":"usd");
})();
