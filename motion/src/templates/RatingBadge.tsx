import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {theme, BrandProps} from '../theme';
import {clamp, useOutro, useSpringIn, useUnit} from '../lib/anim';

export type RatingBadgeProps = BrandProps & {
  /** Use only real, verifiable ratings (FTC rules on reviews and testimonials). */
  rating: number;
  count: string;
};

const Star: React.FC<{fill: number; size: number; color: string}> = ({fill, size, color}) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <defs>
      <clipPath id={`c${Math.round(fill * 100)}`}>
        <rect x="0" y="0" width={24 * fill} height="24" />
      </clipPath>
    </defs>
    <path d="M12 2l3 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.4 21.7l1.8-7.3L1.5 9.5 9 8.9z" fill="rgba(255,255,255,.18)" />
    <path d="M12 2l3 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.4 21.7l1.8-7.3L1.5 9.5 9 8.9z" fill={color} clipPath={`url(#c${Math.round(fill * 100)})`} />
  </svg>
);

export const RatingBadge: React.FC<RatingBadgeProps> = ({rating, count, accent = theme.accent, ink = theme.ink}) => {
  const frame = useCurrentFrame();
  const u = useUnit();
  const out = useOutro(8);
  const card = useSpringIn(0);
  const filled = interpolate(frame, [8, 38], [0, rating], clamp);
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', opacity: out, fontFamily: theme.sans}}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 * u, padding: `${44 * u}px ${70 * u}px`, borderRadius: 32 * u, background: 'rgba(18,18,18,.9)', transform: `scale(${card})`}}>
        <div style={{display: 'flex', gap: 10 * u}}>
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} size={110 * u} color={accent} fill={Math.max(0, Math.min(1, filled - i))} />
          ))}
        </div>
        <div style={{fontWeight: 900, fontSize: 80 * u, color: ink}}>
          {filled.toFixed(1)} <span style={{fontWeight: 600, fontSize: 40 * u, color: theme.muted}}>from {count}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
