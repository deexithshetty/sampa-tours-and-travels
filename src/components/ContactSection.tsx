import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  BUSINESS_CONFIG,
  buildWhatsAppUrl,
  formatContactWhatsAppMessage,
  formatQuickWhatsAppMessage,
  type ContactEnquiryData,
} from '../config/businessConfig';

type ContactErrors = Partial<Record<keyof ContactEnquiryData, string>>;

export function ContactSection() {
  const [formData, setFormData] = useState<ContactEnquiryData>({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const directWhatsAppUrl = buildWhatsAppUrl(formatQuickWhatsAppMessage());

  const handleFieldChange = (field: keyof ContactEnquiryData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validate = (data: ContactEnquiryData): ContactErrors => {
    const nextErrors: ContactErrors = {};
    if (!data.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    const digits = data.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (
      data.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())
    ) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!data.message.trim()) {
      nextErrors.message = 'Please enter your message or enquiry.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const message = formatContactWhatsAppMessage(formData);
    const url = buildWhatsAppUrl(message);
    setSubmittedUrl(url);
  };

  const handleReset = () => {
    setFormData({ name: '', phone: '', email: '', message: '' });
    setErrors({});
    setSubmittedUrl(null);
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-semibold text-[#0B1F3A]/70 mb-2">
            Contact Us
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A] text-balance">
            Get in Touch With {BUSINESS_CONFIG.name}
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Reach out by phone, WhatsApp, or visit our office along NH 66 in Koteshwara, Kundapura for travel enquiries and custom itineraries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Column: Verified Address, Phone, WhatsApp, & Google Map */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="border border-slate-200 rounded-xl p-6 space-y-5 bg-[#F8FAFC]">
              {/* Business Address */}
              <div className="flex items-start gap-3.5">
                <MapPin
                  className="w-5 h-5 text-[#0B1F3A] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-sm font-bold text-[#0B1F3A]">
                    Office Address
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                    {BUSINESS_CONFIG.contact.addressLine1}
                    <br />
                    {BUSINESS_CONFIG.contact.addressLine2}
                  </p>
                  <a
                    href={BUSINESS_CONFIG.contact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] hover:text-[#1D4070] transition-colors duration-150"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#DDA000]" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Editable Business Phone */}
              <div className="flex items-start gap-3.5 pt-4 border-t border-slate-200/80">
                <Phone
                  className="w-5 h-5 text-[#0B1F3A] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-sm font-bold text-[#0B1F3A]">
                    Phone Number
                  </h3>
                  <a
                    href={BUSINESS_CONFIG.contact.phoneHref}
                    className="mt-1 inline-block text-sm font-medium text-slate-700 hover:text-[#0B1F3A] tabular-nums"
                  >
                    {BUSINESS_CONFIG.contact.phoneDisplay}
                  </a>
                </div>
              </div>

              {/* WhatsApp Contact Action */}
              <div className="pt-4 border-t border-slate-200/80">
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] bg-[#F5B301] hover:bg-[#DDA000] rounded-lg transition-colors duration-150 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Google Maps Location Embed */}
            <div className="flex-1 min-h-[260px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <iframe
                title="Sampa Tours and Travels on Google Maps"
                src={BUSINESS_CONFIG.contact.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[260px] border-0"
                allowFullScreen
              />
            </div>
          </div>

          {/* Right Column: Contact Enquiry Form */}
          <div className="lg:col-span-6 border border-slate-200 rounded-xl p-6 sm:p-8 bg-white flex flex-col justify-center">
            <h3 className="font-display text-2xl font-bold text-[#0B1F3A] tracking-tight">
              Send a Contact Enquiry
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Have a question about routes, group travel, or multi-day plans? Send us a quick message below.
            </p>

            {submittedUrl ? (
              <div className="mt-6 p-5 bg-[#F8FAFC] border border-slate-200 rounded-lg space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="font-display text-base font-bold text-[#0B1F3A]">
                      Enquiry Prepared
                    </h4>
                    <p className="mt-1 text-sm text-slate-600">
                      Thank you, {formData.name}. Send your message directly on WhatsApp for the fastest response.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] bg-[#F5B301] hover:bg-[#DDA000] rounded-lg transition-colors duration-150 whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-[#0B1F3A] transition-colors duration-150 cursor-pointer"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#0B1F3A] mb-1.5"
                  >
                    Your Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    className={`w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]/20 focus:border-[#0B1F3A] ${
                      errors.name ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-600" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-[#0B1F3A] mb-1.5"
                    >
                      Phone Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      placeholder="10-digit mobile number"
                      value={formData.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      className={`w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]/20 focus:border-[#0B1F3A] ${
                        errors.phone ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[#0B1F3A] mb-1.5"
                    >
                      Email{' '}
                      <span className="text-slate-400 font-normal">(Optional)</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      className={`w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]/20 focus:border-[#0B1F3A] ${
                        errors.email ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#0B1F3A] mb-1.5"
                  >
                    Message <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    placeholder="Share your trip enquiry, route questions, or preferred travel dates..."
                    value={formData.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    className={`w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]/20 focus:border-[#0B1F3A] ${
                      errors.message ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-600" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#122E54] rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B301]"
                  >
                    <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Submit Contact Enquiry</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
