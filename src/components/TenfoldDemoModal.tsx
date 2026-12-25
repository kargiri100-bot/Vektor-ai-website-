import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Check,
  CheckCheck,
  ExternalLink,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { WhatsAppGlyph } from './BrandMark';

interface DemoMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  time: string;
  options?: { label: string; value: string }[];
  confirmation?: {
    doctor: string;
    specialty: string;
    slot: string;
    reference: string;
  };
}

function nowTime(): string {
  const d = new Date();
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
}

const INITIAL_MESSAGES: DemoMessage[] = [
  {
    id: 'welcome-1',
    sender: 'bot',
    text: 'Marhaba! Welcome to Smile Dental Clinic UAE. I am your 24/7 AI booking assistant. How can I help you today?',
    time: nowTime(),
    options: [
      { label: 'Book Consultation', value: 'book' },
      { label: 'Dentist Availability', value: 'doctors' },
      { label: 'Hours & Insurance', value: 'faq' },
      { label: 'Symptom Triage', value: 'triage' },
    ],
  },
];

const DOCTORS = [
  { id: 'nadia', name: 'Dr. Nadia Al-Mansoor', specialty: 'General Dentistry', next: 'Thu 10:30 AM' },
  { id: 'karim', name: 'Dr. Karim Haddad', specialty: 'Cosmetic & Veneers', next: 'Thu 3:15 PM' },
  { id: 'maya', name: 'Dr. Maya Patel', specialty: 'Orthodontics & Aligners', next: 'Fri 11:00 AM' },
];

interface TenfoldDemoModalProps {
  open: boolean;
  onClose: () => void;
}

