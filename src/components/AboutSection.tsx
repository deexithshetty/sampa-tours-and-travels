import { ArrowRight, MapPin } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { BUSINESS_CONFIG } from '../config/businessConfig';

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-[#F7F2E8] text-[#101B2D] border-b border-[#101B2D]/10"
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
            <p className="text-sm font-semibold text-[#8A6118] mb-3">
              About {BUSINESS_CONFIG.name}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#101B2D] text-balance leading-[1.06]">
              {BUSINESS_CONFIG.about.heading}
            </h2>
            <p className="mt-6 text-base sm:text-lg text-[#101B2D]/80 leading-relaxed">
              {BUSINESS_CONFIG.about.description}
            </p>

            <div className="mt-8 pt-6 border-t border-[#101B2D]/15 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2.5 text-sm font-medium text-[#101B2D]">
                <MapPin
                  className="w-4 h-4 text-[#8A6118] shrink-0"
                  aria-hidden="true"
                />
                <span>{BUSINESS_CONFIG.contact.locationShort}</span>
              </div>

              <a
                href="#services"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#101B2D] hover:text-[#8A6118] transition-colors"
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
            <div className="relative rounded-2xl overflow-hidden border border-[#101B2D]/15 bg-[#101B2D] shadow-xl">
              <div className="aspect-[4/4] sm:aspect-[5/4] w-full overflow-hidden">
                <img
                  src={BUSINESS_CONFIG.about.imageSrc}
                  alt={BUSINESS_CONFIG.about.imageAlt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center hover:scale-[1.03] transition-transform duration-700 ease-out"
                />
              </div>
              <div className="px-6 py-4 bg-[#101B2D] text-white flex items-center justify-between gap-4 border-t border-white/10">
                <span className="font-display text-sm font-semibold">
                  {BUSINESS_CONFIG.tagline}
                </span>
                <span className="text-xs font-medium text-[#E5BC69]">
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
