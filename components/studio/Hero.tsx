'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const WORDS = ['Ads', 'that', 'stop', 'the', 'scroll.'];

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  // Pick the cut that fits the screen: vertical on phones, widescreen elsewhere.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const portrait = window.matchMedia('(max-aspect-ratio: 4/5)').matches;
    video.src = portrait ? '/studio/hero-vertical.mp4' : '/studio/hero-16x9.mp4';
    if (portrait) video.poster = '/studio/hero-vertical.jpg';
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.play().catch(() => {});
    }
  }, []);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    if (muted) {
      // Restart from the top so the voiceover makes sense with sound on.
      video.currentTime = 0;
      video.muted = false;
      video.play().catch(() => {});
    } else {
      video.muted = true;
    }
    setMuted(!muted);
  };

  return (
    <section id="top" className="relative flex min-h-[100svh] items-end overflow-hidden">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        poster="/studio/hero-poster.jpg"
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="APEX showreel: a tired ad rebuilt with motion graphics, captions and weekly variant testing"
      />
      {/* Readability gradients */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/55 to-[#050505]/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/85 via-[#050505]/30 to-transparent" />
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.07]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 pt-32 md:px-8 md:pb-24">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/70 backdrop-blur sm:text-[11px] sm:tracking-[0.3em]"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#CCFF00]" />
          Ad creative studio for Meta ads
        </motion.p>

        <h1 className="max-w-5xl font-black uppercase leading-[0.88] tracking-tighter text-white" style={{ fontSize: 'clamp(3.2rem, 10vw, 9.5rem)' }}>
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
          className="mt-8 max-w-xl text-base leading-relaxed text-white/70 md:text-lg"
        >
          We rebuild your Facebook and Instagram ads with motion, hooks and captions, then test
          fresh versions every week so you keep the winners and cut the rest.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-10 flex flex-wrap items-center gap-3"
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
          <button
            type="button"
            onClick={toggleSound}
            className="inline-flex items-center gap-2 rounded-full px-4 py-4 text-sm font-semibold text-white/70 transition-colors hover:text-white"
            aria-pressed={!muted}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 5L6 9H2v6h4l5 4V5z" />
              {muted ? <path d="M23 9l-6 6M17 9l6 6" /> : <path d="M15.5 8.5a5 5 0 010 7M19 5a10 10 0 010 14" />}
            </svg>
            {muted ? 'Watch with sound' : 'Mute'}
          </button>
        </motion.div>

        <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 text-[11px] font-bold uppercase tracking-[0.25em] text-white/45">
          <span>Reels · Stories · Feed · Shorts</span>
          <span className="hidden sm:inline">Weekly creative tests</span>
          <span className="hidden sm:inline">Your brand, motion-first</span>
        </div>
      </div>
    </section>
  );
}
