import { ArrowRight, MapPin } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { BUSINESS_CONFIG } from '../config/businessConfig';

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-[#F1EAF7] text-[#21172F] border-b border-[#B9A1D1]/35"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Text Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-sm font-semibold text-[#49345F] mb-3">
              About {BUSINESS_CONFIG.name}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#21172F] text-balance leading-[1.06]">
              {BUSINESS_CONFIG.about.heading}
            </h2>
            <p className="mt-6 text-base sm:text-lg text-[#49345F]/90 leading-relaxed">
              {BUSINESS_CONFIG.about.description}
            </p>

            <div className="mt-8 pt-6 border-t border-[#B9A1D1]/45 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2.5 text-sm font-medium text-[#21172F]">
                <MapPin
                  className="w-4 h-4 text-[#49345F] shrink-0"
                  aria-hidden="true"
                />
                <span>{BUSINESS_CONFIG.contact.locationShort}</span>
              </div>

              <a
                href="#services"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#21172F] hover:text-[#49345F] transition-colors"
              >
                <span>Explore Our Services</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>

          {/* Genuine Vehicle Photograph Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-2xl overflow-hidden border border-[#D6B878]/40 bg-[#21172F] shadow-xl">
              <div className="aspect-[4/4] sm:aspect-[5/4] w-full overflow-hidden">
                <img
                  src={BUSINESS_CONFIG.about.imageSrc}
                  alt={BUSINESS_CONFIG.about.imageAlt}
                  width={900}
                  height={1200}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center hover:scale-[1.03] transition-transform duration-700 ease-out"
                />
              </div>
              <div className="px-6 py-4 bg-[#21172F] text-[#FFFCFF] flex items-center justify-between gap-4 border-t border-[#B9A1D1]/20">
                <span className="font-display text-sm font-semibold">
                  {BUSINESS_CONFIG.tagline}
                </span>
                <span className="text-xs font-medium text-[#D6B878]">
                  Koteshwara, Kundapura
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
