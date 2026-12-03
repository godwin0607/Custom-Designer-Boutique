import { ArrowRight, Instagram, MessageCircle, Phone } from 'lucide-react';
import React, { useState } from 'react';
import { BOUTIQUE_CONFIG, buildWhatsAppUrl } from '../config/boutiqueConfig';
import { triggerHaptic } from '../utils/feedback';
import { BoutiqueLogo } from './BoutiqueLogo';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    triggerHaptic(10);
    if (!email.includes('@') || !email.includes('.')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer
      data-section-theme="dark"
      className="bg-gradient-to-b from-[var(--teal-footer)] via-[var(--teal-footer)] to-[var(--teal-deep)] pb-24 pt-12 text-[#F6EFE3] md:pb-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-[#C9A24D]/20 pb-12 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-4">
            <BoutiqueLogo tone="light" />
            <p className="mt-3 font-display text-lg italic text-[#C9A24D]">
              {BOUTIQUE_CONFIG.tagline}
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#E7DEC9]/75">
              Custom designer wear only. Handcrafted aari blouses, heirloom saree conversions,
              bridal lehengas, and coordinated family ensembles.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#C9A24D]">
              Explore Atelier
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 text-sm text-[#E7DEC9]/80">
              <li>
                <a href="#services" className="hover:text-[#DFC075]">
                  Services
                </a>
              </li>
              <li>
                <a href="#aari-work" className="hover:text-[#DFC075]">
                  Aari Craft
                </a>
              </li>
              <li>
                <a href="#saree-conversion" className="hover:text-[#DFC075]">
                  Saree Conversion
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#DFC075]">
                  Lookbook
                </a>
              </li>
              <li>
                <a href="#design-outfit" className="hover:text-[#DFC075]">
                  Design Studio
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#DFC075]">
                  Book Consultation
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter ("Get styling inspiration") */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#C9A24D]">
              Get Styling Inspiration
            </h3>
            <p className="mt-3 text-sm text-[#E7DEC9]/75">
              Seasonal saree pairing notes and bridal trousseau lookbooks—sent gently once a month.
            </p>

            {subscribed ? (
              <p className="mt-4 rounded-sm border border-[#C9A24D]/40 bg-[#0B3A42]/60 px-4 py-3 text-xs text-[#DFC075]">
                Thank you for joining our atelier journal. Look out for our next seasonal note.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="mt-4">
                <div className="flex gap-2">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="your@email.com"
                    className="h-11 min-w-0 flex-1 rounded-sm border border-[#C9A24D]/35 bg-[#07252B] px-3.5 text-sm text-[#F6EFE3] placeholder:text-[#E7DEC9]/45 focus:border-[#DFC075] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe for styling inspiration"
                    className="inline-flex h-11 items-center justify-center rounded-sm bg-[#C9A24D] px-4 text-[#07252B] transition-colors hover:bg-[#DFC075]"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
                {error && <p className="mt-1.5 text-xs text-[#DFC075]">{error}</p>}
              </form>
            )}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs text-[#E7DEC9]/65 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BOUTIQUE_CONFIG.brandName}. Crafted to measure.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={BOUTIQUE_CONFIG.phoneHref}
              aria-label="Call boutique"
              className="inline-flex items-center gap-1.5 hover:text-[#DFC075]"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>Call</span>
            </a>
            <a
              href={buildWhatsAppUrl(`Namaste ${BOUTIQUE_CONFIG.brandName}!`)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp boutique"
              className="inline-flex items-center gap-1.5 hover:text-[#DFC075]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>
            <a
              href="#instagram-strip"
              aria-label="Instagram showcase"
              className="inline-flex items-center gap-1.5 hover:text-[#DFC075]"
            >
              <Instagram className="h-3.5 w-3.5" />
              <span>Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
