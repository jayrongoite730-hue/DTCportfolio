# Decision log

Everything below needs your eyes before this goes live. Items marked
**BLOCKING** mean the section currently renders placeholder text, not
lorem-ipsum-style filler, but honest "not real yet" copy — it should not go
live as-is.

## Signed off (you already chose these)

- **Headline:** "Pretty edits don't sell. Conversions do."
- **Visual direction:** Signal Red — near-black canvas, crimson accent
  sampled directly from your headshot's background color, so the palette is
  literally drawn from your own photo rather than a generic template red.
- **How I Work:** included, 3 steps (Brief → Cut → Iterate).
- **Cursor accent:** skipped (no custom cursor).

## Made on your behalf — please review

- **Contact section headline/subhead/badge copy** (`src/components/Contact.tsx`):
  "Let's make your next ad the one that converts," plus the supporting line
  and the "30-min call, free" session descriptor. Written to match the rest
  of the site's voice — worth a read before it goes live, same as the About
  bio.
- **About bio & positioning line** (`src/data/site.ts` → `about`): rewritten
  from your rough draft into three short paragraphs plus a one-line
  positioning statement. Read it and tell me if the voice is off.
- **How I Work copy** (`src/data/site.ts` → `howIWork.steps`): you approved
  including the section but not specific wording — I wrote default copy for
  Brief/Cut/Iterate. Worth a read-through.
- **Tools shown as an auto-scrolling pill marquee with generic category icons,
  not real logo images.** No licensed brand assets were supplied, and using
  third-party tool logos without rights is a trademark risk — each pill gets
  a simple colored glyph by category (Edit / AI Voice / AI Video / AI Image)
  instead of the actual HeyGen/Midjourney/etc. logos. Pauses on hover, and
  freezes (no jump) under `prefers-reduced-motion`.
- **Video hosting: YouTube, not Cloudflare Stream/Vimeo.** You gave 5 YouTube
  links and no raw files, so the site uses YouTube's thumbnail CDN for
  posters and `youtube-nocookie.com` embeds for hover-preview and the
  lightbox. It's built so a provider swap later is a contained change (see
  README "Video hosting"). Trade-off: hover-preview loads a real iframe, so
  it won't feel as instant as a native muted `<video>` loop would — that
  polish requires self-hosted clips.
- **Hero background is an animated ambient gradient glow, not a looped video
  reel.** A literal background video would blow the ~1MB above-the-fold
  budget and risks autoplay jank on mobile. The glow's color is sampled from
  your headshot's background (deep wine-red), so it still feels like "your"
  color, not a stock effect.
- **Primary CTA links straight to your Calendly link**, not to an in-page
  contact anchor — one click to booking instead of two, since inbound
  conversion is the whole point of the site.
