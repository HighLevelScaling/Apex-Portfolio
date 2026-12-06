import LoopVideo from './LoopVideo';
import Reveal from './Reveal';

export default function Formats() {
  return (
    <section className="px-5 py-28 md:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center">
          <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.35em] text-[#CCFF00]">Every placement</p>
          <h2 className="mx-auto max-w-4xl font-black uppercase leading-[0.9] tracking-tighter text-white" style={{ fontSize: 'clamp(2.6rem, 6vw, 5.5rem)' }}>
            One idea. Every screen.
          </h2>
        </Reveal>
        <div className="mt-16 flex flex-col items-center justify-center gap-10 lg:flex-row lg:items-end">
          <Reveal className="flex flex-col items-center">
            <div className="relative w-[250px] overflow-hidden rounded-[2.2rem] border-[9px] border-[#1a1a1a] bg-black shadow-[0_40px_100px_rgba(204,255,0,0.12)]">
              <div className="absolute left-1/2 top-2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-black" />
              <LoopVideo src="/studio/hero-vertical.mp4" poster="/studio/hero-vertical.jpg" className="aspect-[9/16] w-full object-cover" label="Vertical version for Reels, Stories and Shorts" />
            </div>
            <p className="mt-5 text-sm font-bold text-white">9:16 · Reels, Stories, Shorts</p>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col items-center">
            <div className="w-[300px] overflow-hidden rounded-2xl border border-white/10 bg-black">
              <LoopVideo src="/studio/tiles/AdCard.mp4" poster="/studio/tiles/AdCard.jpg" className="aspect-[4/5] w-full object-cover" label="Feed version" />
            </div>
            <p className="mt-5 text-sm font-bold text-white">4:5 · Feed</p>
          </Reveal>
          <Reveal delay={0.2} className="flex flex-col items-center">
            <div className="w-[420px] max-w-[90vw] rounded-t-xl border-[8px] border-b-0 border-[#1a1a1a] bg-black">
              <LoopVideo src="/studio/hero-16x9.mp4" poster="/studio/hero-poster.jpg" className="aspect-video w-full object-cover" label="Widescreen version for YouTube" />
            </div>
            <div className="h-3 w-[460px] max-w-[95vw] rounded-b-xl bg-[#1f1f1f]" />
            <p className="mt-5 text-sm font-bold text-white">16:9 · YouTube, website</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
