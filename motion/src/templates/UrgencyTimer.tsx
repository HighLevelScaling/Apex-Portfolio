import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {theme, BrandProps} from '../theme';
import {useOutro, useSpringIn, useUnit} from '../lib/anim';

export type UrgencyTimerProps = BrandProps & {
  label: string;
  /** Starting time on the clock, in seconds. Only use for a real deadline. */
  startSeconds: number;
  /** Clock seconds that pass per video second (1 = real time). */
  speed?: number;
};

const pad = (n: number) => String(Math.max(0, Math.floor(n))).padStart(2, '0');

export const UrgencyTimer: React.FC<UrgencyTimerProps> = ({label, startSeconds, speed = 1, accent = theme.accent, ink = theme.ink}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const u = useUnit();
  const out = useOutro(8);
  const pop = useSpringIn(0);
  const left = Math.max(0, startSeconds - (frame / fps) * speed);
  const parts = [left / 3600, (left % 3600) / 60, left % 60].map(pad);
  const tick = (frame % fps) / fps;
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', opacity: out, fontFamily: theme.sans}}>
      <div style={{fontWeight: 700, fontSize: 44 * u, color: ink, letterSpacing: 6 * u, textTransform: 'uppercase', marginBottom: 24 * u, opacity: pop}}>{label}</div>
      <div style={{display: 'flex', gap: 22 * u, transform: `scale(${pop})`}}>
        {parts.map((p, i) => (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22 * u}}>
            <div style={{background: 'rgba(18,18,18,.92)', border: `${3 * u}px solid ${i === 2 ? accent : 'rgba(255,255,255,.12)'}`, borderRadius: 24 * u, padding: `${18 * u}px ${30 * u}px`, fontWeight: 900, fontSize: 140 * u, color: i === 2 ? accent : ink, fontVariantNumeric: 'tabular-nums', transform: i === 2 ? `scale(${1 + (1 - tick) * 0.04})` : undefined}}>
              {p}
            </div>
            {i < 2 && <div style={{fontWeight: 900, fontSize: 110 * u, color: theme.muted}}>:</div>}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
