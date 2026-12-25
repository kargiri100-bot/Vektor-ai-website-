import { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  Calendar,
  CalendarCheck2,
  Check,
  CheckCheck,
  Clock,
  RotateCcw,
  Send,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { WhatsAppGlyph } from './BrandMark';

interface ChatStep {
  id: number;
  sender: 'patient' | 'bot';
  text: string;
  time: string;
  confirmationCard?: {
    title: string;
    doctor: string;
    slot: string;
    location: string;
  };
}

const BOOKING_SCRIPT: ChatStep[] = [
  {
    id: 1,
    sender: 'patient',
    text: 'Hi! Do you have an opening for a dental check-up tomorrow?',
    time: '09:14',
  },
  {
    id: 2,
    sender: 'bot',
    text: 'Welcome to Smile Dental Clinic! Dr. Nadia Al-Mansoor has two slots open tomorrow: 10:30 AM or 3:15 PM. Which works best?',
    time: '09:14',
  },
  {
    id: 3,
    sender: 'patient',
    text: '10:30 AM works great for me.',
    time: '09:15',
  },
  {
    id: 4,
    sender: 'bot',
    text: 'All set! Your appointment is confirmed and I have scheduled a reminder 24 hours before.',
    time: '09:15',
    confirmationCard: {
      title: 'Appointment Confirmed',
      doctor: 'Dr. Nadia Al-Mansoor · Dental',
      slot: 'Thu, 10:30 AM',
      location: 'Jumeirah Clinic, Dubai',
    },
  },
];

function HeroPhoneMockup() {
  const [visibleCount, setVisibleCount] = useState(2);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setVisibleCount(BOOKING_SCRIPT.length);
      setIsTyping(false);
      return;
    }

    if (visibleCount >= BOOKING_SCRIPT.length) {
      const pause = window.setTimeout(() => {
        setVisibleCount(1);
      }, 4800);
      return () => window.clearTimeout(pause);
    }

    const nextMessage = BOOKING_SCRIPT[visibleCount];
    if (nextMessage.sender === 'bot') {
      const typingStart = window.setTimeout(() => setIsTyping(true), 450);
      const reveal = window.setTimeout(() => {
        setIsTyping(false);
        setVisibleCount((prev) => prev + 1);
      }, 1750);
      return () => {
        window.clearTimeout(typingStart);
        window.clearTimeout(reveal);
      };
    }

    const revealPatient = window.setTimeout(() => {
      setVisibleCount((prev) => prev + 1);
    }, 1500);
    return () => window.clearTimeout(revealPatient);
  }, [visibleCount]);

  const handleReplay = () => {
    setIsTyping(false);
    setVisibleCount(1);
  };

  return (
    <div className="relative mx-auto flex w-full max-w-[390px] items-center justify-center lg:max-w-[440px]">
      {/* Soft vibrant ambient glow behind phone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-[44px] bg-gradient-to-tr from-blue-500/20 via-purple-500/18 to-emerald-400/25 blur-2xl"
      />

      {/* Floating top-left contextual card (desktop/tablet) */}
      <div className="animate-float-slow hidden sm:flex absolute -left-8 top-14 z-20 items-center gap-3 rounded-xl border border-slate-200/80 bg-white/95 px-3.5 py-2.5 shadow-[0_12px_32px_rgba(15,23,42,0.08)] backdrop-blur">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 text-white">
          <CalendarCheck2 className="h-4.5 w-4.5" />
        </div>
        <div>
          <p className="text-xs font-semibold text-slate-900 whitespace-nowrap">Slot synced to calendar</p>
          <p className="text-[11px] text-slate-500 tabular-nums whitespace-nowrap">Thu · 10:30 AM</p>
        </div>
      </div>

      {/* Floating bottom-right contextual card (desktop/tablet) */}
      <div className="animate-float-delayed hidden sm:flex absolute -right-6 bottom-20 z-20 items-center gap-3 rounded-xl border border-slate-200/80 bg-white/95 px-3.5 py-2.5 shadow-[0_12px_32px_rgba(15,23,42,0.08)] backdrop-blur">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 text-white">
          <Clock className="h-4.5 w-4.5" />
        </div>
        <div>
          <p className="text-xs font-semibold text-slate-900 whitespace-nowrap">Auto-reply delivered</p>
          <p className="text-[11px] text-slate-500 tabular-nums whitespace-nowrap">Under 2 seconds</p>
        </div>
      </div>

      {/* Smartphone Frame */}
      <div className="relative z-10 w-[300px] sm:w-[322px] rounded-[36px] border-[7px] border-slate-900 bg-slate-900 shadow-[0_28px_70px_-15px_rgba(15,23,42,0.28)]">
        {/* Top notch */}
        <div className="mx-auto mt-1.5 mb-1.5 h-1.5 w-16 rounded-full bg-slate-700" aria-hidden="true" />

        <div className="overflow-hidden rounded-[28px] bg-white">
          {/* WhatsApp Header */}
          <div className="flex items-center justify-between bg-[#075E54] px-3.5 py-3 text-white">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 font-display text-sm font-bold text-white">
                SD
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold leading-tight">Smile Dental Clinic AI</p>
                <p className="truncate text-[11px] text-emerald-100/90">Automated Booking Assistant</p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleReplay}
              title="Replay conversation"
              aria-label="Replay conversation preview"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-emerald-50 hover:bg-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Chat Canvas */}
          <div className="wa-chat-wallpaper flex h-[372px] flex-col justify-end gap-2.5 overflow-hidden px-3 py-3.5">
            {BOOKING_SCRIPT.slice(0, visibleCount).map((msg) => (
              <div
                key={msg.id}
                className={`animate-message-in flex ${msg.sender === 'patient' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-xl px-3 py-2 text-[12.5px] leading-relaxed shadow-xs ${
                    msg.sender === 'patient'
                      ? 'rounded-tr-xs bg-[#DCF8C6] text-slate-900'
                      : 'rounded-tl-xs bg-white text-slate-800'
                  }`}
                >
                  <p>{msg.text}</p>

                  {msg.confirmationCard && (
                    <div className="mt-2 rounded-lg border border-emerald-200/80 bg-emerald-50/70 p-2.5 text-[11.5px]">
                      <div className="flex items-center gap-1.5 font-semibold text-emerald-900">
                        <Check className="h-3.5 w-3.5 text-emerald-700" />
                        <span>{msg.confirmationCard.title}</span>
                      </div>
                      <p className="mt-1 text-slate-700">{msg.confirmationCard.doctor}</p>
                      <p className="font-medium text-slate-900 tabular-nums">
                        {msg.confirmationCard.slot}
                      </p>
                      <p className="text-slate-600">{msg.confirmationCard.location}</p>
                    </div>
                  )}

                  <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-slate-500 tabular-nums">
                    <span>{msg.time}</span>
                    {msg.sender === 'patient' && (
                      <CheckCheck className="h-3 w-3 text-[#34B7F1]" aria-hidden="true" />
                    )}
                  </div>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-1 rounded-xl rounded-tl-xs bg-white px-3.5 py-2.5 shadow-xs">
                  <span className="typing-dot h-1.5 w-1.5 rounded-full bg-slate-400" />
                  <span className="typing-dot h-1.5 w-1.5 rounded-full bg-slate-400" />
                  <span className="typing-dot h-1.5 w-1.5 rounded-full bg-slate-400" />
                </div>
              </div>
            )}
          </div>

          {/* Input Bar (decorative preview inside phone) */}
          <div className="flex items-center gap-2 border-t border-slate-200 bg-[#F0F2F5] px-2.5 py-2">
            <div className="flex-1 truncate rounded-full bg-white px-3 py-1.5 text-[11.5px] text-slate-400">
              Type a message...
            </div>
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#16A34A] text-white">
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface HeroSectionProps {
  onTryDemo: () => void;
  onRegister: () => void;
}

export function HeroSection({ onTryDemo, onRegister }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F7F9FC] via-white to-white">
      {/* Subtle architectural glass refraction visual in background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src={SITE_CONFIG.images.heroBackdrop}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-right opacity-[0.38]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/92 to-white/45" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white to-transparent" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:px-8 lg:pb-28 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Value proposition & CTAs */}
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold tracking-tight text-blue-700">
              UAE <span className="mx-1.5 text-slate-300" aria-hidden="true">·</span> WhatsApp AI Automation Agency
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.25rem,4.2vw,3.65rem)] font-bold leading-[1.08] tracking-[-0.028em] text-slate-900">
              Automate Your Business Conversations{' '}
              <span className="bg-gradient-to-r from-cyan-500 via-blue-600 to-emerald-500 bg-clip-text text-transparent">
                24/7
              </span>{' '}
              with Smart AI Chatbots
            </h1>

            <p className="mt-5 max-w-xl text-base leading-[1.68] text-slate-600 sm:text-lg">
              We build custom WhatsApp AI assistants and automated booking workflows for clinics, yoga studios, gyms, salons, and every service business in the UAE.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={SITE_CONFIG.links.whatsappHero}
                target="_blank"
                rel="noopener noreferrer"
                className="wa-glow-btn inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#16A34A] to-[#0D9488] px-6 py-3 text-sm sm:text-base font-semibold text-white shadow-[0_10px_28px_-6px_rgba(22,163,74,0.48)] transition-[transform,filter] duration-200 hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              >
                <WhatsAppGlyph className="h-5 w-5 shrink-0" />
                <span>Connect on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onTryDemo}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm sm:text-base font-semibold text-slate-800 shadow-xs transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50/40 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <span>Try Clinic Demo</span>
                <ArrowDownRight className="h-4 w-4 text-blue-600 shrink-0" />
              </button>

              <button
                type="button"
                onClick={onRegister}
                className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#0B1220] px-5 py-3 text-sm sm:text-base font-semibold text-white shadow-[0_12px_26px_-10px_rgba(11,18,32,0.55)] transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-[#162138] hover:shadow-[0_16px_30px_-10px_rgba(6,182,212,0.4)] active:translate-y-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2"
              >
                <Calendar
                  className="h-4 w-4 shrink-0 text-cyan-400 transition-transform duration-200 group-hover:scale-105"
                  aria-hidden="true"
                />
                <span>Book Consultation</span>
              </button>
            </div>

            {/* Quiet unboxed capability note */}
            <div className="mt-9 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-slate-200/80 pt-6 text-sm text-slate-500">
              <span>Official WhatsApp Business API</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>English &amp; Arabic support</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>Launch in 14 days</span>
            </div>
          </div>

          {/* Right column: Animated live WhatsApp booking preview */}
          <div className="lg:col-span-5">
            <HeroPhoneMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
