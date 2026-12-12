# Apex Motion Kit

Motion graphics templates for Facebook/Instagram ad creative and YouTube edits, built with [Remotion](https://www.remotion.dev) (React). Every template:

- takes its text and brand colors as props (`accent`, `ink`), so a client's look can be swapped in per job;
- renders in three formats: **Landscape** 1920×1080, **Vertical** 1080×1920 (Reels/Stories), **Feed** 1080×1350 (4:5);
- exports as **transparent ProRes 4444** so it drops onto footage in Premiere, Resolve, Final Cut or CapCut desktop.

## Use it

```bash
cd motion
npm install
npm run studio          # live preview and prop editing in the browser
npm run render          # export every template, every format, to out/library/
npm run render -- Hook  # export only templates whose id contains "Hook"
```

In a container without Chrome, set `REMOTION_BROWSER` to a Chrome / headless-shell binary.

## Templates

| # | Template | Category | What it does |
|---|----------|----------|--------------|
| 1 | HookPunch | Text | Scroll-stopping opener: slam, shake, flash |
| 2 | KineticHeadline | Text | Words spring in, key words on an accent block |
| 3 | WordCaptions | Text | Short-form captions, active word highlighted (accepts per-word timings) |
| 4 | Typewriter | Text | Typed line with blinking cursor |
| 5 | LowerThird | Text | Name and title bar |
| 6 | LogoReveal | Text | Accent sweep leaves the wordmark behind |
| 7 | Callout | Product | Feature callout: pulsing dot, leader line, label |
| 8 | AdCard | Product | Generic sponsored-post mock with live CTR readout |
| 9 | SplitCompare | Product | Before/after wipe (image or video on each side) |
| 10 | OfferBurst | Conversion | Spinning discount starburst |
| 11 | CTAButton | Conversion | Button pop, cursor click, ripple |
| 12 | UrgencyTimer | Conversion | Countdown clock |
| 13 | RatingBadge | Conversion | Stars fill to the rating |
| 14 | Checklist | Conversion | Benefits list with drawn checkmarks |
| 15 | CountUpStat | Data | Big number counts up |
| 16 | MetricCard | Data | Ad KPI card: value, trend arrow, sparkline |
| 17 | BarCompare | Data | Animated bar chart, top bar in accent |
| 18 | AccentWipe | Transition | Two-tone diagonal wipe |
| 19 | GlitchFlash | Transition | RGB slice glitch with white flash |
| 20 | IrisZoom | Transition | Accent ring covers, then opens |
| 21 | GridBackground | Background | Perspective grid with horizon glow (opaque, loops) |
| 22 | FilmLook | Background | Film grain, vignette, letterbox; wrap footage in it to also apply a muted teal-grey grade |
| 23 | WhipCut | Transition | Whip-pan cut between two shots with horizontal motion blur (code component, takes the two shots as children) |

`src/SportsCut.tsx` is a worked example of 22 and 23: a 5-shot cinematic sports cut (product first, people glimpsed, cuts hidden in whip pans), rendered at 16:9, 4:5 and 9:16 for the website.

Transitions fully cover the frame at their midpoint: center them on the cut.

Adding a template: create it in `src/templates/`, add it to `src/catalog.tsx`, and add its id to `scripts/render-all.mjs`.

## Hero video

`src/hero/Hero.tsx` is the 30-second hero. It combines the templates with AI b-roll from Higgsfield listed in `clips.json`, plus music, voiceover and sound effects (`src/hero/HeroAudio.tsx`). Media files are not committed: download them to `public/clips/` and `public/audio/`.

| Composition | Size | Use |
|---|---|---|
| `Hero` | 1920×1080, with audio | Website, YouTube |
| `HeroVertical` | 1080×1920, with audio | Instagram Reels / Stories, YouTube Shorts |
| `HeroSilent` | 1920×1080, no audio | Background loops |
| `Tile-*` | 960×540 | Website template previews |
| `OgImage` | 1200×630 still | Social share image |

```bash
npx remotion render src/index.ts HeroVertical out/apex-hero-vertical.mp4 --codec=h264 --crf=17
```

For posting, normalize loudness to about -14 LUFS:

```bash
ffmpeg -i out/apex-hero-vertical.mp4 -c:v copy -af loudnorm=I=-14:TP=-1:LRA=11 -c:a aac -b:a 320k out/apex-hero-vertical-social.mp4
```

Licensed sound effects: each Epidemic Sound download covers one output video. Download again for every new cut or regenerated version.

## Compliance rules for client work

- **Reviews and testimonials:** never use AI people as customers giving testimonials, and never put fake reviews or ratings in an ad. The FTC rule on fake reviews (16 CFR Part 465, in force since Oct 2024) bans testimonials from people who don't exist. `RatingBadge` takes only real, verifiable ratings.
- **Countdowns:** use `UrgencyTimer` only for a real deadline. A fake countdown is a deceptive practice.
- **Performance claims:** no "3x ROAS" style claims about our results until real client data backs them.
- **Platform marks:** `AdCard` is a generic mock with no Meta branding; keep it that way.
