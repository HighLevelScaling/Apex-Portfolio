import {AbsoluteFill, Easing, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {FilmLook} from './templates/FilmLook';

export type Shot = {
  clip: string;
  /** Seconds into the source clip to start from. */
  start?: number;
  rate?: number;
};

/** The 5-shot "cinematic sports cut": product first, people glimpsed, cuts hidden in whips. */
export const SPORTS_SHOTS: Shot[] = [
  {clip: 'run-laces', start: 1.0, rate: 1},
  {clip: 'run-pushoff', start: 1.6, rate: 1.1},
  {clip: 'run-strike', start: 0.9, rate: 1},
  {clip: 'run-promenade', start: 1.2, rate: 1.15},
  {clip: 'run-exit', start: 3.4, rate: 1},
];

export const SHOT_FRAMES = 34;
const WHIP = 8;

const BlurDefs: React.FC<{id: string; amount: number}> = ({id, amount}) => (
  <svg width="0" height="0" style={{position: 'absolute'}}>
    <filter id={id} x="-20%" y="0" width="140%" height="100%">
      <feGaussianBlur stdDeviation={`${amount} 0`} />
    </filter>
  </svg>
);

/** One shot that whips in at its start and whips out at its end (except the first/last). */
const WhipShot: React.FC<{shot: Shot; index: number; total: number}> = ({shot, index, total}) => {
  const frame = useCurrentFrame();
  const {fps, width} = useVideoConfig();
  const half = WHIP / 2;
  const isFirst = index === 0;
  const isLast = index === total - 1;
  const dir = index % 2 === 0 ? -1 : 1;
  const pin = isFirst ? 0 : interpolate(frame, [0, half], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const pout = isLast ? 0 : interpolate(frame, [SHOT_FRAMES - half, SHOT_FRAMES], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.in(Easing.cubic)});
  const p = Math.max(pin, pout);
  const offset = pin > 0 ? -dir * pin * width * 0.3 : dir * pout * width * 0.3;
  const id = `whip-shot-${index}`;
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
      <BlurDefs id={id} amount={p * 70} />
      <AbsoluteFill style={{transform: `translateX(${offset}px) scale(${1.04 + p * 0.1})`, filter: p > 0.02 ? `url(#${id})` : undefined}}>
        <OffthreadVideo
          src={staticFile(`clips/${shot.clip}.mp4`)}
          startFrom={Math.round((shot.start ?? 0) * fps)}
          playbackRate={shot.rate ?? 1}
          muted
          style={{width: '100%', height: '100%', objectFit: 'cover'}}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const SportsCut: React.FC<{shots?: Shot[]}> = ({shots = SPORTS_SHOTS}) => (
  <AbsoluteFill style={{background: '#000'}}>
    <FilmLook grade={0.5} grain={0.14} vignette={0.5}>
      {shots.map((shot, i) => (
        <Sequence key={i} from={i * SHOT_FRAMES} durationInFrames={SHOT_FRAMES}>
          <WhipShot shot={shot} index={i} total={shots.length} />
        </Sequence>
      ))}
    </FilmLook>
  </AbsoluteFill>
);

export const SPORTS_DURATION = SPORTS_SHOTS.length * SHOT_FRAMES;
