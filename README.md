<a href="https://topdarkflames.github.io/Keyed/"><img src="docs/capa.webp" alt="Keyed. Fix your PC by symptom. A 3D PC made of letters that follows your cursor and pulls out one part per click." width="100%"></a>

# Keyed

A *keyed* connector only fits one way. So do the joints of 木組み (*kigumi*), Japanese joinery made without nails. Same idea here: each symptom leads to the right tests, in the right order. The site is free, needs no account and comes in English, Brazilian Portuguese and Japanese.

**[Open Keyed](https://topdarkflames.github.io/Keyed/?lang=en)** ([Português](https://topdarkflames.github.io/Keyed/?lang=pt), [日本語](https://topdarkflames.github.io/Keyed/?lang=ja))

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

<img src="docs/sintomas.webp" alt="A cabinet with eight drawers, each one a symptom. The blue screen drawer is open, a CRT monitor made of letters shows a blue screen and the first test sits below." width="100%">

## One test at a time

Every problem has its common causes, steps you can tick off, animated drawings of the action, and many say what to try if nothing works. Every command says what it does and has a copy button.

<img src="docs/passos.webp" alt="The page for an overheating processor, with two steps marked [x], a text progress bar, a photo made of letters on top and the ASCII drawings beside them." width="100%">

## Real photos, turned into letters live

`fotos.js` takes an openly licensed photo and redraws it as characters in a WebGL shader. It measures how much ink each letter has in the site's own font, then gives every cell the letter that matches the light there. Because it runs live, the water ripples, the bamboo sways, the cat breathes and the light follows your cursor. The bamboo forest is written in kanji: 木, 林, 森, 竹.

The PC on the first screen has no photo behind it. `cenas/pc.js` casts a ray for every character against boxes and cylinders, so the case turns in 3D to follow your cursor and comes apart when you get close. Each click pulls out a part in red and links to its most common problem. Four quick clicks crash the picture for a moment.

The photos react in their own way too. Current runs along the motherboard toward your cursor, bamboo moves aside, the lighthouse points its beam at you and sends out a Wi-Fi signal, and Mount Fuji prints itself again one ink at a time.

The monitor is a photo too. What shows on its screen is painted into the photo first, so the fault becomes letters along with everything else.

The 39 repair drawings are plain ASCII, made by hand in code, because a diagram shows the action better than a photo. Visitors who ask for reduced motion get still frames. Without WebGL, the same math runs on the processor, a little slower.

## Three languages

The first visit follows your browser's language, and the switch at the top changes it without losing the steps you ticked. The screens inside the ASCII drawings are translated too. Portuguese is the original text; `idiomas/en.js` and `idiomas/ja.js` hold the rest. Anything missing there falls back to Portuguese. Corrections from native speakers are welcome.

## Where the fixes come from

106 of the 136 problems link to a page on the subject from Microsoft, a manufacturer or the system's own documentation. The other 30 are general repair practice, and their pages say so. Found a mistake? [Open an issue](https://github.com/TopDarkFlames/Keyed/issues).

## Run it locally

Plain HTML, CSS and JavaScript, with no dependencies and no build step.

- `git clone https://github.com/TopDarkFlames/Keyed.git` → downloads the project
- `cd Keyed` → enters the folder
- `python3 -m http.server` → starts a local server, needed because browsers block the photo effect on files opened straight from disk
- Open `http://localhost:8000`

| File | What it holds |
| :-- | :-- |
| `index.html` | Page structure |
| `estilo.css`, `fontes.css` | Layout, frames made of `+ - \|`, colours and fonts |
| `fotos.js` | Turns photos into letters: shader, scenes and the monitor |
| `idioma.js`, `idiomas/` | Language switch and the English and Japanese texts |
| `cenas/` | The 3D PC and how each photo reacts to the cursor and clicks |
| `testes/` | Browser tests: `python3 testes/teste_site.py` (needs Playwright and Chrome) |
| `ascii.js` | Small grid engine for the repair drawings |
| `desenhos.js`, `telas.js` | 39 repair drawings: parts and screens |
| `app.js` | Search, symptom picker and problem pages |
| `entrada.js` | Intro animation |
| `dados.js` | The 136 problems, sources and image descriptions |
| `fontes/` | Fonts cut down to the characters in use |
| `fotos/` | The photos, with [credits](fotos/CREDITS.md) |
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

- **Code, text and repair drawings:** [MIT](LICENSE).
- **Photos in `fotos/`, and the images in `docs/` made from them:** CC0, public domain, CC BY and CC BY-SA. Authors and links are in [fotos/CREDITS.md](fotos/CREDITS.md).
- **Fonts in `fontes/`:** M PLUS 1 Code, Shippori Mincho and Yuji Syuku, under the [SIL Open Font License](fontes/OFL.txt).

Windows, Linux, NVIDIA and other names belong to their owners. This project is not affiliated with or endorsed by them.

Made by [TopDarkFlames](https://topdarkflames.github.io/).
