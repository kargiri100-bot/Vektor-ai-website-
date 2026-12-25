import { useState } from 'react';
import {
  BellRing,
  BotMessageSquare,
  CalendarClock,
  Check,
  Workflow,
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';
import { WorkflowPipelineVisual } from './WorkflowPipelineVisual';

const MINI_SLOTS = ['10:00 AM', '11:30 AM', '2:15 PM', '4:45 PM'];

export function SolutionsGrid() {
  const [selectedSlot, setSelectedSlot] = useState(MINI_SLOTS[1]);

  return (
    <section id="solutions" className="relative scroll-mt-20 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-700">Solutions</p>
            <h2 className="mt-2.5 font-display text-[clamp(1.85rem,3.2vw,2.65rem)] font-bold leading-[1.14] tracking-[-0.024em] text-slate-900">
              Built to handle every inquiry, booking, and follow-up automatically
            </h2>
            <p className="mt-4 text-base leading-[1.68] text-slate-600">
              Replace slow manual replies with reliable WhatsApp automation tailored to your services, team schedule, and backend systems.
            </p>
          </div>
        </ScrollReveal>

        {/* Asymmetric 12-column Bento Grid */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Card 01: 24/7 WhatsApp AI Assistants */}
          <ScrollReveal className="lg:col-span-7" delayMs={40}>
            <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-gradient-to-br from-[#F4F8FF] via-white to-white p-7 sm:p-8 transition-[transform,box-shadow,border-color] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-blue-300/80 hover:shadow-[0_18px_42px_-16px_rgba(37,99,235,0.2)]">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-[0_8px_18px_-6px_rgba(37,99,235,0.55)]">
                    <BotMessageSquare className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="font-display text-sm font-semibold text-blue-700/80 tabular-nums">
                    01
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-slate-900">
                  24/7 WhatsApp AI Assistants
                </h3>
                <p className="mt-2.5 max-w-lg text-[15px] leading-[1.65] text-slate-600">
                  Instant replies to customer inquiries, pricing, insurance questions, and FAQs around the clock — in natural English and Arabic.
                </p>
              </div>

              {/* Clean unboxed mini chat example */}
              <div className="mt-8 space-y-2.5 border-t border-slate-200/70 pt-6">
                <div className="flex justify-end">
                  <p className="max-w-[82%] rounded-xl rounded-tr-xs bg-[#DCF8C6] px-3.5 py-2 text-[13px] text-slate-900">
                    Hi, do you accept Daman insurance for dermatology?
                  </p>
                </div>
                <div className="flex justify-start">
                  <p className="max-w-[88%] rounded-xl rounded-tl-xs bg-slate-100 px-3.5 py-2 text-[13px] text-slate-800">
                    Yes, we accept Daman Enhanced &amp; Thiqa. Would you like to check Dr. Karim&apos;s open times this week?
                  </p>
                </div>
              </div>
            </article>
          </ScrollReveal>

          {/* Card 02: Automated Appointment Booking */}
          <ScrollReveal className="lg:col-span-5" delayMs={100}>
            <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-gradient-to-br from-[#F0FDF7] via-white to-white p-7 sm:p-8 transition-[transform,box-shadow,border-color] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-emerald-300/80 hover:shadow-[0_18px_42px_-16px_rgba(16,185,129,0.22)]">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-[0_8px_18px_-6px_rgba(16,185,129,0.55)]">
                    <CalendarClock className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="font-display text-sm font-semibold text-emerald-700/80 tabular-nums">
                    02
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-slate-900">
                  Automated Appointment Booking
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.65] text-slate-600">
                  Syncs directly with your calendars to schedule clinic visits, fitness classes, and consultations without back-and-forth calls.
                </p>
              </div>

              {/* Interactive slot preview */}
              <div className="mt-8 border-t border-slate-200/70 pt-5">
                <p className="text-xs font-medium text-slate-500">
                  Interactive slot preview <span aria-hidden="true" className="mx-1">·</span> Thursday
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {MINI_SLOTS.map((slot) => {
                    const active = selectedSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold tabular-nums transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                          active
                            ? 'border-emerald-600 bg-emerald-600 text-white'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50/60'
                        }`}
                      >
                        {active && <Check className="h-3.5 w-3.5 shrink-0" />}
                        <span className="whitespace-nowrap">{slot}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </article>
          </ScrollReveal>

          {/* Card 03: Smart Reminders & Follow-ups */}
          <ScrollReveal className="lg:col-span-5" delayMs={140}>
            <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-gradient-to-br from-[#F7F3FF] via-white to-white p-7 sm:p-8 transition-[transform,box-shadow,border-color] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-purple-300/80 hover:shadow-[0_18px_42px_-16px_rgba(124,58,237,0.2)]">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-violet-600 text-white shadow-[0_8px_18px_-6px_rgba(124,58,237,0.55)]">
                    <BellRing className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="font-display text-sm font-semibold text-purple-700/80 tabular-nums">
                    03
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-slate-900">
                  Smart Reminders &amp; Follow-ups
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.65] text-slate-600">
                  Automated WhatsApp nudges reduce no-shows, share visit prep details, and invite returning clients to rebook effortlessly.
                </p>
              </div>

              <div className="mt-8 divide-y divide-slate-200/70 border-t border-slate-200/70 text-[13px]">
                <div className="flex items-center justify-between py-3">
                  <span className="font-medium text-slate-800">Booking confirmation</span>
                  <span className="text-slate-500 tabular-nums">Instant</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="font-medium text-slate-800">Appointment reminder</span>
                  <span className="text-slate-500 tabular-nums">24h prior</span>
                </div>
                <div className="flex items-center justify-between pt-3">
                  <span className="font-medium text-slate-800">Post-visit feedback</span>
                  <span className="text-slate-500 tabular-nums">Next day</span>
                </div>
              </div>
            </article>
          </ScrollReveal>

          {/* Card 04: Custom Workflow Automation with generated visual */}
          <ScrollReveal className="lg:col-span-7" delayMs={180}>
            <article className="group grid h-full overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-br from-[#F0FAFB] via-white to-white transition-[transform,box-shadow,border-color] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-cyan-300/80 hover:shadow-[0_18px_42px_-16px_rgba(6,182,212,0.22)] sm:grid-cols-12">
              <div className="flex flex-col justify-between p-7 sm:col-span-7 lg:col-span-6 sm:p-8">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-600 to-blue-600 text-white shadow-[0_8px_18px_-6px_rgba(13,148,136,0.55)]">
                      <Workflow className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="font-display text-sm font-semibold text-teal-700/80 tabular-nums">
                      04
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-slate-900">
                    Custom Workflow Automation
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.65] text-slate-600">
                    End-to-end backend integrations connecting WhatsApp conversations directly to your CRMs, Google Sheets, calendars, and internal alerts.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-slate-200/70 pt-5 text-sm text-slate-600">
                  <span className="whitespace-nowrap">Google Calendar</span>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span className="whitespace-nowrap">HubSpot</span>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span className="whitespace-nowrap">Google Sheets</span>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span className="whitespace-nowrap">Custom APIs</span>
                </div>
              </div>

              <div className="sm:col-span-5 lg:col-span-6">
                <WorkflowPipelineVisual />
              </div>
            </article>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
