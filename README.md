<a href="https://topdarkflames.github.io/Keyed/"><img src="docs/capa.webp" alt="Keyed. Fix your PC by symptom. A pixel art PC on a workbench acts out each fault: dead, beeping, no signal, blue screen, slow." width="100%"></a>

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

Open the workbench drawer that matches your case and the PC acts out the fault. Or search by symptom or error code.

<img src="docs/sintomas.webp" alt="A workbench with eight drawers, each one a symptom. The blue screen drawer is open, the PC shows a blue screen and the first test sits below." width="100%">

## One test at a time

Every problem has its common causes, steps you can tick off, animated drawings of the action, and many say what to try if nothing works. Every command says what it does and has a copy button.

<img src="docs/passos.webp" alt="The page for an overheating processor, with two steps ticked, a battery filling up as steps are done, and the drawings beside them." width="100%">

## All pixel art, all code

There are no image files on the site. `arte.js` draws the workbench, six worlds (one per area) and 39 repair drawings on small canvases scaled up without smoothing, at 12 frames per second and only while they are on screen. Visitors who ask for reduced motion get still frames.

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
| `estilo.css` | Styles: 4 px frames with notched corners, no curves or gradients |
| `arte.js` | Every drawing and scene, and the animation loop |
| `app.js` | Search, symptom picker and problem pages |
| `entrada.js` | Pixel art intro |
| `dados.js` | The 136 problems, sources and image descriptions |
| `fontes/` | Pixel fonts, hosted with the site |
| `docs/` | Images for this README |

## Add a problem

Copy a block from `PROBLEMAS` in `dados.js`. The `id` becomes the page link.

```js
{
  "area": "hw",                       // hw, nb, win, lin, rede or imp
  "id": "nao-liga",
  "titulo": "PC não liga e não dá nenhum sinal",   // title
  "img": ["forca"],                   // drawing name in DESENHOS, arte.js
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

- **Code, text and pixel art:** [MIT](LICENSE).
- **Fonts in `fontes/`:** Jersey, VT323 and Tiny5, under the [SIL Open Font License](fontes/OFL.txt).

Windows, Linux, NVIDIA and other names belong to their owners. This project is not affiliated with or endorsed by them.

Made by [TopDarkFlames](https://topdarkflames.github.io/).
