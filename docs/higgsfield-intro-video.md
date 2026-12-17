# APEX Intro Video — Higgsfield Production Pack

## The concept: "ONE TAKE"

Everyone can now generate a good-looking 5-second AI clip, so pretty shots alone won't impress anyone.
The impressive part should be the **edit**: one camera move that never cuts, flying through
all four services in a row. That also shows off the service you're selling, because it
proves you can edit.

Each service is a "world." The camera passes from one world into the next through a shared
shape (lens → film frame → playhead line → billboard → browser window) instead of a cut.

**Palette (from the site):** near-black `#050505`, acid lime `#CCFF00` as the only bright
accent, indigo `#6366F1` as a cool secondary. Everything else stays dark and neutral.
If you hold the palette strictly, it will look like a real brand film rather than a mix of AI clips.

## Make three versions from the same shots

| Cut | Length | Format | Sound | Use |
|---|---|---|---|---|
| **Site loop** | 12s, seamless loop | 1920×1080, H.264, under 5 MB | None (muted autoplay) | Website hero/reel |
| **Promo** | 30s | 1920×1080 | Music + sound design | YouTube, site lightbox, pitch decks |
| **Social** | 15s | 1080×1920 (9:16) | Music + sound design | Reels / TikTok / Shorts |

Browsers only autoplay video **muted**, so the site version has to work with no sound.
Use moving on-screen text for the message, never voiceover.

## Workflow rules (these matter more than the prompts)

1. **Make still keyframes first, then animate them.** Generate each shot as an image, pick the
   best one, then use image-to-video. Starting from text alone gives inconsistent lighting and style.
2. **Chain shots with start/end frames.** Export the last frame of shot N and use it as the
   start frame of shot N+1. This is what makes it feel like one take.
3. **Don't ask the AI for text, logos or brand marks.** AI video garbles lettering. Add all
   type in the edit (Premiere / After Effects / CapCut).
4. **Add `no text, no logos, no watermark, no brand names` to every prompt.** The current reel
   has a Nike swoosh on the sneaker shot. That's a trademark problem in a commercial promo.
   Re-render or crop it before reusing that shot.
5. **Generate 3–4 takes per shot** and keep the one whose camera motion lines up with the next shot.

## Shot list — 30s promo

Timings assume ~4s clips trimmed in the edit. Shot prompts first, motion prompts second.

### 1. Cold open — the lens (0:00–0:03)
- **Image:** Extreme macro of a cinema camera lens in total darkness, glass element reflections,
  a thin ring of acid-lime light igniting inside the lens, shallow depth of field, anamorphic,
  black background, photorealistic, 35mm film grain. No text, no logos.
- **Motion:** Slow push-in toward the center of the lens, the lime ring brightens and flares,
  camera keeps moving forward into the glass.
- **On-screen text (edit):** none. Sound: low sub hit plus a lens-focus click.

### 2. Video production — the set (0:03–0:07)
- **Image:** Night film set on an empty rooftop, a lone figure in silhouette under a single hard
  overhead light, haze in the air, cinema camera on a slider in the foreground, lime practical
  light on the rim, indigo city glow behind. Cinematic, moody, photoreal. No text, no logos.
- **Motion:** Camera emerges from darkness (matches the end of shot 1), fast dolly forward past the
  cinema camera, slight parallax, haze swirling.
- **Text:** `PRODUCTION` (small, tracked caps, lime, lower-left).

### 3. Editing — the timeline (0:07–0:11)
- **Image:** The rooftop scene breaking into a long strip of film frames floating in black space,
  frames lining up into a glowing editing timeline, thin lime playhead line, indigo clip blocks,
  dark editing-suite aesthetic. No text, no UI lettering.
- **Motion:** The frozen scene splits into film frames that slide sideways and snap into a horizontal
  timeline, camera tracks along it following the lime playhead.
- **Text:** `EDITING`. Sound: tape-scrub whoosh, snappy clicks on each frame lock.

### 4. Ad design — the city (0:11–0:15)
- **Image:** Huge dark city at night, empty glowing billboards and building-sized screens with
  abstract lime and indigo graphic shapes, wet streets reflecting light, Blade-Runner-clean, no clutter.
  No text, no logos, no letters on the billboards.
- **Motion:** The vertical playhead line from shot 3 becomes the edge of a skyscraper, whip pan to
  reveal the skyline, billboards flip like split-flap panels one after another.
- **Text:** `AD DESIGN`. **Edit trick:** composite real ad mockups from your portfolio onto
  the billboards. That turns an AI shot into proof of your own work.

### 5. Web design — the build (0:15–0:19)
- **Image:** Dark 3D space where a website assembles itself from floating frosted-glass UI cards,
  grid lines, buttons and image blocks snapping into a layout, lime accent highlights, indigo glow,
  ultra-clean product-render style. No readable text.
- **Motion:** Camera dives through one billboard into the void, UI cards fly in from all sides
  and lock into a full landing page, camera pulls back to frame it.
- **Text:** `WEB DESIGN`. **Edit trick:** at the end, replace the AI page with a real screen
  recording of apexportfolio.me.

### 6. Proof montage (0:19–0:23)
Speed-ramped flashes (6–8 frames each) of your actual portfolio shots: the 10 project images
in `public/images/` plus any client work. Cut on the beat. These shots are real work, not AI,
and that's what makes the promo believable.

### 7. Collapse to logo (0:23–0:27)
- **Image:** Everything (light, UI, frames) pulled into a single lime point of light on pure black.
- **Motion:** All elements swirl inward and collapse to one bright point, then a pulse of light.
- **Edit:** The `APEX` wordmark (Inter Black, as on the site) cuts in on the pulse. Do it in After Effects.

### 8. End card (0:27–0:30)
`VIDEO · EDITING · ADS · WEB` / `apexportfolio.me` / `Start a project →`. Hold 3 seconds.

## Site loop — 12s, silent, seamless

Use shots **2 → 3 → 4 → 5** (about 3s each), then end with a pull-**back** out of a lens.
Generate that as shot 1 reversed or played backward, so the last frame matches the first frame.
That makes the loop invisible. Add text with CSS on top, not burned into the video, so
it stays sharp and you can edit it without re-rendering.

Export: `ffmpeg -i loop.mov -c:v libx264 -crf 26 -preset slow -an -movflags +faststart -vf scale=1920:-2 apex-loop.mp4`
(`-an` removes the audio track; `+faststart` makes it start playing before it fully downloads).

## Music
Use a licensed track (Artlist, Epidemic Sound, or an AI music tool whose license allows
commercial use). A promo selling services is commercial use. Cut every transition on the
downbeat, with a riser into shot 7 and silence for one beat before the logo hits.
