import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import type {ReactNode} from 'react';

export type WhipCutProps = {
  /** Outgoing shot. */
  from: ReactNode;
  /** Incoming shot. */
  to: ReactNode;
  /** Frame the cut lands on. */
  at: number;
  /** Frames from start to end of the whip (centered on `at`). */
  length?: number;
  direction?: 'left' | 'right';
};

const BlurFilter: React.FC<{id: string; amount: number}> = ({id, amount}) => (
  <svg width="0" height="0" style={{position: 'absolute'}}>
    <filter id={id} x="-20%" y="0" width="140%" height="100%">
      <feGaussianBlur stdDeviation={`${amount} 0`} />
    </filter>
  </svg>
);

/**
 * Whip-pan cut: the outgoing shot whips out with horizontal motion blur and the
 * incoming shot whips in, so the cut hides inside the blur.
 */
export const WhipCut: React.FC<WhipCutProps> = ({from, to, at, length = 8, direction = 'left'}) => {
  const frame = useCurrentFrame();
  const {width} = useVideoConfig();
  const half = length / 2;
  const dir = direction === 'left' ? -1 : 1;
  const outP = interpolate(frame, [at - half, at], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.in(Easing.cubic)});
  const inP = interpolate(frame, [at, at + half], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const showingTo = frame >= at;
  const p = showingTo ? inP : outP;
  const blur = p * 60;
  const offset = showingTo ? -dir * p * width * 0.35 : dir * p * width * 0.35;
  const id = `whip-${at}`;
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
      <BlurFilter id={id} amount={blur} />
      <AbsoluteFill style={{transform: `translateX(${offset}px) scale(${1 + p * 0.08})`, filter: blur > 0.5 ? `url(#${id})` : undefined}}>
        {showingTo ? to : from}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
