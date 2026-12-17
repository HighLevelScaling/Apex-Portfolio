import {interpolate, spring, useCurrentFrame, useVideoConfig, Easing} from 'remotion';

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** Scale unit: 1 at 1080px on the short side, so templates work in 16:9, 9:16 and 4:5. */
export const useUnit = () => {
  const {width, height} = useVideoConfig();
  return Math.min(width, height) / 1080;
};

export const useIsVertical = () => {
  const {width, height} = useVideoConfig();
  return height > width;
};

/** Spring from 0 to 1 starting at `delay` frames. */
export const useSpringIn = (delay = 0, damping = 14, mass = 0.6) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - delay, fps, config: {damping, mass}});
};

/** 1 → 0 over the last `frames` frames of the composition (exit). */
export const useOutro = (frames = 10) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  return interpolate(frame, [durationInFrames - frames, durationInFrames], [1, 0], {
    ...clamp,
    easing: Easing.in(Easing.cubic),
  });
};

export const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
