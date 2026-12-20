# Design System & Architecture — *The Cartographer’s Scroll*

**Owner:** Sebastian Duică (`pireu2.github.io`)  
**Status:** Production Specification  
**Target Stack:** Astro 7 (Static SSG) + React 19 Islands + Strict TypeScript + Vanilla CSS (OKLCH Tokens)

---

## 1. Creative Direction & Principles

- **Concept:** Modern, sleek 2026 editorial-tech aesthetic (inspired by Herald / Linear / Apple) paired with **surgical medieval accents**: `Pirata One` display typography, regional heraldic shields (**Târgoviște → Cluj-Napoca → Munich**), whisper-quiet monochrome copperplate ghosts, EU4 cursors, and a seamless Flemish celadon sky descent into Pieter Bruegel’s *Landscape with the Fall of Icarus* with real Depth Anything V2 WebGL2 3D parallax.
- **Canvas & Surfaces:** Clean warm alabaster (`#FAFAF8`), crisp white rounded cards (`#FFFFFF`, `18px` radius, subtle ambient shadow), obsidian pill CTAs (`#141715`), and subtle heraldic crimson pills (`#9A2B22`) for awards and route progress.
- **Typography:** `Inter` (UI, body, card titles), `JetBrains Mono` (metrics, dates, coordinates, counts), and `Pirata One` (hero `<h1>`, chapter titles, footer signature ONLY).

---

## 2. Color System (OKLCH Tokens & Sky Descent Math)

All colors are authored in `src/styles/tokens.css`.

### 2.1 Semantic Tokens

```css
:root {
  /* Aged Vellum & Surfaces (Warm neutral family H: 80–84) */
  --bg-vellum: oklch(0.924 0.024 83);          /* #EFE5D2 — outer parchment */
  --surface-folio: oklch(0.956 0.016 84);      /* #F7F1E4 — inset plate surface */
  --surface-raised: oklch(0.972 0.012 84);     /* #FAF6EC — hover / active plate */

  /* Inks */
  --ink-primary: oklch(0.185 0.016 65);        /* #1C1712 — iron-gall ink */
  --ink-body: oklch(0.34 0.020 68);            /* #44392C — body / secondary */
  --ink-muted: oklch(0.49 0.018 72);           /* #6B5E4D — muted meta (4.6:1+ on vellum) */

  /* Translucent Rules */
  --rule-strong: oklch(0.22 0.020 65 / 0.20);
  --rule-soft: oklch(0.22 0.020 65 / 0.10);
  --fill-hover: oklch(0.22 0.020 65 / 0.05);

  /* Medieval Pigments */
  --accent-rubric: oklch(0.43 0.145 26);       /* #992D21 — primary CTA, awards, route ink */
  --accent-rubric-hover: oklch(0.36 0.145 26); /* #7D2118 — hover / pressed */
  --accent-brass: oklch(0.57 0.105 78);        /* #9A7634 — survey ticks & dividers */
  --accent-heraldic-blue: oklch(0.42 0.125 258);

  /* Flemish Celadon Sky Footer (matched directly to footer.jpeg #A5B2A4) */
  --sky-celadon: #A5B2A4;
  --sky-ink: #161D19;                          /* > 7.5:1 contrast on #A5B2A4 */
  --sky-ink-muted: #2B3630;
  --sky-rule: rgba(22, 29, 25, 0.22);
}
```

### 2.2 Seamless Parchment → Flemish Celadon Sky Transition

1. **Single container (`.sky-footer`):** Transition and horizon share one `<footer>` so no background splits.
2. **Exact sky match:** `var(--bg-vellum)` (`#EFE5D2`) → `#E2E1D1` → `#C2C9BD` → `#A5B2A4` (exact sampled top RGB of `footer.jpeg`).
3. **Top-edge landscape mask:** `.horizon-canvas-wrap` uses a soft gradient `mask-image: linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 9%, #000 22%, #000 100%)` so `footer-horizon.webp` melts invisibly into `#A5B2A4`.

---

## 3. Typography & Spacing Rhythm

### 3.1 Self-Hosted Font Stack (`@fontsource/*`)

| Role | Family | Weights | Usage Rules |
| :--- | :--- | :--- | :--- |
| **Blackletter Accent** | *Pirata One* | 400 | Hero `<h1>` (`Sebastian Duică`), Roman-numeral chapter marks (`I. Selected Plates · Munich`), header crest `S`, and opening illuminated drop-cap ONLY. |
| **Display & Plate Titles** | *Cinzel* | 500, 600 | Plate titles, stop titles, footer column heads, uppercase eyebrows. |
| **Body & Tabular Metrics** | *EB Garamond* | 400, 500, 600, 400i | Body copy (`45–75ch`), italic marginalia/coordinates, and `font-variant-numeric: tabular-nums` metrics. |

---

## 4. Production Asset Registry (`public/art/` & `public/cursors/`)

| Slot | Path | Source & Treatment |
| :--- | :--- | :--- |
| **Horizon Panorama** | `public/art/footer-horizon.webp` | `footer.jpeg` cropped `y=700..2240` (`1600×1377`), anchored near bottom (`alignY: 0.92`) so treetops, bay, ship, plowman, and Icarus stay unclipped. |
| **Horizon Depth Map** | `public/art/footer-depth.png` | Generated via **Depth Anything V2 Small** (`depth.py` + `depth_prep.py`) for real WebGL2 3D parallax separation. |
| **Regional Crests** | `public/art/crest-{targoviste,transilvania,bavaria}.webp` | User-supplied `2048×2048` PNGs trimmed and uniformly fitted to `512×512`. |
| **Compass Rose** | `public/art/compass-rose.webp` | Diogo Ribeiro *Carta Universal* (1529), `512×512`, pinned desktop margin dial (`0 → 240°` on scroll). |
| **Hero Map Plate** | `public/art/portolan-map.webp` | 14th-c. Mediterranean Portolan chart (`1200px` max, scan border trimmed) with overlaid SVG route arc. |
| **Paper & Watermarks** | `public/art/vellum-paper.webp`, `engraving-*.webp` | `pergament-vellum-01` at `12%` multiply + Stradanus & Dürer plates placed strictly in wide outer margins (`>= 1240px`, `7.5%` multiply, radial mask). |
| **EU4 Cursors** | `public/cursors/eu4-{default,pointer,text,move}.png` | Decoded `32×32` RGBA PNGs from `docs/design/asset-library/eu4/` (`d0reo / Paradox Interactive`, CC-BY-NC), applied under `@media (pointer: fine)`. |

---

## 5. Information Architecture & Responsive Layout

- **Home (`/` — *The Chronicle*):** Engraved header (`Sebastian Duică` + `48°08′N 11°34′E`), 2-column Hero spread + Portolan plate, `I. Selected Plates · Munich` (5 featured flagships + Atlas link), `II. The Surveyed Route` (scroll-drawn SVG ink spine + 3 crests), `III. Honours & Ledger` (6 awards + 5 certs + Summer 2027 availability), and `SkyFooter` (3-column celadon overlay + full-bleed WebGL2 3D Bruegel horizon).
- **Atlas (`/projects` — *The Atlas*):** Interactive React filter island across *All*, *Quant & Data*, *Applied AI & Agents*, *Full-Stack & GIS*, and *Graphics & Systems* covering 8 Tier-1 Flagships and 5 Tier-2 Supporting builds (13 public repositories).
