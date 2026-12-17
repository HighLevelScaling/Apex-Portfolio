'use client';

import { useCallback, useRef, useState } from 'react';
import LoopVideo from './LoopVideo';
import Reveal from './Reveal';

/** Drag (or use arrow keys) to compare the flat ad with the rebuilt one. */
export default function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const move = useCallback((clientX: number) => {
    const rect = box.current?.getBoundingClientRect();
    if (!rect) return;
    setPos(Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100)));
  }, []);

  return (
    <section className="px-5 py-28 md:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.35em] text-[#CCFF00]">Before / after</p>
            <h2 className="font-black uppercase leading-[0.9] tracking-tighter text-white" style={{ fontSize: 'clamp(2.6rem, 6vw, 5.5rem)' }}>
              Same product.<br />Built to sell.
            </h2>
          </div>
          <p className="max-w-sm text-white/55">
            The same shoe: a carpet snapshot on one side, a cinematic cut on the other. Drag the line.
          </p>
        </Reveal>

        <Reveal>
          <div
            ref={box}
            className="relative aspect-video w-full cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-3xl border border-white/10"
            onPointerDown={(e) => {
              dragging.current = true;
              (e.target as Element).setPointerCapture?.(e.pointerId);
              move(e.clientX);
            }}
            onPointerMove={(e) => dragging.current && move(e.clientX)}
            onPointerUp={() => (dragging.current = false)}
            onPointerCancel={() => (dragging.current = false)}
            onLostPointerCapture={() => (dragging.current = false)}
          >
            <LoopVideo src="/studio/sports-16x9.mp4" poster="/studio/sports-16x9.jpg" className="absolute inset-0 h-full w-full object-cover" label="The rebuilt ad: a cinematic running sequence with the shoe in motion" />
            <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/studio/shoe-before.jpg" alt="The original ad: a running shoe photographed on a living room carpet" className="h-full w-full object-cover" />
            </div>
            <span className="absolute left-5 top-5 rounded-full bg-black/60 px-4 py-2 text-xs font-black tracking-[0.2em] text-white">YOUR AD</span>
            <span className="absolute right-5 top-5 rounded-full bg-[#CCFF00] px-4 py-2 text-xs font-black tracking-[0.2em] text-black">REBUILT</span>
            <div className="absolute inset-y-0 w-1 bg-[#CCFF00] shadow-[0_0_30px_#CCFF00]" style={{ left: `calc(${pos}% - 2px)` }}>
              <button
                type="button"
                role="slider"
                aria-label="Compare before and after"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(pos)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowLeft') setPos((p) => Math.max(0, p - 5));
                  if (e.key === 'ArrowRight') setPos((p) => Math.min(100, p + 5));
                }}
                className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#CCFF00] text-lg font-black text-black"
              >
                ⇆
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
