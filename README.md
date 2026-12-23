# Kavah Labs — site

Site da Kavah Labs (kavahlabs.com), em português (principal) e inglês.

## Arquivos

- `index.html` — a página inteira. Cada texto aparece duas vezes: `<span lang="en">` e `<span lang="pt">`. Para mudar um texto, mude nos dois.
- `styles.css` — cores, fontes e layout (preto, prata e dourado).
- `app.js` — versão do site e botões de WhatsApp. Não há seletor visível: a versão é escolhida pelo link. O número fica na linha `WHATSAPP`.
  - kavahlabs.com ou /eua: português com preços em **dólar** (versão principal)
  - kavahlabs.com/br: português com preços em **reais**
  - kavahlabs.com/us: inglês com preços em **dólar**
  - Nos textos em português, o preço aparece duas vezes: `data-m="usd"` e `data-m="brl"`. Para mudar um preço, mude nos dois e no texto em inglês.
- `assets/` — logo, ícones e imagem de compartilhamento.

## Publicação

O site é publicado pela Vercel. Cada alteração enviada para a branch `main` vai para o ar sozinha, em cerca de 1 minuto.
