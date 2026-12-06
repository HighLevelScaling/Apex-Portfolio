import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {theme, BrandProps} from '../theme';
import {clamp, useOutro, useSpringIn, useUnit} from '../lib/anim';

export type KineticHeadlineProps = BrandProps & {
  text: string;
  /** Words (case-insensitive) drawn on an accent block. */
  highlight?: string[];
  framesPerWord?: number;
};

const Word: React.FC<{word: string; delay: number; hot: boolean; accent: string; ink: string}> = ({
  word, delay, hot, accent, ink,
}) => {
  const frame = useCurrentFrame();
  const u = useUnit();
  const s = useSpringIn(delay, 12, 0.5);
  const blur = interpolate(frame - delay, [0, 6], [12, 0], clamp);
  const block = interpolate(frame - delay, [3, 10], [0, 1], clamp);
  return (
    <span style={{position: 'relative', display: 'inline-block', margin: `0 ${14 * u}px`, transform: `translateY(${(1 - s) * 80 * u}px) scale(${0.6 + 0.4 * s})`, opacity: s, filter: `blur(${blur}px)`}}>
      {hot && (
        <span style={{position: 'absolute', inset: `${-4 * u}px ${-12 * u}px`, background: accent, transformOrigin: 'left', transform: `scaleX(${block}) skewX(-8deg)`, zIndex: 0}} />
      )}
      <span style={{position: 'relative', color: hot ? '#050505' : ink, zIndex: 1}}>{word}</span>
    </span>
  );
};

export const KineticHeadline: React.FC<KineticHeadlineProps> = ({
  text, highlight = [], framesPerWord = 4, accent = theme.accent, ink = theme.ink,
}) => {
  const u = useUnit();
  const out = useOutro(8);
  const hot = new Set(highlight.map((h) => h.toLowerCase()));
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding: 80 * u, opacity: out}}>
      <div style={{fontFamily: theme.sans, fontWeight: 900, fontSize: 120 * u, lineHeight: 1.1, letterSpacing: -3 * u, textAlign: 'center', textTransform: 'uppercase'}}>
        {text.split(' ').map((w, i) => (
          <Word key={i} word={w} delay={i * framesPerWord} hot={hot.has(w.toLowerCase().replace(/[^a-z0-9%$]/g, ''))} accent={accent} ink={ink} />
        ))}
      </div>
    </AbsoluteFill>
  );
};
