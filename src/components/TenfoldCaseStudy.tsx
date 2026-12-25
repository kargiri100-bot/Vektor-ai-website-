import {
  CalendarCheck,
  MessageSquareQuote,
  Play,
  Stethoscope,
  UserCheck,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { WhatsAppGlyph } from './BrandMark';
import { ScrollReveal } from './ScrollReveal';

const TENFOLD_CAPABILITIES = [
  {
    icon: Stethoscope,
    title: 'Instant Patient Triage',
    description: 'Guides patients to the right department or urgency level before staff step in.',
    gradient: 'from-blue-600 to-indigo-600',
  },
  {
    icon: UserCheck,
    title: 'Doctor Availability',
    description: 'Checks live rosters across specialties and surfaces open slots in real time.',
    gradient: 'from-purple-600 to-violet-600',
  },
  {
    icon: CalendarCheck,
    title: 'Automated Slot Booking',
    description: 'Captures patient details, confirms appointments, and syncs clinic calendars.',
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    icon: MessageSquareQuote,
    title: 'FAQ Handling',
    description: 'Answers clinic hours, location, insurance, and treatment prep questions instantly.',
    gradient: 'from-teal-600 to-blue-600',
  },
];

interface TenfoldCaseStudyProps {
  onLaunchDemo: () => void;
}

export function TenfoldCaseStudy({ onLaunchDemo }: TenfoldCaseStudyProps) {
  return (
    <section
      id="live-demo"
      className="relative scroll-mt-20 bg-gradient-to-b from-[#F5F7FB] via-[#F7F9FC] to-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-emerald-700">
                Featured Case Study <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span> Live Interactive Demo
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.85rem,3.2vw,2.65rem)] font-bold leading-[1.14] tracking-[-0.024em] text-slate-900">
                Smile Dental Clinic Chatbot
              </h2>
            </div>
            <p className="text-sm text-slate-500 whitespace-nowrap">
              Dental Clinic Automation <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span> UAE
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={80}>
          <div className="mt-10 overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_22px_55px_-28px_rgba(15,23,42,0.16)]">
            <div className="grid items-stretch lg:grid-cols-12">
              {/* Left side: Clinic photography with measured scrim */}
              <div className="relative min-h-[290px] lg:col-span-5 lg:min-h-full bg-gradient-to-br from-slate-800 to-teal-950">
                <img
                  src={SITE_CONFIG.images.tenfoldClinic}
                  alt="Modern luxury healthcare clinic reception in Dubai with travertine stone and emerald glass accents"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-8">
                  <p className="text-xs font-medium text-emerald-200 tracking-wide">
                    Flagship Healthcare Deployment
                  </p>
                  <p className="mt-1.5 font-display text-2xl font-bold leading-tight text-white">
                    Always-on patient reception inside WhatsApp
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200/95">
                    Designed to cut front-desk phone queues and help patients book the right doctor without waiting for clinic opening hours.
                  </p>
                </div>
              </div>

              {/* Right side: Capabilities & Actions */}
              <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-7 lg:p-10">
                <div>
                  <p className="text-[15.5px] leading-[1.68] text-slate-600">
                    Test our flagship AI assistant built for <strong className="font-semibold text-slate-900">Smile Dental Clinic</strong>. Open the live Telegram bot directly or preview a realistic patient conversation to see triage, dentist schedules, and instant slot confirmation in action.
                  </p>

                  {/* 4 Key Features */}
                  <div className="mt-8 grid gap-x-6 gap-y-6 sm:grid-cols-2">
                    {TENFOLD_CAPABILITIES.map((cap) => {
                      const Icon = cap.icon;
                      return (
                        <div key={cap.title} className="flex items-start gap-3.5">
                          <div
                            className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${cap.gradient} text-white shadow-xs`}
                          >
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <div>
                            <h3 className="font-display text-base font-semibold text-slate-900">
                              {cap.title}
                            </h3>
                            <p className="mt-1 text-sm leading-relaxed text-slate-600">
                              {cap.description}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Action buttons */}
                <div className="mt-10 flex flex-col gap-3.5 border-t border-slate-200/80 pt-7">
                  <div className="flex flex-wrap items-center gap-3.5">
                    <a
                      href={SITE_CONFIG.tenfoldDemoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(79,70,229,0.5)] transition-[transform,filter] duration-200 hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                    >
                      <Play className="h-4 w-4 fill-current shrink-0" aria-hidden="true" />
                      <span>Launch Smile Dental Clinic Bot</span>
                    </a>

                    <a
                      href={SITE_CONFIG.links.whatsappClinic}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50/70 px-5 py-3 text-sm font-semibold text-emerald-900 transition-[transform,background-color,border-color] duration-200 hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-emerald-100/80 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
                    >
                      <WhatsAppGlyph className="h-4 w-4 text-[#16A34A] shrink-0" />
                      <span>Request a Similar Bot for Your Clinic</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={onLaunchDemo}
                    className="self-start text-sm font-medium text-blue-700 hover:text-blue-800 underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                  >
                    Or preview an interactive simulated chat here
                  </button>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Grounded impact strip placed directly beneath the case study */}
        <ScrollReveal delayMs={140}>
          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-slate-200/80 pt-8 sm:grid-cols-3 sm:gap-8">
            <div>
              <p className="font-display text-3xl font-bold tracking-tight text-slate-900 tabular-nums">
                &lt; 3 sec
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Typical first reply time for patient inquiries on WhatsApp
              </p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold tracking-tight text-slate-900 tabular-nums">
                24 / 7
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Continuous booking coverage across weekends and late evenings
              </p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold tracking-tight text-slate-900 tabular-nums">
                100%
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Structured appointments synced straight to the clinic calendar
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
