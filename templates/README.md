# Templates de postagem (código)

Templates em HTML/CSS para gerar imagens de feed (1080x1350) sem refazer o design a cada post.

## Como usar
1. Edite `posts.json`: cada item escolhe um template (`balao`, `passo` ou `detalhes`), o nome do arquivo de saída e os textos. A `imagem` aponta para uma foto desta pasta (ex.: `../7891356070891-1.jpg`).
2. Gere as imagens (precisa de Node e Playwright com Chromium):
   `node render.js posts.json`
3. As imagens saem em `templates/out/`. Exemplos na pasta `exemplos/`.

## Templates
- `balao`: fundo azul, balão amarelo com destaque grande (ex.: "2 EM 1").
- `passo`: topo amarelo com número e passo a passo, foto no meio, barra de progresso azul.
- `detalhes`: topo azul com título, especificações em azul e amarelo, foto à direita.

Paleta: branco `#FFFFFF`, azul `#0B4FD6`, amarelo `#FFD500`. Para trocar cores, mude as variáveis `:root` em cada HTML.

Pendências: o logo "CC" é um marcador provisório; trocar pelo logo oficial quando estiver disponível.
