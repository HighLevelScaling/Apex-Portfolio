import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {theme, BrandProps} from '../theme';
import {clamp, easeOut, useOutro, useSpringIn, useUnit} from '../lib/anim';

export type MetricCardProps = BrandProps & {
  label: string;
  from: number;
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  /** Is a rising number good (CTR, ROAS) or bad (CPA)? Colors the trend. */
  higherIsBetter?: boolean;
};

/** Ad-dashboard style KPI card with animated value, trend arrow and sparkline. */
export const MetricCard: React.FC<MetricCardProps> = ({
  label, from, to, decimals = 1, prefix = '', suffix = '', higherIsBetter = true, accent = theme.accent, ink = theme.ink,
}) => {
  const frame = useCurrentFrame();
  const u = useUnit();
  const out = useOutro(8);
  const card = useSpringIn(0);
  const p = interpolate(frame, [10, 50], [0, 1], {...clamp, easing: easeOut});
  const v = from + (to - from) * p;
  const good = (to >= from) === higherIsBetter;
  const color = good ? accent : theme.danger;
  const W = 640 * u;
  const pts = Array.from({length: 12}, (_, i) => {
    const t = i / 11;
    const noise = Math.sin(i * 2.3) * 0.08;
    const y = 1 - ((to >= from ? t : 1 - t) * 0.8 + 0.1 + noise);
    return `${t * W},${y * 140 * u}`;
  }).join(' ');
  const delta = ((to - from) / from) * 100;
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', opacity: out}}>
      <div style={{width: W + 120 * u, padding: 60 * u, borderRadius: 36 * u, background: 'rgba(18,18,18,0.92)', border: `${2 * u}px solid rgba(255,255,255,0.1)`, boxShadow: `0 ${30 * u}px ${80 * u}px rgba(0,0,0,.5)`, fontFamily: theme.sans, transform: `translateY(${(1 - card) * 120 * u}px) scale(${0.9 + 0.1 * card})`, opacity: card}}>
        <div style={{fontWeight: 600, fontSize: 34 * u, color: theme.muted, letterSpacing: 4 * u, textTransform: 'uppercase'}}>{label}</div>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 24 * u, marginTop: 10 * u}}>
          <div style={{fontWeight: 900, fontSize: 150 * u, color: ink, letterSpacing: -5 * u, fontVariantNumeric: 'tabular-nums'}}>
            {prefix}{v.toFixed(decimals)}{suffix}
          </div>
          <div style={{fontWeight: 800, fontSize: 46 * u, color, opacity: p}}>
            {to >= from ? '▲' : '▼'} {Math.abs(delta * p).toFixed(0)}%
          </div>
        </div>
        <svg width={W} height={140 * u} style={{marginTop: 20 * u, overflow: 'visible'}}>
          <polyline points={pts} fill="none" stroke={color} strokeWidth={6 * u} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
        </svg>
      </div>
    </AbsoluteFill>
  );
};
