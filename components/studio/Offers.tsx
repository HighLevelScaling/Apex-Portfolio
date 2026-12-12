import Reveal from './Reveal';

const OFFERS = [
  {
    name: 'Free ad audit',
    kicker: 'Start here',
    points: ['Review of your live ads and account', "What's working, what's worn out", 'The first three things to test'],
    featured: false,
  },
  {
    name: 'Rebuild sprint',
    kicker: 'Fix what is live',
    points: ['Your weakest ads, rebuilt', 'Hooks, motion, captions, clear offer', 'Every size: Feed, Reels, Stories'],
    featured: true,
  },
  {
    name: 'Creative retainer',
    kicker: 'Never run out of ads',
    points: ['New versions every week', 'Testing in your ad account', 'Winners scaled, losers cut'],
    featured: false,
  },
];

export default function Offers() {
  return (
    <section className="px-5 py-28 md:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center">
          <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.35em] text-[#CCFF00]">Ways to work together</p>
          <h2 className="font-black uppercase leading-[0.9] tracking-tighter text-white" style={{ fontSize: 'clamp(2.6rem, 6vw, 5.5rem)' }}>
            Start with the audit.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-white/55">Every account is different, so pricing follows the audit. The audit itself is free.</p>
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {OFFERS.map((o, i) => (
            <Reveal key={o.name} delay={i * 0.1}>
              <div
                className={`flex h-full flex-col rounded-3xl border p-8 ${
                  o.featured ? 'border-[#CCFF00] bg-[#CCFF00]/[0.06] shadow-[0_0_80px_rgba(204,255,0,0.12)]' : 'border-white/10 bg-white/[0.03]'
                }`}
              >
                <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#CCFF00]">{o.kicker}</span>
                <h3 className="mt-4 text-3xl font-black text-white">{o.name}</h3>
                <ul className="mt-8 flex-1 space-y-4">
                  {o.points.map((p) => (
                    <li key={p} className="flex gap-3 text-white/70">
                      <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#CCFF00] text-[11px] font-black text-black">✓</span>
                      {p}
                    </li>
                  ))}
                </ul>
                <a
                  href="#audit"
                  className={`mt-10 rounded-full px-6 py-4 text-center text-sm font-black transition-transform hover:scale-[1.02] ${
                    o.featured ? 'bg-[#CCFF00] text-black' : 'border border-white/20 text-white hover:border-white/50'
                  }`}
                >
                  Book a free audit
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
