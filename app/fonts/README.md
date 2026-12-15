# Inter Tight font provenance

- Source: [Google Fonts Inter Tight](https://github.com/google/fonts/tree/main/ofl/intertight), file `InterTight[wght].ttf` (variable weight 100–900).
- Local file: `inter-tight-variable.woff2`, served from our own origin by `next/font/local` (`lib/fonts.js`); no browser request to Google Fonts and no network access at build time.
- Weights: the `wght` axis is limited to 300–600, the weights the design uses; the default instance stays at 400.
- Characters: the `latin` and `cyrillic` subsets as Google Fonts defines them in the `unicode-range` of its stylesheet for this family (`https://fonts.googleapis.com/css2?family=Inter+Tight`), plus U+20B4 (the hryvnia sign, which Google places in `cyrillic-ext`):
  - `latin`: U+0000–00FF, U+0131, U+0152–0153, U+02BB–02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000–206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
  - `cyrillic`: U+0301, U+0400–045F, U+0490–0491, U+04B0–04B1, U+2116.

  Every OpenType layout feature of the source is kept, including `tnum`. A character outside this set falls back to the next font in the stack.

- Tools: FontTools 4.66.1 (`varLib.instancer` for the weight range, `subset` for the characters and the WOFF2 flavour) with Brotli 1.2.0. 711 glyphs after subsetting.
- Source TTF SHA-256: `b81b73dcb64df3c230cabade7df6c5773bf863233f24c9ee51087519f1f88b6f`.
- Local WOFF2 SHA-256: `87b4bfaf8aca5e4a9ec89acb9fed25571025fe6303d222b25d7a5ed728799ebd`.
- License: SIL Open Font License 1.1, with the copyright notice and full terms in [`OFL.txt`](./OFL.txt), copied unchanged from the source folder.

Keep the font file and the license committed together. A new character or weight is added by repeating the subsetting from the source TTF and updating this file.
