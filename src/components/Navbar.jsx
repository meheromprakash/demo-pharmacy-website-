import React, { useState, useEffect } from 'react';
import { Cross, Menu, X, Phone, Search, ArrowRight } from 'lucide-react';
import { SITE_CONFIG, NAV_LINKS } from '../data/pharmacyData';

export default function Navbar({ onOpenSearch }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-white border-b border-[#E5EBF0] transition-shadow duration-200 ${
        isScrolled ? 'shadow-sm' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Left: Logo, Name & Tagline */}
          <a
            href="#home"
            className="flex items-center gap-3 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#123B63] rounded-md"
          >
            <div className="w-10 h-10 rounded-lg bg-[#123B63] flex items-center justify-center text-white shrink-0">
              <Cross className="w-5 h-5 stroke-[2.25]" aria-hidden="true" />
            </div>
            <div className="flex flex-col">
              <span className="font-['Manrope'] font-bold text-base sm:text-lg tracking-tight text-[#123B63] leading-tight">
                {SITE_CONFIG.pharmacyName}
              </span>
              <span className="text-[11px] sm:text-xs text-[#687787] font-medium leading-tight">
                {SITE_CONFIG.tagline}
              </span>
            </div>
          </a>

          {/* Center: Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-[#172B3A] hover:text-[#123B63] transition-colors whitespace-nowrap py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Search, Contact Number, CTA */}
          <div className="hidden md:flex items-center gap-3 lg:gap-4 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search medicines and healthcare products"
              className="p-2.5 rounded-lg text-[#172B3A] hover:text-[#123B63] hover:bg-[#F4F7FA] border border-transparent hover:border-[#E5EBF0] transition-colors cursor-pointer"
              title="Search products & enquiries"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
            </button>

            <a
              href={SITE_CONFIG.phoneHref}
              className="hidden lg:inline-flex items-center gap-2 text-sm font-medium text-[#172B3A] hover:text-[#123B63] transition-colors px-2 py-1.5 rounded-md"
            >
              <Phone className="w-4 h-4 text-[#21966B]" aria-hidden="true" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#21966B] hover:bg-[#1A7A57] text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#21966B] focus-visible:ring-offset-2 whitespace-nowrap"
            >
              <span>Order / Enquire Now</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          {/* Mobile: Search + Hamburger */}
          <div className="flex xl:hidden items-center gap-2">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search medicines and healthcare products"
              className="md:hidden p-2 rounded-lg text-[#172B3A] hover:bg-[#F4F7FA] transition-colors cursor-pointer"
            >
              <Search className="w-5 h-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="p-2 rounded-lg text-[#172B3A] hover:bg-[#F4F7FA] border border-[#E5EBF0] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-[#E5EBF0] bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={handleNavClick}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#172B3A] hover:bg-[#F4F7FA] hover:text-[#123B63] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-3 border-t border-[#E5EBF0] flex flex-col sm:flex-row sm:items-center gap-3">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-[#172B3A] hover:text-[#123B63]"
              >
                <Phone className="w-4 h-4 text-[#21966B]" aria-hidden="true" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href="#contact"
                onClick={handleNavClick}
                className="inline-flex items-center justify-center gap-2 bg-[#21966B] hover:bg-[#1A7A57] text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
              >
                <span>Order / Enquire Now</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
