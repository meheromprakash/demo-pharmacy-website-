import React from 'react';
import { ArrowRight, PhoneCall, CheckCircle2 } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="bg-white border-b border-[#E5EBF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#F4F7FA] border border-[#E5EBF0]">
              <span className="w-2 h-2 rounded-full bg-[#21966B]" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-wider uppercase text-[#123B63]">
                YOUR TRUSTED HEALTHCARE PARTNER
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#172B3A] leading-[1.15]">
              Your Health Deserves the Right Care.
            </h1>

            <p className="text-base sm:text-lg text-[#687787] leading-relaxed max-w-xl">
              Discover quality medicines, trusted healthcare products, and personalised pharmacy
              assistance. We are committed to making everyday healthcare more accessible and
              convenient.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <a
                href="#categories"
                className="inline-flex items-center justify-center gap-2 bg-[#123B63] hover:bg-[#0E2F4F] text-white text-sm sm:text-base font-medium px-6 py-3.5 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#123B63] focus-visible:ring-offset-2"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F4F7FA] text-[#123B63] border border-[#E5EBF0] hover:border-[#123B63]/30 text-sm sm:text-base font-medium px-6 py-3.5 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#123B63] focus-visible:ring-offset-2"
              >
                <PhoneCall className="w-4 h-4 text-[#21966B]" aria-hidden="true" />
                <span>Contact Our Pharmacy</span>
              </a>
            </div>

            <div className="pt-2 border-t border-[#E5EBF0] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm font-medium text-[#687787]">
              <span className="inline-flex items-center gap-1.5 text-[#172B3A]">
                <CheckCircle2 className="w-4 h-4 text-[#21966B]" aria-hidden="true" />
                Quality Products
              </span>
              <span className="text-[#E5EBF0]" aria-hidden="true">|</span>
              <span className="inline-flex items-center gap-1.5 text-[#172B3A]">
                <CheckCircle2 className="w-4 h-4 text-[#21966B]" aria-hidden="true" />
                Reliable Assistance
              </span>
              <span className="text-[#E5EBF0]" aria-hidden="true">|</span>
              <span className="inline-flex items-center gap-1.5 text-[#172B3A]">
                <CheckCircle2 className="w-4 h-4 text-[#21966B]" aria-hidden="true" />
                Customer First
              </span>
            </div>
          </div>

          {/* Right Column: Realistic Pharmacy Photograph */}
          <div className="lg:col-span-6">
            <div className="relative rounded-xl overflow-hidden border border-[#E5EBF0] bg-[#F4F7FA] aspect-[4/3]">
              <img
                src="/images/hero-pharmacist.jpg"
                alt="Pharmacist in white coat assisting a customer at a clean modern pharmacy counter"
                className="w-full h-full object-cover object-center"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
