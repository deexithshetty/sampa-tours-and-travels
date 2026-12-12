import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
} from 'lucide-react';
import {
  BUSINESS_CONFIG,
  buildWhatsAppUrl,
  formatQuickEnquiryMessage,
  formatTripEnquiryMessage,
  type TripEnquiryData,
} from '../config/businessConfig';

interface TripEnquirySectionProps {
  prefillRequirement: string;
}

type EnquiryErrors = Partial<Record<keyof TripEnquiryData, string>>;

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function TripEnquirySection({
  prefillRequirement,
}: TripEnquirySectionProps) {
  const today = getTodayIsoDate();
  const nameInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState<TripEnquiryData>({
    name: '',
    mobileNumber: '',
    pickupLocation: '',
    destination: '',
    travelDate: today,
    passengers: '',
    travelRequirements: '',
  });

  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const directWhatsAppUrl = buildWhatsAppUrl(formatQuickEnquiryMessage());

  useEffect(() => {
    if (!prefillRequirement) return;
    setFormData((prev) => ({
      ...prev,
      travelRequirements: prefillRequirement,
    }));
    setSubmittedMessage(null);
  }, [prefillRequirement]);

  const handleFieldChange = (field: keyof TripEnquiryData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validate = (data: TripEnquiryData): EnquiryErrors => {
    const nextErrors: EnquiryErrors = {};

    if (!data.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }

    const digits = data.mobileNumber.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      nextErrors.mobileNumber = 'Please enter a valid 10-digit mobile number.';
    }

    if (!data.pickupLocation.trim()) {
      nextErrors.pickupLocation = 'Please enter your pickup location.';
    }

    if (!data.destination.trim()) {
      nextErrors.destination = 'Please enter your destination.';
    }

    if (!data.travelDate) {
      nextErrors.travelDate = 'Please select your travel date.';
    }

    const pax = Number(data.passengers);
    if (!data.passengers.trim() || Number.isNaN(pax) || pax < 1) {
      nextErrors.passengers = 'Please enter the number of passengers.';
    }

    return nextErrors;
  };

  const launchWhatsApp = (url: string) => {
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const message = formatTripEnquiryMessage(formData);
    const url = buildWhatsAppUrl(message);

    setSubmittedMessage(message);
    setWhatsappUrl(url);
    setCopied(false);

    launchWhatsApp(url);
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const focusEnquiryForm = () => {
    nameInputRef.current?.focus();
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-[#F7F2E8] text-[#101B2D] border-t border-[#101B2D]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Ivory Section Headline, Contact Info & Direct Buttons */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-semibold text-[#8A6118] mb-2">
                Enquire Now
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#101B2D] text-balance leading-[1.06]">
                Ready for Your Next Journey?
              </h2>
              <p className="mt-4 text-base text-[#374151] leading-relaxed">
                Reach out directly by phone or WhatsApp, or share your trip details in the enquiry form to start planning with {BUSINESS_CONFIG.name}.
              </p>
            </div>

            {/* Direct Phone, WhatsApp & Location Details */}
            <div className="space-y-4 pt-4 border-t border-[#101B2D]/15">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-[#101B2D] text-[#E5BC69] flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#4B5563]">
                    Phone
                  </p>
                  <a
                    href={BUSINESS_CONFIG.contact.phoneHref}
                    className="font-display text-lg font-bold text-[#101B2D] hover:text-[#8A6118] transition-colors tabular-nums"
                  >
                    {BUSINESS_CONFIG.contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-[#101B2D] text-[#E5BC69] flex items-center justify-center shrink-0 mt-0.5">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#4B5563]">
                    WhatsApp
                  </p>
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display text-lg font-bold text-[#101B2D] hover:text-[#8A6118] transition-colors tabular-nums"
                  >
                    {BUSINESS_CONFIG.contact.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-[#101B2D] text-[#E5BC69] flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#4B5563]">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-[#101B2D] leading-relaxed">
                    {BUSINESS_CONFIG.contact.locationShort}
                  </p>
                  <p className="text-xs text-[#374151] leading-relaxed">
                    {BUSINESS_CONFIG.contact.fullAddress}
                  </p>
                  <a
                    href={BUSINESS_CONFIG.contact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#101B2D] hover:text-[#8A6118] underline transition-colors"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Action Buttons: Call Now, WhatsApp Enquiry, Plan Your Trip */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={BUSINESS_CONFIG.contact.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#101B2D] hover:bg-[#0B1320] rounded-lg transition-colors whitespace-nowrap shadow-sm"
              >
                <Phone className="w-4 h-4 text-[#E5BC69]" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#101B2D] bg-[#E5BC69] hover:bg-[#101B2D] hover:text-white rounded-lg transition-colors whitespace-nowrap shadow-sm"
              >
                <MessageCircle
                  className="w-4 h-4 shrink-0"
                  aria-hidden="true"
                />
                <span>WhatsApp Enquiry</span>
              </a>

              <button
                type="button"
                onClick={focusEnquiryForm}
                className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#101B2D] bg-white hover:bg-[#101B2D] hover:text-white border border-[#101B2D]/15 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                Plan Your Trip
              </button>
            </div>
          </div>

          {/* Right Column: Deep Navy Trip Enquiry Form Card */}
          <div className="lg:col-span-7 bg-[#101B2D] text-white rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xl border border-[#101B2D]">
            {submittedMessage && whatsappUrl ? (
              <div className="space-y-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-[#E5BC69] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      Trip Enquiry Ready for WhatsApp
                    </h3>
                    <p className="mt-1 text-sm text-slate-300">
                      If WhatsApp did not open automatically, tap the button below to send your details to {BUSINESS_CONFIG.contact.whatsappDisplay}.
                    </p>
                  </div>
                </div>

                <div className="bg-[#0B1320] border border-white/10 rounded-xl p-4">
                  <p className="text-xs font-semibold text-[#E5BC69] mb-2">
                    Prepared WhatsApp Message
                  </p>
                  <pre className="whitespace-pre-wrap font-sans text-sm text-slate-100 leading-relaxed">
                    {submittedMessage}
                  </pre>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#101B2D] bg-[#E5BC69] hover:bg-white rounded-lg transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Open WhatsApp</span>
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#E5BC69]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copy Details</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmittedMessage(null)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-slate-300 hover:text-white rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>Edit</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="border-b border-white/10 pb-4">
                  <h3 className="font-display text-2xl font-bold text-white">
                    Trip Enquiry Form
                  </h3>
                  <p className="mt-1 text-sm text-slate-300">
                    Submitting opens your prepared enquiry in WhatsApp ({BUSINESS_CONFIG.contact.whatsappDisplay}).
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="trip-name"
                      className="block text-sm font-medium text-slate-200 mb-1.5"
                    >
                      Name <span className="text-[#E5BC69]">*</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="trip-name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      className={`w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border bg-white text-[#101B2D] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E5BC69] ${
                        errors.name ? 'border-red-500' : 'border-transparent'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-400" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="trip-mobile"
                      className="block text-sm font-medium text-slate-200 mb-1.5"
                    >
                      Mobile Number <span className="text-[#E5BC69]">*</span>
                    </label>
                    <input
                      id="trip-mobile"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="10-digit mobile number"
                      value={formData.mobileNumber}
                      onChange={(e) =>
                        handleFieldChange('mobileNumber', e.target.value)
                      }
                      className={`w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border bg-white text-[#101B2D] placeholder:text-slate-400 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#E5BC69] ${
                        errors.mobileNumber
                          ? 'border-red-500'
                          : 'border-transparent'
                      }`}
                    />
                    {errors.mobileNumber && (
                      <p className="mt-1 text-xs text-red-400" role="alert">
                        {errors.mobileNumber}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="trip-pickup"
                      className="block text-sm font-medium text-slate-200 mb-1.5"
                    >
                      Pickup Location <span className="text-[#E5BC69]">*</span>
                    </label>
                    <input
                      id="trip-pickup"
                      type="text"
                      required
                      placeholder="City or pickup point"
                      value={formData.pickupLocation}
                      onChange={(e) =>
                        handleFieldChange('pickupLocation', e.target.value)
                      }
                      className={`w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border bg-white text-[#101B2D] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E5BC69] ${
                        errors.pickupLocation
                          ? 'border-red-500'
                          : 'border-transparent'
                      }`}
                    />
                    {errors.pickupLocation && (
                      <p className="mt-1 text-xs text-red-400" role="alert">
                        {errors.pickupLocation}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="trip-destination"
                      className="block text-sm font-medium text-slate-200 mb-1.5"
                    >
                      Destination <span className="text-[#E5BC69]">*</span>
                    </label>
                    <input
                      id="trip-destination"
                      type="text"
                      required
                      placeholder="Where would you like to travel?"
                      value={formData.destination}
                      onChange={(e) =>
                        handleFieldChange('destination', e.target.value)
                      }
                      className={`w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border bg-white text-[#101B2D] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E5BC69] ${
                        errors.destination
                          ? 'border-red-500'
                          : 'border-transparent'
                      }`}
                    />
                    {errors.destination && (
                      <p className="mt-1 text-xs text-red-400" role="alert">
                        {errors.destination}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="trip-date"
                      className="block text-sm font-medium text-slate-200 mb-1.5"
                    >
                      Travel Date <span className="text-[#E5BC69]">*</span>
                    </label>
                    <input
                      id="trip-date"
                      type="date"
                      min={today}
                      required
                      value={formData.travelDate}
                      onChange={(e) =>
                        handleFieldChange('travelDate', e.target.value)
                      }
                      className={`w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border bg-white text-[#101B2D] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#E5BC69] ${
                        errors.travelDate
                          ? 'border-red-500'
                          : 'border-transparent'
                      }`}
                    />
                    {errors.travelDate && (
                      <p className="mt-1 text-xs text-red-400" role="alert">
                        {errors.travelDate}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="trip-passengers"
                      className="block text-sm font-medium text-slate-200 mb-1.5"
                    >
                      Number of Passengers <span className="text-[#E5BC69]">*</span>
                    </label>
                    <input
                      id="trip-passengers"
                      type="number"
                      min={1}
                      required
                      placeholder="Enter passenger count"
                      value={formData.passengers}
                      onChange={(e) =>
                        handleFieldChange('passengers', e.target.value)
                      }
                      className={`w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border bg-white text-[#101B2D] placeholder:text-slate-400 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#E5BC69] ${
                        errors.passengers
                          ? 'border-red-500'
                          : 'border-transparent'
                      }`}
                    />
                    {errors.passengers && (
                      <p className="mt-1 text-xs text-red-400" role="alert">
                        {errors.passengers}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="trip-requirements"
                    className="block text-sm font-medium text-slate-200 mb-1.5"
                  >
                    Travel Requirements{' '}
                    <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <textarea
                    id="trip-requirements"
                    rows={3}
                    placeholder="Mention preferred vehicle (e.g., Force Urbania), service type, trip duration, or stops..."
                    value={formData.travelRequirements}
                    onChange={(e) =>
                      handleFieldChange('travelRequirements', e.target.value)
                    }
                    className="w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border border-transparent bg-white text-[#101B2D] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E5BC69]"
                  />
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-base font-semibold text-[#101B2D] bg-[#E5BC69] hover:bg-white rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>Send Enquiry via WhatsApp</span>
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
