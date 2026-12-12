import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {theme, BrandProps} from '../theme';
import {clamp, easeOut, useOutro, useUnit} from '../lib/anim';

export type ChecklistProps = BrandProps & {title?: string; items: string[]; framesPerItem?: number};

export const Checklist: React.FC<ChecklistProps> = ({title, items, framesPerItem = 10, accent = theme.accent, ink = theme.ink}) => {
  const frame = useCurrentFrame();
  const u = useUnit();
  const out = useOutro(8);
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', opacity: out, fontFamily: theme.sans}}>
      <div>
        {title && <div style={{fontWeight: 900, fontSize: 72 * u, color: ink, marginBottom: 40 * u, opacity: interpolate(frame, [0, 8], [0, 1], clamp)}}>{title}</div>}
        {items.map((item, i) => {
          const d = 6 + i * framesPerItem;
          const slide = interpolate(frame, [d, d + 12], [0, 1], {...clamp, easing: easeOut});
          const check = interpolate(frame, [d + 6, d + 14], [0, 1], clamp);
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 30 * u, marginBottom: 30 * u, opacity: slide, transform: `translateX(${(1 - slide) * -80 * u}px)`}}>
              <svg width={70 * u} height={70 * u} viewBox="0 0 24 24">
                <rect x="1" y="1" width="22" height="22" rx="6" fill={accent} />
                <path d="M6 12.5l4 4 8-9" fill="none" stroke="#050505" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - check} />
              </svg>
              <div style={{fontWeight: 700, fontSize: 60 * u, color: ink}}>{item}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
