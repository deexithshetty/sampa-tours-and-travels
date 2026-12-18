import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BUSINESS_CONFIG, type UrbaniaPhoto } from '../config/businessConfig';

type GalleryFilter = 'all' | 'exterior' | 'interior';

export function GallerySection() {
  const prefersReducedMotion = useReducedMotion();
  const allPhotos = BUSINESS_CONFIG.urbaniaPhotos;
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos = useMemo(() => {
    if (filter === 'all') return allPhotos;
    return allPhotos.filter((photo) => photo.category === filter);
  }, [allPhotos, filter]);

  const activePhoto: UrbaniaPhoto | null =
    lightboxIndex !== null && visiblePhotos[lightboxIndex]
      ? visiblePhotos[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, visiblePhotos.length]);

  const exteriorCount = allPhotos.filter((p) => p.category === 'exterior').length;
  const interiorCount = allPhotos.filter((p) => p.category === 'interior').length;

  const filterTabs: { id: GalleryFilter; label: string; count: number }[] = [
    { id: 'all', label: 'All Photos', count: allPhotos.length },
    { id: 'interior', label: 'Cabin Interior', count: interiorCount },
    { id: 'exterior', label: 'Exterior', count: exteriorCount },
  ];

  return (
    <section
      id="gallery"
      className="relative py-20 sm:py-28 bg-[#FFFCFF] text-[#21172F] border-b border-[#B9A1D1]/30 overflow-hidden"
    >
      {/* Balanced Two-Tone Backdrop: Deep Plum Upper Showcase Band Flowing Into Soft White Canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[42%] bg-[#21172F]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#D6B878] mb-2">
              Gallery
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#FFFCFF] text-balance leading-[1.08]">
              Inside &amp; Out: Our White Force Urbania
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#F1EAF7]/85 max-w-xl leading-relaxed">
              Genuine exterior and cabin interior photographs of our vehicle. Select any image to view in full screen.
            </p>
          </div>

          {/* Architectural Underline Filter Tabs (Zero-Pill) */}
          <div
            role="tablist"
            aria-label="Filter Force Urbania gallery photographs"
            className="flex items-center gap-6 border-b border-[#B9A1D1]/25 self-start lg:self-end"
          >
            {filterTabs.map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setFilter(tab.id);
                    setLightboxIndex(null);
                  }}
                  className={`relative pb-3 text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#D6B878]'
                      : 'text-[#F1EAF7]/75 hover:text-[#FFFCFF]'
                  }`}
                >
                  <span>
                    {tab.label}{' '}
                    <span className="text-xs tabular-nums opacity-80">
                      ({tab.count})
                    </span>
                  </span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-[#D6B878]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Responsive Editorial Grid Supporting Landscape Side Profile & Portrait Views */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {visiblePhotos.map((photo, index) => {
            const isLandscape = photo.orientation === 'landscape';

            return (
              <motion.button
                key={photo.id}
                type="button"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.42,
                  delay: Math.min(index * 0.05, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => setLightboxIndex(index)}
                aria-label={`Open gallery photograph: ${photo.caption}`}
                className={`group relative w-full rounded-2xl p-2 bg-[#FFFCFF] border border-[#D6B878]/45 hover:border-[#D6B878] shadow-xl transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B878] text-left ${
                  isLandscape
                    ? 'sm:col-span-2 aspect-[16/10] lg:aspect-auto lg:h-full min-h-[260px]'
                    : 'aspect-[3/4]'
                }`}
              >
                <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#21172F]">
                  <img
                    src={photo.image}
                    alt={photo.imageAlt}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  />

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#21172F]/90 via-[#21172F]/45 to-transparent" />

                  <div className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-[#21172F]/85 text-[#FFFCFF] flex items-center justify-center opacity-85 group-hover:opacity-100 group-hover:bg-[#D6B878] group-hover:text-[#21172F] transition-colors">
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#D6B878]">
                        {photo.category === 'interior'
                          ? 'Cabin Interior'
                          : 'Exterior View'}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-[#FFFCFF] leading-snug">
                        {photo.caption}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Animated Lightbox Viewer */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${BUSINESS_CONFIG.vehicleName} photograph ${lightboxIndex + 1}`}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#21172F]/95 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-6"
            onClick={() => setLightboxIndex(null)}
          >
            <div
              className="flex items-center justify-between gap-4 text-[#FFFCFF] max-w-6xl w-full mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <p className="text-xs font-semibold text-[#D6B878] tabular-nums">
                  {lightboxIndex + 1} / {visiblePhotos.length} ·{' '}
                  {activePhoto.category === 'interior'
                    ? 'Cabin Interior'
                    : 'Exterior View'}
                </p>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#FFFCFF]">
                  {activePhoto.caption}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close image viewer"
                className="w-11 h-11 rounded-lg bg-[#49345F]/60 hover:bg-[#49345F] text-[#FFFCFF] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div
              className="relative flex-1 flex items-center justify-center max-w-5xl w-full mx-auto my-4"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + visiblePhotos.length) %
                      visiblePhotos.length
                  )
                }
                aria-label="Previous vehicle photo"
                className="hidden sm:flex w-11 h-11 rounded-full bg-[#49345F]/60 hover:bg-[#D6B878] hover:text-[#21172F] text-[#FFFCFF] items-center justify-center mr-4 shrink-0 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <motion.div
                key={activePhoto.id}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }
                }
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className={`rounded-2xl overflow-hidden border border-[#D6B878]/45 bg-[#21172F] flex items-center justify-center ${
                  activePhoto.orientation === 'landscape'
                    ? 'w-full max-w-4xl aspect-[16/9] max-h-[76vh]'
                    : 'max-h-[76vh] aspect-[3/4]'
                }`}
              >
                <img
                  src={activePhoto.image}
                  alt={activePhoto.imageAlt}
                  width={activePhoto.width}
                  height={activePhoto.height}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </motion.div>

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length)
                }
                aria-label="Next vehicle photo"
                className="hidden sm:flex w-11 h-11 rounded-full bg-[#49345F]/60 hover:bg-[#D6B878] hover:text-[#21172F] text-[#FFFCFF] items-center justify-center ml-4 shrink-0 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            <div
              className="max-w-3xl w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="text-sm text-[#F1EAF7]">
                {BUSINESS_CONFIG.name} · {BUSINESS_CONFIG.vehicleName}
              </p>
              <div className="flex sm:hidden items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + visiblePhotos.length) %
                        visiblePhotos.length
                    )
                  }
                  className="px-4 py-2 rounded-lg bg-[#49345F]/60 text-[#FFFCFF] text-sm font-medium cursor-pointer"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length)
                  }
                  className="px-4 py-2 rounded-lg bg-[#49345F]/60 text-[#FFFCFF] text-sm font-medium cursor-pointer"
                >
                  Next
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
