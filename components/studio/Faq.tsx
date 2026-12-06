import Reveal from './Reveal';

export const FAQS = [
  ['Do I need to film anything?', "No. We work from your product photos, existing videos and current ads. If you have footage, we'll use it."],
  ['Do you use AI?', 'Yes, to make product shots, backgrounds and versions faster. We never use AI people posing as real customers, and we never invent reviews or results. Every claim in your ads stays true.'],
  ['Who owns the ads and the ad account?', 'You do. We work in your ad account with your permission, and every file we make is yours.'],
  ['Which platforms do you cover?', 'Facebook and Instagram first: Feed, Reels and Stories. The same creative also exports for YouTube Shorts, TikTok and YouTube.'],
  ['What does it cost?', 'It depends on how many ads you run and how often you want new ones. The audit is free, and we quote after it.'],
  ['Do you edit YouTube videos too?', 'Yes. We add motion graphics, captions, callouts and transitions to creator and brand videos.'],
];

export default function Faq() {
  return (
    <section id="faq" className="px-5 py-28 md:px-8">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.35em] text-[#CCFF00]">FAQ</p>
          <h2 className="font-black uppercase leading-[0.9] tracking-tighter text-white" style={{ fontSize: 'clamp(2.6rem, 6vw, 5rem)' }}>
            Straight answers.
          </h2>
        </Reveal>
        <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
          {FAQS.map(([q, a]) => (
            <details key={q} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-bold text-white md:text-xl">
                {q}
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 text-[#CCFF00] transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 max-w-2xl leading-relaxed text-white/60">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
