import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { WhatsAppGlyph } from './BrandMark';
import { ScrollReveal } from './ScrollReveal';

const BUSINESS_TYPES = [
  'Dental or Medical Clinic',
  'Yoga or Pilates Studio',
  'Gym or Fitness Club',
  'Salon, Spa or Aesthetics',
  'Real Estate or Consultancy',
  'Home & Maintenance Services',
  'Cafe, Catering or Events',
  'Tutoring or Coaching Center',
  'Other Service Business',
];

interface FormValues {
  name: string;
  email: string;
  phone: string;
  businessName: string;
  businessType: string;
  message: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  phone: '',
  businessName: '',
  businessType: BUSINESS_TYPES[0],
  message: '',
};

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedSummary, setSubmittedSummary] = useState<FormValues | null>(null);

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormValues, string>> = {};
    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    const emailTrimmed = values.email.trim();
    if (!emailTrimmed) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please share a short note about what you want to automate.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildMailtoHref = (data: FormValues) => {
    const subject = encodeURIComponent(
      `New Vektor AI Inquiry from ${data.name.trim()} (${data.businessType})`,
    );
    const body = encodeURIComponent(
      [
        `Name: ${data.name.trim()}`,
        `Email: ${data.email.trim()}`,
        data.phone.trim() ? `Phone / WhatsApp: ${data.phone.trim()}` : null,
        data.businessName.trim() ? `Business Name: ${data.businessName.trim()}` : null,
        `Business Type: ${data.businessType}`,
        '',
        'Details:',
        data.message.trim(),
      ]
        .filter((line): line is string => line !== null)
        .join('\n'),
    );
    return `mailto:${SITE_CONFIG.contactEmail}?subject=${subject}&body=${body}`;
  };

  const buildWhatsAppHref = (data: FormValues) => {
    const text = encodeURIComponent(
      [
        `Hi Vektor AI, my name is ${data.name.trim()}.`,
        data.businessName.trim()
          ? `Business: ${data.businessName.trim()} (${data.businessType}).`
          : `Business type: ${data.businessType}.`,
        `Email: ${data.email.trim()}`,
        data.phone.trim() ? `Phone: ${data.phone.trim()}` : null,
        '',
        data.message.trim(),
      ]
        .filter((line): line is string => line !== null)
        .join('\n'),
    );
    return `https://wa.me/${SITE_CONFIG.whatsappNumberPlaceholder}?text=${text}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch(SITE_CONFIG.formSubmitEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim() || 'Not provided',
          business_name: values.businessName.trim() || 'Not provided',
          business_type: values.businessType,
          message: values.message.trim(),
          _subject: `New Vektor AI Inquiry — ${values.name.trim()} (${values.businessType})`,
          _replyto: values.email.trim(),
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || data?.success === 'false' || data?.success === false) {
        throw new Error(
          data?.message ||
            'Could not send automatically right now. Please use the direct Email or WhatsApp option below.',
        );
      }

      setSubmittedSummary({ ...values });
      setValues(INITIAL_VALUES);
      setStatus('success');
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Could not send automatically right now. Please use the direct Email or WhatsApp option below.',
      );
      setStatus('error');
    }
  };

  const activeData = submittedSummary ?? values;

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-slate-100 bg-gradient-to-b from-[#F7F9FC] to-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Direct contact info */}
          <ScrollReveal className="lg:col-span-5">
            <p className="text-sm font-semibold text-cyan-700">Get Started</p>
            <h2 className="mt-2.5 font-display text-[clamp(1.85rem,3.2vw,2.65rem)] font-bold leading-[1.14] tracking-[-0.024em] text-slate-900">
              Tell us what you want to automate — we&apos;ll build it for you
            </h2>
            <p className="mt-4 text-base leading-[1.68] text-slate-600">
              Share a few quick details about your business and daily messages. The Vektor AI team will reply with a custom plan, pricing, and launch timeline.
            </p>

            <div className="mt-8 space-y-5 border-t border-slate-200/80 pt-7">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-xs">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Response Time</p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900">
                    Usually within a few hours
                  </p>
                </div>
              </div>

              <a
                href={SITE_CONFIG.links.whatsappHero}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded-xl"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#16A34A] text-white shadow-xs">
                  <WhatsAppGlyph className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">WhatsApp</p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900 group-hover:text-emerald-700 transition-colors">
                    Chat directly on WhatsApp
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 text-white shadow-xs">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Location</p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900">
                    {SITE_CONFIG.region}
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right column: Inquiry Form Card */}
          <ScrollReveal className="lg:col-span-7" delayMs={80}>
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_22px_55px_-28px_rgba(15,23,42,0.16)] sm:p-9">
              {status === 'success' && submittedSummary ? (
                <div className="py-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-slate-900">
                    Request received — thank you, {submittedSummary.name.split(' ')[0]}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">
                    Your details have been received by the{' '}
                    <strong className="font-semibold text-slate-900">Vektor AI team</strong>. We
                    will review your workflow goals for{' '}
                    <span className="font-medium text-slate-800">
                      {submittedSummary.businessName.trim() || submittedSummary.businessType}
                    </span>{' '}
                    and reply to{' '}
                    <span className="font-medium text-slate-800">
                      {submittedSummary.email}
                    </span>
                    .
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppHref(submittedSummary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#15803D] whitespace-nowrap"
                    >
                      <WhatsAppGlyph className="h-4 w-4" />
                      <span>Also send on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setStatus('idle');
                        setSubmittedSummary(null);
                      }}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-slate-800"
                      >
                        Full Name <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        placeholder="e.g. Ayesha Khan"
                        aria-invalid={Boolean(errors.name)}
                        className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                          errors.name
                            ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                            : 'border-slate-200 bg-slate-50/40 focus:border-blue-500 focus:bg-white focus:ring-blue-500/20'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-slate-800"
                      >
                        Email Address <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="you@company.com"
                        aria-invalid={Boolean(errors.email)}
                        className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                          errors.email
                            ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                            : 'border-slate-200 bg-slate-50/40 focus:border-blue-500 focus:bg-white focus:ring-blue-500/20'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-semibold text-slate-800"
                      >
                        WhatsApp / Phone
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={values.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        placeholder="+971 50 000 0000"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/40 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-business-name"
                        className="block text-sm font-semibold text-slate-800"
                      >
                        Business Name
                      </label>
                      <input
                        id="contact-business-name"
                        name="businessName"
                        type="text"
                        autoComplete="organization"
                        value={values.businessName}
                        onChange={(e) => updateField('businessName', e.target.value)}
                        placeholder="e.g. Flow Yoga Studio"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/40 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-business-type"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      Business Type
                    </label>
                    <select
                      id="contact-business-type"
                      name="businessType"
                      value={values.businessType}
                      onChange={(e) => updateField('businessType', e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/40 px-3.5 py-2.5 text-sm text-slate-900 transition-colors focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    >
                      {BUSINESS_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      What would you like to automate? <span className="text-rose-600">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => updateField('message', e.target.value)}
                      placeholder="Tell us about your business, bookings, or customer questions you want handled automatically..."
                      aria-invalid={Boolean(errors.message)}
                      className={`mt-1.5 w-full resize-y rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                        errors.message
                          ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                          : 'border-slate-200 bg-slate-50/40 focus:border-blue-500 focus:bg-white focus:ring-blue-500/20'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.message}</p>
                    )}
                  </div>

                  {status === 'error' && (
                    <div
                      role="alert"
                      className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"
                    >
                      <div className="flex items-start gap-2.5">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                        <div>
                          <p className="font-semibold">Direct delivery unavailable right now</p>
                          <p className="mt-1 text-amber-800">{errorMessage}</p>
                          <div className="mt-3 flex flex-wrap gap-2.5">
                            <a
                              href={buildMailtoHref(activeData)}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                            >
                              <Mail className="h-3.5 w-3.5" />
                              <span>Open in Email App</span>
                            </a>
                            <a
                              href={buildWhatsAppHref(activeData)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg bg-[#16A34A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#15803D]"
                            >
                              <WhatsAppGlyph className="h-3.5 w-3.5" />
                              <span>Send on WhatsApp</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-teal-600 px-7 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(37,99,235,0.5)] transition-[transform,filter,opacity] duration-200 hover:-translate-y-0.5 hover:brightness-105 disabled:translate-y-0 disabled:opacity-70 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Sending Request...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" aria-hidden="true" />
                          <span>Get My Custom Plan</span>
                        </>
                      )}
                    </button>

                    <p className="text-xs text-slate-500">
                      Tailored to your business · Free consultation.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
