import { CalendarCheck, MessageCircle, Phone } from 'lucide-react';
import { BOUTIQUE_CONFIG, buildWhatsAppUrl } from '../config/boutiqueConfig';
import { triggerHaptic } from '../utils/feedback';

interface FloatingActionsProps {
  onBookClick: () => void;
}

export function FloatingActions({ onBookClick }: FloatingActionsProps) {
  const waHref = buildWhatsAppUrl(
    `Namaste ${BOUTIQUE_CONFIG.brandName}! I would like to discuss a custom outfit.`
  );

  return (
    <>
      {/* Desktop Floating WhatsApp Button (bottom right, gentle gold halo pulse) */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => triggerHaptic(12)}
        aria-label="Chat on WhatsApp"
        className="animate-gold-halo fixed bottom-6 right-6 z-40 hidden items-center gap-2.5 rounded-full border border-[#DFC075] bg-[#07252B] px-5 py-3.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#DFC075] ring-2 ring-[#F6EFE3]/25 transition-transform duration-200 hover:scale-105 md:inline-flex"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>

      {/* Mobile Sticky Bottom Bar (48px tall so total fixed height stays well within 15% cap) */}
      <nav
        aria-label="Quick Contact Actions"
        className="fixed inset-x-0 bottom-0 z-50 grid h-12 grid-cols-3 border-t border-[#C9A24D]/35 bg-[#07252B]/95 backdrop-blur-md md:hidden"
      >
        <a
          href={BOUTIQUE_CONFIG.phoneHref}
          onClick={() => triggerHaptic(10)}
          className="flex h-full items-center justify-center gap-1.5 border-r border-[#C9A24D]/20 text-xs font-medium text-[#F6EFE3]"
        >
          <Phone className="h-3.5 w-3.5 text-[#DFC075]" aria-hidden="true" />
          <span>Call</span>
        </a>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => triggerHaptic(10)}
          className="flex h-full items-center justify-center gap-1.5 border-r border-[#C9A24D]/20 text-xs font-medium text-[#F6EFE3]"
        >
          <MessageCircle className="h-3.5 w-3.5 text-[#DFC075]" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={() => {
            triggerHaptic(12);
            onBookClick();
          }}
          className="flex h-full items-center justify-center gap-1.5 bg-[#C9A24D] text-xs font-semibold uppercase tracking-wider text-[#07252B]"
        >
          <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Book</span>
        </button>
      </nav>
    </>
  );
}
