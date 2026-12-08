# mahmoudbedier.com

Personal portfolio of Mahmoud Bedier — Media Buyer × AI Builder.
A one-page, scroll-driven site: a single red-and-black film plays behind the page as you scroll, with the hero portrait, results, case files, AI agents and AI motion work on top.

Built with [Astro](https://astro.build) (static output), GSAP ScrollTrigger and Lenis. No backend, no tracking, no cookies.

## Run it

Needs Node 22.23.4 or newer.

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

`npm run build` writes the finished site to `dist/`.

## Edit the content

Everything you read on the page lives in one file: **`src/data/site.ts`**.

| What | Where in `site.ts` |
| --- | --- |
| Name, role, phone, WhatsApp message, LinkedIn | `site` |
| Hero numbers | `heroStats` |
| Intro text and facts | `profile` |
| The six big numbers | `numbers` |
| Case files | `cases` |
| Brand strip | `brands` |
| Company logos | `logos` |
| Skills | `arsenal` |
| AI agents | `agents` |
| AI motion videos | `motion` |

Push to GitHub and Coolify redeploys the site.

### Logos

Logo files are in `public/logos/`. To add one:

1. Put the file in `public/logos/` (WebP, PNG or SVG; about 480 px wide is plenty).
2. Add a line to `logos` in `src/data/site.ts` with the file name, its width and height, and a `plate`:
   `'light'` for dark artwork, `'dark'` for white artwork, or a CSS colour if the logo has its own background.
3. Use the new key as `logo` in `cases` and `brands`.

A company with an empty `logo` shows its name as text.

Logos are shown unchanged (only empty margins were trimmed). They are the property of their owners.

### AI motion videos

Replace the files in `public/motion/` (`motion-01.mp4` + `motion-01.webp` poster, and so on) and update the titles in `motion`.
Use vertical 9:16 MP4 (H.264, no audio, about 720×1280). The three videos in the repo are AI-generated samples.

### The background film

The film is a sequence of WebP frames in `public/seq/d/` (desktop, 16:9) and `public/seq/m/` (phone, 9:16), drawn on a canvas and scrubbed by scroll.

To change it, put the source clips in `media-src/desktop/` and `media-src/mobile/` as `c1.mp4`, `c2.mp4`, … (they play in name order), then run:

```bash
tools/build-sequence.sh
```

It needs `ffmpeg`. It rewrites the frames and `src/data/seq.json`. `media-src/` is not committed; the original clips are in the Higgsfield library of the account that generated them.

Which part of the film each section shows is set by the `data-seq` value (0–1) on each `<section>` in `src/pages/index.astro`.

### The portrait

`public/img/portrait.webp` (and the smaller `portrait-724.webp`) is the real photo with the background removed and a red grade. The reticle is positioned on the eye in `src/styles/global.css` (`.reticle`), so a new photo needs those two numbers adjusted.

### Privacy and data-deletion pages

`public/privacy/index.html` and `public/data-deletion/index.html` are the legal pages of the Hermes Agent tool. They are served at `/privacy/` and `/data-deletion/` because those addresses are registered with Meta. They are plain HTML and are not linked from the portfolio; keep the addresses unchanged.

## Project layout

```
src/data/site.ts        all text, numbers, cases, logos
src/pages/index.astro   page sections
src/layouts/Base.astro  <head>, background film, header, menu, phone CTA bar
src/scripts/main.ts     film scrubbing, hero pin, reel, reveals, counters
src/styles/global.css   all styles (mobile first)
public/                 portrait, logos, film frames, motion videos, share image
tools/build-sequence.sh clips → frames
Dockerfile, nginx.conf  production image
docs/concepts/          early design concepts
```

## Deploy (Coolify on Hetzner)

The repo ships a `Dockerfile` that builds the site and serves `dist/` with nginx on port 80.

1. Coolify → **New resource** → **Public repository** (or GitHub App) → this repo, the branch you deploy from.
2. Build pack: **Dockerfile**. Port: **80**.
3. Domains: `https://mahmoudbedier.com,https://www.mahmoudbedier.com` — Coolify issues the SSL certificate.
4. Deploy. Turn on automatic deploys so each push updates the site.

### DNS (Hostinger)

Point the domain at the Hetzner server:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | server IPv4 |
| A | `www` | server IPv4 |

Remove any other `A`/`AAAA` record on `@` or `www` (for example Hostinger's parking record) so only the server answers.

## Notes

- Phones get the 9:16 film and a fixed WhatsApp / Call bar; smooth scrolling (Lenis) runs on desktop only.
- With "reduce motion" switched on, the film stays on its first frame and the page scrolls normally.
- If JavaScript fails, all content is still shown.
