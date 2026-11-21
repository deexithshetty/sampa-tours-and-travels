import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import {
  BUSINESS_CONFIG,
  buildWhatsAppUrl,
  formatBookingWhatsAppMessage,
  type BookingFormData,
} from '../config/businessConfig';

interface BookingSectionProps {
  prefillDropLocation: string;
  prefillVehicle: string;
  prefillRequirement: string;
}

type BookingErrors = Partial<Record<keyof BookingFormData, string>>;

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function BookingSection({
  prefillDropLocation,
  prefillVehicle,
  prefillRequirement,
}: BookingSectionProps) {
  const today = getTodayIsoDate();

  const [formData, setFormData] = useState<BookingFormData>({
    customerName: '',
    mobileNumber: '',
    pickupLocation: '',
    dropLocation: '',
    travelDate: today,
    pickupTime: '08:00',
    passengers: '2',
    vehiclePreference: 'Sedan',
    additionalRequirements: '',
  });

  const [errors, setErrors] = useState<BookingErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Sync prefill selections from Services, Vehicles, or Destinations cards
  useEffect(() => {
    if (!prefillDropLocation) return;
    setFormData((prev) => ({
      ...prev,
      dropLocation: prefillDropLocation,
    }));
    setSubmittedMessage(null);
  }, [prefillDropLocation]);

  useEffect(() => {
    if (!prefillVehicle) return;
    setFormData((prev) => ({
      ...prev,
      vehiclePreference: prefillVehicle,
    }));
    setSubmittedMessage(null);
  }, [prefillVehicle]);

  useEffect(() => {
    if (!prefillRequirement) return;
    setFormData((prev) => ({
      ...prev,
      additionalRequirements: prefillRequirement,
    }));
    setSubmittedMessage(null);
  }, [prefillRequirement]);

  const handleFieldChange = (field: keyof BookingFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validate = (data: BookingFormData): BookingErrors => {
    const nextErrors: BookingErrors = {};

    if (!data.customerName.trim()) {
      nextErrors.customerName = 'Please enter your name.';
    }

    const digitsOnly = data.mobileNumber.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.mobileNumber = 'Please enter a valid 10-digit mobile number.';
    }

    if (!data.pickupLocation.trim()) {
      nextErrors.pickupLocation = 'Please enter your pickup location.';
    }

    if (!data.dropLocation.trim()) {
      nextErrors.dropLocation = 'Please enter your drop location.';
    }

    if (!data.travelDate) {
      nextErrors.travelDate = 'Please select your travel date.';
    }

    if (!data.pickupTime) {
      nextErrors.pickupTime = 'Please choose a pickup time.';
    }

    const passengerCount = Number(data.passengers);
    if (!data.passengers || Number.isNaN(passengerCount) || passengerCount < 1) {
      nextErrors.passengers = 'Enter at least 1 passenger.';
    }

    return nextErrors;
  };

  const triggerWhatsAppAnchor = (url: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const message = formatBookingWhatsAppMessage(formData);
    const url = buildWhatsAppUrl(message);

    setSubmittedMessage(message);
    setWhatsappUrl(url);
    setCopied(false);

    // Open WhatsApp with the formatted booking enquiry
    triggerWhatsAppAnchor(url);
  };

  const handleCopyMessage = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const vehicleOptions = [
    ...BUSINESS_CONFIG.vehicles.map((v) => v.name),
    'Not sure – please suggest',
  ];

  return (
    <section
      id="booking"
      className="py-20 sm:py-24 bg-[#0B1F3A] text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left Column: Booking Instructions & Assurance */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-sm font-semibold text-[#F5B301] mb-2">
                Book Your Taxi
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                Quick Taxi Booking via WhatsApp
              </h2>
              <p className="mt-4 text-base text-slate-300 leading-relaxed">
                Fill in your journey details and submit the form. Your enquiry is formatted cleanly and opened directly in WhatsApp so we can confirm availability and trip details promptly.
              </p>
            </div>

            <ol className="space-y-5 border-t border-white/15 pt-7">
              <li className="flex items-start gap-4">
                <span className="font-display text-sm font-bold text-[#F5B301] tabular-nums mt-0.5">
                  01.
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-white">
                    Enter Trip Details
                  </h3>
                  <p className="mt-1 text-sm text-slate-300 leading-relaxed">
                    Add your pickup point, drop destination, date, time, passenger count, and preferred vehicle category.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <span className="font-display text-sm font-bold text-[#F5B301] tabular-nums mt-0.5">
                  02.
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-white">
                    Send Enquiry on WhatsApp
                  </h3>
                  <p className="mt-1 text-sm text-slate-300 leading-relaxed">
                    Submitting opens WhatsApp with your structured booking message ready to send in one tap.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <span className="font-display text-sm font-bold text-[#F5B301] tabular-nums mt-0.5">
                  03.
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-white">
                    Confirm Your Ride
                  </h3>
                  <p className="mt-1 text-sm text-slate-300 leading-relaxed">
                    We respond directly on WhatsApp or phone to confirm vehicle availability, fare details, and pickup coordination.
                  </p>
                </div>
              </li>
            </ol>
          </div>

          {/* Right Column: Booking Form Card */}
          <div className="lg:col-span-7 bg-white text-slate-900 rounded-xl p-6 sm:p-8 border border-white/10">
            {submittedMessage && whatsappUrl ? (
              <div className="space-y-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#0B1F3A]">
                      Booking Enquiry Ready for WhatsApp
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      If WhatsApp did not open automatically, use the button below to send your enquiry directly to {BUSINESS_CONFIG.name}.
                    </p>
                  </div>
                </div>

                <div className="bg-[#F8FAFC] border border-slate-200 rounded-lg p-4">
                  <p className="text-xs font-semibold text-slate-500 mb-2">
                    Formatted Booking Summary
                  </p>
                  <pre className="whitespace-pre-wrap font-sans text-sm text-slate-800 leading-relaxed">
                    {submittedMessage}
                  </pre>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B1F3A] bg-[#F5B301] hover:bg-[#DDA000] rounded-lg transition-colors duration-150 whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Open WhatsApp Now</span>
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B1F3A] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-700" aria-hidden="true" />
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
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-slate-600 hover:text-[#0B1F3A] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>Edit</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Customer Name */}
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-sm font-medium text-[#0B1F3A] mb-1.5"
                    >
                      Customer Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="booking-name"
                      name="customerName"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your full name"
                      value={formData.customerName}
                      onChange={(e) => handleFieldChange('customerName', e.target.value)}
                      className={`w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]/20 focus:border-[#0B1F3A] ${
                        errors.customerName ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.customerName && (
                      <p className="mt-1 text-xs text-red-600" role="alert">
                        {errors.customerName}
                      </p>
                    )}
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <label
                      htmlFor="booking-mobile"
                      className="block text-sm font-medium text-[#0B1F3A] mb-1.5"
                    >
                      Mobile Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="booking-mobile"
                      name="mobileNumber"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="10-digit mobile number"
                      value={formData.mobileNumber}
                      onChange={(e) => handleFieldChange('mobileNumber', e.target.value)}
                      className={`w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]/20 focus:border-[#0B1F3A] ${
                        errors.mobileNumber ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.mobileNumber && (
                      <p className="mt-1 text-xs text-red-600" role="alert">
                        {errors.mobileNumber}
                      </p>
                    )}
                  </div>

                  {/* Pickup Location */}
                  <div>
                    <label
                      htmlFor="booking-pickup"
                      className="block text-sm font-medium text-[#0B1F3A] mb-1.5"
                    >
                      Pickup Location <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="booking-pickup"
                      name="pickupLocation"
                      type="text"
                      required
                      placeholder="e.g., Kundapura, Udupi, Airport"
                      value={formData.pickupLocation}
                      onChange={(e) =>
                        handleFieldChange('pickupLocation', e.target.value)
                      }
                      className={`w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]/20 focus:border-[#0B1F3A] ${
                        errors.pickupLocation ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.pickupLocation && (
                      <p className="mt-1 text-xs text-red-600" role="alert">
                        {errors.pickupLocation}
                      </p>
                    )}
                  </div>

                  {/* Drop Location */}
                  <div>
                    <label
                      htmlFor="booking-drop"
                      className="block text-sm font-medium text-[#0B1F3A] mb-1.5"
                    >
                      Drop Location <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="booking-drop"
                      name="dropLocation"
                      type="text"
                      required
                      placeholder="e.g., Murudeshwar, Mangalore, Kollur"
                      value={formData.dropLocation}
                      onChange={(e) => handleFieldChange('dropLocation', e.target.value)}
                      className={`w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]/20 focus:border-[#0B1F3A] ${
                        errors.dropLocation ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.dropLocation && (
                      <p className="mt-1 text-xs text-red-600" role="alert">
                        {errors.dropLocation}
                      </p>
                    )}
                  </div>

                  {/* Travel Date */}
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-sm font-medium text-[#0B1F3A] mb-1.5"
                    >
                      Travel Date <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="booking-date"
                      name="travelDate"
                      type="date"
                      min={today}
                      required
                      value={formData.travelDate}
                      onChange={(e) => handleFieldChange('travelDate', e.target.value)}
                      className={`w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border bg-white text-slate-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]/20 focus:border-[#0B1F3A] ${
                        errors.travelDate ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.travelDate && (
                      <p className="mt-1 text-xs text-red-600" role="alert">
                        {errors.travelDate}
                      </p>
                    )}
                  </div>

                  {/* Pickup Time */}
                  <div>
                    <label
                      htmlFor="booking-time"
                      className="block text-sm font-medium text-[#0B1F3A] mb-1.5"
                    >
                      Pickup Time <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="booking-time"
                      name="pickupTime"
                      type="time"
                      required
                      value={formData.pickupTime}
                      onChange={(e) => handleFieldChange('pickupTime', e.target.value)}
                      className={`w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border bg-white text-slate-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]/20 focus:border-[#0B1F3A] ${
                        errors.pickupTime ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.pickupTime && (
                      <p className="mt-1 text-xs text-red-600" role="alert">
                        {errors.pickupTime}
                      </p>
                    )}
                  </div>

                  {/* Number of Passengers */}
                  <div>
                    <label
                      htmlFor="booking-passengers"
                      className="block text-sm font-medium text-[#0B1F3A] mb-1.5"
                    >
                      Number of Passengers <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="booking-passengers"
                      name="passengers"
                      type="number"
                      min={1}
                      max={50}
                      required
                      value={formData.passengers}
                      onChange={(e) => handleFieldChange('passengers', e.target.value)}
                      className={`w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border bg-white text-slate-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]/20 focus:border-[#0B1F3A] ${
                        errors.passengers ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.passengers && (
                      <p className="mt-1 text-xs text-red-600" role="alert">
                        {errors.passengers}
                      </p>
                    )}
                  </div>

                  {/* Vehicle Preference */}
                  <div>
                    <label
                      htmlFor="booking-vehicle"
                      className="block text-sm font-medium text-[#0B1F3A] mb-1.5"
                    >
                      Vehicle Preference
                    </label>
                    <select
                      id="booking-vehicle"
                      name="vehiclePreference"
                      value={formData.vehiclePreference}
                      onChange={(e) =>
                        handleFieldChange('vehiclePreference', e.target.value)
                      }
                      className="w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]/20 focus:border-[#0B1F3A]"
                    >
                      {vehicleOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Additional Requirements */}
                <div>
                  <label
                    htmlFor="booking-requirements"
                    className="block text-sm font-medium text-[#0B1F3A] mb-1.5"
                  >
                    Additional Requirements{' '}
                    <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <textarea
                    id="booking-requirements"
                    name="additionalRequirements"
                    rows={3}
                    placeholder="Mention round-trip plans, sightseeing stops, airport flight timings, or extra luggage..."
                    value={formData.additionalRequirements}
                    onChange={(e) =>
                      handleFieldChange('additionalRequirements', e.target.value)
                    }
                    className="w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]/20 focus:border-[#0B1F3A]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-base font-semibold text-[#0B1F3A] bg-[#F5B301] hover:bg-[#DDA000] rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3A]"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>Send Booking Enquiry on WhatsApp</span>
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
