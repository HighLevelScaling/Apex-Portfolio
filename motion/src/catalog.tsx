import React from 'react';
import {AccentWipe, GlitchFlash, IrisZoom} from './templates/Transitions';
import {AdCard} from './templates/AdCard';
import {BarCompare} from './templates/BarCompare';
import {Callout} from './templates/Callout';
import {Checklist} from './templates/Checklist';
import {CountUpStat} from './templates/CountUpStat';
import {CTAButton} from './templates/CTAButton';
import {GridBackground} from './templates/GridBackground';
import {FilmLook} from './templates/FilmLook';
import {HookPunch} from './templates/HookPunch';
import {KineticHeadline} from './templates/KineticHeadline';
import {LogoReveal} from './templates/LogoReveal';
import {LowerThird} from './templates/LowerThird';
import {MetricCard} from './templates/MetricCard';
import {OfferBurst} from './templates/OfferBurst';
import {RatingBadge} from './templates/RatingBadge';
import {SplitCompare} from './templates/SplitCompare';
import {Typewriter} from './templates/Typewriter';
import {UrgencyTimer} from './templates/UrgencyTimer';
import {WordCaptions} from './templates/WordCaptions';

export type CatalogEntry = {
  id: string;
  category: 'Text' | 'Data' | 'Conversion' | 'Product' | 'Transition' | 'Background';
  description: string;
  durationInFrames: number;
  component: React.FC<any>;
  defaultProps: Record<string, unknown>;
  /** Opaque templates are rendered as normal MP4 instead of transparent ProRes. */
  opaque?: boolean;
};

export const catalog: CatalogEntry[] = [
  {id: 'HookPunch', category: 'Text', description: 'Scroll-stopping opener: slam, shake, flash', durationInFrames: 75, component: HookPunch, defaultProps: {line1: 'Stop scrolling', line2: 'This changes your morning'}},
  {id: 'KineticHeadline', category: 'Text', description: 'Words spring in, key words on an accent block', durationInFrames: 75, component: KineticHeadline, defaultProps: {text: 'Ads that actually stop the scroll', highlight: ['stop']}},
  {id: 'WordCaptions', category: 'Text', description: 'Short-form captions, active word highlighted', durationInFrames: 90, component: WordCaptions, defaultProps: {text: 'Captions keep people watching even with the sound off'}},
  {id: 'Typewriter', category: 'Text', description: 'Typed line with blinking cursor', durationInFrames: 75, component: Typewriter, defaultProps: {text: 'Your best customers are one hook away.'}},
  {id: 'LowerThird', category: 'Text', description: 'Name and title bar', durationInFrames: 90, component: LowerThird, defaultProps: {name: 'Jordan Ellis', title: 'Founder, Example Co.'}},
  {id: 'Callout', category: 'Product', description: 'Feature callout with pulsing dot and leader line', durationInFrames: 75, component: Callout, defaultProps: {label: 'Breathable knit upper', x: 0.42, y: 0.58, side: 'right'}},
  {id: 'AdCard', category: 'Product', description: 'Generic sponsored-post mock with live CTR readout', durationInFrames: 90, component: AdCard, defaultProps: {brand: 'Example Co.', caption: 'Check out our new product! Link in bio.', ctrFrom: 1.8, ctrTo: 0.4, variant: 'bad'}},
  {id: 'SplitCompare', category: 'Product', description: 'Before/after wipe with labels (takes image or video)', durationInFrames: 75, component: SplitCompare, defaultProps: {}},
  {id: 'OfferBurst', category: 'Conversion', description: 'Spinning discount starburst', durationInFrames: 75, component: OfferBurst, defaultProps: {top: '30%', bottom: 'OFF'}},
  {id: 'CTAButton', category: 'Conversion', description: 'Button pop, cursor click, ripple', durationInFrames: 90, component: CTAButton, defaultProps: {text: 'Shop now', subtext: 'Free shipping over $50'}},
  {id: 'UrgencyTimer', category: 'Conversion', description: 'Countdown clock (real deadlines only)', durationInFrames: 75, component: UrgencyTimer, defaultProps: {label: 'Sale ends in', startSeconds: 2 * 3600 + 59 * 60 + 59}},
  {id: 'RatingBadge', category: 'Conversion', description: 'Stars fill to the rating (real ratings only)', durationInFrames: 75, component: RatingBadge, defaultProps: {rating: 4.8, count: '1,200+ reviews'}},
  {id: 'Checklist', category: 'Conversion', description: 'Benefits list with drawn checkmarks', durationInFrames: 90, component: Checklist, defaultProps: {title: 'Why it works', items: ['Hook in the first second', 'Product in motion', 'Clear offer and CTA']}},
  {id: 'CountUpStat', category: 'Data', description: 'Big number counts up with label', durationInFrames: 75, component: CountUpStat, defaultProps: {value: 12000, suffix: '+', label: 'Orders shipped'}},
  {id: 'MetricCard', category: 'Data', description: 'Ad KPI card: value, trend, sparkline', durationInFrames: 90, component: MetricCard, defaultProps: {label: 'Click-through rate', from: 0.6, to: 2.1, suffix: '%'}},
  {id: 'BarCompare', category: 'Data', description: 'Animated bar chart, top bar in accent', durationInFrames: 75, component: BarCompare, defaultProps: {title: 'CTR by variant', bars: [{label: 'A', value: 0.8}, {label: 'B', value: 1.4}, {label: 'C', value: 2.3}], suffix: '%'}},
  {id: 'LogoReveal', category: 'Text', description: 'Accent sweep leaves the wordmark behind', durationInFrames: 75, component: LogoReveal, defaultProps: {wordmark: 'APEX', tagline: 'Ads that stop the scroll.'}},
  {id: 'AccentWipe', category: 'Transition', description: 'Two-tone diagonal wipe (center on the cut)', durationInFrames: 20, component: AccentWipe, defaultProps: {}},
  {id: 'GlitchFlash', category: 'Transition', description: 'RGB slice glitch with white flash', durationInFrames: 12, component: GlitchFlash, defaultProps: {}},
  {id: 'IrisZoom', category: 'Transition', description: 'Accent ring grows to cover, then opens', durationInFrames: 24, component: IrisZoom, defaultProps: {}},
  {id: 'FilmLook', category: 'Background', description: 'Film grain, vignette and letterbox overlay (wrap footage to also grade it)', durationInFrames: 60, component: FilmLook, defaultProps: {letterbox: 0.08}},
  {id: 'GridBackground', category: 'Background', description: 'Perspective grid with horizon glow, loops', durationInFrames: 120, component: GridBackground, defaultProps: {}, opaque: true},
];

export const formats = [
  {id: 'Landscape', width: 1920, height: 1080},
  {id: 'Vertical', width: 1080, height: 1920},
  {id: 'Feed', width: 1080, height: 1350},
] as const;
