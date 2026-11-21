import { ArrowRight } from 'lucide-react';
import { BUSINESS_CONFIG, type VehicleCategory } from '../config/businessConfig';
import { SafeImage } from './SafeImage';

interface VehiclesSectionProps {
  selectedVehicle: string;
  onSelectVehicle: (vehicle: VehicleCategory) => void;
}

export function VehiclesSection({
  selectedVehicle,
  onSelectVehicle,
}: VehiclesSectionProps) {
  return (
    <section
      id="vehicles"
      className="py-20 sm:py-24 bg-[#F8FAFC] border-y border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0B1F3A]/70 mb-2">
              Our Vehicles
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A] text-balance">
              Vehicle Options Tailored to Your Travel Needs
            </h2>
          </div>
          <p className="text-base text-slate-600 max-w-md leading-relaxed">
            Choose a preferred vehicle category below. Specific vehicle availability, seating details, and fare quotes are confirmed directly on enquiry.
          </p>
        </div>

        {/* 4 Vehicle Showcase Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BUSINESS_CONFIG.vehicles.map((vehicle) => {
            const isSelected = selectedVehicle === vehicle.name;

            return (
              <article
                key={vehicle.id}
                className={`flex flex-col bg-white rounded-xl overflow-hidden border transition-colors duration-200 ${
                  isSelected
                    ? 'border-[#0B1F3A] ring-1 ring-[#0B1F3A]'
                    : 'border-slate-200 hover:border-[#0B1F3A]/40'
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <SafeImage
                    src={vehicle.image}
                    alt={vehicle.imageAlt}
                    fallbackTitle={vehicle.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex flex-col flex-1 p-5">
                  <h3 className="font-display text-xl font-bold text-[#0B1F3A] tracking-tight">
                    {vehicle.name}
                  </h3>

                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {vehicle.summary}
                  </p>

                  {/* Editable placeholders rendered as clean structured text — no invented models, capacities, or prices */}
                  <dl className="mt-5 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-600 flex-1">
                    <div>
                      <dt className="font-semibold text-[#0B1F3A] inline">
                        Models:{' '}
                      </dt>
                      <dd className="inline">{vehicle.modelsPlaceholder}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#0B1F3A] inline">
                        Capacity:{' '}
                      </dt>
                      <dd className="inline">{vehicle.capacityPlaceholder}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#0B1F3A] inline">
                        Tariff:{' '}
                      </dt>
                      <dd className="inline">{vehicle.pricingPlaceholder}</dd>
                    </div>
                  </dl>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => onSelectVehicle(vehicle)}
                      className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B301] ${
                        isSelected
                          ? 'bg-[#F5B301] text-[#0B1F3A] hover:bg-[#DDA000]'
                          : 'bg-[#0B1F3A] text-white hover:bg-[#122E54]'
                      }`}
                    >
                      <span>
                        {isSelected ? 'Selected for Booking' : `Enquire ${vehicle.name}`}
                      </span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
