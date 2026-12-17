import LoopVideo from './LoopVideo';
import Reveal from './Reveal';

const TILES = [
  ['HookPunch', 'Hooks'],
  ['KineticHeadline', 'Kinetic text'],
  ['WordCaptions', 'Captions'],
  ['Callout', 'Product callouts'],
  ['UrgencyTimer', 'Countdowns'],
  ['BarCompare', 'Charts'],
  ['OfferBurst', 'Offers'],
  ['CTAButton', 'Calls to action'],
  ['AdCard', 'Ad mockups'],
];

export default function Library() {
  return (
    <section id="library" className="relative overflow-hidden px-5 py-28 md:px-8">
      <div className="pointer-events-none absolute inset-x-0 top-1/3 h-96 bg-[radial-gradient(ellipse_at_center,rgba(204,255,0,0.08),transparent_60%)]" />
      <div className="relative mx-auto max-w-7xl">
        <Reveal className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.35em] text-[#CCFF00]">Motion library</p>
            <h2 className="font-black uppercase leading-[0.9] tracking-tighter text-white" style={{ fontSize: 'clamp(2.6rem, 6vw, 5.5rem)' }}>
              Built for speed.<br />Matched to you.
            </h2>
          </div>
          <p className="max-w-sm text-white/55">
            Our own library of 23 motion graphics, built for ads. Every piece takes your colors and copy and
            exports for Feed, Reels, Stories and YouTube, so new versions ship fast.
          </p>
        </Reveal>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TILES.map(([id, label], i) => (
            <Reveal key={id} delay={(i % 3) * 0.08}>
              <figure className="group relative overflow-hidden rounded-2xl border border-white/10 bg-black">
                <LoopVideo src={`/studio/tiles/${id}.mp4`} poster={`/studio/tiles/${id}.jpg`} className="aspect-video w-full object-cover" label={`${label} template preview`} />
                <figcaption className="absolute bottom-3 left-3 rounded-full bg-black/70 px-3 py-1.5 text-[11px] font-bold text-white/80 backdrop-blur">
                  {label}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
