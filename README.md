# Iswarya S. — Personal Portfolio

A quiet, high-craft personal portfolio built with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4, and Lenis. All copy, dates, skills, projects, and credentials are sourced strictly from [Iswaryasenthil.pdf](./public/Iswaryasenthil.pdf).

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

For a production build:

```bash
npm run build
npm run start
```

## Sections

| # | Section | Component | Description |
|---|---------|-----------|-------------|
| — | Navigation | `src/components/Navigation.tsx` | Top scroll-progress bar, rotating monogram mark, frosted glass pill nav with sliding indicator, and clip-path mobile overlay. |
| — | Hero | `src/components/hero/Hero.tsx` | Seamless looping talking-introduction video (`mix-blend-mode: multiply`), outlined ghost typography, sound toggle, and IntersectionObserver pause/resume. |
| 01 | About | `src/components/sections/About.tsx` | Three-column layout featuring verbatim résumé summary, damped pendulum hanging lanyard ID card (hover/tap/Enter/Space 3D flip), and quick facts. |
| 02 | Skills | `src/components/sections/Skills.tsx` | Interactive 8-column periodic table of 21 résumé skills with category filter chips, diagonal wave reveal, and sticky TechLogo inspector. |
| 03 | Work | `src/components/sections/Work.tsx` | Expanding horizontal accordion gallery (vertical on mobile) showcasing *EduBloom* (with GitHub link) and *YouTube Transcript Summarizer* alongside grayscale illustrative mini-UIs. |
| 04 | Certifications | `src/components/sections/Certifications.tsx` | White hairline-bordered band with sticky heading and ink-flood hover rows for all 3 résumé certifications. |
| 05 | Experience | `src/components/sections/Experience.tsx` | Chronological education & internship timeline with a scroll-progress vertical spine ending in a dashed "Next — Your team?" card. |
| 06 | Contact | `src/components/sections/Contact.tsx` | Letter-hopping headline, email with clipboard copy chip (`aria-live`), phone, GitHub, LinkedIn, spinning "say hello" badge, and footer. |

*(The Achievements section is omitted because no verified competitive coding metrics or awards appear in the résumé.)*

## Rebuilding Hero Video & Portrait Assets

The hero video assets (`public/hero/hero.mp4`, `public/hero/hero.webm`), ID portrait (`public/portrait-bust.webp`), and Open Graph image (`public/og.jpg`) are generated from the source talking-introduction clip via `scripts/build-hero-assets.py` using `ffmpeg` (via `imageio-ffmpeg` or system `ffmpeg`), `numpy`, and `Pillow`:

```bash
python scripts/build-hero-assets.py path/to/intro.mp4
```

What the pipeline does:
1. Auto-detects the centered subject bounding box and crops to a 4:5 portrait frame (`768×960`).
2. Applies `colorlevels=rimax=0.98:gimax=0.98:bimax=0.98` so the studio backdrop blends cleanly into `#f4f2ee` via `mix-blend-mode: multiply`.
3. Cross-fades the end of the clip into the start (`xfade` on video + sample-accurate cosine cross-fade in `numpy` on stereo 48 kHz PCM audio) for a seamless loop without shifting lip sync.
4. Encodes `hero.webm` (VP9 CRF 36 + Opus 80 kbps) and `hero.mp4` (H.264 CRF 24 + AAC 96 kbps + `+faststart`).
5. Extracts a head-to-shirt still (`public/portrait-bust.webp`, `480×600`) and generates `public/og.jpg` (`1200×630`).

## Brand Logos, Fonts & Licences

- **Fonts** (self-hosted in `src/fonts/`):
  - `Inter Tight` (variable) — SIL Open Font License 1.1
  - `Instrument Serif` (regular & italic) — SIL Open Font License 1.1
  - `JetBrains Mono` (variable) — SIL Open Font License 1.1
- **Brand SVGs** (`public/logos/`):
  - Python, JavaScript, HTML5, CSS3, Bootstrap, React, Flask, Django, MongoDB, GitHub, and Netlify SVGs from [Devicon](https://github.com/devicons/devicon) — MIT License (`public/logos/LICENSE-devicon.txt`).
  - Render and Google Gemini SVGs from [Simple Icons](https://github.com/simple-icons/simple-icons) — CC0 1.0 Universal (`public/logos/LICENSE-simple-icons.md`).
  - Concept & library line icons (`REST API Development`, `SQL`, `PyMuPDF`, `MS Excel`, `Generative AI`, `NLP`, `NLTK`, `CountVectorizer`) are custom monochrome inline SVGs in `src/components/ui/TechLogo.tsx`.
