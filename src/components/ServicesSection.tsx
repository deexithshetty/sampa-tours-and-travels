import { ArrowUpRight } from 'lucide-react';
import { BUSINESS_CONFIG, type ServiceItem } from '../config/businessConfig';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0B1F3A]/70 mb-2">
              Our Services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A] text-balance">
              Thoughtful Taxi Services for Every Kind of Journey
            </h2>
          </div>
          <p className="text-base text-slate-600 max-w-md leading-relaxed">
            From quick local rides in Kundapura and Udupi to airport transfers and group outstation travel across Karnataka.
          </p>
        </div>

        {/* 6 Editable Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {BUSINESS_CONFIG.services.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-[#0B1F3A]/35 transition-colors duration-200"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <SafeImage
                  src={service.image}
                  alt={service.imageAlt}
                  fallbackTitle={service.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>

              <div className="flex flex-col flex-1 p-6">
                <h3 className="font-display text-xl font-bold text-[#0B1F3A] tracking-tight">
                  <span className="text-[#DDA000] mr-2 tabular-nums">
                    {service.number}.
                  </span>
                  {service.title}
                </h3>

                <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed flex-1">
                  {service.description}
                </p>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] hover:text-[#1D4070] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B301] rounded-sm cursor-pointer"
                  >
                    <span>Book this service</span>
                    <ArrowUpRight className="w-4 h-4 text-[#DDA000]" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
