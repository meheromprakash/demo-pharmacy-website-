import React, { useState, useEffect } from 'react';
import { Cross, Menu, X, Phone, Search } from 'lucide-react';
import { SITE_CONFIG, NAV_LINKS } from '../data/pharmacyData';

export default function Navbar({ onOpenSearch }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-white border-b border-[#E2EAE3] transition-shadow duration-200 ${
        isScrolled ? 'shadow-[0_1px_12px_rgba(24,51,41,0.06)]' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px] gap-6">
          {/* Left: Forest-Green Logo & Brand Identity */}
          <a
            href="#home"
            className="flex items-center gap-3 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#176B45] rounded-lg"
          >
            <div className="w-9 h-9 rounded-lg bg-[#176B45] flex items-center justify-center text-white shrink-0">
              <Cross className="w-4 h-4 stroke-[2.25]" aria-hidden="true" />
            </div>
            <div className="flex flex-col">
              <span className="font-['Manrope'] font-bold text-[15px] sm:text-base tracking-tight text-[#183329] leading-tight">
                {SITE_CONFIG.pharmacyName}
              </span>
              <span className="text-[11px] text-[#64756B] font-medium leading-tight">
                {SITE_CONFIG.tagline}
              </span>
            </div>
          </a>

          {/* Center: Clean Horizontal Navigation */}
          <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[14px] font-medium text-[#183329] hover:text-[#176B45] transition-colors whitespace-nowrap py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Search, Contact Number, Understated Green CTA */}
          <div className="hidden md:flex items-center gap-3.5 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search medicines and healthcare products"
              className="p-2 rounded-lg text-[#64756B] hover:text-[#176B45] hover:bg-[#F5F9F5] transition-colors cursor-pointer"
              title="Search products & enquiries"
            >
              <Search className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>

            <a
              href={SITE_CONFIG.phoneHref}
              className="hidden lg:inline-flex items-center gap-1.5 text-[14px] font-medium text-[#183329] hover:text-[#176B45] transition-colors px-2 py-1"
            >
              <Phone className="w-3.5 h-3.5 text-[#176B45]" aria-hidden="true" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center bg-[#176B45] hover:bg-[#125637] text-white text-[14px] font-medium px-4 py-2 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#176B45] focus-visible:ring-offset-2 whitespace-nowrap"
            >
              Order / Enquire Now
            </a>
          </div>

          {/* Mobile: Search + Hamburger */}
          <div className="flex xl:hidden items-center gap-1.5">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search medicines and healthcare products"
              className="md:hidden p-2 rounded-lg text-[#183329] hover:bg-[#F5F9F5] transition-colors cursor-pointer"
            >
              <Search className="w-5 h-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="p-2 rounded-lg text-[#183329] hover:bg-[#F5F9F5] border border-[#E2EAE3] transition-colors cursor-pointer"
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

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-[#E2EAE3] bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={handleNavClick}
                className="block px-3 py-2.5 rounded-lg text-[15px] font-medium text-[#183329] hover:bg-[#F5F9F5] hover:text-[#176B45] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-3 border-t border-[#E2EAE3] flex flex-col sm:flex-row sm:items-center gap-3">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-[#183329] hover:text-[#176B45]"
              >
                <Phone className="w-4 h-4 text-[#176B45]" aria-hidden="true" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href="#contact"
                onClick={handleNavClick}
                className="inline-flex items-center justify-center bg-[#176B45] hover:bg-[#125637] text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
              >
                Order / Enquire Now
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
