'use client';

import { animate, motion, useInView, useMotionValue, useTransform } from 'framer-motion';
import { useEffect, useRef } from 'react';
import Reveal from './Reveal';

const FEED = [
  'from-fuchsia-500/70 to-orange-400/70',
  'from-sky-400/70 to-indigo-500/70',
  'from-emerald-400/70 to-teal-600/70',
  'from-amber-300/70 to-rose-500/70',
  'from-violet-500/70 to-blue-400/70',
  'from-lime-300/70 to-emerald-500/70',
];

const PROBLEMS = [
  ['Same creative for months', 'People have seen it. They scroll past on autopilot.'],
  ['No hook in the first second', 'If the opening frame looks like every other post, the ad is already over.'],
  ['No time to test', 'One new ad a quarter is a guess, not a system.'],
];

function FeedCard({ gradient }: { gradient: string }) {
  return (
    <div className="mb-3 overflow-hidden rounded-xl bg-white/[0.06]">
      <div className="flex items-center gap-2 p-2.5">
        <div className="h-6 w-6 rounded-full bg-white/20" />
        <div className="h-2 w-20 rounded bg-white/20" />
      </div>
      <div className={`aspect-square bg-gradient-to-br ${gradient}`} />
    </div>
  );
}

export default function ScrollProblem() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const ctr = useMotionValue(1.9);
  const ctrText = useTransform(ctr, (v) => `${v.toFixed(1)}%`);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(ctr, 0.4, { duration: 3.2, ease: 'easeOut', delay: 0.6 });
    return () => controls.stop();
  }, [inView, ctr]);

  return (
    <section className="relative overflow-hidden px-5 py-28 md:px-8 md:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <div>
          <Reveal>
            <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.35em] text-[#CCFF00]">The problem</p>
            <h2 className="font-black uppercase leading-[0.9] tracking-tighter text-white" style={{ fontSize: 'clamp(2.6rem, 6vw, 5.5rem)' }}>
              Your ad gets <span className="text-white/30">one second.</span>
            </h2>
          </Reveal>
          <div className="mt-12 space-y-8">
            {PROBLEMS.map(([title, body], i) => (
              <Reveal key={title} delay={0.1 * i}>
                <div className="flex gap-5 border-l-2 border-white/10 pl-6 transition-colors hover:border-[#CCFF00]">
                  <div>
                    <h3 className="text-xl font-bold text-white">{title}</h3>
                    <p className="mt-2 text-white/55">{body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Phone with an endless feed and one tired ad bleeding clicks */}
        <div ref={ref} className="relative mx-auto w-full max-w-[340px]">
          <div className="absolute -inset-10 rounded-full bg-[#CCFF00]/10 blur-3xl" />
          <div className="relative h-[620px] overflow-hidden rounded-[2.6rem] border-[10px] border-[#1a1a1a] bg-[#0b0b0b] shadow-2xl">
            <div className="absolute left-1/2 top-2 z-20 h-6 w-28 -translate-x-1/2 rounded-full bg-black" />
            <div className="feed-scroll p-3 pt-12">
              {[...FEED, ...FEED].map((g, i) => (
                <FeedCard key={i} gradient={g} />
              ))}
            </div>
            <motion.div
              className="absolute inset-x-3 top-[96px] z-10 overflow-hidden rounded-xl bg-white shadow-[0_30px_80px_rgba(0,0,0,.7)]"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.3, type: 'spring', damping: 16 }}
            >
              <div className="flex items-center gap-2 p-3">
                <div className="h-8 w-8 rounded-full bg-neutral-300" />
                <div>
                  <div className="text-xs font-bold text-neutral-900">Example Co.</div>
                  <div className="text-[10px] text-neutral-500">Sponsored</div>
                </div>
              </div>
              <div className="px-3 pb-2 text-xs text-neutral-700">New candles in stock!! Link in bio.</div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/studio/bad-ad-candle.jpg"
                alt="A low-effort product photo: a candle on a cluttered kitchen counter"
                className="aspect-square w-full object-cover"
                loading="lazy"
              />
              <div className="flex items-center justify-between bg-neutral-100 px-3 py-2.5">
                <span className="text-xs font-bold text-neutral-700">Shop now</span>
                <span className="text-sm font-black tabular-nums text-[#FF3B5C]">
                  CTR <motion.span>{ctrText}</motion.span> ▼
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
