import {
  ArrowUpRight,
  Briefcase,
  CalendarHeart,
  Compass,
  Landmark,
  Navigation,
  Plane,
  SlidersHorizontal,
  Sun,
  Users,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  BUSINESS_CONFIG,
  type ServiceOffering,
} from '../config/businessConfig';

interface ServicesSectionProps {
  onSelectService: (service: ServiceOffering) => void;
}

const SERVICE_ICONS = {
  'group-tours': Users,
  'family-trips': Sun,
  'pilgrimage-tours': Landmark,
  'corporate-travel': Briefcase,
  'weekend-getaways': Compass,
  'customised-packages': SlidersHorizontal,
  'local-outstation': Navigation,
  'airport-transfers': Plane,
  'wedding-event-transport': CalendarHeart,
} as const;

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="py-20 sm:py-28 bg-[#F1EAF7] text-[#21172F] border-b border-[#B9A1D1]/35"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Header Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 lg:sticky lg:top-24"
          >
            <p className="text-sm font-semibold text-[#49345F] mb-3">
              Our Services
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#21172F] text-balance leading-[1.06]">
              Travel Arrangements Built Around Your Plans.
            </h2>
            <p className="mt-5 text-base text-[#49345F]/90 leading-relaxed">
              Select any travel service to prefill your enquiry and reach us directly on WhatsApp.
            </p>
          </motion.div>

          {/* Right Column: Editorial Numbered List with Icons & Subtle Hover */}
          <div className="lg:col-span-8 divide-y divide-[#B9A1D1]/45 border-y border-[#B9A1D1]/45">
            {BUSINESS_CONFIG.services.map((service, idx) => {
              const Icon =
                SERVICE_ICONS[service.id as keyof typeof SERVICE_ICONS] ||
                Compass;

              return (
                <motion.div
                  key={service.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.38,
                    delay: Math.min(idx * 0.04, 0.2),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="group w-full text-left py-5 sm:py-6 px-3 -mx-3 rounded-xl hover:bg-[#FFFCFF] transition-colors duration-200 flex items-center justify-between gap-4 sm:gap-6 cursor-pointer"
                  >
                    <div className="flex items-center gap-4 sm:gap-6 min-w-0">
                      <span className="font-display text-base sm:text-lg font-bold text-[#49345F] tabular-nums shrink-0 w-7">
                        {service.number}
                      </span>

                      <div className="w-10 h-10 rounded-lg bg-[#21172F] text-[#D6B878] border border-[#D6B878]/35 group-hover:bg-[#D6B878] group-hover:text-[#21172F] flex items-center justify-center shrink-0 transition-colors duration-200 shadow-sm">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>

                      <div className="min-w-0">
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#21172F] group-hover:text-[#49345F] transition-colors">
                          {service.title}
                        </h3>
                        <p className="mt-0.5 text-sm text-[#49345F]/90 leading-relaxed">
                          {service.description}
                        </p>
                        {service.popularRoutes && (
                          <p className="mt-1 text-xs font-medium text-[#21172F]/75 leading-relaxed">
                            {service.popularRoutes}
                          </p>
                        )}
                      </div>
                    </div>

                    <span className="w-9 h-9 rounded-full border border-[#B9A1D1]/70 group-hover:border-[#21172F] group-hover:bg-[#21172F] group-hover:text-[#D6B878] text-[#21172F] flex items-center justify-center shrink-0 transition-all duration-200">
                      <ArrowUpRight
                        className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
