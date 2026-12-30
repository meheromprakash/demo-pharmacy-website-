import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ABOUT_POINTS } from '../data/pharmacyData';

export default function AboutSection() {
  return (
    <section id="about" className="bg-white py-16 sm:py-20 lg:py-28 border-b border-[#E2EAE3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left: Large Pharmacy Interior Photograph */}
          <div className="lg:col-span-6">
            <div className="rounded-[10px] overflow-hidden border border-[#E2EAE3] bg-[#F5F9F5] aspect-[4/3]">
              <img
                src="/images/about-interior.jpg"
                alt="Clean modern retail pharmacy interior with organised medicine shelves"
                className="w-full h-full object-cover object-center"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right: Editorial About Content with Green Accent Details */}
          <div className="lg:col-span-6 space-y-7">
            <div className="space-y-3">
              <p className="text-[12px] sm:text-[13px] font-semibold tracking-[0.12em] uppercase text-[#176B45]">
                About Our Pharmacy
              </p>
              <h2 className="text-[30px] sm:text-[34px] lg:text-[38px] font-bold tracking-[-0.02em] text-[#183329] leading-[1.15]">
                Healthcare You Can Trust
              </h2>
              <p className="text-[15px] sm:text-[16px] text-[#64756B] leading-[1.65] pt-1">
                We believe that access to quality healthcare products and reliable pharmacy
                assistance should be simple and convenient. Our focus is on providing customers with
                a dependable pharmacy experience through a carefully curated range of medicines and
                healthcare essentials.
              </p>
            </div>

            <div className="space-y-5 pt-1">
              {ABOUT_POINTS.map((point, index) => (
                <div
                  key={point.title}
                  className="border-l-2 border-[#176B45] pl-4 space-y-1"
                >
                  <h3 className="text-[16px] font-semibold text-[#183329]">
                    <span className="text-[#176B45] mr-1.5 font-bold">0{index + 1}.</span>
                    {point.title}
                  </h3>
                  <p className="text-[14px] sm:text-[15px] text-[#64756B] leading-relaxed">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <a
                href="#services"
                className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#176B45] hover:text-[#125637] transition-colors"
              >
                <span>Know More About Us</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
