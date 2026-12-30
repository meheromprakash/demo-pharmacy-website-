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
    <section
      aria-label="Pharmacy Trust Indicators"
      className="bg-[#F5F9F5] border-b border-[#E2EAE3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2EAE3]">
          {TRUST_INDICATORS.map((item) => {
            const Icon = ICON_MAP[item.iconName] || ShieldCheck;
            return (
              <div
                key={item.id}
                className="py-6 sm:py-8 sm:px-6 first:sm:pl-0 last:sm:pr-0 flex items-start gap-3.5"
              >
                <Icon
                  className="w-5 h-5 text-[#176B45] stroke-[1.75] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="text-[15px] font-semibold text-[#183329] leading-snug">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-[13px] text-[#64756B] leading-relaxed">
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
