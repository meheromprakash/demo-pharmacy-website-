import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { ABOUT_POINTS } from '../data/pharmacyData';

export default function AboutSection() {
  return (
    <section id="about" className="bg-white py-16 sm:py-20 lg:py-24 border-b border-[#E5EBF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Pharmacy Interior Photo */}
          <div className="lg:col-span-6">
            <div className="rounded-xl overflow-hidden border border-[#E5EBF0] bg-[#F4F7FA] aspect-[4/3]">
              <img
                src="/images/about-interior.jpg"
                alt="Clean modern retail pharmacy interior with organised medicine shelves"
                className="w-full h-full object-cover object-center"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right: About Content */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#21966B]">
                About Our Pharmacy
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#172B3A]">
                Healthcare You Can Trust
              </h2>
              <p className="text-base text-[#687787] leading-relaxed">
                We believe that access to quality healthcare products and reliable pharmacy
                assistance should be simple and convenient. Our focus is on providing customers with
                a dependable pharmacy experience through a carefully curated range of medicines and
                healthcare essentials.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              {ABOUT_POINTS.map((point, index) => (
                <div key={point.title} className="flex items-start gap-3.5">
                  <div className="w-6 h-6 rounded-full bg-[#21966B]/12 text-[#21966B] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-semibold text-[#172B3A]">
                      {index + 1}. {point.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#687787] leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <a
                href="#services"
                className="inline-flex items-center gap-2 bg-[#123B63] hover:bg-[#0E2F4F] text-white text-sm font-medium px-5 py-3 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#123B63] focus-visible:ring-offset-2"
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
