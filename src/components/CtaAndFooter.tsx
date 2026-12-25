import { MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { BrandFullLogo, WhatsAppGlyph } from './BrandMark';
import { ScrollReveal } from './ScrollReveal';

export function CtaAndFooter() {
  return (
    <>
      {/* Vibrant Gradient CTA Banner harmonized with Vektor AI cyan-blue branding */}
      <section className="bg-white px-5 pb-20 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B1220] via-[#1D4ED8] to-[#0D9488] px-7 py-14 text-white shadow-[0_28px_65px_-22px_rgba(11,18,32,0.5)] sm:px-12 sm:py-16 lg:px-16">
            {/* Soft cyan & emerald highlight accents */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-400/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-purple-500/25 blur-3xl"
            />

            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.025em] text-white">
                  Ready to save hours every week? Let&apos;s build your AI assistant.
                </h2>
                <p className="mt-4 max-w-xl text-base leading-[1.65] text-cyan-50/90">
                  Whether you run a dental clinic, yoga studio, gym, salon, or local service brand, message us on WhatsApp and we&apos;ll map out a custom chatbot for your team.
                </p>
              </div>

              <a
                href={SITE_CONFIG.links.whatsappHero}
                target="_blank"
                rel="noopener noreferrer"
                className="wa-glow-btn inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2.5 rounded-xl bg-[#25D366] hover:bg-[#1EC65C] px-7 py-3.5 text-base font-semibold text-slate-950 shadow-[0_14px_30px_-8px_rgba(37,211,102,0.55)] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-900"
              >
                <WhatsAppGlyph className="h-5 w-5 shrink-0" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Clean Footer featuring the official Vektor AI logo */}
      <footer className="border-t border-slate-200 bg-[#F8FAFC]">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col items-start gap-3">
              <a
                href="#"
                className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600 rounded-2xl"
              >
                <BrandFullLogo />
              </a>
              <p className="flex items-center gap-1.5 text-sm text-slate-600">
                <MapPin className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.region}</span>
              </p>
            </div>

            <nav className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-medium text-slate-600" aria-label="Footer navigation">
              <a href="#solutions" className="hover:text-slate-900 transition-colors whitespace-nowrap">
                Solutions
              </a>
              <a href="#industries" className="hover:text-slate-900 transition-colors whitespace-nowrap">
                Industries
              </a>
              <a href="#live-demo" className="hover:text-slate-900 transition-colors whitespace-nowrap">
                Live Demo
              </a>
              <a href="#how-it-works" className="hover:text-slate-900 transition-colors whitespace-nowrap">
                How It Works
              </a>
              <a href="#contact" className="hover:text-slate-900 transition-colors whitespace-nowrap">
                Get Started
              </a>
              <a
                href={SITE_CONFIG.links.whatsappHero}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-emerald-700 hover:text-emerald-800 transition-colors whitespace-nowrap"
              >
                <WhatsAppGlyph className="h-4 w-4 shrink-0" />
                <span>WhatsApp</span>
              </a>
            </nav>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-slate-200/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p>&copy; 2026 Vektor AI. All rights reserved.</p>
            <p>AI automation &amp; chatbots for clinics, yoga studios, gyms, salons, and all UAE service businesses.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
