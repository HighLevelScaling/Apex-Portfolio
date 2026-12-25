'use client';

import { useState } from 'react';
import { track } from '@vercel/analytics';
import { adFatigue } from '@/lib/ad-fatigue';
import Reveal from './Reveal';

const FIELDS = [
  ['spend', 'Monthly ad spend ($)', '100'],
  ['cpm', 'CPM: cost per 1,000 views ($)', '0.5'],
  ['bestCtr', 'Click rate when the ad was fresh (%)', '0.1'],
  ['currentCtr', 'Click rate now (%)', '0.1'],
] as const;

const whole = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const wholeDollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export default function FatigueCalculator() {
  const [values, setValues] = useState({ spend: '5000', cpm: '12', bestCtr: '1.8', currentCtr: '1.1' });
  const result = adFatigue({
    spend: Number(values.spend),
    cpm: Number(values.cpm),
    bestCtr: Number(values.bestCtr),
    currentCtr: Number(values.currentCtr),
  });

  function sendToForm() {
    track('calculator_to_audit');
    const notes = document.querySelector<HTMLTextAreaElement>('#audit textarea[name="message"]');
    if (!notes || !result) return;
    const line = `Calculator: ${dollars.format(Number(values.spend))}/mo spend, ${dollars.format(Number(values.cpm))} CPM, click rate ${values.bestCtr}% to ${values.currentCtr}%.`;
    const own = notes.value.split('\n').filter((l) => !l.startsWith('Calculator: ')).join('\n').trim();
    notes.value = [own, line].filter(Boolean).join('\n');
    const details = notes.closest('details');
    if (details) details.open = true;
  }

  return (
    <section id="calculator" className="px-5 py-28 md:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.35em] text-[#CCFF00]">Ad fatigue calculator</p>
          <h2 className="max-w-4xl font-black uppercase leading-[0.9] tracking-tighter text-white" style={{ fontSize: 'clamp(2.6rem, 6vw, 5.5rem)' }}>
            What is a tired ad costing you?
          </h2>
          <p className="mt-6 max-w-xl text-white/60">
            The numbers below are only an example. Swap in your own from Ads Manager.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          <div className="grid content-start gap-5 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:grid-cols-2 md:p-10">
            {FIELDS.map(([key, label, step]) => (
              <label key={key} className="flex flex-col justify-between gap-2">
                <span className="text-sm font-semibold text-white/70">{label}</span>
                <input
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step={step}
                  value={values[key]}
                  onChange={(e) => setValues((v) => ({ ...v, [key]: e.target.value }))}
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-xl font-black tabular-nums text-white outline-none focus:border-[#CCFF00]"
                />
              </label>
            ))}
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-[#CCFF00] bg-[#CCFF00]/[0.06] p-6 md:p-10">
            <div aria-live="polite">
              {!result && <p className="text-lg text-white/70">Enter numbers above zero, with click rates up to 100%.</p>}
              {result && !result.fatigued && (
                <p className="text-lg text-white/70">
                  Your click rate has not dropped, so this ad is not showing fatigue. You pay about{' '}
                  {dollars.format(result.currentCpc)} per click.
                </p>
              )}
              {result?.fatigued && (
                <>
                  <p className="text-5xl font-black tabular-nums tracking-tighter text-[#CCFF00] md:text-7xl">
                    {wholeDollars.format(result.excessSpend)}
                    <span className="text-xl md:text-2xl">/mo</span>
                  </p>
                  <p className="mt-3 text-white/70">extra spend for clicks your fresh ad would have bought for less.</p>
                  <dl className="mt-8 grid grid-cols-2 gap-6">
                    <div>
                      <dt className="text-sm text-white/60">Cost per click</dt>
                      <dd className="mt-1 text-xl font-black tabular-nums text-white">
                        {dollars.format(result.bestCpc)} → {dollars.format(result.currentCpc)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-sm text-white/60">Clicks lost per month</dt>
                      <dd className="mt-1 text-xl font-black tabular-nums text-white">{whole.format(result.lostClicks)}</dd>
                    </div>
                  </dl>
                </>
              )}
            </div>
            <div className="mt-8">
              <a
                href="#audit"
                onClick={sendToForm}
                className="inline-block rounded-full bg-[#CCFF00] px-7 py-4 text-sm font-black text-black transition-transform hover:scale-[1.02]"
              >
                Get a free audit with these numbers →
              </a>
              <p className="mt-4 text-xs text-white/55">Estimate only. Assumes your spend and CPM stay the same.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
