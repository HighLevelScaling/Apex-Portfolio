import {AbsoluteFill, random, useCurrentFrame, useVideoConfig} from 'remotion';
import type {ReactNode} from 'react';

export type FilmLookProps = {
  children?: ReactNode;
  /** 0 = neutral, 1 = full muted teal-grey grade. Only affects children. */
  grade?: number;
  grain?: number;
  vignette?: number;
  /** Letterbox bar height as a fraction of frame height (e.g. 0.1). 0 = off. */
  letterbox?: number;
};

/**
 * Cinematic finish: muted teal-grey grade (applied to children), animated film grain,
 * vignette and optional letterbox. With no children it renders as a transparent
 * overlay (grain + vignette + bars) for use in other editors.
 */
export const FilmLook: React.FC<FilmLookProps> = ({children, grade = 1, grain = 0.12, vignette = 0.55, letterbox = 0}) => {
  const frame = useCurrentFrame();
  const {height} = useVideoConfig();
  const seed = Math.floor(frame / 2);
  const gx = Math.round(random(`gx${seed}`) * 160);
  const gy = Math.round(random(`gy${seed}`) * 160);
  return (
    <AbsoluteFill>
      {children && (
        <AbsoluteFill style={{filter: `saturate(${1 - 0.35 * grade}) contrast(${1 + 0.08 * grade}) brightness(${1 - 0.06 * grade})`}}>
          {children}
          <AbsoluteFill style={{background: '#2f5d62', mixBlendMode: 'soft-light', opacity: 0.45 * grade}} />
        </AbsoluteFill>
      )}
      <AbsoluteFill
        style={{
          opacity: grain,
          mixBlendMode: 'overlay',
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundPosition: `${gx}px ${gy}px`,
        }}
      />
      <AbsoluteFill style={{background: `radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,${vignette}) 100%)`}} />
      {letterbox > 0 && (
        <>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: height * letterbox, background: '#000'}} />
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: height * letterbox, background: '#000'}} />
        </>
      )}
    </AbsoluteFill>
  );
};
