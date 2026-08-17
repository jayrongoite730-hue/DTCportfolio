# Jay — Video Editor Portfolio

A single-page portfolio for Jay, a video editor specializing in D2C performance
ads, AI UGC, and AI-generated ads. Built to convert visiting brands/founders
into booked calls, not to win design awards.

Stack: Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion.
Deploy target: Vercel. Video source: YouTube (see "Video hosting" below).

## Local setup

```bash
npm install
npm run dev
```

Open http://localhost:3000. Production build/serve:

```bash
npm run build
npm run start
```

## Where to swap content

Everything a non-developer would want to change lives in `src/data/`, not in
component code:

| File | Controls |
|---|---|
| `src/data/site.ts` | Hero copy, About bio, How I Work steps, availability line, contact info (email/Calendly/WhatsApp/socials), social-proof stats/clients |
| `src/data/videos.ts` | The Selected Work grid — see below |
| `src/data/experience.ts` | The Experience timeline |
| `src/data/tools.ts` | The scrolling Tools marquee — add `{ name, category }` entries; `category` must be one of `Edit`/`AI Voice`/`AI Video`/`AI Image`, each with its own icon/color |

The headshot is `public/images/jay-headshot.jpg`, used in both the Hero and
About sections — replace the file (keep the same name) to swap it everywhere.

### Theme (dark default, light opt-in)

The site defaults to dark; visitors can switch to light via the toggle in the
nav (`src/components/ThemeToggle.tsx`). Colors are CSS variables in
`src/app/globals.css` (`:root` = dark, `:root[data-theme="light"]` =
overrides) — add or adjust a color there and in `tailwind.config.ts`, not as
a one-off hex value in a component. The Contact section is a deliberate
exception: it always renders dark regardless of the toggle (`.theme-dark-forced`
in `globals.css`), as a fixed closing contrast panel.

### Add a new video sample

Open `src/data/videos.ts` and add an entry to the `videos` array:

```ts
{
  id: "sample-6",              // unique slug, used as a React key
  youtubeId: "dQw4w9WgXcQ",    // the id from the YouTube URL
  orientation: "vertical",     // "vertical" for Shorts, "horizontal" for standard uploads
  client: "Brand Name",
  tag: "D2C",                  // "D2C" | "AI UGC" | "AI Ad"
  description: "2-4 sentences, plain language, what the ad was trying to do and why the cut works.",
  metric: "3.1x ROAS in 30 days", // optional — omit the field entirely to hide it
}
```

The card thumbnail, hover-preview, tag filter, and lightbox all read from this
one array — nothing else needs to change.

### Video hosting

The current build pulls posters from YouTube's thumbnail CDN
(`i.ytimg.com/vi/<id>/hqdefault.jpg`) and embeds via `youtube-nocookie.com` —
no video files are self-hosted, no API key required. If you later want native
scrub-preview hover thumbnails (smoother than an embedded iframe on hover),
switch to Cloudflare Stream or Vimeo:

1. Upload the raw files there instead of/alongside YouTube.
2. Replace `youtubeId` in `src/data/videos.ts` with whatever ID scheme the new
   provider uses (or add a `provider` field).
3. Update `src/lib/utils.ts` (`youtubeThumb`) and the embed URLs in
   `src/components/WorkCard.tsx` / `src/components/Lightbox.tsx` accordingly.

Everything else (grid, filter, lightbox, keyboard nav) is provider-agnostic.

## Project structure

```
src/
  app/            Route, layout, metadata, global styles, OG image
  components/     One file per section + shared UI (Nav, Lightbox, SectionReveal)
  data/           All editable content (see table above)
  lib/            Small helpers (cn, youtubeThumb, useCanHover hook)
public/images/    Headshot
```

## Deploying to Vercel

1. Push this repo to GitHub.
2. Import it in Vercel (framework auto-detected as Next.js — no config needed).
3. Before going live, set `site.url` in `src/data/site.ts` to the real
   production domain (used for the OG/meta URLs).

No environment variables are required for the current YouTube-based setup.
