import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {theme, BrandProps} from '../theme';
import {clamp, easeOut, useOutro, useUnit} from '../lib/anim';

export type LogoRevealProps = BrandProps & {wordmark: string; tagline?: string};

/** Accent block sweeps across and leaves the wordmark behind; tagline settles in. */
export const LogoReveal: React.FC<LogoRevealProps> = ({wordmark, tagline, accent = theme.accent, ink = theme.ink}) => {
  const frame = useCurrentFrame();
  const u = useUnit();
  const out = useOutro(10);
  const grow = interpolate(frame, [0, 12], [0, 1], {...clamp, easing: easeOut});
  const leave = interpolate(frame, [14, 26], [0, 1], {...clamp, easing: easeOut});
  const textOn = frame >= 13 ? 1 : 0;
  const tag = interpolate(frame, [26, 40], [0, 1], {...clamp, easing: easeOut});
  const track = interpolate(frame, [13, 60], [30, 12], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', opacity: out, fontFamily: theme.sans}}>
      <div style={{position: 'relative', padding: `0 ${30 * u}px`}}>
        <div style={{fontWeight: 900, fontSize: 210 * u, color: ink, letterSpacing: track * u, opacity: textOn, lineHeight: 1}}>{wordmark}</div>
        <div style={{position: 'absolute', inset: 0, background: accent, transformOrigin: leave > 0 ? 'right' : 'left', transform: `scaleX(${leave > 0 ? 1 - leave : grow})`}} />
      </div>
      {tagline && (
        <div style={{marginTop: 30 * u, fontFamily: theme.serif, fontStyle: 'italic', fontWeight: 700, fontSize: 56 * u, color: accent, opacity: tag, transform: `translateY(${(1 - tag) * 24 * u}px)`}}>
          {tagline}
        </div>
      )}
    </AbsoluteFill>
  );
};
