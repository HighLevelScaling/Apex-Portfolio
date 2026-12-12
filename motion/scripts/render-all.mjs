// Export every template in every format.
// Overlays -> transparent ProRes 4444 (.mov) for Premiere / Resolve / Final Cut / CapCut desktop.
// Opaque templates (backgrounds) -> H.264 MP4.
// Usage: npm run render            (all)
//        npm run render -- Callout  (only ids containing "Callout")
import {execSync} from 'node:child_process';
import {mkdirSync} from 'node:fs';

const filter = process.argv[2] ?? '';
const formats = ['Landscape', 'Vertical', 'Feed'];
const opaque = new Set(['GridBackground']);
const ids = [
  'HookPunch', 'KineticHeadline', 'WordCaptions', 'Typewriter', 'LowerThird', 'Callout', 'AdCard',
  'SplitCompare', 'OfferBurst', 'CTAButton', 'UrgencyTimer', 'RatingBadge', 'Checklist', 'CountUpStat',
  'MetricCard', 'BarCompare', 'LogoReveal', 'AccentWipe', 'GlitchFlash', 'IrisZoom', 'FilmLook', 'GridBackground',
].filter((id) => id.includes(filter));

for (const format of formats) {
  mkdirSync(`out/library/${format}`, {recursive: true});
  for (const id of ids) {
    const comp = `${id}-${format}`;
    const args = opaque.has(id)
      ? `--codec=h264 --crf=18 out/library/${format}/${id}.mp4`
      : `--codec=prores --prores-profile=4444 --image-format=png --pixel-format=yuva444p10le out/library/${format}/${id}.mov`;
    console.log(`→ ${comp}`);
    execSync(`npx remotion render src/index.ts ${comp} ${args} --log=error`, {stdio: 'inherit'});
  }
}
