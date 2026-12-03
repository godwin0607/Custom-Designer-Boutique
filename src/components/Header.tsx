import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BOUTIQUE_CONFIG, buildWhatsAppUrl } from '../config/boutiqueConfig';
import { MagneticWrap, spawnTapRipple, triggerHaptic } from '../utils/feedback';
import { BoutiqueLogo } from './BoutiqueLogo';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Aari Work', href: '#aari-work' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

interface HeaderProps {
  /** Smooth 0..1 ratio indicating how much ivory vs dark teal is behind the header */
  ivoryRatio?: number;
}

export function Header({ ivoryRatio = 0 }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [announcementOpen, setAnnouncementOpen] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (href: string) => {
    triggerHaptic(10);
    setMobileMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Smoothly interpolate header background & text colors across section transitions
  const r = Math.round(7 + (246 - 7) * ivoryRatio);
  const g = Math.round(37 + (239 - 37) * ivoryRatio);
  const b = Math.round(43 + (227 - 43) * ivoryRatio);
  const alpha = scrolled ? 0.88 : 0.62;
  const isLightHeader = ivoryRatio >= 0.5;

  return (
    <>
      {/* 1. Slim Announcement Bar blended softly toward Hero */}
      {announcementOpen && (
        <div className="blend-announcement-to-hero relative z-40 px-4 py-2 text-center text-xs tracking-wide text-[#EFE6D5]">
          <p className="mx-auto max-w-4xl pr-6 leading-snug">{BOUTIQUE_CONFIG.announcement}</p>
          <button
            type="button"
            onClick={() => setAnnouncementOpen(false)}
            aria-label="Dismiss announcement"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1.5 text-[#C9A24D]/80 transition-colors hover:text-[#DFC075]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* 2. Sticky Adaptive Blurred Header (smoothly transitions between dark teal & ivory sections) */}
      <header
        style={{
          backgroundColor: `rgba(${r}, ${g}, ${b}, ${alpha})`,
          borderBottomColor: scrolled
            ? isLightHeader
              ? 'rgba(154, 116, 38, 0.25)'
              : 'rgba(201, 162, 77, 0.25)'
            : 'transparent',
        }}
        className={`sticky top-0 z-50 w-full border-b backdrop-blur-md transition-colors duration-300 ${
          scrolled ? 'shadow-lg shadow-[#041518]/10' : ''
        }`}
      >
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:h-16 sm:px-6 lg:gap-8 lg:px-8">
          {/* Zone 1: Brand Monogram + Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="shrink-0 focus-visible:rounded"
            aria-label={`${BOUTIQUE_CONFIG.brandName} Home`}
          >
            <BoutiqueLogo tone={isLightHeader ? 'dark' : 'light'} compact />
          </a>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-5 lg:flex xl:gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`group relative py-1 text-sm font-medium tracking-wide transition-colors duration-300 whitespace-nowrap shrink-0 ${
                  isLightHeader
                    ? 'text-[#07252B]/85 hover:text-[#5A1424]'
                    : 'text-[#F6EFE3]/85 hover:text-[#DFC075]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-[1.5px] w-full origin-right scale-x-0 transition-transform duration-300 ease-out group-hover:origin-left group-hover:scale-x-100 ${
                    isLightHeader ? 'bg-[#9A7426]' : 'bg-[#C9A24D]'
                  }`}
                />
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <MagneticWrap className="hidden sm:inline-block">
              <button
                type="button"
                onClick={(e) => {
                  spawnTapRipple(e);
                  triggerHaptic(12);
                  handleNavClick('#contact');
                }}
                className={`relative inline-flex min-h-[40px] items-center justify-center rounded-sm border px-5 py-2 text-xs font-semibold tracking-[0.14em] uppercase transition-colors duration-300 whitespace-nowrap shrink-0 ${
                  isLightHeader
                    ? 'border-[#07252B] text-[#07252B] hover:bg-[#07252B] hover:text-[#DFC075]'
                    : 'border-[#C9A24D] text-[#DFC075] hover:bg-[#C9A24D] hover:text-[#07252B]'
                }`}
              >
                Book Now
              </button>
            </MagneticWrap>

            <button
              type="button"
              onClick={() => {
                triggerHaptic(12);
                setMobileMenuOpen(true);
              }}
              aria-label="Open menu"
              aria-expanded={mobileMenuOpen}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-sm border transition-colors duration-300 lg:hidden ${
                isLightHeader
                  ? 'border-[#07252B]/30 text-[#07252B] hover:border-[#07252B]'
                  : 'border-[#C9A24D]/35 text-[#F6EFE3] hover:border-[#C9A24D] hover:text-[#DFC075]'
              }`}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Animated Mobile Slide-In Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[80] flex flex-col justify-between bg-[#07252B] px-6 py-6 text-[#F6EFE3]"
          >
            <div className="flex items-center justify-between border-b border-[#C9A24D]/20 pb-4">
              <BoutiqueLogo tone="light" />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-12 w-12 items-center justify-center rounded-sm border border-[#C9A24D]/40 text-[#DFC075]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="my-auto flex flex-col gap-3 py-6">
              {NAV_LINKS.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * index, duration: 0.3 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="flex min-h-[48px] items-center justify-between border-b border-[#C9A24D]/12 font-display text-3xl text-[#F6EFE3] transition-colors hover:text-[#C9A24D]"
                >
                  <span>{link.label}</span>
                  <span className="font-sans text-xs tracking-widest text-[#C9A24D]/75 tabular-nums">
                    0{index + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="grid grid-cols-2 gap-3 pt-4">
              <button
                type="button"
                onClick={() => handleNavClick('#contact')}
                className="min-h-[48px] rounded-sm bg-[#C9A24D] px-4 py-3 text-xs font-semibold tracking-[0.12em] uppercase text-[#07252B]"
              >
                Book Consultation
              </button>
              <a
                href={buildWhatsAppUrl(
                  `Namaste! I would like to enquire about custom tailoring at ${BOUTIQUE_CONFIG.brandName}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center justify-center rounded-sm border border-[#C9A24D] px-4 py-3 text-xs font-semibold tracking-[0.12em] uppercase text-[#DFC075]"
              >
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
