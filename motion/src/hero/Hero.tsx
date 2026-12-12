import {AbsoluteFill, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {HeroAudio} from './HeroAudio';
import {theme} from '../theme';
import {clamp, useUnit} from '../lib/anim';
import {AdCard} from '../templates/AdCard';
import {BarCompare} from '../templates/BarCompare';
import {Callout} from '../templates/Callout';
import {Checklist} from '../templates/Checklist';
import {CTAButton} from '../templates/CTAButton';
import {HookPunch} from '../templates/HookPunch';
import {KineticHeadline} from '../templates/KineticHeadline';
import {LogoReveal} from '../templates/LogoReveal';
import {SplitCompare} from '../templates/SplitCompare';
import {WordCaptions} from '../templates/WordCaptions';
import {AccentWipe, GlitchFlash, IrisZoom} from '../templates/Transitions';

export const HERO_FPS = 30;
export const HERO_DURATION = 900; // 30s

const clip = (name: string) => staticFile(`clips/${name}.mp4`);

/** Full-bleed AI clip with optional darkening so overlays stay readable. */
const Footage: React.FC<{name: string; dim?: number; rate?: number}> = ({name, dim = 0, rate = 1}) => (
  <AbsoluteFill>
    <OffthreadVideo src={clip(name)} muted playbackRate={rate} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    {dim > 0 && <AbsoluteFill style={{background: `rgba(5,5,5,${dim})`}} />}
  </AbsoluteFill>
);

const Kicker: React.FC<{text: string}> = ({text}) => {
  const frame = useCurrentFrame();
  const u = useUnit();
  const {width, height} = useVideoConfig();
  const vertical = height > width;
  return (
    <div style={{position: 'absolute', top: (vertical ? 300 : 70) * u, left: 60 * u, right: 60 * u, textAlign: 'center', fontFamily: theme.sans, fontWeight: 800, fontSize: 54 * u, color: theme.ink, opacity: interpolate(frame, [0, 10], [0, 1], clamp)}}>
      {text}
    </div>
  );
};

/** Three "good" variants fanning out: the weekly creative-testing pitch. */
const VariantsWall: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const vertical = height > width;
  const media = ['sneaker-explode', 'espresso-pour', 'street-walk'];
  const captions = ['Built for the run you skip.', 'Your 3pm, upgraded.', 'Night shift, new fit.'];
  return (
    <AbsoluteFill style={{background: theme.bg}}>
      {media.map((m, i) => {
        const spread = interpolate(frame, [0, 18], [0, 1], clamp);
        const x = (i - 1) * (vertical ? 250 : 560) * spread;
        const rot = (i - 1) * (vertical ? 7 : 4) * spread;
        return (
          <AbsoluteFill key={m} style={{transform: `translateX(${x}px) rotate(${rot}deg)`, zIndex: i === 1 ? 2 : 1}}>
            <Sequence from={i * 4} layout="none">
              <AdCard brand="Example Co." caption={captions[i]} mediaSrc={clip(m)} ctrFrom={0.9} ctrTo={1.4 + i * 0.6} variant="good" scale={vertical ? 0.72 : 0.82} />
            </Sequence>
          </AbsoluteFill>
        );
      })}
      <Kicker text="Fresh variants every week. Tested in your ad account." />
    </AbsoluteFill>
  );
};

export type HeroProps = {
  /** Which licensed SFX copies to use; omit for a silent render. */
  sfxSet?: 'h' | 'v';
};

export const Hero: React.FC<HeroProps> = ({sfxSet}) => {
  const {width, height} = useVideoConfig();
  const vertical = height > width;
  return (
  <AbsoluteFill style={{background: theme.bg}}>
    {sfxSet && <HeroAudio sfxSet={sfxSet} />}
    {/* 0–2.5s: the problem */}
    <Sequence durationInFrames={80}>
      <Footage name="phone-scroll" dim={0.55} rate={1.3} />
      <HookPunch line1="Scrolled past." line2="That's where most ads end up." />
    </Sequence>

    {/* 2.7–6.3s: a tired ad bleeding clicks */}
    <Sequence from={80} durationInFrames={110}>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, #1a1a1a, #050505 70%)'}} />
      <AdCard brand="Example Co." caption="Check out our new product!! Link in bio." mediaSrc={clip('product-bottle')} ctrFrom={1.9} ctrTo={0.4} variant="bad" scale={0.95} />
    </Sequence>
    <Sequence from={182} durationInFrames={12}>
      <GlitchFlash />
    </Sequence>

    {/* 6.3–9.5s: the promise */}
    <Sequence from={188} durationInFrames={100}>
      <Footage name="particle-wave" dim={0.35} />
      <KineticHeadline text="We rebuild your ads to stop the scroll" highlight={['stop']} framesPerWord={4} />
    </Sequence>
    <Sequence from={278} durationInFrames={20}>
      <AccentWipe />
    </Sequence>

    {/* 9.5–13s: motion product shots + callouts */}
    <Sequence from={288} durationInFrames={105}>
      <Footage name="sneaker-explode" />
      <Sequence from={30} layout="none">
        <Callout label="Product in motion" x={0.52} y={0.5} side="right" />
      </Sequence>
    </Sequence>

    {/* 13–16s: before / after */}
    <Sequence from={393} durationInFrames={90}>
      <SplitCompare leftSrc={staticFile('clips/product-bottle-flat.jpg')} rightSrc={clip('product-bottle')} leftLabel="YOUR AD" rightLabel="REBUILT" />
      <Sequence from={40} layout="none">
        {vertical ? <Callout label="Lit to sell" x={0.57} y={0.45} side="right" /> : <Callout label="Lit to sell" x={0.74} y={0.42} side="left" />}
      </Sequence>
    </Sequence>

    {/* 16–19s: captions that hold attention */}
    <Sequence from={483} durationInFrames={90}>
      <Footage name="espresso-pour" dim={0.15} />
      <WordCaptions text="Motion graphics and captions that keep them watching" framesPerWord={8} />
    </Sequence>
    <Sequence from={563} durationInFrames={20}>
      <AccentWipe />
    </Sequence>

    {/* 19.4–22.4s: volume */}
    <Sequence from={573} durationInFrames={90}>
      <VariantsWall />
    </Sequence>

    {/* 22.1–24.6s: testing, not guessing */}
    <Sequence from={663} durationInFrames={75}>
      <AbsoluteFill style={{background: theme.bg}} />
      <BarCompare title="CTR by variant: keep the winner, scale it" bars={[{label: 'Var A', value: 0.9}, {label: 'Var B', value: 1.6}, {label: 'Var C', value: 2.4}, {label: 'Var D', value: 1.2}]} suffix="%" decimals={1} />
    </Sequence>
    <Sequence from={726} durationInFrames={24}>
      <IrisZoom />
    </Sequence>

    {/* 24.6–26.5s: what's included */}
    <Sequence from={738} durationInFrames={60}>
      <Footage name="editor-desk" dim={0.7} />
      <Checklist items={['Scroll-stopping hooks', 'Motion graphics + captions', 'Weekly A/B testing']} framesPerItem={8} />
    </Sequence>

    {/* 26.6–30s: brand + CTA */}
    <Sequence from={798} durationInFrames={50}>
      <Footage name="ink-bloom" dim={0.55} />
      <LogoReveal wordmark="APEX" tagline="Ads that stop the scroll." />
    </Sequence>
    <Sequence from={848} durationInFrames={52}>
      <AbsoluteFill style={{background: theme.bg}} />
      <CTAButton text="Get a free ad audit" subtext="apexportfolio.me" />
    </Sequence>
  </AbsoluteFill>
  );
};
