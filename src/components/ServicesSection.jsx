import React from 'react';
import {
  SearchCheck,
  FileCheck2,
  Compass,
  ClipboardList,
  Sparkles,
  Headphones,
} from 'lucide-react';
import { SERVICES } from '../data/pharmacyData';

const ICON_MAP = {
  SearchCheck,
  FileCheck2,
  Compass,
  ClipboardList,
  Sparkles,
  Headphones,
};

export default function ServicesSection() {
  return (
    <section id="services" className="bg-white py-16 sm:py-20 lg:py-28 border-b border-[#E2EAE3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Asymmetric Intro Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
            <p className="text-[12px] sm:text-[13px] font-semibold tracking-[0.12em] uppercase text-[#176B45]">
              Pharmacy Services
            </p>
            <h2 className="text-[30px] sm:text-[34px] lg:text-[38px] font-bold tracking-[-0.02em] text-[#183329] leading-[1.15]">
              Services Designed Around Your Health
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#64756B] leading-[1.65]">
              Structured pharmacy support to help you check medicine availability, submit
              enquiries, and find everyday healthcare essentials.
            </p>
          </div>

          {/* Right Architectural Service Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
            {SERVICES.map((service) => {
              const Icon = ICON_MAP[service.iconName] || SearchCheck;
              return (
                <div
                  key={service.id}
                  className="border-t border-[#E2EAE3] pt-6 flex items-start gap-4"
                >
                  <Icon
                    className="w-5 h-5 text-[#176B45] stroke-[1.75] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-[19px] font-semibold text-[#183329] leading-snug">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-[14px] sm:text-[15px] text-[#64756B] leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
