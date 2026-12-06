import {AbsoluteFill, OffthreadVideo, staticFile} from 'remotion';
import {catalog} from './catalog';
import {theme} from './theme';
import {LogoReveal} from './templates/LogoReveal';

/** Website preview tiles: a template over a branded backdrop (or a clip). */
export const showcase: {id: string; clip?: string; props?: Record<string, unknown>}[] = [
  {id: 'HookPunch', props: {line1: 'Stop scrolling', line2: 'This one is for you'}},
  {id: 'KineticHeadline'},
  {id: 'WordCaptions', clip: 'espresso-pour'},
  {id: 'Callout', clip: 'sneaker-explode', props: {label: 'Product in motion', x: 0.5, y: 0.52, side: 'right'}},
  {id: 'MetricCard'},
  {id: 'BarCompare'},
  {id: 'OfferBurst'},
  {id: 'CTAButton'},
  {id: 'AdCard', props: {brand: 'Example Co.', caption: 'Your 3pm, upgraded.', mediaSrc: staticFile('clips/espresso-pour.mp4'), ctrFrom: 0.8, ctrTo: 2.2, variant: 'good'}},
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
