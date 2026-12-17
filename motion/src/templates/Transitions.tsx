import {AbsoluteFill, interpolate, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {theme, BrandProps} from '../theme';
import {clamp, easeOut} from '../lib/anim';

/**
 * Transparent transitions: drop them on the cut point, centered on the cut.
 * Each fully covers the frame at its midpoint so the cut underneath is hidden.
 */

export const AccentWipe: React.FC<BrandProps> = ({accent = theme.accent}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const mid = durationInFrames / 2;
  const panel = (delay: number, color: string) => {
    const inP = interpolate(frame, [delay, mid], [0, 1], {...clamp, easing: easeOut});
    const outP = interpolate(frame, [mid, durationInFrames - delay], [0, 1], {...clamp, easing: easeOut});
    const left = frame < mid ? -130 + inP * 130 : outP * 130;
    return <AbsoluteFill style={{background: color, transform: `translateX(${left}%) skewX(-14deg) scaleX(1.3)`}} />;
  };
  return (
    <AbsoluteFill>
      {panel(0, accent)}
      {panel(3, '#050505')}
    </AbsoluteFill>
  );
};

export const GlitchFlash: React.FC<BrandProps> = ({accent = theme.accent}) => {
  const frame = useCurrentFrame();
  const {durationInFrames, height} = useVideoConfig();
  const mid = durationInFrames / 2;
  const strength = 1 - Math.abs(frame - mid) / mid;
  const slices = 14;
  return (
    <AbsoluteFill>
      {Array.from({length: slices}, (_, i) => {
        const r = random(`g${i}-${frame}`);
        const show = r < strength;
        const colors = [accent, '#FF2E88', '#00E5FF', '#FFFFFF', '#050505'];
        return (
          <div key={i} style={{position: 'absolute', left: 0, right: 0, top: (i / slices) * height, height: height / slices + 1, background: colors[Math.floor(random(`c${i}-${frame}`) * colors.length)], opacity: show ? 0.9 : 0, transform: `translateX(${(random(`x${i}-${frame}`) - 0.5) * 60}%)`}} />
        );
      })}
      <AbsoluteFill style={{background: '#fff', opacity: frame === Math.floor(mid) ? 1 : 0}} />
    </AbsoluteFill>
  );
};

export const IrisZoom: React.FC<BrandProps> = ({accent = theme.accent}) => {
  const frame = useCurrentFrame();
  const {durationInFrames, width, height} = useVideoConfig();
  const mid = durationInFrames / 2;
  const diag = Math.hypot(width, height);
  const grow = interpolate(frame, [0, mid], [0, diag / 2 + 20], {...clamp, easing: easeOut});
  const hole = interpolate(frame, [mid, durationInFrames], [0, diag / 2 + 20], {...clamp, easing: easeOut});
  const ring = Math.max(0, grow - hole);
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
      <div style={{width: hole * 2 + ring * 2, height: hole * 2 + ring * 2, borderRadius: '50%', boxSizing: 'border-box', border: `${ring}px solid ${accent}`}} />
    </AbsoluteFill>
  );
};
