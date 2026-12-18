import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { BUSINESS_CONFIG } from '../config/businessConfig';

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

const HERO_SERVICE_ITEMS = [
  'Group Tours',
  'Family Trips',
  'Pilgrimage Tours',
  'Corporate Travel',
  'All India Travel',
] as const;

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 20]);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative z-20 bg-[#21172F] text-[#FFFCFF] overflow-hidden"
    >
      {/* Desktop Right-Side Scenic Western Ghats White Force Urbania Layer (blended seamlessly into Deep Plum) */}
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-[68%] xl:w-[64%] overflow-hidden"
      >
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
          style={
            prefersReducedMotion
              ? undefined
              : { scale: imageScale, y: imageY }
          }
          className="relative w-full h-full will-change-transform"
        >
          <img
            src={BUSINESS_CONFIG.hero.vehicleImageSrc}
            alt={BUSINESS_CONFIG.hero.vehicleImageAlt}
            width={1376}
            height={768}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[64%_center]"
          />
        </motion.div>

        {/* Smooth Multi-Stop Deep Plum Blend Across Left Seam & Subtle Edges */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#21172F] via-[#21172F]/75 via-[28%] to-transparent" />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#21172F]/65 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#21172F]/60 to-transparent" />
      </div>

      {/* Subtle Royal Purple Studio Glow & Lavender Geometric Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full bg-[#49345F]/35 blur-3xl"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 720"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full z-10 opacity-35"
        fill="none"
      >
        <line
          x1="48"
          y1="0"
          x2="48"
          y2="720"
          stroke="#B9A1D1"
          strokeOpacity="0.18"
          strokeWidth="1"
        />
        <path
          d="M0 540 L420 120"
          stroke="#B9A1D1"
          strokeOpacity="0.14"
          strokeWidth="1"
        />
        <circle
          cx="515"
          cy="110"
          r="140"
          stroke="#B9A1D1"
          strokeOpacity="0.14"
          strokeWidth="1"
        />
        <rect
          x="32"
          y="28"
          width="1376"
          height="664"
          rx="20"
          stroke="#B9A1D1"
          strokeOpacity="0.12"
          strokeWidth="1"
        />
      </svg>

      {/* Main Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 lg:pt-16 pb-8 sm:pb-12 lg:pb-16">
        <div className="max-w-xl lg:max-w-[50%] xl:max-w-[48%]">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#B9A1D1] mb-4"
          >
            {BUSINESS_CONFIG.name}
          </motion.p>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="font-display font-extrabold text-[#FFFCFF] tracking-tight leading-[0.98] text-[clamp(2.65rem,5vw,4.6rem)]"
          >
            <span className="block">Every Journey</span>
            <span className="block text-[#D6B878] mt-1">
              Begins Together.
            </span>
          </motion.h1>

          {/* Handwritten-Style Tagline */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EASE_OUT_EXPO }}
            className="mt-4 inline-block"
          >
            <p className="font-script text-2xl sm:text-3xl font-bold text-[#F1EAF7] tracking-wide -rotate-1">
              Your Journey, Our Priority.
            </p>
            <svg
              aria-hidden="true"
              viewBox="0 0 240 12"
              className="w-44 sm:w-52 h-3 text-[#B9A1D1] -mt-0.5"
              fill="none"
            >
              <path
                d="M2 8.5C68 2.5 162 2.5 238 7"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </motion.div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: EASE_OUT_EXPO }}
            className="mt-5 text-base sm:text-lg text-[#F1EAF7]/90 leading-relaxed max-w-lg"
          >
            {BUSINESS_CONFIG.hero.subheading}
          </motion.p>

          {/* Primary & Secondary Action Buttons */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: EASE_OUT_EXPO }}
            className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <a
              href="#services"
              className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-[#21172F] bg-[#D6B878] hover:bg-[#FFFCFF] rounded-lg transition-all duration-200 hover:-translate-y-0.5 shadow-lg whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFCFF]"
            >
              <span>{BUSINESS_CONFIG.hero.primaryCta}</span>
              <ArrowRight
                className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center px-6 py-3.5 text-base font-semibold text-[#FFFCFF] bg-[#49345F]/40 hover:bg-[#49345F]/75 border border-[#B9A1D1]/35 hover:border-[#D6B878] rounded-lg transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9A1D1]"
            >
              {BUSINESS_CONFIG.hero.secondaryCta}
            </a>
          </motion.div>

          {/* Compact Service Strip Near Bottom of Hero */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.36 }}
            className="mt-9 pt-5 border-t border-[#B9A1D1]/20 max-w-xl"
          >
            <p className="flex flex-wrap items-center gap-y-1.5 text-xs sm:text-sm font-medium text-[#F1EAF7]/90">
              {HERO_SERVICE_ITEMS.map((item, idx) => (
                <span key={item} className="inline-flex items-center">
                  <span>{item}</span>
                  {idx < HERO_SERVICE_ITEMS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="mx-2 text-[#D6B878] font-bold"
                    >
                      ·
                    </span>
                  )}
                </span>
              ))}
            </p>
          </motion.div>
        </div>

        {/* Mobile & Tablet Stacked Wide Landscape Scenic Urbania Presentation */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2, ease: EASE_OUT_EXPO }}
          className="lg:hidden mt-8 relative rounded-2xl overflow-hidden border border-[#B9A1D1]/35 shadow-2xl"
        >
          <div className="relative aspect-[16/9] w-full bg-[#21172F]">
            <img
              src={BUSINESS_CONFIG.hero.vehicleImageSrc}
              alt={BUSINESS_CONFIG.hero.vehicleImageAlt}
              width={1376}
              height={768}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#21172F]/45 via-transparent to-[#21172F]/20" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
