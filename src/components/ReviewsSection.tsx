import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Pause,
  Play,
  Star,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  BUSINESS_CONFIG,
  type GoogleReviewItem,
} from '../config/businessConfig';

function GoogleLogoIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.2 0 6-1.1 8-3l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1C3.3 21.3 7.4 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.3 14.2c-.2-.7-.4-1.5-.4-2.2s.1-1.5.4-2.2V6.7H1.3C.5 8.3 0 10.1 0 12s.5 3.7 1.3 5.3l4-3.1z"
      />
      <path
        fill="#EA4335"
        d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.4 0 3.3 2.7 1.3 6.7l4 3.1c.9-2.9 3.6-5 6.7-5z"
      />
    </svg>
  );
}

function ReviewCard({
  review,
  isClone = false,
}: {
  review: GoogleReviewItem;
  isClone?: boolean;
}) {
  return (
    <article
      aria-hidden={isClone || undefined}
      className="w-[82vw] sm:w-[390px] lg:w-[410px] shrink-0 rounded-2xl bg-[#21172F] text-[#FFFCFF] border border-[#D6B878]/30 p-6 sm:p-7 shadow-lg flex flex-col justify-between select-none"
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#FFFCFF] flex items-center justify-center shrink-0">
              <GoogleLogoIcon />
            </div>
            <div
              className="flex items-center gap-0.5"
              aria-label={isClone ? undefined : `${review.rating} out of 5 stars`}
            >
              {Array.from({ length: review.rating }).map((_, starIdx) => (
                <Star
                  key={starIdx}
                  className="w-4 h-4 text-[#D6B878] fill-[#D6B878]"
                  aria-hidden="true"
                />
              ))}
            </div>
          </div>

          <span className="text-xs text-[#B9A1D1] whitespace-nowrap">
            {review.dateLabel}
          </span>
        </div>

        <blockquote className="text-sm sm:text-[15px] text-[#F1EAF7]/95 leading-relaxed">
          &ldquo;{review.reviewText}&rdquo;
        </blockquote>
      </div>

      <div className="mt-5 pt-4 border-t border-[#B9A1D1]/20 flex items-center justify-between gap-2">
        <p className="font-display text-sm sm:text-base font-bold text-[#FFFCFF] truncate">
          {review.reviewerName}
        </p>
        <span className="text-[11px] font-medium text-[#D6B878] shrink-0">
          Google Review
        </span>
      </div>
    </article>
  );
}

