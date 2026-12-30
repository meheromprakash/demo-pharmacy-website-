import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="bg-white border-b border-[#E2EAE3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Asymmetrical Editorial Content */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[12px] sm:text-[13px] font-semibold tracking-[0.12em] uppercase text-[#176B45]">
              YOUR TRUSTED PHARMACY
            </p>

            <h1 className="text-[36px] sm:text-[46px] lg:text-[54px] xl:text-[58px] font-bold tracking-[-0.025em] text-[#183329] leading-[1.08]">
              Better Health Starts With Better Care.
            </h1>

            <p className="text-[15px] sm:text-[17px] text-[#64756B] leading-[1.65] max-w-xl">
              From everyday medicines to essential healthcare products, GreenLeaf Pharmacy makes
              your healthcare journey simpler with dependable service and a carefully curated
              product range.
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <a
                href="#catalogue"
                className="inline-flex items-center justify-center gap-2 bg-[#176B45] hover:bg-[#125637] text-white text-[15px] font-semibold px-6 py-3.5 rounded-[10px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#176B45] focus-visible:ring-offset-2"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#183329] hover:text-[#176B45] transition-colors py-2 border-b border-transparent hover:border-[#176B45]"
              >
                <span>Contact Our Pharmacy</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="pt-6 border-t border-[#E2EAE3] flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-medium text-[#64756B]">
              <span>Quality-Focused Selection</span>
              <span className="text-[#E2EAE3]" aria-hidden="true">&bull;</span>
              <span>Convenient Enquiries</span>
              <span className="text-[#E2EAE3]" aria-hidden="true">&bull;</span>
              <span>Customer-First Service</span>
            </div>
          </div>

          {/* Right Column: Cleanly Framed Realistic Pharmacy Photograph */}
          <div className="lg:col-span-6">
            <div className="rounded-[10px] overflow-hidden border border-[#E2EAE3] bg-[#F5F9F5] aspect-[4/3]">
              <img
                src="/images/hero-pharmacist.jpg"
                alt="Pharmacist at GreenLeaf Pharmacy assisting a customer at a clean modern counter"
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
