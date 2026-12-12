import { BUSINESS_CONFIG } from '../config/businessConfig';

export function EditorialMarqueeStrip() {
  const items = BUSINESS_CONFIG.marqueeItems;

  return (
    <div
      aria-label="Travel services highlights"
      className="relative z-10 bg-[#21172F] text-[#FFFCFF] border-y border-[#B9A1D1]/20 py-5 sm:py-6 overflow-hidden select-none"
    >
      <div className="animate-marquee-strip items-center">
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            aria-hidden={dupIndex === 1 || undefined}
            className="flex items-center shrink-0"
          >
            {items.map((item) => (
              <span
                key={`${dupIndex}-${item}`}
                className="inline-flex items-center font-display text-xs sm:text-sm font-semibold tracking-[0.22em] text-[#FFFCFF] whitespace-nowrap"
              >
                <span className="px-5 sm:px-7">{item}</span>
                <span
                  aria-hidden="true"
                  className="text-[#D6B878] text-sm leading-none"
                >
                  ✦
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
