import { SITE_CONFIG } from '../config/site';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<BrandMarkProps['size']>, string> = {
  sm: 'h-8 w-8 rounded-lg',
  md: 'h-9 w-9 rounded-xl',
  lg: 'h-11 w-11 rounded-xl',
};

/**
 * Displays the user's official Vektor AI geometric V emblem cropped cleanly
 * from the uploaded brand logo asset (keeping the watermark outside the frame).
 */
export function BrandMark({ size = 'md', className = '' }: BrandMarkProps) {
  return (
    <span
      className={`relative inline-block shrink-0 overflow-hidden bg-[#0C1322] shadow-[0_6px_16px_-6px_rgba(6,182,212,0.55)] ring-1 ring-slate-900/10 ${SIZE_CLASSES[size]} ${className}`}
    >
      <img
        src={SITE_CONFIG.images.companyLogo}
        alt="Vektor AI logo"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute left-[-67%] top-[-87.5%] w-[234%] max-w-none select-none"
      />
    </span>
  );
}

/**
 * Sleek dark-canvas full brand lockup featuring the user's real V emblem and VEKTOR AI wordmark.
 */
export function BrandFullLogo({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative inline-block w-[164px] aspect-[4/3] overflow-hidden rounded-2xl bg-[#0B1220] shadow-[0_14px_30px_-14px_rgba(11,18,32,0.55)] ring-1 ring-cyan-400/20 ${className}`}
    >
      <img
        src={SITE_CONFIG.images.companyLogo}
        alt="Vektor AI official company logo"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute left-[-7%] top-[-48%] w-[114%] max-w-none select-none"
      />
    </div>
  );
}

interface WhatsAppGlyphProps {
  className?: string;
}

export function WhatsAppGlyph({ className = 'w-4 h-4' }: WhatsAppGlyphProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.77.46 3.5 1.34 5.02L2 22l5.12-1.34a9.98 9.98 0 0 0 4.92 1.29h.01c5.52 0 10.01-4.49 10.01-10.02C22.06 6.49 17.56 2 12.04 2Zm0 18.25h-.01a8.29 8.29 0 0 1-4.23-1.16l-.3-.18-3.04.8.81-2.96-.2-.31a8.24 8.24 0 0 1-1.27-4.42c0-4.57 3.72-8.29 8.3-8.29 2.21 0 4.29.86 5.85 2.43a8.23 8.23 0 0 1 2.43 5.86c0 4.57-3.72 8.23-8.34 8.23Zm4.55-6.21c-.25-.12-1.48-.73-1.71-.81-.23-.08-.4-.12-.57.12-.17.25-.65.81-.8.98-.15.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.24-.74-.66-1.24-1.47-1.39-1.72-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.44.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.57-1.37-.78-1.88-.2-.49-.41-.42-.57-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1s.9 2.43 1.03 2.6c.12.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.48-.6 1.69-1.19.21-.58.21-1.08.15-1.19-.06-.1-.23-.17-.48-.29Z" />
    </svg>
  );
}
