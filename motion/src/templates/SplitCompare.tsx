import {AbsoluteFill, Img, OffthreadVideo, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {theme, BrandProps} from '../theme';
import {clamp, easeOut, useUnit} from '../lib/anim';

export type SplitCompareProps = BrandProps & {
  leftLabel?: string;
  rightLabel?: string;
  /** Image or video URL / staticFile() path. Omit to show placeholders. */
  leftSrc?: string;
  rightSrc?: string;
};

const Media: React.FC<{src?: string; dim?: boolean}> = ({src, dim}) => {
  const style: React.CSSProperties = {width: '100%', height: '100%', objectFit: 'cover', filter: dim ? 'saturate(.15) brightness(1.5) contrast(.55) blur(1.5px)' : 'none'};
  if (!src) {
    return <AbsoluteFill style={{background: dim ? 'linear-gradient(135deg,#2a2a2a,#151515)' : 'linear-gradient(135deg,#1d2b00,#050505 60%)'}} />;
  }
  return /\.(mp4|webm|mov)$/i.test(src) ? <OffthreadVideo src={src} muted style={style} /> : <Img src={src} style={style} />;
};

/** Before/after: the divider wipes in from the left and settles at center. */
export const SplitCompare: React.FC<SplitCompareProps> = ({leftLabel = 'BEFORE', rightLabel = 'AFTER', leftSrc, rightSrc, accent = theme.accent, ink = theme.ink}) => {
  const frame = useCurrentFrame();
  const {width} = useVideoConfig();
  const u = useUnit();
  const split = interpolate(frame, [0, 24], [1, 0.5], {...clamp, easing: easeOut});
  const labels = interpolate(frame, [20, 30], [0, 1], clamp);
  const chip = (text: string, hot: boolean): React.CSSProperties => ({
    position: 'absolute', top: 50 * u, padding: `${12 * u}px ${28 * u}px`, borderRadius: 999, fontFamily: theme.sans, fontWeight: 900, fontSize: 40 * u, letterSpacing: 4 * u,
    background: hot ? accent : 'rgba(0,0,0,.65)', color: hot ? '#050505' : ink, opacity: labels,
  });
  return (
    <AbsoluteFill>
      <Media src={rightSrc} />
      <AbsoluteFill style={{clipPath: `inset(0 ${(1 - split) * 100}% 0 0)`}}>
        <Media src={leftSrc} dim />
      </AbsoluteFill>
      <div style={{position: 'absolute', top: 0, bottom: 0, left: split * width - 4 * u, width: 8 * u, background: accent, boxShadow: `0 0 ${40 * u}px ${accent}`}} />
      <div style={{...chip(leftLabel, false), left: 50 * u}}>{leftLabel}</div>
      <div style={{...chip(rightLabel, true), right: 50 * u}}>{rightLabel}</div>
    </AbsoluteFill>
  );
};
