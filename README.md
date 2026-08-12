# मॉर्निंग रेडियो · Morning Radio

A single page that plays old Hindi film songs. It's a childhood memory — my dad
had the radio on every morning — rebuilt as a website you can leave open.

No scroll, no nav, no copy. One held illustration, a clock running on Indian
Standard Time, and music you didn't choose.

## How it works

The whole site is one static HTML file, two images and a stylesheet. There is no
JavaScript bundle — every script is inline.

**The audio engine is a hidden YouTube iframe.** No audio is hosted here. A 1px
container holds a YouTube player with `enablejsapi=1`, and the glass pill at the
bottom is only a skin sending `playVideo()` / `seekTo()` commands to it over the
IFrame API. YouTube serves the stream and the rights holders keep their Content
ID revenue. Cover art is hotlinked from `i.ytimg.com` rather than copied here.

This does violate YouTube's developer terms, which require the player to be
visible and forbid using it as an audio-only backend. The consequence of that is
the embed breaking, not a copyright problem. It was a deliberate trade.

**The clock** is pinned to `Asia/Kolkata` no matter where you are, with the
weekday and month in Hindi. You're on that balcony, not wherever you actually are.

**The playlist starts at a random track** each visit, the way tuning into a
station mid-broadcast does.

## Layout

```
src/pages/index.astro   the entire page — markup, clock, player bridge
src/styles/global.css   all styling, including the legibility scrims
src/data/playlist.json  the tracklist, hand-written (title, artist, search query)
src/data/tracks.js      GENERATED — playlist.json resolved to YouTube video ids
scripts/resolve.mjs     playlist.json -> tracks.js
scripts/plate.mjs       source renders -> the AVIF plates
public/                 plates, favicon, social card
```

## Commands

```bash
npm run dev                                  # localhost:4322
npm run build                                # -> dist/
npm run resolve                              # refresh tracks.js from playlist.json
npm run plate -- <landscape.png> [portrait.png]   # rebuild the AVIF plates
```

`resolve` scrapes YouTube's search endpoint, so it has no API key but it is
brittle by nature. Results are cached in `.resolve-cache.json` — a re-run only
fetches tracks that are still missing, which matters because YouTube starts
bouncing requests after a dozen or so.

## The illustration

Two renders, landscape and portrait, swapped at a 3:4 aspect ratio so phones keep
the radio in frame instead of cropping to the wall. Both are AVIF, around 240 KB
each. The film grain is baked into the source image, not applied in CSS.

## Still to do

- `og:image` and `og:url` point at the Vercel URL. They need updating if a real
  domain is ever attached — a relative path won't work, because WhatsApp, Slack
  and Twitter won't resolve one.

## Deliberately not built

**A live listener count.** It was scoped and then dropped. At one listener it's a
mirror showing you to yourself, which reads lonelier than showing nothing, and
this isn't a site that draws a crowd.

**Rustling leaves.** Masking a plant out of a flat painting and transforming it
moves the clump as one rigid slab — pot and stems travel with the leaves. Real
rustling needs the foliage rendered as separate layers.

**A drawn SVG title.** The masthead is set in Noto Serif Devanagari, so the
shirorekha breaks between characters rather than running as one continuous
stroke the way hand-painted shopfront signage does. Drawing it as artwork was
considered and deliberately passed over — the webfont holds up at every size we
ship, and the difference is one only a signwriter would notice.