- **Accent color uses two shades**, not one: a vivid red (`#e8283f`) for
  text/links/borders, and a darker red (`#c81f34`) specifically for
  solid-fill CTA buttons. The vivid shade under white button text only hit
  3.97:1 contrast (fails WCAG AA's 4.5:1); the darker shade hits 5.16:1.
  Confirmed via a Lighthouse accessibility audit (now 100/100).
- **Typography pairs Geist Sans** (already bundled with the project, zero
  extra network request) **with Instrument Serif italic** (Google Fonts) used
  sparingly — the "Conversions do." headline flourish and the numbered
  How I Work steps. This is the one deliberate "restrained luxury" touch;
  everything else is plain Geist.
- **Hero redesigned to a split layout** (headline/subhead/CTAs left, your
  headshot right on desktop; stacks text-first on mobile) per your reference
  screenshot. Kept our Signal Red dark/red identity rather than copying that
  reference's literal black-and-white styling — that's someone else's brand,
  only the layout pattern was borrowed.
- **Light theme added as an explicit toggle** (sun/moon button in the nav,
  top-right), not an automatic OS-preference switch — the brief calls for
  dark by default, so light only activates when a visitor clicks it. Choice
  persists across visits via `localStorage`, with a tiny inline script in
  `layout.tsx` that applies it before first paint (no flash of the wrong
  theme). Every color in the palette is now a CSS variable that swaps
  per-theme (`src/app/globals.css`); the accent red itself doesn't change
  between themes, only the neutrals do.
- **Contact section redesigned to a dark two-column panel** (copy + contact
  rows left, embedded Calendly calendar right) matching your reference,
  with an embedded booking widget instead of only a link-out button. Made
  this one panel *always* dark regardless of the site-wide theme toggle
  (via a `.theme-dark-forced` CSS class) — it reads as a deliberate closing
  contrast block either way, the same way your reference used it. All the
  copy in this section (eyebrow badge, headline, subhead, "Discovery
  session" row) is mine, as you asked — flagged below with everything else
  worth a read-through.

## BLOCKING — needs your confirmation before publish

- **`client` field holds an invented working title** for each video (e.g.
  "Saffron Focus Gummies"), not a real brand name — you never gave one, and
  these read like concept/spec pieces rather than named client work. Say
  the word if any of these should be real brand names instead.
- **Social proof strip:** currently omitted (empty `stats`/`clients` arrays
  in `site.ts`), per the brief's "omit gracefully if none provided." If you
  want it in, send numbers or client names and it reappears automatically.

## Resolved

- **WhatsApp contact:** confirmed as `+63 922 523 7474` — added to the
  Contact section (`site.ts`), builds a working `wa.me` link now.
- **Experience timeline:** confirmed intentional as-is — your work history is
  already covered in the About bio, so the single timeline entry in
  `src/data/experience.ts` stays; not adding invented milestones to pad it.
- **Video metrics:** confirmed skip — none of the 5 video cards show a
  performance number for now (the `metric` field stays unset). Easy to add
  later per-video in `videos.ts` if you get numbers to show.
- **YouTube ↔ Drive video pairing:** confirmed correct, same order assumed.
- **Domain:** `site.url` set to `https://jaydtcportfolio.online`. Still
  needs adding as the production domain in Vercel's project settings —
  that's a Vercel dashboard step, not something in the code.
- **Ad-type tags:** delegated to me, finalized as-is — Video 2 (cartilage
  supplement) is `AI Ad` since you said it's a mix of AI videos; the
  probiotic gummy is `AI UGC` (filename literally said "UGC ADS TASK" and
  it fits your AI UGC specialty); Saffron gummies and the foot balm are
  `D2C`. No further changes planned here unless you spot one that's wrong.

## Flagging — unsure, not guessing silently

- **I could not visually confirm the YouTube embeds/thumbnails actually
  render** — this sandbox's network blocks every YouTube-related domain
  outright (confirmed via direct `curl` and a Lighthouse run showing 403s
  scoped only to `i.ytimg.com`). The embed/thumbnail code is standard and
  should work on Vercel or any normal connection, but I'd do one manual
  click-through on all 5 videos after your first deploy, just to be sure.
- **Video orientation is a guess.** The one plain `youtu.be` link
  (`pCwRUumByYU`) was assumed horizontal/16:9; the four `/shorts/` links were
  assumed vertical/9:16. I never saw the actual footage — if any of these
  guesses are wrong, the card/lightbox aspect ratio will look off until
  `orientation` is corrected in `videos.ts`.
- **Could not visually confirm the embedded Calendly widget renders**, same
  root cause as the YouTube note above — this sandbox blocks `calendly.com`
  outright. The iframe URL is standard (`{your-calendly-link}?embed_domain=
  jaydtcportfolio.online&embed_type=Inline`), and Calendly's inline embed
  format is well-documented, but I'd load the live Contact section once
  after deploy to make sure the calendar actually shows up instead of a
  blank box.
- **OG/link-preview image** (`src/app/opengraph-image.tsx`) is a generated
  typographic card (dark background, headline, no photo) — I didn't use your
  headshot because its 3:4 portrait crop doesn't map cleanly onto the
  1200×630 landscape OG format. Say the word if you'd rather have a
  photo-based version.

## Housekeeping note

`npm audit` reports high-severity advisories against `next@14.2.35` (the
newest 14.x release — there is no later 14.x patch). They're all fixed in
Next 15/16, but the spec asked for Next.js 14, so I didn't force a major
upgrade. Nearly all of them concern middleware, Server Actions, or custom
servers — none of which this site uses (no middleware, no Server Actions, no
dynamic API routes, fully static output). Worth a deliberate upgrade to
Next 15 down the line, but not urgent for this site as built.

## Review pass results

- **Performance:** Lighthouse 100/100 (desktop preset, production build).
- **Accessibility:** Lighthouse 100/100 — fixed two real issues found during
  review: insufficient button-text contrast on the solid CTA buttons, and
  under-sized nav link tap targets (both described above).
- **Best Practices:** Lighthouse 96/100 — the only flagged issue is console
  network errors from YouTube being unreachable in this sandbox; not a real
  code issue (see above).
- **SEO:** Lighthouse 100/100.
- **Mobile:** manually verified layout, tag filter, and lightbox open/close
  (tap + Escape) at a 390×844 viewport.
- Contact info (email, Calendly link) is server-rendered, plain HTML — no JS
  required to see or crawl it.
