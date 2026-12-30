import React from 'react';
import { ShieldCheck, UserCheck, PackageCheck, HeartHandshake } from 'lucide-react';
import { TRUST_INDICATORS } from '../data/pharmacyData';

const ICON_MAP = {
  ShieldCheck,
  UserCheck,
  PackageCheck,
  HeartHandshake,
};

export default function TrustIndicators() {
  return (
    <section aria-label="Pharmacy Trust Indicators" className="bg-[#F4F7FA] border-b border-[#E5EBF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUST_INDICATORS.map((item) => {
            const Icon = ICON_MAP[item.iconName] || ShieldCheck;
            return (
              <div
                key={item.id}
                className="flex items-start gap-4 bg-white p-5 rounded-lg border border-[#E5EBF0]"
              >
                <div className="w-11 h-11 rounded-lg bg-[#123B63]/8 text-[#123B63] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 stroke-[1.8]" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-[#172B3A] leading-snug">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-[#687787] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
