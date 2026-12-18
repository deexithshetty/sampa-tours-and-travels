import { useState, type FormEvent } from 'react';
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  BUSINESS_CONFIG,
  buildWhatsAppUrl,
} from '../config/businessConfig';

interface QuickTripForm {
  name: string;
  phone: string;
  tripNote: string;
}

export function HeroEnquiryBand() {
  const prefersReducedMotion = useReducedMotion();
  const [form, setForm] = useState<QuickTripForm>({
    name: '',
    phone: '',
    tripNote: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  const launchWhatsApp = (url: string) => {
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleQuickSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.name.trim()) {
      setError('Please enter your name.');
      return;
    }

    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      setError('Please enter a valid 10-digit phone or WhatsApp number.');
      return;
    }

    if (!form.tripNote.trim()) {
      setError('Please share your destination or group travel idea.');
      return;
    }

    setError(null);

    const message = [
      `*Trip Planning Enquiry – ${BUSINESS_CONFIG.name}*`,
      '',
      `Name: ${form.name.trim()}`,
      `Phone / WhatsApp: ${form.phone.trim()}`,
      `Journey Details: ${form.tripNote.trim()}`,
      '',
      'Please share vehicle availability and trip details. Thank you.',
    ].join('\n');

    const url = buildWhatsAppUrl(message);
    setPreparedUrl(url);
    launchWhatsApp(url);
  };

  return (
    <section
      aria-label="Group travel planning enquiry"
      className="relative z-10 bg-[#FFFCFF] text-[#21172F] border-b border-[#B9A1D1]/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-sm font-semibold text-[#49345F] mb-2">
              {BUSINESS_CONFIG.name} · Group &amp; Custom Travel
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-[#21172F] text-balance leading-[1.08]">
              Plan a Comfortable Journey Together
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#49345F]/90 leading-relaxed max-w-xl">
              Looking for Urbania rental in Kundapura or Tempo Traveller rental in Udupi? Whether you need family tour packages from Kundapura, pilgrimage tours from Udupi, or an outstation taxi service, share your plans and our team will match the ideal vehicle for your group.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={BUSINESS_CONFIG.contact.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#21172F] bg-[#D6B878] hover:bg-[#21172F] hover:text-[#FFFCFF] rounded-lg transition-colors whitespace-nowrap shadow-sm"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call {BUSINESS_CONFIG.contact.phoneDisplay}</span>
              </a>

              <a
                href="#vehicles"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#21172F] hover:text-[#49345F] transition-colors whitespace-nowrap"
              >
                <span>View Vehicle Options</span>
                <ArrowRight
                  className="w-4 h-4 text-[#49345F] transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Deep Plum Quick Trip Enquiry Box */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.55,
              delay: 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-6"
          >
            <div className="bg-[#21172F] text-[#FFFCFF] rounded-2xl p-6 sm:p-7 shadow-xl border border-[#D6B878]/30">
              {preparedUrl ? (
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-[#D6B878] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#FFFCFF]">
                        Trip Note Ready on WhatsApp
                      </h3>
                      <p className="mt-1 text-sm text-[#F1EAF7]/85">
                        Your message for {BUSINESS_CONFIG.name} is ready. Tap below if WhatsApp did not open automatically.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={preparedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#21172F] bg-[#D6B878] hover:bg-[#FFFCFF] rounded-lg transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Open WhatsApp</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setPreparedUrl(null)}
                      className="text-sm font-medium text-[#B9A1D1] hover:text-[#FFFCFF] underline cursor-pointer"
                    >
                      Send Another Note
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleQuickSubmit}
                  noValidate
                  className="space-y-3.5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-1">
                    <h3 className="font-display text-xl font-bold text-[#FFFCFF]">
                      Quick Trip Enquiry
                    </h3>
                    <span className="text-xs font-medium text-[#D6B878]">
                      Replies via WhatsApp
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      aria-label="Your Name"
                      placeholder="Your Name"
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, name: e.target.value }));
                        if (error) setError(null);
                      }}
                      className="w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg bg-white text-[#21172F] placeholder:text-[#49345F]/55 focus:outline-none focus:ring-2 focus:ring-[#D6B878]"
                    />

                    <input
                      type="tel"
                      aria-label="Phone or WhatsApp Number"
                      placeholder="Phone / WhatsApp Number"
                      value={form.phone}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, phone: e.target.value }));
                        if (error) setError(null);
                      }}
                      className="w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg bg-white text-[#21172F] placeholder:text-[#49345F]/55 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#D6B878]"
                    />
                  </div>

                  <textarea
                    rows={2}
                    aria-label="Destination and group travel note"
                    placeholder="Where are you planning to travel? (e.g., Coorg family tour, 14 guests, 3 days)"
                    value={form.tripNote}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, tripNote: e.target.value }));
                      if (error) setError(null);
                    }}
                    className="w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg bg-white text-[#21172F] placeholder:text-[#49345F]/55 focus:outline-none focus:ring-2 focus:ring-[#D6B878]"
                  />

                  {error && (
                    <p className="text-xs text-rose-300" role="alert">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#21172F] bg-[#D6B878] hover:bg-[#FFFCFF] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Enquire on WhatsApp</span>
                    </button>

                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B9A1D1] hover:text-[#D6B878] transition-colors whitespace-nowrap"
                    >
                      <span>Need full date &amp; route fields?</span>
                      <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
