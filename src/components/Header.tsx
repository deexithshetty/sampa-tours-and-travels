import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { BUSINESS_CONFIG } from '../config/businessConfig';

export function Header() {
  const prefersReducedMotion = useReducedMotion();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const headerRef = useRef<HTMLElement>(null);
  const manualTargetRef = useRef<string | null>(null);
  const manualLockTimerRef = useRef<number | null>(null);

  const computeActiveSection = useCallback(() => {
    const sectionIds = BUSINESS_CONFIG.navLinks.map((link) => link.sectionId);
    const sections = sectionIds
      .map((id) => ({ id, el: document.getElementById(id) }))
      .filter((item): item is { id: string; el: HTMLElement } => item.el !== null);

    if (sections.length === 0) return;

    const scrollY = window.scrollY || window.pageYOffset;
    const viewportHeight = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;
    const headerHeight = headerRef.current?.offsetHeight ?? 64;

    // If user clicked a nav link, hold that active state until smooth scroll settles at target
    if (manualTargetRef.current) {
      const targetEl = document.getElementById(manualTargetRef.current);
      if (targetEl) {
        const targetTop = targetEl.getBoundingClientRect().top;
        if (Math.abs(targetTop - headerHeight) <= 16) {
          manualTargetRef.current = null;
          if (manualLockTimerRef.current !== null) {
            window.clearTimeout(manualLockTimerRef.current);
            manualLockTimerRef.current = null;
          }
        } else {
          return;
        }
      }
    }

    // Top of page always highlights Home
    if (scrollY <= 16) {
      setActiveSection((prev) => (prev === 'home' ? prev : 'home'));
      return;
    }

    // Bottom of page highlights the last navigation section (Contact)
    if (scrollY + viewportHeight >= docHeight - 24) {
      const lastId = sections[sections.length - 1].id;
      setActiveSection((prev) => (prev === lastId ? prev : lastId));
      return;
    }

    // Trigger line comfortably below the sticky header to avoid flickering at boundaries
    const triggerOffset =
      headerHeight + Math.min(150, Math.round(viewportHeight * 0.22));

    let nextActive = sections[0].id;
    for (const { id, el } of sections) {
      const rect = el.getBoundingClientRect();
      if (rect.top <= triggerOffset) {
        nextActive = id;
      } else {
        break;
      }
    }

    setActiveSection((prev) => (prev === nextActive ? prev : nextActive));
  }, []);

  useEffect(() => {
    let rafId = 0;

    const scheduleCheck = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        computeActiveSection();
      });
    };

    const clearManualLockOnUserInput = () => {
      if (manualTargetRef.current) {
        manualTargetRef.current = null;
      }
      if (manualLockTimerRef.current !== null) {
        window.clearTimeout(manualLockTimerRef.current);
        manualLockTimerRef.current = null;
      }
    };

    // Initial check on mount, hash load, or page refresh
    computeActiveSection();
    if (document.fonts?.ready) {
      document.fonts.ready.then(computeActiveSection).catch(() => {});
    }

    // Observe all nav sections for size/visibility shifts
    const sectionElements = BUSINESS_CONFIG.navLinks
      .map((link) => document.getElementById(link.sectionId))
      .filter((el): el is HTMLElement => el !== null);

    const io = new IntersectionObserver(scheduleCheck, {
      rootMargin: '-64px 0px 0px 0px',
      threshold: [0, 0.05, 0.25],
    });
    sectionElements.forEach((el) => io.observe(el));

    const ro = new ResizeObserver(scheduleCheck);
    ro.observe(document.body);

    window.addEventListener('scroll', scheduleCheck, { passive: true });
    window.addEventListener('resize', scheduleCheck, { passive: true });
    window.addEventListener('hashchange', scheduleCheck);
    window.addEventListener('load', computeActiveSection);
    window.addEventListener('wheel', clearManualLockOnUserInput, { passive: true });
    window.addEventListener('touchstart', clearManualLockOnUserInput, {
      passive: true,
    });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      if (manualLockTimerRef.current !== null) {
        window.clearTimeout(manualLockTimerRef.current);
      }
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
      window.removeEventListener('hashchange', scheduleCheck);
      window.removeEventListener('load', computeActiveSection);
      window.removeEventListener('wheel', clearManualLockOnUserInput);
      window.removeEventListener('touchstart', clearManualLockOnUserInput);
    };
  }, [computeActiveSection]);

  const scrollToSection = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: string,
    href: string
  ) => {
    const targetEl = document.getElementById(sectionId);
    setMobileMenuOpen(false);

    if (!targetEl) return;

    event.preventDefault();

    manualTargetRef.current = sectionId;
    setActiveSection(sectionId);

    if (manualLockTimerRef.current !== null) {
      window.clearTimeout(manualLockTimerRef.current);
    }
    manualLockTimerRef.current = window.setTimeout(() => {
      manualTargetRef.current = null;
      manualLockTimerRef.current = null;
      computeActiveSection();
    }, 900);

    const headerHeight = headerRef.current?.offsetHeight ?? 64;
    const targetY =
      sectionId === 'home'
        ? 0
        : Math.max(
            0,
            targetEl.getBoundingClientRect().top + window.scrollY - headerHeight
          );

    window.scrollTo({
      top: targetY,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });

    if (window.location.hash !== href) {
      window.history.replaceState(null, '', href);
    }
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 bg-[#21172F]/95 backdrop-blur-md border-b border-[#B9A1D1]/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => scrollToSection(e, 'home', '#home')}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#FFFCFF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B9A1D1] rounded-sm"
        >
          {BUSINESS_CONFIG.name}
        </a>

        {/* Zone 2: Anchor Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#FFFCFF]/85"
        >
          {BUSINESS_CONFIG.navLinks.map((link) => {
            const isActive = activeSection === link.sectionId;
            return (
              <a
                key={link.sectionId}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                onClick={(e) => scrollToSection(e, link.sectionId, link.href)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B9A1D1] rounded-sm ${
                  isActive
                    ? 'text-[#B9A1D1]'
                    : 'hover:text-[#FFFCFF] after:content-[""] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 hover:after:w-full after:bg-[#B9A1D1]/60 after:transition-all after:duration-150'
                }`}
              >
                <span>{link.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="header-nav-underline"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 36 }
                    }
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#B9A1D1] rounded-full"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Plan Your Trip Button + Mobile Menu Button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, 'contact', '#contact')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-[#21172F] bg-[#D6B878] hover:bg-[#FFFCFF] hover:text-[#21172F] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFCFF]"
          >
            Plan Your Trip
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={
              mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#FFFCFF] hover:bg-[#49345F]/50 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9A1D1]"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="lg:hidden bg-[#21172F] border-t border-[#B9A1D1]/20 px-4 pt-3 pb-5"
        >
          <div className="flex flex-col space-y-1">
            {BUSINESS_CONFIG.navLinks.map((link) => {
              const isActive = activeSection === link.sectionId;
              return (
                <a
                  key={link.sectionId}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(e) => scrollToSection(e, link.sectionId, link.href)}
                  className={`px-3 py-3 text-base font-medium rounded-lg transition-colors duration-150 ${
                    isActive
                      ? 'text-[#B9A1D1] bg-[#49345F]/45'
                      : 'text-[#FFFCFF]/90 hover:text-[#B9A1D1] hover:bg-[#49345F]/30'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <div className="pt-3">
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, 'contact', '#contact')}
                className="flex items-center justify-center w-full px-5 py-3 text-base font-semibold text-[#21172F] bg-[#D6B878] hover:bg-[#FFFCFF] rounded-lg transition-colors duration-150"
              >
                Plan Your Trip
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
