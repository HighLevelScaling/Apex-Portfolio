import LoopVideo from './LoopVideo';
import Reveal from './Reveal';

const SERVICES = [
  {
    tag: '01',
    title: 'Ad rebuilds',
    body: "Send us an ad that isn't working. We rebuild it with a scroll-stopping hook, the product in motion, captions and a clear offer, in every size Meta needs.",
    tile: 'Svc-Rebuild',
  },
  {
    tag: '02',
    title: 'Weekly creative testing',
    body: "Fresh versions every week, launched in your ad account. We keep what wins, cut what doesn't, and put more budget behind the winners.",
    tile: 'MetricCard',
  },
  {
    tag: '03',
    title: 'YouTube motion graphics',
    body: 'Callouts, kinetic text, captions and transitions that keep viewers watching. Built from our motion library and matched to your brand.',
    tile: 'Svc-YouTube',
  },
];

export default function Services() {
  return (
    <section id="services" className="px-5 py-28 md:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.35em] text-[#CCFF00]">What we do</p>
          <h2 className="max-w-4xl font-black uppercase leading-[0.9] tracking-tighter text-white" style={{ fontSize: 'clamp(2.6rem, 6vw, 5.5rem)' }}>
            Creative that earns the click.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.1}>
              <article className="group h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-colors hover:border-[#CCFF00]/60">
                <div className="relative aspect-video overflow-hidden">
                  <LoopVideo
                    src={`/studio/tiles/${s.tile}.mp4`}
                    poster={`/studio/tiles/${s.tile}.jpg`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    label={`${s.title} example`}
                  />
                </div>
                <div className="p-7">
                  <span className="text-xs font-black text-[#CCFF00]">{s.tag}</span>
                  <h3 className="mt-3 text-2xl font-black text-white">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/55">{s.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
