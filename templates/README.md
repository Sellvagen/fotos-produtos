# Templates de postagem (código)

Templates em HTML/CSS para gerar imagens de feed (1080x1350) sem refazer o design a cada post.

## Como usar
1. Edite `posts.json`: cada item escolhe um template (`balao`, `passo` ou `detalhes`), o nome do arquivo de saída e os textos. Para a foto, use um caminho relativo a esta pasta (ex.: `../7891356070891-1.jpg`).
2. Gere as imagens (precisa de Node e Playwright com Chromium):
   `node render.js posts.json`
3. As imagens saem em `templates/out/`. Exemplos na pasta `exemplos/`.

Campos opcionais: o balão mostra o selo de preço só se o campo `preco` existir.

## Templates
- `balao`: fundo azul, faixa amarela, destaque grande, foto em cartão branco.
- `passo`: topo amarelo com número e passo a passo, foto no meio, rodapé azul.
- `detalhes`: topo azul com título, especificações em azul, foto com moldura amarela.

Estilo: fonte Inter Black (embutida em `fonts/`), paleta branco `#FFFFFF`, azul `#0B4FD6`, amarelo `#FFD500`, rodapé com telefone e logo. Cores ficam em `base.css`.

Pendência: o logo "C" duplo é uma aproximação. Trocar pelo arquivo oficial no SVG de cada template.
