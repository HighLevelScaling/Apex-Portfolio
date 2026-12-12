import Link from 'next/link';
import Nav from '@/components/studio/Nav';
import Hero from '@/components/studio/Hero';
import ScrollProblem from '@/components/studio/ScrollProblem';
import BeforeAfter from '@/components/studio/BeforeAfter';
import Services from '@/components/studio/Services';
import Process from '@/components/studio/Process';
import Library from '@/components/studio/Library';
import Formats from '@/components/studio/Formats';
import Offers from '@/components/studio/Offers';
import Faq, { FAQS } from '@/components/studio/Faq';
import Reveal from '@/components/studio/Reveal';
import LeadCaptureForm from '@/components/LeadCaptureForm';
import { organizationSchema, websiteSchema } from './seo';

const TAGS = ['Hooks', 'Product motion', 'Captions', 'Reels', 'Stories', 'Feed', 'Offers', 'Before / after', 'Weekly tests', 'Shorts'];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map(([q, a]) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationSchema, websiteSchema, faqSchema]) }}
      />
      <Nav />
      <Hero />

      {/* Ticker */}
      <div className="relative -rotate-1 overflow-hidden border-y border-[#CCFF00]/40 bg-[#CCFF00] py-4">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...TAGS, ...TAGS, ...TAGS, ...TAGS].map((t, i) => (
            <span key={i} className="mx-6 text-sm font-black uppercase tracking-[0.2em] text-black">
              {t} <span className="ml-6">✦</span>
            </span>
          ))}
        </div>
      </div>

      <ScrollProblem />
      <BeforeAfter />
      <Services />
      <Process />
      <Library />
      <Formats />
      <Offers />
      <Faq />

      {/* Audit form */}
      <section id="audit" className="relative overflow-hidden px-5 py-28 md:px-8">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_30%,rgba(204,255,0,0.12),transparent_50%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <Reveal>
            <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.35em] text-[#CCFF00]">Free ad audit</p>
            <h2 className="font-black uppercase leading-[0.88] tracking-tighter text-white" style={{ fontSize: 'clamp(2.8rem, 7vw, 6.5rem)' }}>
              Let&apos;s fix your <span className="bg-[#CCFF00] px-2 text-black">ads.</span>
            </h2>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-white/60">
              Tell us where you advertise and send a link to your site or an ad that isn&apos;t performing.
              We&apos;ll come back with what to rebuild and what to test first.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-white/10 bg-[#0a0a0a]/90 p-6 backdrop-blur md:p-10">
              <LeadCaptureForm
                source="ad_studio_audit"
                projectTypes={['Free ad audit', 'Rebuild existing ads', 'Weekly creative testing', 'YouTube motion graphics']}
                projectTypeLabel="What do you need?"
                budgets={['Under $5k/mo', '$5k-$20k/mo', '$20k-$50k/mo', '$50k+/mo', 'Not running ads yet']}
                budgetLabel="Monthly ad spend"
                timelines={['This week', 'This month', 'Next quarter', 'Just exploring']}
                timelineLabel="When do you want to start?"
                messagePlaceholder="Your website, or a link to an ad you'd like rebuilt"
                submitText="GET MY FREE AUDIT"
                successText="Got it. We'll be in touch about your audit shortly."
              />
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-white/[0.06] px-5 py-16 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <div className="text-5xl font-black tracking-tighter md:text-7xl">
              APEX<span className="text-[#CCFF00]">.</span>
            </div>
            <p className="mt-3 font-serif text-lg italic text-[#CCFF00]">Ads that stop the scroll.</p>
          </div>
          <div className="flex flex-col gap-3 text-sm text-white/50 md:items-end">
            <a href="#audit" className="font-bold text-white hover:text-[#CCFF00]">Get a free ad audit →</a>
            <Link href="/work" className="hover:text-white">AI product work</Link>
            <span>© {new Date().getFullYear()} APEX</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
