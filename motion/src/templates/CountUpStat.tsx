import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {theme, BrandProps} from '../theme';
import {clamp, easeOut, useOutro, useSpringIn, useUnit} from '../lib/anim';

export type CountUpStatProps = BrandProps & {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  countFrames?: number;
};

export const CountUpStat: React.FC<CountUpStatProps> = ({
  value, decimals = 0, prefix = '', suffix = '', label, countFrames = 40, accent = theme.accent, ink = theme.ink,
}) => {
  const frame = useCurrentFrame();
  const u = useUnit();
  const out = useOutro(8);
  const v = interpolate(frame, [4, 4 + countFrames], [0, value], {...clamp, easing: easeOut});
  const intro = useSpringIn(0);
  const lab = useSpringIn(countFrames * 0.6);
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', opacity: out, fontFamily: theme.sans}}>
      <div style={{fontWeight: 900, fontSize: 260 * u, color: accent, letterSpacing: -10 * u, lineHeight: 1, transform: `scale(${0.7 + intro * 0.3})`, fontVariantNumeric: 'tabular-nums'}}>
        {prefix}
        {v.toLocaleString('en-US', {minimumFractionDigits: decimals, maximumFractionDigits: decimals})}
        {suffix}
      </div>
      <div style={{marginTop: 16 * u, fontWeight: 600, fontSize: 48 * u, color: ink, letterSpacing: 6 * u, textTransform: 'uppercase', opacity: lab, transform: `translateY(${(1 - lab) * 30 * u}px)`}}>
        {label}
      </div>
    </AbsoluteFill>
  );
};
