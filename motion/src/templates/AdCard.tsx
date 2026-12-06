import {AbsoluteFill, Img, OffthreadVideo, interpolate, useCurrentFrame} from 'remotion';
import {theme, BrandProps} from '../theme';
import {clamp, easeOut, useSpringIn, useUnit} from '../lib/anim';

export type AdCardProps = BrandProps & {
  brand: string;
  caption: string;
  /** Image or video for the ad creative. Omit for a flat placeholder. */
  mediaSrc?: string;
  ctrFrom: number;
  ctrTo: number;
  /** 'bad' renders a dull, low-effort creative; 'good' a punchy one. */
  variant?: 'bad' | 'good';
  scale?: number;
};

/** Generic sponsored-post mock (no platform branding) with a live CTR readout. */
export const AdCard: React.FC<AdCardProps> = ({
  brand, caption, mediaSrc, ctrFrom, ctrTo, variant = 'bad', scale = 1, accent = theme.accent,
}) => {
  const frame = useCurrentFrame();
  const u = useUnit() * scale;
  const card = useSpringIn(0);
  const p = interpolate(frame, [15, 70], [0, 1], {...clamp, easing: easeOut});
  const ctr = ctrFrom + (ctrTo - ctrFrom) * p;
  const up = ctrTo >= ctrFrom;
  const W = 600 * u;
  const mediaStyle: React.CSSProperties = {width: '100%', height: '100%', objectFit: 'cover', filter: variant === 'bad' ? 'saturate(.15) brightness(1.55) contrast(.55) blur(1.5px)' : 'none'};
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
      <div style={{width: W, borderRadius: 28 * u, overflow: 'hidden', background: '#fff', fontFamily: theme.sans, boxShadow: `0 ${30 * u}px ${90 * u}px rgba(0,0,0,.6)`, transform: `translateY(${(1 - card) * 140 * u}px)`, opacity: card}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16 * u, padding: 22 * u}}>
          <div style={{width: 60 * u, height: 60 * u, borderRadius: '50%', background: variant === 'good' ? accent : '#cfcfcf'}} />
          <div>
            <div style={{fontWeight: 800, fontSize: 28 * u, color: '#111'}}>{brand}</div>
            <div style={{fontWeight: 400, fontSize: 22 * u, color: '#777'}}>Sponsored</div>
          </div>
        </div>
        <div style={{padding: `0 ${22 * u}px ${18 * u}px`, fontSize: 26 * u, color: '#222', lineHeight: 1.3}}>{caption}</div>
        <div style={{position: 'relative', width: W, height: W}}>
          {mediaSrc ? (
            /\.(mp4|webm|mov)$/i.test(mediaSrc) ? <OffthreadVideo src={mediaSrc} muted style={mediaStyle} /> : <Img src={mediaSrc} style={mediaStyle} />
          ) : (
            <AbsoluteFill style={{background: variant === 'bad' ? '#d9d9d9' : `linear-gradient(135deg, ${accent}, #050505)`, justifyContent: 'center', alignItems: 'center', fontSize: 40 * u, fontWeight: 700, color: variant === 'bad' ? '#9a9a9a' : '#050505'}}>
              {variant === 'bad' ? 'product_photo_final2.jpg' : ''}
            </AbsoluteFill>
          )}
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: `${20 * u}px ${22 * u}px`, background: '#f3f3f3'}}>
          <div style={{fontWeight: 700, fontSize: 26 * u, color: '#333'}}>Shop now</div>
          <div style={{fontWeight: 900, fontSize: 34 * u, color: up ? '#1a7f00' : theme.danger, fontVariantNumeric: 'tabular-nums'}}>
            CTR {ctr.toFixed(1)}% {up ? '▲' : '▼'}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
