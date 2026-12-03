import { AnimatePresence, motion } from 'motion/react';
import {
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import {
  BOUTIQUE_CONFIG,
  CONFIGURATOR_OPTIONS,
  buildWhatsAppUrl,
} from '../config/boutiqueConfig';
import {
  MagneticWrap,
  spawnTapRipple,
  triggerHaptic,
  usePrefersReducedMotion,
} from '../utils/feedback';

interface BookingContactSectionProps {
  prefillOutfit?: string;
  prefillNote?: string;
}

interface FormState {
  name: string;
  phone: string;
  outfitType: string;
  occasionDate: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  outfitType?: string;
  occasionDate?: string;
}

export function BookingContactSection({
  prefillOutfit,
  prefillNote,
}: BookingContactSectionProps) {
  const reducedMotion = usePrefersReducedMotion();

  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    outfitType: prefillOutfit || 'Bridal Blouse',
    occasionDate: '',
    message: prefillNote || '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  // Sync incoming prefill selections from Services, Lightbox, or Configurator
  useEffect(() => {
    if (prefillOutfit || prefillNote) {
      setSubmitted(false);
      setForm((prev) => ({
        ...prev,
        outfitType: prefillOutfit || prev.outfitType,
        message: prefillNote ? prefillNote : prev.message,
      }));
    }
  }, [prefillOutfit, prefillNote]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
    }
    if (!form.outfitType) {
      nextErrors.outfitType = 'Please choose an outfit category.';
    }
    if (!form.occasionDate) {
      nextErrors.occasionDate = 'Please select your approximate occasion date.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    triggerHaptic(14);
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const whatsappSummary = buildWhatsAppUrl(
    `Namaste ${BOUTIQUE_CONFIG.brandName}! I would like to book a consultation.\n• Name: ${form.name || 'Client'}\n• Phone: ${form.phone || '-'}\n• Outfit: ${form.outfitType}\n• Occasion Date: ${form.occasionDate || 'Flexible'}\n• Notes: ${form.message || 'None'}`
  );

  return (
    <section id="contact" data-section-theme="ivory" className="relative bg-[var(--ivory)] py-16 text-[#07252B] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-[#07252B]/12 pb-8">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#5A1424]">
            Private Studio Appointments
          </p>
          <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-tight text-[#07252B] text-balance">
            Book Your <em className="italic text-[#9A7426]">Consultation</em>
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#354B4F]">
            Visit our atelier, schedule a home measurement visit, or begin with a calm video
            session from anywhere in the world.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Interactive Booking Form with Floating Labels & Validation */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-[#07252B]/15 bg-[#FAF5EC] p-6 shadow-sm sm:p-8">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={reducedMotion ? false : { opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="flex flex-col items-center py-8 text-center"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#C9A24D] bg-[#07252B] text-[#DFC075]">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h3 className="mt-5 font-display text-3xl font-medium text-[#07252B]">
                      Appointment Request Noted
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-[#354B4F]">
                      Thank you, <span className="font-semibold text-[#07252B]">{form.name}</span>.
                      Our lead stylist will call you on{' '}
                      <span className="font-semibold text-[#07252B] tabular-nums">{form.phone}</span>{' '}
                      within 2 working hours to confirm your {form.outfitType} consultation.
                    </p>

                    <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={whatsappSummary}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[48px] items-center gap-2 rounded-sm bg-[#07252B] px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#DFC075] transition-colors hover:bg-[#0B3A42]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Send via WhatsApp Now</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="inline-flex min-h-[48px] items-center gap-2 rounded-sm border border-[#07252B]/25 px-5 py-3 text-xs font-semibold tracking-[0.12em] uppercase text-[#07252B] transition-colors hover:border-[#07252B]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Edit Request</span>
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    noValidate
                    onSubmit={handleSubmit}
                    initial={reducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {/* Floating Label: Name */}
                      <div>
                        <div className="relative">
                          <input
                            id="booking-name"
                            type="text"
                            placeholder=" "
                            value={form.name}
                            onChange={(e) => {
                              setForm({ ...form, name: e.target.value });
                              if (errors.name) setErrors({ ...errors, name: undefined });
                            }}
                            aria-invalid={!!errors.name}
                            className="peer h-13 w-full rounded-sm border border-[#07252B]/25 bg-white/80 px-3.5 pt-4 text-sm text-[#07252B] transition-colors focus:border-[#07252B] focus:outline-none"
                          />
                          <label
                            htmlFor="booking-name"
                            className="pointer-events-none absolute left-3.5 top-2 text-[11px] font-medium tracking-wide text-[#5A1424] transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-placeholder-shown:text-[#4B5D60] peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-[#5A1424]"
                          >
                            Your Name *
                          </label>
                        </div>
                        {errors.name && (
                          <p className="mt-1 text-xs font-medium text-[#5A1424]">{errors.name}</p>
                        )}
                      </div>

                      {/* Floating Label: Phone */}
                      <div>
                        <div className="relative">
                          <input
                            id="booking-phone"
                            type="tel"
                            placeholder=" "
                            value={form.phone}
                            onChange={(e) => {
                              setForm({ ...form, phone: e.target.value });
                              if (errors.phone) setErrors({ ...errors, phone: undefined });
                            }}
                            aria-invalid={!!errors.phone}
                            className="peer h-13 w-full rounded-sm border border-[#07252B]/25 bg-white/80 px-3.5 pt-4 text-sm text-[#07252B] tabular-nums transition-colors focus:border-[#07252B] focus:outline-none"
                          />
                          <label
                            htmlFor="booking-phone"
                            className="pointer-events-none absolute left-3.5 top-2 text-[11px] font-medium tracking-wide text-[#5A1424] transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-placeholder-shown:text-[#4B5D60] peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-[#5A1424]"
                          >
                            Phone / WhatsApp Number *
                          </label>
                        </div>
                        {errors.phone && (
                          <p className="mt-1 text-xs font-medium text-[#5A1424]">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {/* Outfit Type Dropdown */}
                      <div>
                        <label
                          htmlFor="booking-outfit"
                          className="mb-1.5 block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#4B5D60]"
                        >
                          Outfit Category *
                        </label>
                        <select
                          id="booking-outfit"
                          value={form.outfitType}
                          onChange={(e) => {
                            setForm({ ...form, outfitType: e.target.value });
                            if (errors.outfitType) setErrors({ ...errors, outfitType: undefined });
                          }}
                          className="h-12 w-full rounded-sm border border-[#07252B]/25 bg-white/80 px-3.5 text-sm text-[#07252B] focus:border-[#07252B] focus:outline-none"
                        >
                          {CONFIGURATOR_OPTIONS.outfitTypes.map((opt) => (
                            <option key={opt.id} value={opt.id}>
                              {opt.label}
                            </option>
                          ))}
                          <option value="Full Bridal Trousseau">Full Bridal Trousseau</option>
                        </select>
                        {errors.outfitType && (
                          <p className="mt-1 text-xs font-medium text-[#5A1424]">
                            {errors.outfitType}
                          </p>
                        )}
                      </div>

                      {/* Occasion Date Picker */}
                      <div>
                        <label
                          htmlFor="booking-date"
                          className="mb-1.5 block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#4B5D60]"
                        >
                          Occasion Date *
                        </label>
                        <input
                          id="booking-date"
                          type="date"
                          value={form.occasionDate}
                          onChange={(e) => {
                            setForm({ ...form, occasionDate: e.target.value });
                            if (errors.occasionDate) {
                              setErrors({ ...errors, occasionDate: undefined });
                            }
                          }}
                          aria-invalid={!!errors.occasionDate}
                          className="h-12 w-full rounded-sm border border-[#07252B]/25 bg-white/80 px-3.5 text-sm text-[#07252B] tabular-nums focus:border-[#07252B] focus:outline-none"
                        />
                        {errors.occasionDate && (
                          <p className="mt-1 text-xs font-medium text-[#5A1424]">
                            {errors.occasionDate}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Floating Label: Message */}
                    <div className="relative">
                      <textarea
                        id="booking-message"
                        rows={4}
                        placeholder=" "
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="peer w-full rounded-sm border border-[#07252B]/25 bg-white/80 px-3.5 pb-3 pt-6 text-sm text-[#07252B] transition-colors focus:border-[#07252B] focus:outline-none"
                      />
                      <label
                        htmlFor="booking-message"
                        className="pointer-events-none absolute left-3.5 top-2 text-[11px] font-medium tracking-wide text-[#5A1424] transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-placeholder-shown:text-[#4B5D60] peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-[#5A1424]"
                      >
                        Tell us about your saree, colours, or home consultation preference
                      </label>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <MagneticWrap>
                        <button
                          type="submit"
                          onClick={(e) => spawnTapRipple(e)}
                          className="relative inline-flex min-h-[48px] items-center justify-center rounded-sm bg-[#07252B] px-8 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#DFC075] transition-colors hover:bg-[#0B3A42]"
                        >
                          Request Callback
                        </button>
                      </MagneticWrap>
                      <span className="text-xs text-[#4B5D60]">
                        No obligation · Personal stylist callback
                      </span>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Atelier Details, Map Placeholder & Direct Contact */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="space-y-5 rounded-sm border border-[#07252B]/15 bg-[#EFE6D5]/70 p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#5A1424]" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#07252B]">
                    Visit the Atelier
                  </h3>
                  <p className="mt-1 text-sm text-[#354B4F]">{BOUTIQUE_CONFIG.addressLine1}</p>
                  <p className="text-sm text-[#354B4F]">{BOUTIQUE_CONFIG.addressLine2}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[#07252B]/12 pt-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#5A1424]" aria-hidden="true" />
                <div className="w-full">
                  <h3 className="font-display text-xl font-semibold text-[#07252B]">
                    Boutique Hours
                  </h3>
                  <dl className="mt-1.5 space-y-1 text-xs text-[#354B4F]">
                    {BOUTIQUE_CONFIG.hours.map((row) => (
                      <div key={row.days} className="flex justify-between gap-2">
                        <dt className="font-medium text-[#07252B]">{row.days}</dt>
                        <dd className="tabular-nums">{row.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 border-t border-[#07252B]/12 pt-4">
                <a
                  href={BOUTIQUE_CONFIG.phoneHref}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-sm border border-[#07252B]/25 px-4 py-2 text-xs font-semibold tracking-wider uppercase text-[#07252B] transition-colors hover:bg-[#07252B] hover:text-[#DFC075]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>{BOUTIQUE_CONFIG.phoneDisplay}</span>
                </a>
                <a
                  href={buildWhatsAppUrl(
                    `Namaste! I would like to book a styling consultation at ${BOUTIQUE_CONFIG.brandName}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-sm bg-[#07252B] px-4 py-2 text-xs font-semibold tracking-wider uppercase text-[#DFC075] transition-colors hover:bg-[#0B3A42]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp Chat</span>
                </a>
              </div>
            </div>

            {/* Clean Architectural Embedded Map Placeholder */}
            <a
              href={BOUTIQUE_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open studio location in Google Maps"
              className="group relative block overflow-hidden rounded-sm border border-[#07252B]/20 bg-[#07252B] p-5 text-[#F6EFE3]"
            >
              <svg
                viewBox="0 0 400 170"
                className="h-36 w-full opacity-75 transition-opacity group-hover:opacity-95"
                aria-hidden="true"
              >
                <path
                  d="M0 40 H400 M0 110 H400 M75 0 V170 M195 0 V170 M315 0 V170"
                  stroke="#C9A24D"
                  strokeOpacity="0.25"
                  strokeWidth="1"
                />
                <path
                  d="M40 155 Q150 95 260 110 T385 45"
                  fill="none"
                  stroke="#C9A24D"
                  strokeOpacity="0.55"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
                <circle cx="195" cy="96" r="24" fill="#C9A24D" fillOpacity="0.16" />
                <circle cx="195" cy="96" r="7" fill="#DFC075" />
              </svg>
              <div className="mt-2 flex items-center justify-between text-xs">
                <span className="font-medium text-[#DFC075]">
                  {BOUTIQUE_CONFIG.brandName} Studio Pin
                </span>
                <span className="inline-flex items-center gap-1 text-[#E7DEC9]/80 group-hover:text-[#DFC075]">
                  <span>Directions</span>
                  <span aria-hidden="true">→</span>
                </span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
