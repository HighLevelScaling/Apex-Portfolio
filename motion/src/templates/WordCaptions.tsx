import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {theme, BrandProps} from '../theme';
import {clamp, useUnit} from '../lib/anim';

export type WordCaptionsProps = BrandProps & {
  /** Spoken script. For real jobs pass word timings from a transcript instead. */
  text: string;
  framesPerWord?: number;
  wordsPerChunk?: number;
  /** Optional exact timings (frames) per word; overrides framesPerWord. */
  timings?: {start: number; end: number}[];
};

/** Short-form style captions: 3-word chunks, active word pops in the accent color. */
export const WordCaptions: React.FC<WordCaptionsProps> = ({
  text, framesPerWord = 7, wordsPerChunk = 3, timings, accent = theme.accent, ink = theme.ink,
}) => {
  const frame = useCurrentFrame();
  const {fps, height, width} = useVideoConfig();
  const u = useUnit();
  const words = text.split(/\s+/).filter(Boolean);
  const lastEnd = timings?.length ? timings[timings.length - 1].end : 0;
  const t = words.map((_, i) => {
    if (timings && i < timings.length) return timings[i];
    // No timing for this word (none given, or the transcript is shorter than the text).
    const k = timings ? i - timings.length : i;
    const start = (timings ? lastEnd : 0) + k * framesPerWord;
    return {start, end: start + framesPerWord};
  });
  let active = t.findIndex((w) => frame >= w.start && frame < w.end);
  if (active === -1) active = frame >= (t[t.length - 1]?.end ?? 0) ? words.length - 1 : 0;
  const chunkStart = Math.floor(active / wordsPerChunk) * wordsPerChunk;
  const chunk = words.slice(chunkStart, chunkStart + wordsPerChunk);
  const vertical = height > width;
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: (vertical ? 520 : 140) * u}}>
      <div style={{fontFamily: theme.sans, fontWeight: 900, fontSize: 96 * u, textTransform: 'uppercase', textAlign: 'center', letterSpacing: -1 * u, textShadow: `0 ${6 * u}px ${24 * u}px rgba(0,0,0,.7)`, WebkitTextStroke: `${3 * u}px #000`, paintOrder: 'stroke fill'}}>
        {chunk.map((w, i) => {
          const idx = chunkStart + i;
          const isActive = idx === active;
          const pop = spring({frame: frame - t[idx].start, fps, config: {damping: 10, mass: 0.4}});
          const visible = frame >= t[idx].start ? 1 : 0.35;
          return (
            <span key={idx} style={{display: 'inline-block', margin: `0 ${26 * u}px`, color: isActive ? accent : ink, opacity: visible, transform: `scale(${isActive ? interpolate(pop, [0, 1], [0.8, 1.12], clamp) : 1})`}}>
              {w}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
