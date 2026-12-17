import {Audio, Sequence, interpolate, staticFile, useVideoConfig} from 'remotion';

/** Voiceover lines: file, start (seconds). Timed to the hero's scenes. */
export const VO: {file: string; at: number}[] = [
  {file: 'vo0.wav', at: 0.25}, // Your ads are getting scrolled past.
  {file: 'vo1.wav', at: 2.8}, // Flat creative. Falling clicks. Wasted spend.
  {file: 'vo2.wav', at: 6.6}, // We rebuild your ads to stop the scroll.
  {file: 'vo3.wav', at: 9.9}, // Products in motion.
  {file: 'vo4.wav', at: 13.2}, // Same product. Built to sell.
  {file: 'vo5.wav', at: 16.6}, // Captions that keep them watching.
  {file: 'vo6.wav', at: 19.3}, // Fresh variants every week, tested in your ad account.
  {file: 'vo8.wav', at: 26.75}, // Apex. Get your free ad audit.
];

const VO_LEN: Record<string, number> = {
  'vo0.wav': 1.85, 'vo1.wav': 3.4, 'vo2.wav': 2.0, 'vo3.wav': 1.81, 'vo4.wav': 3.27, 'vo5.wav': 2.68, 'vo6.wav': 4.65, 'vo8.wav': 3.19,
};

/** Sound effects: [file stem, start seconds, volume]. */
const SFX: [string, number, number][] = [
  ['sfx-impact', 0.15, 0.9],
  ['sfx-whoosh', 5.7, 0.5],
  ['sfx-whoosh', 8.9, 0.45],
  ['sfx-whoosh', 18.4, 0.45],
  ['sfx-impact', 26.6, 0.6],
  ['sfx-click', 29.35, 0.8],
];

/**
 * Music + voiceover + SFX. `sfxSet` picks the downloaded SFX copies for this
 * output (each licensed sound download covers one video, so the landscape and
 * vertical cuts use separate downloads).
 */
export const HeroAudio: React.FC<{sfxSet: 'h' | 'v'}> = ({sfxSet}) => {
  const {fps, durationInFrames} = useVideoConfig();
  // Duck the music under the voice.
  const musicVolume = (f: number) => {
    const t = f / fps;
    const speaking = VO.some((v) => t > v.at - 0.15 && t < v.at + (VO_LEN[v.file] ?? 2) + 0.15);
    const fadeOut = interpolate(f, [durationInFrames - 15, durationInFrames], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    return (speaking ? 0.28 : 0.7) * fadeOut;
  };
  return (
    <>
      <Audio src={staticFile('audio/music.mp3')} volume={musicVolume} />
      {VO.map((v) => (
        <Sequence key={v.file} from={Math.round(v.at * fps)} layout="none">
          <Audio src={staticFile(`audio/${v.file}`)} volume={1} />
        </Sequence>
      ))}
      {SFX.map(([stem, at, vol], i) => (
        <Sequence key={i} from={Math.round(at * fps)} layout="none">
          <Audio src={staticFile(`audio/${stem}-${sfxSet}.mp3`)} volume={vol} />
        </Sequence>
      ))}
    </>
  );
};
