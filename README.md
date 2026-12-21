# Pinout

**Site:** https://topdarkflames.github.io/pinout/

Guia gratuito para resolver problemas de PC, notebook, Windows, Linux, rede e impressora. São 136 problemas com causas, passos simples, comandos explicados e ilustrações feitas no GIMP.

Site estático, sem dependências para instalar. As fontes vêm do Google Fonts.

## Arquivos

- `index.html`: estrutura da página
- `estilo.css`: visual. A forma que se repete é o pino chanfrado do conector ATX
- `app.js`: busca, escolha do sintoma e páginas dos problemas
- `dados.js`: todos os problemas, fontes e descrições das imagens
- `img/`: ilustrações próprias
- `foto/`: fotos livres, com autores abaixo

## Abrir no computador

Dê dois cliques em `index.html`.

## Adicionar um problema

Em `dados.js`, copie um bloco de `PROBLEMAS`, mude o `id` (ele vira o link `#id`) e os textos. Um comando é escrito como `{ "cmd": "...", "serve": "..." }`.

## Publicar no GitHub Pages

- `git add .` → separa os arquivos alterados
- `git commit -m "Publica o Pinout"` → registra a versão
- `git push` → envia para o GitHub

Depois, no repositório: Settings, Pages, Deploy from a branch, `main`, `/ (root)`.

## Créditos das fotos

As fotos foram redimensionadas e são recortadas na página.

- ATX Power connectors, Dmitry Makeev, CC BY-SA 4.0: https://commons.wikimedia.org/w/index.php?curid=85446203
- Four SDRAM DIMM slots on a computer motherboard, Project Kei, CC BY-SA 4.0: https://commons.wikimedia.org/w/index.php?curid=88867821
- Cpu Under Macro, Igal Marcelo Zimmt, CC BY 3.0: https://commons.wikimedia.org/w/index.php?curid=71320725
- Patch cable with RJ45 connector, www.heimnetzwerke.net, CC BY 4.0: https://commons.wikimedia.org/wiki/File:Patch_cable_with_RJ45_connector.jpg
- Servicing Old Laptop, dejankrsmanovic, CC BY 2.0: https://www.flickr.com/photos/155403590@N07/32140335197
- Computer motherboard close up, rawpixel, CC0: https://www.rawpixel.com/image/6025438/photo-image-public-domain-technology-computer