export function ReviewsSection() {
  const prefersReducedMotion = useReducedMotion();
  const reviews = BUSINESS_CONFIG.googleReviews;

  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const targetOffsetRef = useRef<number | null>(null);
  const isHoveredRef = useRef(false);
  const isManuallyPausedRef = useRef(false);
  const resumeTimeoutRef = useRef<number | null>(null);

  const [isPausedUI, setIsPausedUI] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || reviews.length === 0) return;

    let rafId = 0;
    let lastTime = performance.now();
    let lastUiIndex = -1;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const halfWidth = track.scrollWidth / 2;

      if (halfWidth > 0) {
        if (targetOffsetRef.current !== null) {
          const diff = targetOffsetRef.current - offsetRef.current;
          if (Math.abs(diff) < 0.75) {
            offsetRef.current =
              ((targetOffsetRef.current % halfWidth) + halfWidth) % halfWidth;
            targetOffsetRef.current = null;
          } else {
            offsetRef.current += diff * Math.min(1, dt * 10);
          }
        } else if (
          !prefersReducedMotion &&
          !isHoveredRef.current &&
          !isManuallyPausedRef.current
        ) {
          offsetRef.current = (offsetRef.current + 38 * dt) % halfWidth;
        }

        const normalized =
          ((offsetRef.current % halfWidth) + halfWidth) % halfWidth;
        track.style.transform = `translate3d(-${normalized}px, 0, 0)`;

        const step = halfWidth / reviews.length;
        const currentIdx =
          Math.floor((normalized + step * 0.25) / step) % reviews.length;
        if (currentIdx !== lastUiIndex) {
          lastUiIndex = currentIdx;
          setActiveIndex(currentIdx);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (resumeTimeoutRef.current !== null) {
        window.clearTimeout(resumeTimeoutRef.current);
      }
    };
  }, [prefersReducedMotion, reviews.length]);

  const scheduleBriefPause = () => {
    if (resumeTimeoutRef.current !== null) {
      window.clearTimeout(resumeTimeoutRef.current);
    }
    if (isManuallyPausedRef.current) return;
    isHoveredRef.current = true;
    resumeTimeoutRef.current = window.setTimeout(() => {
      isHoveredRef.current = false;
    }, 2800);
  };

  const stepByCards = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const halfWidth = track.scrollWidth / 2;
    if (halfWidth <= 0) return;

    const cardStep = halfWidth / reviews.length;
    const base =
      targetOffsetRef.current !== null
        ? targetOffsetRef.current
        : offsetRef.current;
    targetOffsetRef.current = base + direction * cardStep;
    scheduleBriefPause();
  };

  const jumpToIndex = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const halfWidth = track.scrollWidth / 2;
    if (halfWidth <= 0) return;

    const cardStep = halfWidth / reviews.length;
    targetOffsetRef.current = index * cardStep;
    setActiveIndex(index);
    scheduleBriefPause();
  };

  const toggleManualPause = () => {
    const next = !isManuallyPausedRef.current;
    isManuallyPausedRef.current = next;
    setIsPausedUI(next);
  };

  return (
    <section
      id="reviews"
      className="py-20 sm:py-28 bg-[#F1EAF7] text-[#21172F] border-b border-[#B9A1D1]/35 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-2">
              <GoogleLogoIcon />
              <p className="text-sm font-semibold text-[#49345F]">
                Customer Google Reviews
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#21172F] text-balance leading-[1.08]">
              Happy Travellers. Memorable Journeys.
            </h2>
          </div>

          <a
            href={BUSINESS_CONFIG.contact.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#21172F] bg-[#D6B878] hover:bg-[#21172F] hover:text-[#FFFCFF] rounded-lg transition-colors duration-150 whitespace-nowrap self-start lg:self-auto shadow-sm"
          >
            <span>Read More Google Reviews</span>
            <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </motion.div>
      </div>

      {/* Continuous Automated Horizontal Carousel */}
      <div
        className="relative max-w-[1440px] mx-auto"
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
        }}
        onFocusCapture={() => {
          isHoveredRef.current = true;
        }}
        onBlurCapture={() => {
          isHoveredRef.current = false;
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-16 lg:w-28 bg-gradient-to-r from-[#F1EAF7] to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-16 lg:w-28 bg-gradient-to-l from-[#F1EAF7] to-transparent z-10"
        />

        <div className="overflow-hidden px-4 sm:px-8 py-2">
          <div
            ref={trackRef}
            className="flex items-stretch gap-6 pr-6 w-max will-change-transform"
          >
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
            {reviews.map((review) => (
              <ReviewCard
                key={`${review.id}-loop`}
                review={review}
                isClone
              />
            ))}
          </div>
        </div>
      </div>

      {/* Carousel Controls */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 flex items-center justify-between gap-4">
        <div
          className="flex items-center gap-2"
          role="tablist"
          aria-label="Jump to customer review"
        >
          {reviews.map((review, idx) => (
            <button
              key={review.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`View review by ${review.reviewerName}`}
              onClick={() => jumpToIndex(idx)}
              className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                idx === activeIndex
                  ? 'w-7 bg-[#21172F]'
                  : 'w-2 bg-[#B9A1D1] hover:bg-[#49345F]'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          {!prefersReducedMotion && (
            <button
              type="button"
              onClick={toggleManualPause}
              aria-label={isPausedUI ? 'Resume review scroll' : 'Pause review scroll'}
              className="w-10 h-10 rounded-lg bg-[#FFFCFF] border border-[#B9A1D1]/50 hover:bg-[#D6B878] text-[#21172F] flex items-center justify-center transition-colors cursor-pointer"
            >
              {isPausedUI ? (
                <Play className="w-4 h-4" />
              ) : (
                <Pause className="w-4 h-4" />
              )}
            </button>
          )}
          <button
            type="button"
            onClick={() => stepByCards(-1)}
            aria-label="Previous review"
            className="w-10 h-10 rounded-lg bg-[#FFFCFF] border border-[#B9A1D1]/50 hover:bg-[#21172F] hover:text-[#FFFCFF] text-[#21172F] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => stepByCards(1)}
            aria-label="Next review"
            className="w-10 h-10 rounded-lg bg-[#FFFCFF] border border-[#B9A1D1]/50 hover:bg-[#21172F] hover:text-[#FFFCFF] text-[#21172F] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
