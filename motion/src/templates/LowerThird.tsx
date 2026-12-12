import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {theme, BrandProps} from '../theme';
import {clamp, easeOut, useOutro, useUnit} from '../lib/anim';

export type LowerThirdProps = BrandProps & {name: string; title: string};

export const LowerThird: React.FC<LowerThirdProps> = ({name, title, accent = theme.accent, ink = theme.ink}) => {
  const frame = useCurrentFrame();
  const u = useUnit();
  const out = useOutro(10);
  const bar = interpolate(frame, [0, 12], [0, 1], {...clamp, easing: easeOut});
  const nameX = interpolate(frame, [6, 20], [-110, 0], {...clamp, easing: easeOut});
  const titleX = interpolate(frame, [10, 24], [-110, 0], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', padding: `0 ${110 * u}px ${150 * u}px`, opacity: out}}>
      <div style={{display: 'flex', alignItems: 'stretch', gap: 24 * u}}>
        <div style={{width: 12 * u, background: accent, transformOrigin: 'bottom', transform: `scaleY(${bar})`}} />
        <div style={{fontFamily: theme.sans}}>
          <div style={{overflow: 'hidden'}}>
            <div style={{fontWeight: 800, fontSize: 64 * u, color: ink, transform: `translateX(${nameX}%)`}}>{name}</div>
          </div>
          <div style={{overflow: 'hidden'}}>
            <div style={{fontWeight: 600, fontSize: 36 * u, color: accent, letterSpacing: 4 * u, textTransform: 'uppercase', transform: `translateX(${titleX}%)`}}>{title}</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
