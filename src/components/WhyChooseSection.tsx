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
      className="relative py-20 sm:py-28 bg-[#101B2D] text-white overflow-hidden"
    >
      {/* Subtle Monochrome Background Photograph inspired by reference template */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <img
          src={UPLOADED_URBANIA_PHOTOS.frontSide}
          alt=""
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-15 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#101B2D]/90 via-[#101B2D]/80 to-[#101B2D]/95" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-sm font-semibold text-[#E5BC69] mb-2">
            {BUSINESS_CONFIG.name}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance leading-[1.08]">
            Why Choose Sampa Tours and Travels?
          </h2>
        </motion.div>

        {/* Clean 2x2 Grid with Circular Gold Icons */}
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
                <div className="w-12 h-12 rounded-full bg-[#E5BC69] text-[#101B2D] flex items-center justify-center shrink-0 shadow-lg">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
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
