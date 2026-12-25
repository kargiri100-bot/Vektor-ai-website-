export const SITE_CONFIG = {
  brandName: 'Vektor AI',
  region: 'Dubai & Abu Dhabi, United Arab Emirates',
  contactEmail: 'kargiri100@gmail.com',
  formSubmitEndpoint: 'https://formsubmit.co/ajax/kargiri100@gmail.com',
  whatsappNumberPlaceholder: '971504265173',
  tenfoldDemoLink: 'https://t.me/SmileDentalUAE_bot',
  links: {
    whatsappHero:
      'https://wa.me/971504265173?text=Hi%20Vektor%20AI%2C%20I%27m%20interested%20in%20a%20custom%20chatbot%20for%20my%20business',
    whatsappClinic:
      'https://wa.me/971504265173?text=Hi%20Vektor%20AI%2C%20I%20would%20like%20to%20request%20a%20clinic%20chatbot%20similar%20to%20Smile%20Dental%20Clinic',
    whatsappIndustries:
      'https://wa.me/971504265173?text=Hi%20Vektor%20AI%2C%20I%27d%20like%20to%20discuss%20an%20AI%20chatbot%20for%20my%20business',
    whatsappFloating:
      'https://wa.me/971504265173?text=Hi%20Karthick%2C%20I%20visited%20the%20Vektor%20AI%20website%20and%20would%20like%20to%20discuss%20an%20AI%20chatbot.',
  },
  images: {
    companyLogo: '/assets/aistudio/IMG-20261127-WA0003_1__599197a8.jpg',
    heroBackdrop: '/src/assets/images/vektor_gradient_mesh_bg_1798217580791.jpg',
    tenfoldClinic: '/src/assets/images/modern_dubai_clinic_space_1798217594390.jpg',
  },
} as const;

export interface TimelineStep {
  number: string;
  title: string;
  duration: string;
  summary: string;
  deliverables: string[];
  accentGradient: string;
  accentText: string;
}

export const HOW_IT_WORKS_STEPS: TimelineStep[] = [
  {
    number: '01',
    title: 'Discovery & Workflow Mapping',
    duration: 'Days 1–3',
    summary:
      'We audit your inbound WhatsApp messages, top patient or customer FAQs, booking rules, and staff escalation paths so every conversation feels natural.',
    deliverables: [
      'Conversation flow blueprint & intent map',
      'Calendar, CRM, or spreadsheet sync plan',
      'English & Arabic tone-of-voice guide',
    ],
    accentGradient: 'from-cyan-500 to-blue-600',
    accentText: 'text-blue-700',
  },
  {
    number: '02',
    title: 'Custom AI Training & Integration',
    duration: 'Days 4–10',
    summary:
      'We train your assistant on your actual services, class or doctor schedules, pricing, and policies, then connect it securely to your calendars, Google Sheets, or CRM.',
    deliverables: [
      'Grounded AI knowledge base with guardrails',
      'Two-way calendar & booking API integration',
      'Guided internal testing on your real WhatsApp flows',
    ],
    accentGradient: 'from-purple-600 to-blue-600',
    accentText: 'text-purple-700',
  },
  {
    number: '03',
    title: 'Launch & 24/7 Automation',
    duration: 'Days 11–14',
    summary:
      'Your assistant goes live on your official WhatsApp Business number, answering inquiries, confirming appointments, and sending reminders around the clock.',
    deliverables: [
      'Official WhatsApp Business API deployment',
      'Automated reminders & follow-up cadences',
      'Ongoing prompt refinement & performance support',
    ],
    accentGradient: 'from-teal-600 to-emerald-600',
    accentText: 'text-teal-700',
  },
];
