import { ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  BUSINESS_CONFIG,
  buildWhatsAppUrl,
  formatQuickWhatsAppMessage,
} from '../config/businessConfig';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappHref = buildWhatsAppUrl(formatQuickWhatsAppMessage());

  return (
    <footer className="bg-[#071528] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#top"
              className="font-display text-xl font-bold text-white tracking-tight inline-block"
            >
              {BUSINESS_CONFIG.name}
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {BUSINESS_CONFIG.heroSubheading} Serving Kundapura, Udupi, and destinations across Coastal Karnataka.
            </p>
            <div className="pt-1">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0B1F3A] bg-[#F5B301] hover:bg-[#DDA000] rounded-lg transition-colors duration-150 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp Booking</span>
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#top" className="hover:text-[#F5B301] transition-colors">
                  Home
                </a>
              </li>
              {BUSINESS_CONFIG.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#F5B301] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#booking"
                  className="hover:text-[#F5B301] transition-colors"
                >
                  Book Your Taxi
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {BUSINESS_CONFIG.services.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="hover:text-[#F5B301] transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Contact Details
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-[#F5B301] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{BUSINESS_CONFIG.contact.fullAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="w-4 h-4 text-[#F5B301] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={BUSINESS_CONFIG.contact.phoneHref}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {BUSINESS_CONFIG.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_CONFIG.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#F5B301] hover:underline"
                >
                  <span>View on Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © {currentYear} {BUSINESS_CONFIG.name}. All rights reserved.
          </p>
          <p>{BUSINESS_CONFIG.regionLabel}</p>
        </div>
      </div>
    </footer>
  );
}
