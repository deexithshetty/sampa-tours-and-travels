import {
  ArrowUp,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  BUSINESS_CONFIG,
  buildWhatsAppUrl,
  formatQuickEnquiryMessage,
} from '../config/businessConfig';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(formatQuickEnquiryMessage());

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#101B2D] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Summary */}
          <div className="lg:col-span-5 space-y-4">
            <a
              href="#home"
              className="font-display text-xl font-bold text-white tracking-tight inline-block"
            >
              {BUSINESS_CONFIG.name}
            </a>
            <p className="text-xs font-semibold text-[#E5BC69]">
              {BUSINESS_CONFIG.tagline}
            </p>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {BUSINESS_CONFIG.positioning}.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={BUSINESS_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-white/10 hover:bg-[#E5BC69] hover:text-[#101B2D] rounded-lg transition-colors whitespace-nowrap"
              >
                <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Instagram</span>
              </a>
              <a
                href={BUSINESS_CONFIG.contact.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-white/10 hover:bg-[#E5BC69] hover:text-[#101B2D] rounded-lg transition-colors whitespace-nowrap"
              >
                <span>Google Reviews</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Anchor Navigation */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {BUSINESS_CONFIG.navLinks.map((link) => (
                <li key={link.sectionId}>
                  <a
                    href={link.href}
                    className="hover:text-[#E5BC69] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Location */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-display text-sm font-semibold text-white">
              Contact &amp; Location
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-[#E5BC69] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{BUSINESS_CONFIG.contact.fullAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="w-4 h-4 text-[#E5BC69] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={BUSINESS_CONFIG.contact.phoneHref}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {BUSINESS_CONFIG.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle
                  className="w-4 h-4 text-[#E5BC69] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors tabular-nums"
                >
                  WhatsApp: {BUSINESS_CONFIG.contact.whatsappDisplay}
                </a>
              </li>
            </ul>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#101B2D] bg-[#E5BC69] hover:bg-white rounded-lg transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © {currentYear} {BUSINESS_CONFIG.name}. All rights reserved.
          </p>
          <a
            href={BUSINESS_CONFIG.developerCredit.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#E5BC69] transition-colors"
          >
            {BUSINESS_CONFIG.developerCredit.text}
          </a>
        </div>
      </div>
    </footer>
  );
}
