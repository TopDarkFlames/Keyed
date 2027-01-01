<a href="https://topdarkflames.github.io/Keyed/"><img src="docs/capa.webp" alt="Keyed. Fix your PC by symptom. A PC drawn in ASCII characters, in front of a red sun, acts out each fault: dead, beeping, no signal, blue screen, slow." width="100%"></a>

# Keyed

A *keyed* connector only fits one way. So do the joints of 木組み (*kigumi*), Japanese joinery made without nails. Same idea here: each symptom leads to the right tests, in the right order. The site is free, needs no account and is written in Brazilian Portuguese.

**[Open Keyed](https://topdarkflames.github.io/Keyed/)**

<p>
<a href="https://topdarkflames.github.io/Keyed/#area-hw"><img src="docs/area-hw.webp" alt="PC parts" width="32.6%"></a>
<a href="https://topdarkflames.github.io/Keyed/#area-nb"><img src="docs/area-nb.webp" alt="Laptop" width="32.6%"></a>
<a href="https://topdarkflames.github.io/Keyed/#area-win"><img src="docs/area-win.webp" alt="Windows" width="32.6%"></a>
<a href="https://topdarkflames.github.io/Keyed/#area-lin"><img src="docs/area-lin.webp" alt="Linux" width="32.6%"></a>
<a href="https://topdarkflames.github.io/Keyed/#area-rede"><img src="docs/area-rede.webp" alt="Network" width="32.6%"></a>
<a href="https://topdarkflames.github.io/Keyed/#area-imp"><img src="docs/area-imp.webp" alt="Printer" width="32.6%"></a>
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

Open the drawer that matches your case and the PC acts out the fault. Or search by symptom or error code.

<img src="docs/sintomas.webp" alt="A cabinet with eight drawers, each one a symptom. The blue screen drawer is open, the ASCII PC shows a blue screen and the first test sits below." width="100%">

## One test at a time

Every problem has its common causes, steps you can tick off, animated drawings of the action, and many say what to try if nothing works. Every command says what it does and has a copy button.

<img src="docs/passos.webp" alt="The page for an overheating processor, with two steps marked [x], a text progress bar, and the ASCII drawings beside them." width="100%">

## Every picture is made of characters

There are no image files on the site. `ascii.js` is a small engine that fills a grid of characters on a canvas: latin letters, symbols, kana and kanji, one cell wide or two. It redraws only the cells that changed, 12 times per second, and only for drawings on screen. The bamboo forest is written with 竹, the kanji for bamboo.

Visitors who ask for reduced motion get still frames, and the page follows the system's dark theme.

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
| `estilo.css`, `fontes.css` | Layout, frames made of `+ - \|`, colours and fonts |
| `ascii.js` | The ASCII engine and the animation loop |
| `cenas.js` | The PC that acts out each fault, the workshop and the logo |
| `areas.js` | Six landscapes, one per area |
| `desenhos.js`, `telas.js` | 39 repair drawings: parts and screens |
| `app.js` | Search, symptom picker and problem pages |
| `entrada.js` | Intro animation |
| `dados.js` | The 136 problems, sources and image descriptions |
| `fontes/` | Fonts cut down to the characters in use |
| `docs/` | Images for this README |

## Add a problem

Copy a block from `PROBLEMAS` in `dados.js`. The `id` becomes the page link.

```js
{
  "area": "hw",                       // hw, nb, win, lin, rede or imp
  "id": "nao-liga",
  "titulo": "PC não liga e não dá nenhum sinal",   // title
  "img": ["forca"],                   // drawing name in desenhos.js or telas.js
  "fonte": "intelnb",                 // key in FONTES, or "" if there is no source
  "sintoma": "Aperta o botão e nada acontece",     // symptom
  "causas": ["Tomada", "Cabo"],       // causes
  "passos": [                         // steps
    "Teste a tomada com outro aparelho.",
    { "cmd": "sfc /scannow", "serve": "repara arquivos do Windows" }
  ]
}
```

A new kanji or kana must also be added to the files in `fontes/`, which hold only the ones already used.

## License

- **Code, text and ASCII art:** [MIT](LICENSE).
- **Fonts in `fontes/`:** M PLUS 1 Code, Shippori Mincho and Yuji Syuku, under the [SIL Open Font License](fontes/OFL.txt).

Windows, Linux, NVIDIA and other names belong to their owners. This project is not affiliated with or endorsed by them.

Made by [TopDarkFlames](https://topdarkflames.github.io/).
