import type { Metadata } from 'next';
import Link from 'next/link';
import AuditForm from '@/components/studio/AuditForm';
import BeforeAfter from '@/components/studio/BeforeAfter';
import Faq from '@/components/studio/Faq';
import { contactEmail } from '@/lib/contact';
import { absoluteUrl } from '../seo';

const title = 'Free Facebook & Instagram Ad Audit';
const description = "Send one ad or your website. We'll tell you what's working, what's worn out and what to test first. Free.";
const image = absoluteUrl('/studio/og.jpg');

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/audit' },
  openGraph: { type: 'website', url: absoluteUrl('/audit'), title, description, images: [{ url: image, width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
};

const POINTS = ["What's working and what's worn out", 'The first three things to test', 'Which ad to rebuild first'];

export default function AuditPage() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <header className="px-5 md:px-8">
        <Link href="/" className="mx-auto flex h-16 max-w-7xl items-center text-lg font-black tracking-tight">
          APEX<span className="text-[#CCFF00]">.</span>
        </Link>
      </header>

      <section id="audit" className="px-5 pb-20 pt-6 md:px-8 md:pt-14">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.35em] text-[#CCFF00]">Free ad audit</p>
            <h1 className="font-black uppercase leading-[0.9] tracking-tighter" style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)' }}>
              Send one ad. See what to <span className="inline-block bg-[#CCFF00] px-2 text-black">fix.</span>
            </h1>
            <ul className="mt-7 space-y-3 md:text-lg">
              {POINTS.map((p) => (
                <li key={p} className="flex items-center gap-3 text-white/75">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#CCFF00] text-[11px] font-black text-black">✓</span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-white/10 bg-[#0a0a0a] p-5 md:p-10">
            <AuditForm source="audit_landing" />
          </div>
        </div>
      </section>

      <BeforeAfter />
      <Faq />

      <footer className="border-t border-white/[0.06] px-5 py-12 text-sm text-white/60 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4">
          <a href={`mailto:${contactEmail}`} className="hover:text-white">{contactEmail}</a>
          <span>© {new Date().getFullYear()} APEX</span>
        </div>
      </footer>
    </main>
  );
}
