import { ArrowUpRight, Check } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  BUSINESS_CONFIG,
  type VehicleOption,
} from '../config/businessConfig';

interface VehiclesSectionProps {
  onSelectVehicle: (vehicle: VehicleOption) => void;
}

export function VehiclesSection({ onSelectVehicle }: VehiclesSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const primaryVehicle = BUSINESS_CONFIG.vehicleOptions[0];
  const otherVehicles = BUSINESS_CONFIG.vehicleOptions.slice(1);

  return (
    <section
      id="vehicles"
      className="py-20 sm:py-28 bg-[#FFFCFF] text-[#21172F] border-b border-[#B9A1D1]/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-14"
        >
          <p className="text-sm font-semibold text-[#49345F] mb-2">
            Our Vehicles
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#21172F] text-balance leading-[1.06]">
            The White Force Urbania &amp; Our Supporting Fleet
          </h2>
        </motion.div>

        {/* Prominent Overlapping Showcase for White Force Urbania */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-16 lg:mb-20"
        >
          <div className="rounded-2xl bg-[#21172F] text-[#FFFCFF] p-6 sm:p-10 lg:p-12 shadow-xl border border-[#D6B878]/40 overflow-visible">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 order-2 lg:order-1">
                <p className="text-xs font-semibold text-[#D6B878] mb-2">
                  Primary Highlight Vehicle
                </p>
                <h3 className="font-display text-2xl sm:text-4xl font-bold text-[#FFFCFF] leading-tight">
                  {primaryVehicle.name}
                </h3>
                <p className="mt-4 text-base text-[#F1EAF7]/85 leading-relaxed max-w-lg">
                  {primaryVehicle.subtitle}
                </p>

                {/* Genuine Cabin Interior Highlights */}
                <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5 pt-5 border-t border-[#B9A1D1]/20">
                  {BUSINESS_CONFIG.urbaniaHighlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm text-[#F1EAF7]/90 leading-snug"
                    >
                      <Check
                        className="w-4 h-4 text-[#D6B878] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectVehicle(primaryVehicle)}
                    className="group inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#21172F] bg-[#D6B878] hover:bg-[#FFFCFF] rounded-lg transition-colors cursor-pointer"
                  >
                    <span>Enquire for Force Urbania</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>

                  <a
                    href="#gallery"
                    className="text-sm font-semibold text-[#D6B878] hover:text-[#FFFCFF] underline underline-offset-4 transition-colors"
                  >
                    See Cabin Photos
                  </a>
                </div>
              </div>

              {/* Overlapping Genuine Vehicle Image Container */}
              {primaryVehicle.image && (
                <div className="lg:col-span-6 order-1 lg:order-2 lg:-mt-16 lg:-mb-16 relative z-10">
                  <div className="rounded-2xl overflow-hidden border-2 border-[#D6B878]/70 bg-[#21172F] shadow-2xl">
                    <div className="aspect-[4/4] sm:aspect-[5/4] lg:aspect-[4/4] w-full overflow-hidden">
                      <img
                        src={primaryVehicle.image}
                        alt={primaryVehicle.imageAlt || primaryVehicle.name}
                        width={900}
                        height={1200}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center hover:scale-[1.03] transition-transform duration-700 ease-out"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Deep Plum Cards with Subtle Gold Borders for Other Available Vehicles */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#21172F]">
                Other Vehicle Options
              </h3>
              <p className="mt-1 text-sm text-[#49345F]/90">
                Additional vehicles arranged based on your group and journey requirements.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {otherVehicles.map((vehicle, idx) => (
              <motion.div
                key={vehicle.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="p-6 rounded-2xl bg-[#21172F] text-[#FFFCFF] border border-[#D6B878]/30 hover:border-[#D6B878]/75 shadow-lg flex flex-col justify-between transition-colors duration-200"
              >
                <div>
                  <span className="font-display text-xs font-bold text-[#D6B878] tabular-nums">
                    {String(idx + 2).padStart(2, '0')}
                  </span>
                  <h4 className="mt-3 font-display text-xl font-bold text-[#FFFCFF]">
                    {vehicle.name}
                  </h4>
                  <p className="mt-2 text-sm text-[#F1EAF7]/85 leading-relaxed">
                    {vehicle.subtitle}
                  </p>
                  <p className="mt-3 text-xs font-medium text-[#B9A1D1]">
                    {vehicle.suitability}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#B9A1D1]/20">
                  <button
                    type="button"
                    onClick={() => onSelectVehicle(vehicle)}
                    className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#D6B878] hover:text-[#FFFCFF] transition-colors cursor-pointer"
                  >
                    <span>Enquire</span>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#D6B878] group-hover:text-[#FFFCFF] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
