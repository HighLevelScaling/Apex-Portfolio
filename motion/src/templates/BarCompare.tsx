import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {theme, BrandProps} from '../theme';
import {clamp, easeOut, useOutro, useSpringIn, useUnit} from '../lib/anim';

export type BarCompareProps = BrandProps & {
  title?: string;
  bars: {label: string; value: number}[];
  suffix?: string;
  decimals?: number;
};

/** Before/after bar chart; the largest bar gets the accent color. */
export const BarCompare: React.FC<BarCompareProps> = ({title, bars, suffix = '', decimals = 1, accent = theme.accent, ink = theme.ink}) => {
  const frame = useCurrentFrame();
  const u = useUnit();
  const out = useOutro(8);
  const max = Math.max(...bars.map((b) => b.value));
  const head = useSpringIn(0);
  const H = 520 * u;
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', opacity: out, fontFamily: theme.sans}}>
      {title && <div style={{fontWeight: 800, fontSize: 56 * u, color: ink, marginBottom: 50 * u, opacity: head, textAlign: 'center', padding: `0 ${60 * u}px`}}>{title}</div>}
      <div style={{display: 'flex', alignItems: 'flex-end', gap: 70 * u, height: H + 140 * u}}>
        {bars.map((b, i) => {
          const g = interpolate(frame, [8 + i * 8, 38 + i * 8], [0, 1], {...clamp, easing: easeOut});
          const top = b.value === max;
          return (
            <div key={i} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 * u}}>
              <div style={{fontWeight: 900, fontSize: 64 * u, color: top ? accent : ink, opacity: g, fontVariantNumeric: 'tabular-nums'}}>
                {(b.value * g).toFixed(decimals)}{suffix}
              </div>
              <div style={{width: 190 * u, height: (b.value / max) * H * g, background: top ? accent : 'rgba(255,255,255,0.22)', borderRadius: `${14 * u}px ${14 * u}px 0 0`}} />
              <div style={{fontWeight: 600, fontSize: 34 * u, color: ink, letterSpacing: 3 * u, textTransform: 'uppercase'}}>{b.label}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
