<a href="https://topdarkflames.github.io/Keyed/"><img src="docs/capa.webp" alt="Keyed. Fix your PC by symptom: 136 PC, laptop, Windows, Linux, network and printer problems, in short illustrated steps." width="100%"></a>

# Keyed

A *keyed* connector only fits one way. Same idea here: each symptom leads to the right tests, in the right order. The site is free, needs no account and is written in Brazilian Portuguese.

**[Open Keyed](https://topdarkflames.github.io/Keyed/)**

<p>
<a href="https://topdarkflames.github.io/Keyed/#area-hw"><img src="docs/pino-hw.png" alt="PC parts" width="15.6%"></a>
<a href="https://topdarkflames.github.io/Keyed/#area-nb"><img src="docs/pino-nb.png" alt="Laptop" width="15.6%"></a>
<a href="https://topdarkflames.github.io/Keyed/#area-win"><img src="docs/pino-win.png" alt="Windows" width="15.6%"></a>
<a href="https://topdarkflames.github.io/Keyed/#area-lin"><img src="docs/pino-lin.png" alt="Linux" width="15.6%"></a>
<a href="https://topdarkflames.github.io/Keyed/#area-rede"><img src="docs/pino-rede.png" alt="Network" width="15.6%"></a>
<a href="https://topdarkflames.github.io/Keyed/#area-imp"><img src="docs/pino-imp.png" alt="Printer" width="15.6%"></a>
</p>

| Area | Problems | Examples |
| :-- | --: | :-- |
| PC parts | 33 | Won't turn on, no display, overheating, SSD not detected |
| Laptop | 18 | Battery not charging or swollen, black screen, liquid spill |
| Windows | 35 | Blue screen, slow PC, failed updates, BCD errors |
| Linux | 22 | Missing GRUB, locked pacman or apt, NVIDIA black screen |
| Network | 14 | Wi-Fi drops, DNS, cable capped at 100 Mbps |
| Printer | 14 | Stuck queue, offline printer, paper jam, streaks |

## Start with what you see

Pick the pin that matches your case, or search by symptom or error code.

<img src="docs/sintomas.webp" alt="A connector with eight pins, each one a symptom. The blue screen pin is lit and the first test shows next to it." width="100%">

## One test at a time

Every problem has its common causes, steps you can tick off, a drawing of the action, and many say what to try if nothing works. Every command says what it does and has a copy button.

<img src="docs/passos.webp" alt="The page for an overheating processor, with two steps ticked in yellow and the drawings beside them." width="100%">

## Where the fixes come from

106 of the 136 problems link to a page on the subject from Microsoft, a manufacturer or the system's own documentation. The other 30 are general repair practice, and their pages say so. Found a mistake? [Open an issue](https://github.com/TopDarkFlames/Keyed/issues).

## Run it locally

Plain HTML, CSS and JavaScript, with no dependencies and no build step.

- `git clone https://github.com/TopDarkFlames/Keyed.git` → downloads the project
- `cd Keyed` → enters the folder
- Open `index.html` in your browser

| File | What it holds |
| :-- | :-- |
| `index.html` | Page structure |
| `estilo.css` | Styles, built on the chamfered pin of an ATX connector |
| `app.js` | Search, symptom picker and problem pages |
| `entrada.js` | Pixel art intro, drawn in code on a small canvas |
| `dados.js` | The 136 problems, sources and image descriptions |
| `img/` | 39 illustrations drawn in GIMP |
| `foto/` | Openly licensed photos, credited below |
| `docs/` | Images for this README |

## Add a problem

Copy a block from `PROBLEMAS` in `dados.js`. The `id` becomes the page link.

```js
{
  "area": "hw",                       // hw, nb, win, lin, rede or imp
  "id": "nao-liga",
  "titulo": "PC não liga e não dá nenhum sinal",   // title
  "img": ["forca"],                   // file name in img/
  "fonte": "intelnb",                 // key in FONTES, or "" if there is no source
  "sintoma": "Aperta o botão e nada acontece",     // symptom
  "causas": ["Tomada", "Cabo"],       // causes
  "passos": [                         // steps
    "Teste a tomada com outro aparelho.",
    { "cmd": "sfc /scannow", "serve": "repara arquivos do Windows" }
  ]
}
```

## License

- **Code, text and illustrations:** [MIT](LICENSE).
- **Photos in `foto/`:** not covered by MIT. Each one keeps its own license, listed below.
- **`docs/capa.webp` and `docs/social.jpg`:** [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), because they include the connector photo.

Windows, Linux, NVIDIA and other names belong to their owners. This project is not affiliated with or endorsed by them.

## Photo credits

Photos were resized and cropped.

- [ATX Power connectors](https://commons.wikimedia.org/w/index.php?curid=85446203), Dmitry Makeev, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- [Four SDRAM DIMM slots](https://commons.wikimedia.org/w/index.php?curid=88867821), Project Kei, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- [Cpu Under Macro](https://commons.wikimedia.org/w/index.php?curid=71320725), Igal Marcelo Zimmt, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)
- [Patch cable with RJ45 connector](https://commons.wikimedia.org/wiki/File:Patch_cable_with_RJ45_connector.jpg), www.heimnetzwerke.net, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- [Servicing Old Laptop](https://www.flickr.com/photos/155403590@N07/32140335197), dejankrsmanovic, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Computer motherboard close up](https://www.rawpixel.com/image/6025438/photo-image-public-domain-technology-computer), rawpixel, CC0

Made by [TopDarkFlames](https://topdarkflames.github.io/).
