import { Bus, Compass, MapPinned, Users } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  BUSINESS_CONFIG,
  UPLOADED_URBANIA_PHOTOS,
} from '../config/businessConfig';

const POINT_ICONS = {
  'multiple-vehicles': Bus,
  'group-arrangements': Users,
  'customised-planning': Compass,
  'families-and-groups': MapPinned,
} as const;

export function WhyChooseSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="why-choose"
      className="relative py-20 sm:py-28 bg-[#21172F] text-[#FFFCFF] overflow-hidden"
    >
      {/* Subtle Monochrome Background Photograph */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <img
          src={UPLOADED_URBANIA_PHOTOS.frontSide}
          alt=""
          width={900}
          height={1200}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-15 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#21172F]/92 via-[#21172F]/82 to-[#21172F]/95" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-sm font-semibold text-[#B9A1D1] mb-2">
            {BUSINESS_CONFIG.name}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#FFFCFF] text-balance leading-[1.08]">
            Why Choose Sampa Tours and Travels?
          </h2>
        </motion.div>

        {/* Clean 2x2 Grid with Circular Champagne Gold Icons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
          {BUSINESS_CONFIG.whyChoosePoints.map((point, idx) => {
            const Icon =
              POINT_ICONS[point.id as keyof typeof POINT_ICONS] || Compass;

            return (
              <motion.div
                key={point.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex items-start gap-5"
              >
                <div className="w-12 h-12 rounded-full bg-[#D6B878] text-[#21172F] flex items-center justify-center shrink-0 shadow-lg ring-1 ring-[#FFFCFF]/20">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#FFFCFF]">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#F1EAF7]/85 leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
