<a href="https://topdarkflames.github.io/pinout/"><img src="docs/capa.webp" alt="Pinout. Conserte seu PC pelo sintoma: 136 problemas de computador, notebook, Windows, Linux, rede e impressora, em passos curtos e desenhados." width="100%"></a>

# Pinout

Pinout é o mapa que mostra o que cada pino de um conector faz. Este site é um mapa de defeitos: você diz o que o PC está fazendo de errado e chega aos testes certos, na ordem certa. É gratuito, em português e não pede cadastro.

**[Abrir o Pinout](https://topdarkflames.github.io/pinout/)**

<p>
<a href="https://topdarkflames.github.io/pinout/#area-hw"><img src="docs/pino-hw.png" alt="PC e peças" width="15.6%"></a>
<a href="https://topdarkflames.github.io/pinout/#area-nb"><img src="docs/pino-nb.png" alt="Notebook" width="15.6%"></a>
<a href="https://topdarkflames.github.io/pinout/#area-win"><img src="docs/pino-win.png" alt="Windows" width="15.6%"></a>
<a href="https://topdarkflames.github.io/pinout/#area-lin"><img src="docs/pino-lin.png" alt="Linux" width="15.6%"></a>
<a href="https://topdarkflames.github.io/pinout/#area-rede"><img src="docs/pino-rede.png" alt="Rede" width="15.6%"></a>
<a href="https://topdarkflames.github.io/pinout/#area-imp"><img src="docs/pino-imp.png" alt="Impressora" width="15.6%"></a>
</p>

| Área | Problemas | Exemplos |
| :-- | --: | :-- |
| PC e peças | 33 | Não liga, liga sem imagem, superaquece, SSD que não aparece |
| Notebook | 18 | Bateria que não carrega ou inchou, tela preta, caiu líquido |
| Windows | 35 | Tela azul, lentidão, atualização que falha, erro de BCD |
| Linux | 22 | GRUB sumiu, pacman e apt travados, tela preta com NVIDIA |
| Rede | 14 | Wi-Fi que cai, DNS, cabo limitado a 100 Mbps |
| Impressora | 14 | Fila presa, offline, papel atolado, listras |

## Comece pelo que você vê

Escolha o pino que parece com o seu caso ou busque pelo sintoma e pelo código do erro.

<img src="docs/sintomas.webp" alt="Conector com oito pinos, cada um com um sintoma. O pino Mostra tela azul está aceso e, ao lado, aparece o primeiro teste." width="100%">

## Um teste por vez

Cada problema traz as causas, os passos para marcar, um desenho da ação e o que fazer se nada resolver. Todo comando diz para que serve e tem botão de copiar.

<img src="docs/passos.webp" alt="Página do problema Processador esquentando demais, com dois passos marcados em amarelo e os desenhos ao lado." width="100%">

## De onde vêm as soluções

106 dos 136 problemas têm link para uma página da Microsoft, de um fabricante ou da documentação do sistema sobre o assunto. Os outros 30 são prática geral de manutenção, e a própria página avisa. Achou um erro? [Abra uma issue](https://github.com/TopDarkFlames/pinout/issues).

## Rodar no seu computador

HTML, CSS e JavaScript puros, sem dependências nem etapa de build.

- `git clone https://github.com/TopDarkFlames/pinout.git` → baixa o projeto
- `cd pinout` → entra na pasta
- Abra o `index.html` no navegador

| Arquivo | O que tem |
| :-- | :-- |
| `index.html` | Estrutura da página |
| `estilo.css` | Visual, baseado no pino chanfrado do conector ATX |
| `app.js` | Busca, escolha do sintoma e páginas dos problemas |
| `dados.js` | Os 136 problemas, as fontes e as descrições das imagens |
| `img/` | 39 ilustrações desenhadas no GIMP |
| `foto/` | Fotos livres, com crédito abaixo |
| `docs/` | Imagens deste README |

## Adicionar um problema

Copie um bloco de `PROBLEMAS`, em `dados.js`. O `id` vira o link da página.

```js
{
  "area": "hw",                       // hw, nb, win, lin, rede ou imp
  "id": "nao-liga",
  "titulo": "PC não liga e não dá nenhum sinal",
  "img": ["forca"],                   // nome do arquivo em img/
  "fonte": "intelnb",                 // chave de FONTES, ou "" se não houver
  "sintoma": "Aperta o botão e nada acontece",
  "causas": ["Tomada", "Cabo"],
  "passos": [
    "Teste a tomada com outro aparelho.",
    { "cmd": "sfc /scannow", "serve": "repara arquivos do Windows" }
  ]
}
```

## Créditos das fotos

As fotos foram redimensionadas e recortadas. A capa e a imagem social usam a foto do conector e seguem a mesma licença dela, CC BY-SA 4.0.

- [ATX Power connectors](https://commons.wikimedia.org/w/index.php?curid=85446203), Dmitry Makeev, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- [Four SDRAM DIMM slots](https://commons.wikimedia.org/w/index.php?curid=88867821), Project Kei, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- [Cpu Under Macro](https://commons.wikimedia.org/w/index.php?curid=71320725), Igal Marcelo Zimmt, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)
- [Patch cable with RJ45 connector](https://commons.wikimedia.org/wiki/File:Patch_cable_with_RJ45_connector.jpg), www.heimnetzwerke.net, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- [Servicing Old Laptop](https://www.flickr.com/photos/155403590@N07/32140335197), dejankrsmanovic, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Computer motherboard close up](https://www.rawpixel.com/image/6025438/photo-image-public-domain-technology-computer), rawpixel, CC0

Feito por [TopDarkFlames](https://topdarkflames.github.io/).
