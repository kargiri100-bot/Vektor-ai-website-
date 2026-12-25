import { SITE_CONFIG } from '../config/site';
import { WhatsAppGlyph } from './BrandMark';

export function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-3 sm:bottom-6 sm:right-6">
      <a
        href={SITE_CONFIG.links.whatsappFloating}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Karthick at Vektor AI on WhatsApp"
        className="group flex items-center gap-2.5 focus-visible:outline-none"
      >
        <span className="hidden sm:inline-block translate-x-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 opacity-0 shadow-md transition-[opacity,transform] duration-200 group-hover:translate-x-0 group-hover:opacity-100 whitespace-nowrap">
          Chat on WhatsApp
        </span>
        <span className="wa-fab-ring inline-flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_-4px_rgba(37,211,102,0.55)] transition-transform duration-200 group-hover:scale-105 group-active:scale-95 group-focus-visible:ring-2 group-focus-visible:ring-emerald-600 group-focus-visible:ring-offset-2">
          <WhatsAppGlyph className="h-7 w-7" />
        </span>
      </a>
    </div>
  );
}
