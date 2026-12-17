import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {theme, BrandProps} from '../theme';

/** Opaque loopable background: perspective grid rushing toward camera with a horizon glow. */
export const GridBackground: React.FC<BrandProps & {speed?: number}> = ({accent = theme.accent, speed = 1}) => {
  const frame = useCurrentFrame();
  const {width, height, durationInFrames} = useVideoConfig();
  const cell = 120;
  // Offset loops exactly once per composition so the clip loops seamlessly.
  const offset = ((frame / durationInFrames) * cell * Math.max(1, Math.round(speed * 4))) % cell;
  return (
    <AbsoluteFill style={{background: theme.bg, overflow: 'hidden'}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 35% at 50% 52%, ${accent}40, transparent 70%)`}} />
      <div style={{position: 'absolute', left: '-50%', width: '200%', top: '50%', height: height, perspective: 400, perspectiveOrigin: '50% 0%'}}>
        <div style={{width: '100%', height: '300%', transform: 'rotateX(72deg)', transformOrigin: 'top', backgroundImage: `linear-gradient(${accent}99 2px, transparent 2px), linear-gradient(90deg, ${accent}99 2px, transparent 2px)`, backgroundSize: `${cell}px ${cell}px`, backgroundPosition: `0 ${offset}px`, maskImage: 'linear-gradient(to bottom, transparent, black 30%)', WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 25%)'}} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: '50%', height: 3, background: accent, boxShadow: `0 0 40px 8px ${accent}`, width}} />
    </AbsoluteFill>
  );
};
