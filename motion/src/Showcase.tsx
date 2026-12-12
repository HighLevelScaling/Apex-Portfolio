import {AbsoluteFill, OffthreadVideo, staticFile} from 'remotion';
import {catalog} from './catalog';
import {theme} from './theme';
import {LogoReveal} from './templates/LogoReveal';
import {HookPunch} from './templates/HookPunch';
import {LowerThird} from './templates/LowerThird';
import {WordCaptions} from './templates/WordCaptions';
import {FilmLook} from './templates/FilmLook';

/** Website preview tiles: a template over a branded backdrop (or a clip). */
export const showcase: {id: string; clip?: string; props?: Record<string, unknown>}[] = [
  {id: 'HookPunch', props: {line1: 'Stop scrolling', line2: 'This one is for you'}},
  {id: 'KineticHeadline'},
  {id: 'WordCaptions', clip: 'run-promenade', props: {text: "Run further on the days you don't feel like it", framesPerWord: 8}},
  {id: 'Callout', clip: 'run-laces', props: {label: 'Locks in your fit', x: 0.5, y: 0.55, side: 'right'}},
  {id: 'UrgencyTimer'},
  {id: 'BarCompare'},
  {id: 'OfferBurst'},
  {id: 'CTAButton'},
  {id: 'AdCard', props: {brand: 'Example Run Co.', caption: 'Grey morning. Still running.', mediaSrc: staticFile('clips/run-strike.mp4'), ctrFrom: 0.8, ctrTo: 2.2, variant: 'good'}},
];

export const ShowcaseTile: React.FC<{templateId: string; clip?: string; extra?: Record<string, unknown>}> = ({templateId, clip, extra}) => {
  const entry = catalog.find((c) => c.id === templateId)!;
  const C = entry.component;
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 40%, #161616, ${theme.bg} 70%)`}}>
      {clip && <OffthreadVideo src={staticFile(`clips/${clip}.mp4`)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />}
      {clip && <AbsoluteFill style={{background: 'rgba(5,5,5,.25)'}} />}
      <C {...entry.defaultProps} {...extra} />
    </AbsoluteFill>
  );
};

/** 1200x630 social share image. */
export const OgImage: React.FC = () => (
  <AbsoluteFill style={{background: theme.bg}}>
    <OffthreadVideo src={staticFile('clips/particle-wave.mp4')} muted style={{width: '100%', height: '100%', objectFit: 'cover', opacity: 0.55}} />
    <LogoReveal wordmark="APEX" tagline="Ads that stop the scroll." />
  </AbsoluteFill>
);

const Clip: React.FC<{name: string; dim?: number; start?: number}> = ({name, dim = 0, start = 0}) => (
  <AbsoluteFill>
    <OffthreadVideo src={staticFile(`clips/${name}.mp4`)} startFrom={start} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    {dim > 0 && <AbsoluteFill style={{background: `rgba(5,5,5,${dim})`}} />}
  </AbsoluteFill>
);

/** Services 01: an ad rebuild opener, hook over product action. */
export const ServiceRebuild: React.FC = () => (
  <AbsoluteFill style={{background: theme.bg}}>
    <FilmLook grade={0.4}>
      <Clip name="run-pushoff" dim={0.35} start={20} />
    </FilmLook>
    <HookPunch line1="Run the rain." line2="Built for grey mornings" />
  </AbsoluteFill>
);

/** Services 03: creator-style edit with a lower third and captions. */
export const ServiceYouTube: React.FC = () => (
  <AbsoluteFill style={{background: theme.bg}}>
    <FilmLook grade={0.3}>
      <Clip name="run-exit" dim={0.1} />
    </FilmLook>
    <LowerThird name="Day 12" title="5 am run club" />
    <WordCaptions text="Nobody claps for the first mile" framesPerWord={9} />
  </AbsoluteFill>
);
