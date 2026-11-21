import { ArrowRight, MapPin, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import {
  BUSINESS_CONFIG,
  buildWhatsAppUrl,
  formatQuickWhatsAppMessage,
} from '../config/businessConfig';
import { SafeImage } from './SafeImage';

export function Hero() {
  const quickWhatsAppHref = buildWhatsAppUrl(formatQuickWhatsAppMessage());

  return (
    <section
      id="top"
      className="relative bg-[#0B1F3A] text-white overflow-hidden"
    >
      {/* Background scenic photograph with measured deep-navy contrast scrim */}
      <div className="absolute inset-0">
        <SafeImage
          src={BUSINESS_CONFIG.heroImage.src}
          alt={BUSINESS_CONFIG.heroImage.alt}
          fallbackTitle={BUSINESS_CONFIG.name}
          eager
          className="w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#071528]/95 via-[#0B1F3A]/82 to-[#0B1F3A]/40"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#071528]/85 via-transparent to-[#071528]/35"
          aria-hidden="true"
        />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          {/* Clean unboxed editorial kicker (no pill enclosure) */}
          <p className="text-sm font-medium tracking-wide text-[#F5B301] mb-3">
            {BUSINESS_CONFIG.name}
            <span className="mx-2 text-white/40" aria-hidden="true">
              ·
            </span>
            <span className="text-slate-200">{BUSINESS_CONFIG.regionLabel}</span>
          </p>

          <h1 className="font-display font-bold text-white tracking-tight leading-[1.1] text-[clamp(2.25rem,4.5vw,3.75rem)] text-balance">
            {BUSINESS_CONFIG.heroHeading}
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
            {BUSINESS_CONFIG.heroSubheading}
          </p>

          {/* Primary & WhatsApp Actions */}
          <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <a
              href="#booking"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-base font-semibold text-[#0B1F3A] bg-[#F5B301] hover:bg-[#DDA000] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Book Your Taxi</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={quickWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-base font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 backdrop-blur-sm rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B301]"
            >
              <MessageCircle className="w-5 h-5 text-[#F5B301]" aria-hidden="true" />
              <span>WhatsApp Booking</span>
            </a>
          </div>

          {/* Grounded location bar */}
          <div className="mt-10 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-300">
            <a
              href={BUSINESS_CONFIG.contact.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-white transition-colors duration-150"
            >
              <MapPin className="w-4 h-4 text-[#F5B301] shrink-0" aria-hidden="true" />
              <span>NH 66, Koteshwara, Kundapura</span>
            </a>
            <span className="text-white/30 hidden sm:inline" aria-hidden="true">
              /
            </span>
            <span>Local Rides, Outstation Trips &amp; Airport Transfers</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
