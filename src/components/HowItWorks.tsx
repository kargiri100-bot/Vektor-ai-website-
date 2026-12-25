import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../config/site';
import { ScrollReveal } from './ScrollReveal';

export function HowItWorks() {
  const [activeIndex, setActiveIndex] = useState(0);
  const progressPercent = (activeIndex / (HOW_IT_WORKS_STEPS.length - 1)) * 100;
  const activeStep = HOW_IT_WORKS_STEPS[activeIndex];

  return (
    <section id="how-it-works" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-purple-700">How It Works</p>
            <h2 className="mt-2.5 font-display text-[clamp(1.85rem,3.2vw,2.65rem)] font-bold leading-[1.14] tracking-[-0.024em] text-slate-900">
              From WhatsApp workflow audit to live automation in three steps
            </h2>
          </div>
        </ScrollReveal>

        {/* Interactive 3-Step Horizontal Timeline */}
        <ScrollReveal delayMs={80}>
          <div className="relative mt-14">
            {/* Background track line (desktop) */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute left-0 right-0 top-[26px] h-[3px] rounded-full bg-slate-100"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-500 transition-[width] duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{ width: `${Math.max(12, progressPercent)}%` }}
              />
            </div>

            <div className="grid gap-6 md:grid-cols-3 md:gap-8">
              {HOW_IT_WORKS_STEPS.map((step, index) => {
                const isActive = index === activeIndex;
                const isReached = index <= activeIndex;

                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`group relative flex flex-col items-start rounded-2xl p-6 text-left transition-[transform,background-color,border-color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      isActive
                        ? 'border border-slate-200 bg-slate-50/85 shadow-[0_14px_34px_-18px_rgba(15,23,42,0.18)]'
                        : 'border border-transparent bg-white hover:border-slate-200/80 hover:bg-slate-50/50'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-4">
                      <span
                        className={`relative z-10 inline-flex h-[52px] w-[52px] items-center justify-center rounded-2xl font-display text-lg font-bold tabular-nums transition-[transform,background-color,color,box-shadow] duration-200 ${
                          isReached
                            ? `bg-gradient-to-br ${step.accentGradient} text-white shadow-[0_10px_22px_-8px_rgba(37,99,235,0.45)]`
                            : 'border border-slate-200 bg-white text-slate-500 group-hover:border-slate-300 group-hover:text-slate-700'
                        }`}
                      >
                        {step.number}
                      </span>
                      <span className="text-xs font-medium text-slate-500 tabular-nums whitespace-nowrap">
                        {step.duration}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-slate-900">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-[1.68] text-slate-600">
                      {step.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Deliverable focus panel for selected step */}
            <div className="mt-8 flex flex-col gap-5 rounded-2xl border border-slate-200/85 bg-gradient-to-r from-[#F7F9FC] via-white to-[#F4FBF8] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
              <div>
                <p className={`text-xs font-semibold ${activeStep.accentText}`}>
                  Step {activeStep.number} deliverables <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span> {activeStep.duration}
                </p>
                <p className="mt-1 font-display text-lg font-bold text-slate-900">
                  {activeStep.title}
                </p>
              </div>
              <ul className="grid gap-2.5 sm:max-w-lg sm:flex-1">
                {activeStep.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
