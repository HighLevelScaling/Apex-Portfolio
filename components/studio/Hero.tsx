'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const WORDS = ['Ads', 'that', 'stop', 'the', 'scroll.'];

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const bgRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  // Phones get the vertical cut, everything else the widescreen cut.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const isPortrait = window.matchMedia('(max-width: 767px)').matches;
    video.src = isPortrait ? '/studio/hero-vertical.mp4' : '/studio/hero-16x9.mp4';
    video.poster = isPortrait ? '/studio/hero-vertical.jpg' : '/studio/hero-poster.jpg';
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.play().catch(() => {});
      bgRef.current?.play().catch(() => {});
    }
  }, []);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    if (muted) {
      // Restart so the voiceover plays from the top with sound on.
      video.currentTime = 0;
      video.muted = false;
      video.play().catch(() => {});
    } else {
      video.muted = true;
    }
    setMuted(!muted);
  };

  return (
    <section id="top" className="relative overflow-hidden">
      {/* Ambient background: slow particle field, kept dim so it never competes with the showreel. */}
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-40"
        src="/studio/bg-particles.mp4"
        poster="/studio/bg-particles.jpg"
        ref={bgRef}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/70 via-[#050505]/40 to-[#050505]" />
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.06]" />

      <div className="relative z-10 mx-auto grid min-h-[100svh] max-w-[100rem] items-center gap-12 px-5 pb-16 pt-28 md:px-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-12 xl:px-12">
        {/* Copy */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/70 backdrop-blur sm:text-[11px] sm:tracking-[0.3em]"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#CCFF00]" />
            Ad creative studio for Meta ads
          </motion.p>

          <h1 className="font-black uppercase leading-[0.88] tracking-tighter text-white" style={{ fontSize: 'clamp(2.8rem, 4.9vw, 5.8rem)' }}>
            {WORDS.map((word, i) => (
              <motion.span
                key={word}
                className="mr-[0.22em] inline-block"
                initial={{ opacity: 0, y: 60, filter: 'blur(12px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: 0.15 + i * 0.09, type: 'spring', damping: 14, mass: 0.6 }}
              >
                {word === 'stop' ? (
                  <span className="relative inline-block">
                    <motion.span
                      className="absolute -inset-x-[0.08em] inset-y-[0.04em] -skew-x-6 bg-[#CCFF00]"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: 0.6, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      style={{ originX: 0 }}
                    />
                    <span className="relative text-black">{word}</span>
                  </span>
                ) : (
                  word
                )}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.6 }}
            className="mt-7 max-w-md text-base leading-relaxed text-white/70 md:text-lg"
          >
            We rebuild your Facebook and Instagram ads with motion, hooks and captions, then test
            fresh versions every week so you keep the winners and cut the rest.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#audit"
              className="group inline-flex items-center gap-2 rounded-full bg-[#CCFF00] px-7 py-4 text-sm font-black text-black shadow-[0_0_60px_rgba(204,255,0,0.35)] transition-transform hover:scale-[1.03]"
            >
              Get a free ad audit
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#process"
              className="rounded-full border border-white/20 bg-black/30 px-7 py-4 text-sm font-bold text-white backdrop-blur transition-colors hover:border-white/50"
            >
              See how it works
            </a>
          </motion.div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-[11px] font-bold uppercase tracking-[0.25em] text-white/45">
            <span>Reels · Stories · Feed · Shorts</span>
            <span className="hidden sm:inline">Weekly creative tests</span>
          </div>
        </div>

        {/* Showreel: its own frame, nothing on top of it */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.35, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-[340px] md:max-w-none"
        >
          <div className="absolute -inset-6 rounded-[2.5rem] bg-[#CCFF00]/15 blur-3xl" />
          <div className="relative overflow-hidden rounded-[1.75rem] border border-white/15 bg-black shadow-[0_40px_120px_rgba(0,0,0,0.7)]">
            <video
              ref={videoRef}
              className="block aspect-[9/16] w-full cursor-pointer object-cover md:aspect-video"
              poster="/studio/hero-poster.jpg"
              muted
              loop
              playsInline
              preload="metadata"
              onClick={toggleSound}
              aria-label="APEX showreel: a tired ad rebuilt with motion graphics, captions and weekly variant testing"
            />
          </div>
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={!muted}
            className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-black/70 px-4 py-2.5 text-xs font-bold text-white backdrop-blur transition-colors hover:bg-black/90"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 5L6 9H2v6h4l5 4V5z" />
              {muted ? <path d="M23 9l-6 6M17 9l6 6" /> : <path d="M15.5 8.5a5 5 0 010 7M19 5a10 10 0 010 14" />}
            </svg>
            {muted ? 'Tap for sound' : 'Mute'}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
