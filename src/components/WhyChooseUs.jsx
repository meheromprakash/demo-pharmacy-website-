import React from 'react';
import { Award, MessageSquareCheck, Stethoscope, LayoutGrid } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/pharmacyData';

const ICON_MAP = {
  Award,
  MessageSquareCheck,
  Stethoscope,
  LayoutGrid,
};

export default function WhyChooseUs() {
  return (
    <section className="bg-[#F4F7FA] py-16 sm:py-20 border-b border-[#E5EBF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#21966B] mb-2">
            Our Commitment
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#172B3A]">
            Why Customers Choose Us
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US.map((benefit) => {
            const Icon = ICON_MAP[benefit.iconName] || Award;
            return (
              <div
                key={benefit.id}
                className="bg-white p-6 rounded-xl border border-[#E5EBF0] flex flex-col items-start"
              >
                <div className="w-11 h-11 rounded-lg bg-[#21966B]/10 text-[#21966B] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 stroke-[1.8]" aria-hidden="true" />
                </div>
                <h3 className="text-base font-semibold text-[#172B3A] leading-snug">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm text-[#687787] leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
