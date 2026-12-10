# Kavah Labs — site

Site da Kavah Labs (kavahlabs.com), em inglês (principal) e português.

## Arquivos

- `index.html` — a página inteira. Cada texto aparece duas vezes: `<span lang="en">` e `<span lang="pt">`. Para mudar um texto, mude nos dois.
- `styles.css` — cores, fontes e layout (preto, prata e dourado).
- `app.js` — idioma e botões de WhatsApp. Não há botão de idioma visível: a versão é escolhida pelo link. kavahlabs.com/br abre em português com preços em reais; kavahlabs.com/us abre em inglês com preços em dólar. Sem link específico, segue o idioma do navegador. O número fica na linha `WHATSAPP`.
- `assets/` — logo, ícones e imagem de compartilhamento.

## Publicação

O site é publicado pela Vercel. Cada alteração enviada para a branch `main` vai para o ar sozinha, em cerca de 1 minuto.
