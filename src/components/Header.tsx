import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sectionIds = BUSINESS_CONFIG.navLinks.map((link) => link.sectionId);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#21172F]/95 backdrop-blur-md border-b border-[#B9A1D1]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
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
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-[#B9A1D1] after:transition-all after:duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B9A1D1] rounded-sm ${
                  isActive
                    ? 'text-[#B9A1D1] after:w-full'
                    : 'hover:text-[#FFFCFF] after:w-0 hover:after:w-full'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Plan Your Trip Button + Mobile Menu Button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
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
                  onClick={handleNavClick}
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
                onClick={handleNavClick}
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
