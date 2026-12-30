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
    <section id="services" className="bg-white py-16 sm:py-20 lg:py-24 border-b border-[#E5EBF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#21966B] mb-2">
            Pharmacy Services
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#172B3A]">
            Services Designed Around Your Health
          </h2>
          <p className="mt-3 text-base text-[#687787] leading-relaxed">
            Structured pharmacy support to help you check medicine availability, submit
            enquiries, and find everyday healthcare essentials.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.iconName] || SearchCheck;
            return (
              <div
                key={service.id}
                className="p-6 rounded-xl border border-[#E5EBF0] bg-white hover:border-[#123B63]/30 transition-colors"
              >
                <div className="w-11 h-11 rounded-lg bg-[#F4F7FA] border border-[#E5EBF0] text-[#123B63] flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5 stroke-[1.8]" aria-hidden="true" />
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-[#172B3A] leading-snug">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-[#687787] leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
