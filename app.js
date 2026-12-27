/* Kavah Labs — versão do site (idioma e moeda), botões e conversas de exemplo */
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

var NOME={nina:"Nina",sofia:"Sofia",lia:"Lia",davi:"Davi",theo:"Theo",iris:"Íris",maya:"Maya"};
var lang="pt",moeda="usd";
/* versão: "eua" (português, dólar), "br" (português, real), "us" (inglês, dólar) */
function setLang(l,m){
  lang=l;moeda=l==="en"?"usd":m;var d=document.documentElement;d.setAttribute("data-moeda",moeda);
  d.setAttribute("data-lang",l);d.lang=l==="pt"?"pt-BR":"en";
  try{localStorage.setItem("kv_versao",l==="en"?"us":moeda==="brl"?"br":"eua");}catch(e){}
  updateLinks();conversas();
}
function updateLinks(){
  document.querySelectorAll(".js-buy").forEach(function(b){var p=CHECKOUT[b.dataset.plan];if(p){b.href=moeda==="brl"?p.pt:p.en+"?locale="+(lang==="pt"?"pt-BR":"en");b.target="_blank";b.rel="noopener";}});
  document.querySelectorAll(".js-wpp").forEach(function(b){b.href="https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(b.dataset[lang]||"");b.target="_blank";b.rel="noopener";});
}

function rosto(id,s){return '<img class="rs" src="assets/equipe/'+id+'-r.webp" alt="'+NOME[id]+'" title="'+NOME[id]+'" width="'+s+'" height="'+s+'" loading="lazy">';}
document.querySelectorAll("[data-bots]").forEach(function(el){el.innerHTML=el.dataset.bots.split(",").map(function(i){return rosto(i,44);}).join("");});

/* conversas de exemplo: completas, do pedido à confirmação */
var EN=[["eu","Hi! Do you have an opening this Saturday?"],["ela","Hi! Yes, I have 9am or 1pm. Which one works better for you?"],["eu","9am please"],["ela","Great. What's your full name, so I can book it?"],["eu","Emily Carter"],["ela","All set, Emily! Saturday at 9am. I'll remind you the day before."]];
var PT=[["eu","Oi! Tem horário no sábado?"],["ela","Oi! Tenho às 9h e às 13h. Qual fica melhor para você?"],["eu","9h"],["ela","Ótimo. Qual é o seu nome completo, para eu marcar?"],["eu","Camila Rocha"],["ela","Marcado, Camila! Sábado, às 9h. Eu te lembro um dia antes."]];
var SOFIA={eua:EN.concat([["voce","Horário marcado: Emily Carter, sábado, 9h. Cliente nova, conversa em inglês."]]),br:PT.concat([["voce","Horário marcado: Camila Rocha, sábado, 9h. Cliente nova."]]),us:EN.concat([["voce","New booking: Emily Carter, Saturday, 9am. New customer."]])};
var NINA={pt:[["eu","Tem cliente esperando a gente?"],["ela","Sim, 2: a Paula quer trocar o tamanho, e o Marcos pediu preço de atacado."],["eu","Quem está há mais tempo?"],["ela","A Paula, há 40 minutos. Quer que eu deixe uma resposta pronta para você aprovar?"],["eu","Quero"],["ela","“Oi, Paula! Podemos trocar, sim. Qual tamanho você prefere?” Posso enviar?"],["eu","Pode"],["ela","Enviado. Eu te aviso quando ela responder."]],
 en:[["eu","Is any customer waiting for us?"],["ela","Yes, 2: Paula wants a size exchange, and Mark asked for wholesale prices."],["eu","Who's been waiting longer?"],["ela","Paula, 40 minutes. Want me to draft a reply for you to approve?"],["eu","Yes"],["ela","“Hi Paula! We can exchange it, yes. Which size would you like?” Shall I send it?"],["eu","Go ahead"],["ela","Sent. I'll let you know when she replies."]]};
function tela(id,sub,m){return '<div class="ph-top">'+rosto(id,40)+'<div><b>'+NOME[id]+'</b><span>'+sub+'</span></div></div><div class="ph-body">'+m.map(function(x){return '<div class="bl '+x[0]+'">'+(x[0]==="voce"?'<small>'+(lang==="pt"?"Aviso para você":"Your alert")+'</small>':"")+x[1]+'</div>';}).join("")+'</div>';}
function conversas(){
  var pt=lang==="pt";
  document.getElementById("heroChat").innerHTML=tela("sofia",pt?"com o seu cliente":"with your customer",SOFIA[pt?(moeda==="brl"?"br":"eua"):"us"]);
  document.getElementById("duoA").innerHTML=tela("nina",pt?"com você":"with you",NINA[lang]);
}

/* aparecer ao rolar */
function reveal(){
  var els=document.querySelectorAll("section .wrap > *");
  if(!("IntersectionObserver" in window))return;
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target);}});},{rootMargin:"0px 0px -40px 0px"});
  els.forEach(function(el){if(el.closest(".hero")||el.closest(".duo"))return;el.classList.add("reveal");io.observe(el);});
}

/* sem nada no link: português com dólar. /us = inglês. /br (lang=pt) = português com real */
var q=new URLSearchParams(location.search).get("lang");
reveal();
setLang(q==="en"?"en":"pt",q==="pt"?"brl":"usd");
})();
