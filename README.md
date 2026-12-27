# Kavah Labs — site

Site da Kavah Labs (kavahlabs.com), em português (principal) e inglês.

## Arquivos

- `index.html` — a página inteira. Cada texto aparece duas vezes: `<span lang="en">` e `<span lang="pt">`. Para mudar um texto, mude nos dois.
- `styles.css` — cores, fontes e layout (a mesma cara do Planner: Inter, letra de mão Gochi Hand, creme, lilás, magenta e berinjela). As fontes ficam em `assets/fontes`.
- `app.js` — versão do site, botões de WhatsApp e de compra, e conversas de exemplo. Não há seletor visível: a versão é escolhida pelo link. O número fica na linha `WHATSAPP`.
  - kavahlabs.com ou /eua: português com preços em **dólar** (versão principal)
  - kavahlabs.com/br: português com preços em **reais**
  - kavahlabs.com/us: inglês com preços em **dólar**
  - Nos textos em português, o preço aparece duas vezes: `data-m="usd"` e `data-m="brl"`. Para mudar um preço, mude nos dois e no texto em inglês.
- `assets/equipe/` — os 7 agentes (corpo inteiro e `-r` para o rosto).
- `assets/` — logo, ícones e imagem de compartilhamento.

## Publicação

O site é publicado pela Vercel. Cada alteração enviada para a branch `main` vai para o ar sozinha, em cerca de 1 minuto.
