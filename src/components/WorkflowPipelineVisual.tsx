import { useEffect, useState } from 'react';
import {
  Bell,
  CalendarCheck2,
  Check,
  Database,
  MessageCircle,
  Play,
} from 'lucide-react';
import { BrandMark } from './BrandMark';

interface Scenario {
  id: string;
  label: string;
  incoming: string;
  calendarResult: string;
  sheetResult: string;
  alertResult: string;
}

const SCENARIOS: Scenario[] = [
  {
    id: 'clinic',
    label: 'Clinic',
    incoming: '"Book dental check-up Thu 10:30"',
    calendarResult: 'Dr. Nadia · Thu 10:30',
    sheetResult: 'Patient profile synced',
    alertResult: 'Front desk updated',
  },
  {
    id: 'yoga',
    label: 'Yoga',
    incoming: '"Reserve trial vinyasa Fri 6 PM"',
    calendarResult: 'Studio B · Fri 6:00 PM',
    sheetResult: 'Trial pass logged',
    alertResult: 'Instructor notified',
  },
  {
    id: 'gym',
    label: 'Gym',
    incoming: '"Interested in PT membership"',
    calendarResult: 'Intro call · Tomorrow',
    sheetResult: 'New CRM lead saved',
    alertResult: 'Coach alert sent',
  },
];

export function WorkflowPipelineVisual() {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [activeStep, setActiveStep] = useState(4); // 0=trigger, 1=core, 2=calendar, 3=crm, 4=done

  const scenario = SCENARIOS[scenarioIdx];

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setActiveStep(4);
      return;
    }

    setActiveStep(0);
    const timers = [
      window.setTimeout(() => setActiveStep(1), 420),
      window.setTimeout(() => setActiveStep(2), 920),
      window.setTimeout(() => setActiveStep(3), 1320),
      window.setTimeout(() => setActiveStep(4), 1720),
    ];

    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [scenarioIdx]);

  const handleRunNext = () => {
    setScenarioIdx((prev) => (prev + 1) % SCENARIOS.length);
  };

  const outputs = [
    {
      key: 'cal',
      icon: CalendarCheck2,
      title: 'Google Calendar',
      detail: scenario.calendarResult,
      doneAt: 2,
      accent: 'from-cyan-500 to-blue-500',
      ringActive: 'border-cyan-400/70 bg-cyan-400/10',
      iconText: 'text-cyan-300',
    },
    {
      key: 'crm',
      icon: Database,
      title: 'CRM & Google Sheets',
      detail: scenario.sheetResult,
      doneAt: 3,
      accent: 'from-purple-500 to-indigo-500',
      ringActive: 'border-purple-400/70 bg-purple-400/10',
      iconText: 'text-purple-300',
    },
    {
      key: 'alert',
      icon: Bell,
      title: 'Team WhatsApp Alert',
      detail: scenario.alertResult,
      doneAt: 4,
      accent: 'from-emerald-400 to-teal-500',
      ringActive: 'border-emerald-400/70 bg-emerald-400/10',
      iconText: 'text-emerald-300',
    },
  ];

  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden bg-[#0B1220] p-5 text-white sm:p-6">
      {/* Subtle architectural dot grid & ambient brand glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(56, 189, 248, 0.45) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none -right-12 -top-12 absolute h-40 w-40 rounded-full bg-cyan-500/20 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none -bottom-12 -left-10 absolute h-36 w-36 rounded-full bg-emerald-500/18 blur-2xl"
      />

      {/* Interactive scenario switcher */}
      <div className="relative flex items-center justify-between gap-2">
        <div className="flex items-center gap-1 rounded-lg bg-white/8 p-0.5 ring-1 ring-white/10">
          {SCENARIOS.map((item, idx) => {
            const active = idx === scenarioIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setScenarioIdx(idx)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  active
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-xs'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleRunNext}
          title="Trigger next workflow"
          aria-label="Run next workflow example"
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white/10 text-cyan-200 ring-1 ring-white/15 transition-colors hover:bg-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <Play className="h-3 w-3 fill-current" />
        </button>
      </div>

      {/* Live node flow */}
      <div className="relative mt-5 flex flex-col items-stretch">
        {/* Step 1: Incoming WhatsApp Trigger */}
        <div
          className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 transition-[border-color,background-color,transform] duration-300 ${
            activeStep >= 0
              ? 'border-emerald-400/55 bg-emerald-500/12'
              : 'border-white/10 bg-white/5'
          }`}
        >
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#25D366] text-slate-950">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[10.5px] font-medium text-emerald-300">Incoming Message</p>
            <p className="truncate text-xs font-semibold text-white">{scenario.incoming}</p>
          </div>
        </div>

        {/* Animated connector */}
        <div className="flex justify-center" aria-hidden="true">
          <div
            className={`h-4 w-0.5 transition-colors duration-300 ${
              activeStep >= 1
                ? 'bg-gradient-to-b from-emerald-400 to-cyan-400'
                : 'bg-white/15'
            }`}
          />
        </div>

        {/* Step 2: Vektor AI Routing Hub */}
        <div
          className={`flex items-center justify-between gap-2.5 rounded-xl border px-3 py-2 transition-[border-color,background-color,box-shadow] duration-300 ${
            activeStep >= 1
              ? 'border-cyan-400/65 bg-gradient-to-r from-cyan-500/15 to-blue-600/20 shadow-[0_0_24px_-8px_rgba(34,211,238,0.55)]'
              : 'border-white/10 bg-white/5'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <BrandMark size="sm" />
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-white">Vektor AI Engine</p>
              <p className="truncate text-[10.5px] text-cyan-200/85">
                Parses intent &amp; triggers 3 apps
              </p>
            </div>
          </div>
          <span
            className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
              activeStep >= 1 ? 'bg-cyan-400/25 text-cyan-200' : 'bg-white/10 text-slate-500'
            }`}
          >
            <Check className="h-3 w-3" />
          </span>
        </div>

        {/* Branch connector */}
        <div className="flex justify-center" aria-hidden="true">
          <div
            className={`h-4 w-0.5 transition-colors duration-300 ${
              activeStep >= 2
                ? 'bg-gradient-to-b from-cyan-400 to-purple-400'
                : 'bg-white/15'
            }`}
          />
        </div>

        {/* Step 3: 3 Synced Output Nodes */}
        <div className="space-y-2">
          {outputs.map((node) => {
            const Icon = node.icon;
            const synced = activeStep >= node.doneAt;
            return (
              <div
                key={node.key}
                className={`flex items-center justify-between gap-2.5 rounded-xl border px-3 py-2 transition-[border-color,background-color,opacity,transform] duration-300 ${
                  synced
                    ? `${node.ringActive} translate-x-0 opacity-100`
                    : 'border-white/10 bg-white/[0.04] opacity-55'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className={`flex h-6.5 w-6.5 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${node.accent} text-white`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-semibold text-white">
                      {node.title}
                    </p>
                    <p className="truncate text-[10.5px] text-slate-300">
                      {node.detail}
                    </p>
                  </div>
                </div>
                <span
                  className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                    synced
                      ? `bg-white/15 ${node.iconText}`
                      : 'bg-white/5 text-transparent'
                  }`}
                >
                  <Check className="h-3 w-3" aria-hidden="true" />
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
