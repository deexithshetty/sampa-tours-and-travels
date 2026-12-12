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
      className="relative z-10 bg-[#F7F2E8] text-[#101B2D] border-b border-[#101B2D]/10"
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
            <p className="text-sm font-semibold text-[#8A6118] mb-2">
              {BUSINESS_CONFIG.name} · Group &amp; Custom Travel
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-[#101B2D] text-balance leading-[1.08]">
              Plan a Comfortable Journey Together
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#374151] leading-relaxed max-w-xl">
              Planning a family vacation, temple pilgrimage, corporate outing, or group tour? Tell us where you are travelling and our team will suggest the ideal vehicle—from our white Force Urbania to Tempo Travellers, Buses, and family cars.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={BUSINESS_CONFIG.contact.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#101B2D] bg-[#E5BC69] hover:bg-[#101B2D] hover:text-white rounded-lg transition-colors whitespace-nowrap shadow-sm"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call {BUSINESS_CONFIG.contact.phoneDisplay}</span>
              </a>

              <a
                href="#vehicles"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#101B2D] hover:text-[#8A6118] transition-colors whitespace-nowrap"
              >
                <span>View Vehicle Options</span>
                <ArrowRight
                  className="w-4 h-4 text-[#8A6118] transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Deep Navy Quick Trip Enquiry Box */}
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
            <div className="bg-[#101B2D] text-white rounded-2xl p-6 sm:p-7 shadow-xl border border-[#101B2D]">
              {preparedUrl ? (
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-[#E5BC69] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">
                        Trip Note Ready on WhatsApp
                      </h3>
                      <p className="mt-1 text-sm text-slate-300">
                        Your message for {BUSINESS_CONFIG.name} is ready. Tap below if WhatsApp did not open automatically.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={preparedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#101B2D] bg-[#E5BC69] hover:bg-white rounded-lg transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Open WhatsApp</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setPreparedUrl(null)}
                      className="text-sm font-medium text-slate-300 hover:text-white underline cursor-pointer"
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
                    <h3 className="font-display text-xl font-bold text-white">
                      Quick Trip Enquiry
                    </h3>
                    <span className="text-xs font-medium text-[#E5BC69]">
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
                      className="w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg bg-white text-[#101B2D] placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#E5BC69]"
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
                      className="w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg bg-white text-[#101B2D] placeholder:text-slate-500 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#E5BC69]"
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
                    className="w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg bg-white text-[#101B2D] placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#E5BC69]"
                  />

                  {error && (
                    <p className="text-xs text-red-400" role="alert">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#101B2D] bg-[#E5BC69] hover:bg-white rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Enquire on WhatsApp</span>
                    </button>

                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-[#E5BC69] transition-colors whitespace-nowrap"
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
