import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {theme, BrandProps} from '../theme';
import {clamp, easeOut, useOutro, useSpringIn, useUnit} from '../lib/anim';

export type CTAButtonProps = BrandProps & {text: string; subtext?: string};

/** Call-to-action: button pops, a cursor glides in and clicks, ripple fires. */
export const CTAButton: React.FC<CTAButtonProps> = ({text, subtext, accent = theme.accent, ink = theme.ink}) => {
  const frame = useCurrentFrame();
  const u = useUnit();
  const out = useOutro(8);
  const pop = useSpringIn(0, 9, 0.6);
  const clickAt = 34;
  const cx = interpolate(frame, [12, clickAt - 4], [520, 120], {...clamp, easing: easeOut}) * u;
  const cy = interpolate(frame, [12, clickAt - 4], [380, 40], {...clamp, easing: easeOut}) * u;
  const press = interpolate(frame, [clickAt - 2, clickAt, clickAt + 5], [1, 0.92, 1], clamp);
  const ripple = interpolate(frame, [clickAt, clickAt + 18], [0, 1], clamp);
  const idle = frame > clickAt + 18 ? 1 + Math.sin((frame - clickAt) / 6) * 0.025 : 1;
  const sub = useSpringIn(clickAt + 6);
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', opacity: out, fontFamily: theme.sans}}>
      <div style={{position: 'relative', transform: `scale(${pop * press * idle})`}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 999, border: `${6 * u}px solid ${accent}`, transform: `scale(${1 + ripple * 0.5})`, opacity: ripple > 0 ? 1 - ripple : 0}} />
        <div style={{background: accent, color: '#050505', fontWeight: 900, fontSize: 76 * u, padding: `${34 * u}px ${90 * u}px`, borderRadius: 999, letterSpacing: -1 * u, boxShadow: `0 0 ${80 * u}px ${accent}55`}}>
          {text} →
        </div>
        <svg width={70 * u} height={70 * u} viewBox="0 0 24 24" style={{position: 'absolute', left: '50%', top: '50%', transform: `translate(${cx}px, ${cy}px)`, opacity: interpolate(frame, [10, 14], [0, 1], clamp), filter: `drop-shadow(0 ${4 * u}px ${8 * u}px rgba(0,0,0,.6))`}}>
          <path d="M4 2 L4 20 L9 15 L12.5 22 L15.5 20.5 L12 13.5 L19 13.5 Z" fill="#fff" stroke="#000" strokeWidth={1.2} />
        </svg>
      </div>
      {subtext && <div style={{marginTop: 40 * u, fontWeight: 600, fontSize: 40 * u, color: ink, opacity: sub}}>{subtext}</div>}
    </AbsoluteFill>
  );
};
