import React from 'react';
import { Cross } from 'lucide-react';
import { SITE_CONFIG } from '../data/pharmacyData';

export default function Footer() {
  return (
    <footer className="bg-[#176B45] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-white text-[#176B45] flex items-center justify-center shrink-0">
                <Cross className="w-4 h-4 stroke-[2.25]" aria-hidden="true" />
              </div>
              <div>
                <div className="font-['Manrope'] font-bold text-base text-white leading-tight">
                  {SITE_CONFIG.pharmacyName}
                </div>
                <div className="text-[11px] text-[#DDF3E5]">{SITE_CONFIG.tagline}</div>
              </div>
            </a>
            <p className="text-[14px] text-[#DDF3E5]/85 leading-relaxed">
              {SITE_CONFIG.shortDescription}
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="#contact"
                aria-label="Facebook (Placeholder)"
                className="w-9 h-9 rounded-lg border border-white/20 text-[#DDF3E5] hover:text-white hover:border-white/50 flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="#contact"
                aria-label="Instagram (Placeholder)"
                className="w-9 h-9 rounded-lg border border-white/20 text-[#DDF3E5] hover:text-white hover:border-white/50 flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="#contact"
                aria-label="LinkedIn (Placeholder)"
                className="w-9 h-9 rounded-lg border border-white/20 text-[#DDF3E5] hover:text-white hover:border-white/50 flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-[14px] font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-[14px] text-[#DDF3E5]/85">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#catalogue" className="hover:text-white transition-colors">
                  Products
                </a>
              </li>
              <li>
                <a href="#categories" className="hover:text-white transition-colors">
                  Categories
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Services
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Customer Support */}
          <div>
            <h3 className="text-[14px] font-semibold text-white mb-4">Customer Support</h3>
            <ul className="space-y-2.5 text-[14px] text-[#DDF3E5]/85">
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  Terms &amp; Conditions
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Details */}
          <div>
            <h3 className="text-[14px] font-semibold text-white mb-4">Contact Details</h3>
            <ul className="space-y-2.5 text-[14px] text-[#DDF3E5]/85">
              <li>
                <span className="font-medium text-white">Address:</span> {SITE_CONFIG.address}
              </li>
              <li>
                <span className="font-medium text-white">Phone:</span>{' '}
                <a href={SITE_CONFIG.phoneHref} className="hover:text-white transition-colors">
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li>
                <span className="font-medium text-white">Email:</span>{' '}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li>
                <span className="font-medium text-white">Hours:</span>{' '}
                {SITE_CONFIG.businessHours}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer & Pharmaceutical / Demo Disclaimers */}
        <div className="mt-12 pt-8 border-t border-white/15 space-y-2.5">
          <p className="text-[12px] text-[#DDF3E5]/85 leading-relaxed">
            <strong className="font-semibold text-white">Pharmaceutical Disclaimer:</strong>{' '}
            Medicines should be used only as directed by a qualified healthcare professional.
            Prescription medicines are dispensed subject to applicable legal requirements.
          </p>
          <p className="text-[12px] text-[#DDF3E5]/80 leading-relaxed">
            GreenLeaf Pharmacy is a fictional demonstration business created for website presentation
            purposes. All business details, product listings, prices, and testimonials are
            illustrative.
          </p>
          <p className="text-[12px] text-[#DDF3E5]/75 pt-1">
            &copy; {SITE_CONFIG.year} {SITE_CONFIG.pharmacyName}. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
