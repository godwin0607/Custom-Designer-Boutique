import { BOUTIQUE_CONFIG } from '../config/boutiqueConfig';

interface BoutiqueLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

/**
 * Custom Lotus + Needle-and-Thread Monogram + Serif Wordmark
 * Keeps header single-line while delivering bespoke couture identity.
 */
export function BoutiqueLogo({ tone = 'light', compact = false }: BoutiqueLogoProps) {
  const textColor = tone === 'light' ? 'text-[#F6EFE3]' : 'text-[#07252B]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width={compact ? 28 : 34}
        height={compact ? 28 : 34}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 text-[#C9A24D]"
      >
        {/* Outer fine diamond/arch frame */}
        <path
          d="M20 3L35 20L20 37L5 20L20 3Z"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeOpacity="0.45"
        />
        {/* Lotus Petals */}
        <path
          d="M20 9C17 14 17 19.5 20 24.5C23 19.5 23 14 20 9Z"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path
          d="M20 24.5C14.5 22 11 18 11 13.5C15 14.5 18 18 20 24.5Z"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M20 24.5C25.5 22 29 18 29 13.5C25 14.5 22 18 20 24.5Z"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Diagonal Needle & Gold Thread */}
        <path
          d="M11 31L29 11"
          stroke="#DFC075"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <circle cx="29" cy="11" r="1.4" fill="currentColor" />
        <path
          d="M11 31C14 33.5 23 33.5 28 29"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinecap="round"
          strokeDasharray="2 2"
        />
      </svg>
      <span
        className={`font-display text-lg sm:text-xl font-semibold tracking-[0.06em] ${textColor}`}
      >
        {BOUTIQUE_CONFIG.brandName}
      </span>
    </span>
  );
}