export function TenfoldDemoModal({ open, onClose }: TenfoldDemoModalProps) {
  const [messages, setMessages] = useState<DemoMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [pendingDoctor, setPendingDoctor] = useState<(typeof DOCTORS)[number] | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 120);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [open, onClose]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  if (!open) return null;

  const pushBotReply = (reply: Omit<DemoMessage, 'id' | 'sender' | 'time'>) => {
    setIsTyping(true);
    window.setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          sender: 'bot',
          time: nowTime(),
          ...reply,
        },
      ]);
    }, 620);
  };

  const handleAction = (label: string, value: string) => {
    setMessages((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        sender: 'user',
        text: label,
        time: nowTime(),
      },
    ]);

    if (value === 'book' || value === 'doctors') {
      pushBotReply({
        text: 'Here are the next available dentists at Smile Dental Clinic. Tap a specialist to choose your time slot:',
        options: DOCTORS.map((d) => ({
          label: `${d.name} (${d.specialty})`,
          value: `doc:${d.id}`,
        })),
      });
      return;
    }

    if (value === 'faq') {
      pushBotReply({
        text: 'We are open daily from 8:00 AM to 9:00 PM in Jumeirah, Dubai with complimentary valet parking. We accept Daman, AXA, Bupa, and NextCare insurance plans.',
        options: [
          { label: 'Book Consultation', value: 'book' },
          { label: 'Symptom Triage', value: 'triage' },
        ],
      });
      return;
    }

    if (value === 'triage') {
      pushBotReply({
        text: 'To guide you to the right specialist, which best describes your concern?',
        options: [
          { label: 'Tooth pain or cleaning', value: 'doc:nadia' },
          { label: 'Whitening or veneers', value: 'doc:karim' },
          { label: 'Braces or clear aligners', value: 'doc:maya' },
        ],
      });
      return;
    }

    if (value.startsWith('doc:')) {
      const docId = value.replace('doc:', '');
      const doctor = DOCTORS.find((d) => d.id === docId) ?? DOCTORS[0];
      setPendingDoctor(doctor);
      pushBotReply({
        text: `${doctor.name} (${doctor.specialty}) has the following slots open. Which time suits you best?`,
        options: [
          { label: 'Thu, 10:30 AM', value: 'slot:Thu, 10:30 AM' },
          { label: 'Thu, 3:15 PM', value: 'slot:Thu, 3:15 PM' },
          { label: 'Fri, 11:00 AM', value: 'slot:Fri, 11:00 AM' },
        ],
      });
      return;
    }

    if (value.startsWith('slot:')) {
      const chosenSlot = value.replace('slot:', '');
      const doctor = pendingDoctor ?? DOCTORS[0];
      const refCode = `SDC-${Math.floor(1000 + Math.random() * 9000)}`;
      pushBotReply({
        text: 'Your visit is booked in our demo calendar. In a live clinic setup, a 24-hour WhatsApp reminder and Google Maps pin are sent automatically.',
        confirmation: {
          doctor: doctor.name,
          specialty: doctor.specialty,
          slot: chosenSlot,
          reference: refCode,
        },
        options: [
          { label: 'Book another visit', value: 'book' },
          { label: 'Hours & Insurance', value: 'faq' },
        ],
      });
      return;
    }

    // Fallback for free-text
    const lower = label.toLowerCase();
    if (lower.includes('price') || lower.includes('cost') || lower.includes('insurance')) {
      pushBotReply({
        text: 'Initial consultations start from AED 350 and we accept Daman, AXA, Bupa, and NextCare. Would you like to check open doctor slots?',
        options: [
          { label: 'Book Consultation', value: 'book' },
          { label: 'Hours & Insurance', value: 'faq' },
        ],
      });
    } else if (lower.includes('book') || lower.includes('appoint') || lower.includes('slot')) {
      pushBotReply({
        text: 'I can book that for you right away. Which specialist would you like to see?',
        options: DOCTORS.map((d) => ({
          label: `${d.name} (${d.specialty})`,
          value: `doc:${d.id}`,
        })),
      });
    } else {
      pushBotReply({
        text: 'I can help you check doctor availability, triage symptoms, answer clinic FAQs, or book a consultation slot. Choose an option below:',
        options: [
          { label: 'Book Consultation', value: 'book' },
          { label: 'Doctor Availability', value: 'doctors' },
          { label: 'Hours & Insurance', value: 'faq' },
        ],
      });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    setInput('');
    handleAction(trimmed, 'free-text');
  };

  const handleReset = () => {
    setPendingDoctor(null);
    setIsTyping(false);
    setMessages([
      {
        ...INITIAL_MESSAGES[0],
        id: `welcome-${Date.now()}`,
        time: nowTime(),
      },
    ]);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tenfold-demo-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-modal-enter flex w-full max-w-[460px] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl max-h-[90dvh]">
        {/* WhatsApp Top Bar */}
        <div className="flex items-center justify-between bg-[#075E54] px-4 py-3.5 text-white">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 font-display text-sm font-bold text-white">
              SD
            </div>
            <div className="min-w-0">
              <h3 id="tenfold-demo-title" className="truncate font-display text-base font-semibold leading-tight">
                Smile Dental Clinic AI Demo
              </h3>
              <p className="truncate text-xs text-emerald-100/90">
                Interactive simulated chat preview
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={handleReset}
              title="Restart conversation"
              aria-label="Restart demo conversation"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-emerald-50 hover:bg-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close demo preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-emerald-50 hover:bg-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Message List */}
        <div className="wa-chat-wallpaper flex-1 overflow-y-auto px-4 py-4 space-y-3 min-h-[340px]">
          {messages.map((msg, idx) => {
            const isLast = idx === messages.length - 1;
            return (
              <div key={msg.id} className="space-y-2">
                <div
                  className={`animate-message-in flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-[13.5px] leading-relaxed shadow-xs ${
                      msg.sender === 'user'
                        ? 'rounded-tr-xs bg-[#DCF8C6] text-slate-900'
                        : 'rounded-tl-xs bg-white text-slate-800'
                    }`}
                  >
                    <p>{msg.text}</p>

                    {msg.confirmation && (
                      <div className="mt-2.5 rounded-lg border border-emerald-200 bg-emerald-50/80 p-3 text-xs">
                        <div className="flex items-center gap-1.5 font-semibold text-emerald-900">
                          <Check className="h-4 w-4 text-emerald-700" />
                          <span>Appointment Confirmed (Demo)</span>
                        </div>
                        <p className="mt-1.5 font-medium text-slate-900">
                          {msg.confirmation.doctor}
                        </p>
                        <p className="text-slate-600">{msg.confirmation.specialty}</p>
                        <p className="mt-1 font-semibold text-slate-900 tabular-nums">
                          {msg.confirmation.slot} · Ref {msg.confirmation.reference}
                        </p>
                      </div>
                    )}

                    <div className="mt-1 flex items-center justify-end gap-1 text-[10.5px] text-slate-500 tabular-nums">
                      <span>{msg.time}</span>
                      {msg.sender === 'user' && (
                        <CheckCheck className="h-3.5 w-3.5 text-[#34B7F1]" aria-hidden="true" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Quick Reply Buttons */}
                {msg.options && isLast && !isTyping && (
                  <div className="flex flex-wrap gap-2 pl-1 pt-0.5">
                    {msg.options.map((opt) => (
                      <button
                        key={opt.value + opt.label}
                        type="button"
                        onClick={() => handleAction(opt.label, opt.value)}
                        className="rounded-lg border border-emerald-600/35 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-800 shadow-xs transition-colors hover:border-emerald-600 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {isTyping && (
            <div className="flex justify-start">
              <div className="inline-flex items-center gap-1 rounded-xl rounded-tl-xs bg-white px-4 py-3 shadow-xs">
                <span className="typing-dot h-1.5 w-1.5 rounded-full bg-slate-400" />
                <span className="typing-dot h-1.5 w-1.5 rounded-full bg-slate-400" />
                <span className="typing-dot h-1.5 w-1.5 rounded-full bg-slate-400" />
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Message Input */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-slate-200 bg-[#F0F2F5] px-3 py-2.5"
        >
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about pricing, doctors, or booking..."
            className="flex-1 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          />
          <button
            type="submit"
            aria-label="Send message"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#16A34A] text-white transition-colors hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>

        {/* Footer actions */}
        <div className="flex items-center justify-between gap-3 border-t border-slate-200 bg-white px-4 py-3 text-xs">
          <a
            href={SITE_CONFIG.tenfoldDemoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap"
          >
            <span>Open Telegram Bot</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <a
            href={SITE_CONFIG.links.whatsappClinic}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 hover:text-emerald-800 whitespace-nowrap"
          >
            <WhatsAppGlyph className="h-3.5 w-3.5" />
            <span>Request this bot</span>
          </a>
        </div>
      </div>
    </div>
  );
}
