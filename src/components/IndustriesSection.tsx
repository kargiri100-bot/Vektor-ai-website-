import {
  ArrowUpRight,
  Building2,
  Dumbbell,
  Flower2,
  GraduationCap,
  Scissors,
  Stethoscope,
  UtensilsCrossed,
  Wrench,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { ScrollReveal } from './ScrollReveal';

const INDUSTRIES = [
  {
    icon: Stethoscope,
    name: 'Dental & Medical Clinics',
    automation: 'Patient triage, doctor schedules, insurance FAQs & reminders.',
    gradient: 'from-cyan-500 to-blue-600',
    hoverBorder: 'hover:border-cyan-300',
  },
  {
    icon: Flower2,
    name: 'Yoga & Pilates Studios',
    automation: 'Class timetables, trial pass bookings, waitlists & renewals.',
    gradient: 'from-emerald-500 to-teal-600',
    hoverBorder: 'hover:border-emerald-300',
  },
  {
    icon: Dumbbell,
    name: 'Gyms & Fitness Clubs',
    automation: 'Membership pricing, personal training slots & lead follow-ups.',
    gradient: 'from-blue-600 to-indigo-600',
    hoverBorder: 'hover:border-blue-300',
  },
  {
    icon: Scissors,
    name: 'Salons, Spas & Aesthetics',
    automation: 'Treatment menus, stylist booking & automated rebooking nudges.',
    gradient: 'from-purple-600 to-fuchsia-600',
    hoverBorder: 'hover:border-purple-300',
  },
  {
    icon: Building2,
    name: 'Real Estate & Consultancies',
    automation: 'Buyer qualification, viewing scheduling & instant CRM sync.',
    gradient: 'from-sky-500 to-blue-600',
    hoverBorder: 'hover:border-sky-300',
  },
  {
    icon: Wrench,
    name: 'Home & Maintenance Services',
    automation: 'Instant quote requests, technician dispatch & job updates.',
    gradient: 'from-teal-600 to-cyan-600',
    hoverBorder: 'hover:border-teal-300',
  },
  {
    icon: UtensilsCrossed,
    name: 'Cafes, Catering & Events',
    automation: 'Table reservations, custom menu quotes & order confirmations.',
    gradient: 'from-indigo-600 to-purple-600',
    hoverBorder: 'hover:border-indigo-300',
  },
  {
    icon: GraduationCap,
    name: 'Tutoring & Coaching Centers',
    automation: 'Trial class sign-ups, batch schedules & parent reminders.',
    gradient: 'from-cyan-600 to-emerald-600',
    hoverBorder: 'hover:border-emerald-300',
  },
];

export function IndustriesSection() {
  return (
    <section
      id="industries"
      className="scroll-mt-20 border-y border-slate-100 bg-gradient-to-b from-[#F8FAFC] to-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-cyan-700">
                Who We Automate For
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.8rem,3vw,2.5rem)] font-bold leading-[1.14] tracking-[-0.024em] text-slate-900">
                Custom AI chatbots built for every service business
              </h2>
              <p className="mt-3 text-base leading-[1.66] text-slate-600">
                From dental clinics and yoga studios to gyms, salons, and local service brands — if your customers message you to ask questions or book a slot, we can automate it.
              </p>
            </div>

            <a
              href={SITE_CONFIG.links.whatsappIndustries}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 self-start rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 shadow-xs transition-[transform,border-color,color] duration-150 hover:-translate-y-0.5 hover:border-cyan-400 hover:text-cyan-800 md:self-auto whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600"
            >
              <span>Ask about your business</span>
              <ArrowUpRight className="h-4 w-4 text-cyan-600 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </ScrollReveal>

        <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((item, index) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.name} delayMs={index * 35}>
                <article
                  className={`group flex h-full flex-col rounded-2xl border border-slate-200/85 bg-white p-5 sm:p-6 transition-[transform,box-shadow,border-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 ${item.hoverBorder} hover:shadow-[0_14px_32px_-16px_rgba(15,23,42,0.16)]`}
                >
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient} text-white shadow-xs transition-transform duration-200 group-hover:scale-105`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-[17px] font-bold tracking-tight text-slate-900">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-[1.6] text-slate-600">
                    {item.automation}
                  </p>
                </article>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal delayMs={180}>
          <p className="mt-8 text-sm text-slate-500">
            Don&apos;t see your niche? We build bespoke workflows for <strong className="font-semibold text-slate-700">all service-based businesses</strong> across Dubai, Abu Dhabi, and the wider UAE.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
