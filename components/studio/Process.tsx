'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const STEPS = [
  ['Free ad audit', "We look at your ad account and the creative you're running now. You get a clear list of what's working, what's worn out and what to test first."],
  ['Rebuild', 'We remake your weakest ads with hooks, motion, captions and a clear offer, sized for Feed, Reels and Stories.'],
  ['Test every week', 'New versions go live in your ad account each week, each one testing a single idea: a hook, an angle or an offer.'],
  ['Scale the winners', 'What wins gets more budget and becomes the base for the next round. What loses gets cut fast.'],
];

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const height = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="process" className="relative overflow-x-clip px-5 py-28 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.35em] text-[#CCFF00]">How it works</p>
          <h2 className="font-black uppercase leading-[0.9] tracking-tighter text-white" style={{ fontSize: 'clamp(2.6rem, 6vw, 5.5rem)' }}>
            A system, <span className="text-white/30">not a one-off.</span>
          </h2>
          <p className="mt-8 max-w-md text-white/55">
            Most brands refresh creative when sales dip. We refresh it before they do, every week, with numbers deciding what stays.
          </p>
        </div>

        <div ref={ref} className="relative pl-10">
          <div className="absolute bottom-0 left-[11px] top-0 w-[2px] bg-white/10" />
          <motion.div className="absolute left-[11px] top-0 w-[2px] bg-[#CCFF00] shadow-[0_0_20px_#CCFF00]" style={{ height }} />
          {STEPS.map(([title, body], i) => (
            <motion.div
              key={title}
              className="relative pb-16 last:pb-0"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-120px' }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="absolute -left-10 top-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#CCFF00] bg-[#050505] text-[10px] font-black text-[#CCFF00]">
                {i + 1}
              </span>
              <h3 className="text-3xl font-black text-white md:text-4xl">{title}</h3>
              <p className="mt-4 max-w-lg text-lg leading-relaxed text-white/55">{body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
