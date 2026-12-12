import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {theme, BrandProps} from '../theme';
import {clamp, easeOut, useOutro, useSpringIn, useUnit} from '../lib/anim';

export type CalloutProps = BrandProps & {
  label: string;
  /** Point to highlight, as a fraction of the frame (0–1). */
  x: number;
  y: number;
  side?: 'left' | 'right';
};

/** Product feature callout: pulsing dot, drawn leader line, label chip. */
export const Callout: React.FC<CalloutProps> = ({label, x, y, side = 'right', accent = theme.accent}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const u = useUnit();
  const out = useOutro(8);
  const px = x * width;
  const py = y * height;
  const dir = side === 'right' ? 1 : -1;
  const lineLen = 260 * u;
  const dot = useSpringIn(0, 10, 0.5);
  const draw = interpolate(frame, [6, 18], [0, 1], {...clamp, easing: easeOut});
  const chip = useSpringIn(16);
  const pulse = (frame % 30) / 30;
  const ex = px + dir * lineLen;
  const ey = py - lineLen * 0.45;
  // Keep the label chip inside the frame (approximate width from the text).
  const margin = 40 * u;
  const chipW = label.length * 24 * u + 52 * u;
  const chipLeft = side === 'right' ? Math.min(ex, width - margin - chipW) : Math.max(ex - chipW, margin);
  return (
    <AbsoluteFill style={{opacity: out}}>
      <svg width={width} height={height} style={{position: 'absolute'}}>
        <circle cx={px} cy={py} r={(14 + pulse * 40) * u} fill="none" stroke={accent} strokeWidth={3 * u} opacity={1 - pulse} />
        <circle cx={px} cy={py} r={12 * u * dot} fill={accent} />
        <polyline points={`${px},${py} ${px + dir * lineLen * 0.35},${ey} ${ex},${ey}`} fill="none" stroke={accent} strokeWidth={4 * u} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
      </svg>
      <div style={{position: 'absolute', top: ey, left: chipLeft, transform: `translateY(-50%) scale(${chip})`, transformOrigin: side === 'right' ? 'left center' : 'right center', background: accent, color: '#050505', fontFamily: theme.sans, fontWeight: 800, fontSize: 40 * u, padding: `${14 * u}px ${26 * u}px`, borderRadius: 999, whiteSpace: 'nowrap'}}>
        <span style={{color: '#050505'}}>{label}</span>
      </div>
    </AbsoluteFill>
  );
};
