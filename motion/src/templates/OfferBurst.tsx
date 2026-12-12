import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {theme, BrandProps} from '../theme';
import {useOutro, useSpringIn, useUnit} from '../lib/anim';

export type OfferBurstProps = BrandProps & {top: string; bottom: string};

const starPoints = (n: number, r1: number, r2: number) =>
  Array.from({length: n * 2}, (_, i) => {
    const r = i % 2 === 0 ? r1 : r2;
    const a = (Math.PI * i) / n - Math.PI / 2;
    return `${Math.cos(a) * r},${Math.sin(a) * r}`;
  }).join(' ');

/** Discount badge: starburst pops and keeps a slow spin with a heartbeat pulse. */
export const OfferBurst: React.FC<OfferBurstProps> = ({top, bottom, accent = theme.accent}) => {
  const frame = useCurrentFrame();
  const u = useUnit();
  const pop = useSpringIn(0, 8, 0.6);
  const out = useOutro(8);
  const beat = 1 + Math.max(0, Math.sin((frame - 20) / 5)) * 0.04 * (frame > 20 ? 1 : 0);
  const R = 300 * u;
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', opacity: out}}>
      <div style={{position: 'relative', width: R * 2, height: R * 2, transform: `scale(${pop * beat}) rotate(${interpolate(pop, [0, 1], [-90, -8])}deg)`}}>
        <svg viewBox={`${-R} ${-R} ${R * 2} ${R * 2}`} width={R * 2} height={R * 2} style={{position: 'absolute', transform: `rotate(${frame * 0.6}deg)`}}>
          <polygon points={starPoints(16, R, R * 0.84)} fill={accent} />
        </svg>
        <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', fontFamily: theme.sans, color: '#050505', lineHeight: 0.9}}>
          <div style={{fontWeight: 900, fontSize: 170 * u, letterSpacing: -6 * u}}>{top}</div>
          <div style={{fontWeight: 900, fontSize: 90 * u, letterSpacing: 4 * u}}>{bottom}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
