import { ArrowRight } from 'lucide-react';
import { BUSINESS_CONFIG, type DestinationItem } from '../config/businessConfig';
import { SafeImage } from './SafeImage';

interface DestinationsSectionProps {
  onSelectDestination: (destination: DestinationItem) => void;
}

export function DestinationsSection({
  onSelectDestination,
}: DestinationsSectionProps) {
  return (
    <section id="destinations" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0B1F3A]/70 mb-2">
              Popular Destinations
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A] text-balance">
              Explore Coastal Karnataka With Ease
            </h2>
          </div>
          <p className="text-base text-slate-600 max-w-md leading-relaxed">
            Direct taxi trips and sightseeing routes connecting temple towns, beaches, and major travel hubs across the coast.
          </p>
        </div>

        {/* 6 Coastal Karnataka Destination Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {BUSINESS_CONFIG.destinations.map((destination) => (
            <article
              key={destination.id}
              className="group flex flex-col bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-[#0B1F3A]/35 transition-colors duration-200"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <SafeImage
                  src={destination.image}
                  alt={destination.imageAlt}
                  fallbackTitle={destination.name}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#071528]/80 via-[#071528]/35 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-4 left-5 right-5 flex items-baseline justify-between gap-2 text-white">
                  <h3 className="font-display text-2xl font-bold tracking-tight">
                    {destination.name}
                  </h3>
                  <span className="text-xs font-medium text-slate-200 whitespace-nowrap">
                    {destination.region}
                  </span>
                </div>
              </div>

              <div className="flex flex-col flex-1 p-5">
                <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed flex-1">
                  {destination.description}
                </p>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onSelectDestination(destination)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] hover:text-[#1D4070] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B301] rounded-sm"
                  >
                    <span>Book taxi to {destination.name}</span>
                    <ArrowRight className="w-4 h-4 text-[#DDA000]" aria-hidden="true" />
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
