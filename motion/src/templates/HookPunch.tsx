import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {theme, BrandProps} from '../theme';
import {clamp, useOutro, useSpringIn, useUnit} from '../lib/anim';

export type HookPunchProps = BrandProps & {line1: string; line2?: string};

/** Scroll-stopping opener: slam-in with camera shake and a one-frame flash. */
export const HookPunch: React.FC<HookPunchProps> = ({line1, line2, accent = theme.accent, ink = theme.ink}) => {
  const frame = useCurrentFrame();
  const u = useUnit();
  const slam = interpolate(frame, [0, 6], [3.2, 1], {...clamp});
  const shake = frame >= 6 && frame < 16 ? Math.sin(frame * 3.1) * (16 - frame) * 2.2 * u : 0;
  const flash = interpolate(frame, [5, 6, 9], [0, 0.85, 0], clamp);
  const l2 = useSpringIn(12);
  const underline = interpolate(frame, [16, 26], [0, 1], clamp);
  const out = useOutro(8);
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', opacity: out}}>
      <div style={{transform: `translate(${shake}px, ${shake * 0.6}px)`, textAlign: 'center', fontFamily: theme.sans}}>
        <div style={{fontWeight: 900, fontSize: 150 * u, color: ink, letterSpacing: -5 * u, lineHeight: 1, textTransform: 'uppercase', transform: `scale(${slam})`, opacity: interpolate(frame, [0, 3], [0, 1], clamp)}}>
          {line1}
        </div>
        {line2 && (
          <div style={{display: 'inline-block', position: 'relative', marginTop: 28 * u, fontWeight: 800, fontSize: 64 * u, color: ink, opacity: l2, transform: `translateY(${(1 - l2) * 40 * u}px)`}}>
            {line2}
            <div style={{position: 'absolute', left: 0, right: 0, bottom: -10 * u, height: 10 * u, background: accent, transformOrigin: 'left', transform: `scaleX(${underline})`}} />
          </div>
        )}
      </div>
      <AbsoluteFill style={{background: '#fff', opacity: flash}} />
    </AbsoluteFill>
  );
};
