import { ExternalLink, Instagram } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { BUSINESS_CONFIG } from '../config/businessConfig';

export function InstagramSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="instagram"
      className="py-16 sm:py-20 bg-[#F7F2E8] text-[#101B2D]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl bg-[#101B2D] text-white border border-[#101B2D] p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-lg"
        >
          <div className="flex items-start sm:items-center gap-4 max-w-2xl">
            <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-[#E5BC69] shrink-0">
              <Instagram className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#E5BC69]">
                {BUSINESS_CONFIG.contact.instagramHandle}
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
                Follow Our Travel Stories.
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                Explore journeys, vehicle updates, and travel moments shared directly on our official Instagram profile.
              </p>
            </div>
          </div>

          <a
            href={BUSINESS_CONFIG.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#101B2D] bg-[#E5BC69] hover:bg-white rounded-lg transition-colors duration-150 whitespace-nowrap self-start lg:self-auto shrink-0"
          >
            <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Follow Us on Instagram</span>
            <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
