import React from 'react';
import { WHY_CHOOSE_US } from '../data/pharmacyData';

export default function WhyChooseUs() {
  return (
    <section className="bg-[#EAF5ED] py-16 sm:py-20 lg:py-24 border-b border-[#E2EAE3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 sm:mb-14">
          <p className="text-[12px] sm:text-[13px] font-semibold tracking-[0.12em] uppercase text-[#176B45] mb-2">
            Our Commitment
          </p>
          <h2 className="text-[30px] sm:text-[34px] lg:text-[38px] font-bold tracking-[-0.02em] text-[#183329] leading-[1.15]">
            Why Customers Choose Us
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {WHY_CHOOSE_US.map((benefit, index) => (
            <div key={benefit.id} className="border-t-2 border-[#176B45] pt-5 space-y-2.5">
              <span className="block font-['Manrope'] text-[13px] font-bold tracking-wider text-[#176B45]">
                0{index + 1}
              </span>
              <h3 className="text-[19px] font-semibold text-[#183329] leading-snug">
                {benefit.title}
              </h3>
              <p className="text-[14px] sm:text-[15px] text-[#64756B] leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
