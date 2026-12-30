import React from 'react';
import { ArrowRight, Info } from 'lucide-react';
import { ORDER_STEPS } from '../data/pharmacyData';

export default function HowToOrder() {
  return (
    <section
      id="how-to-order"
      className="bg-white py-16 sm:py-20 lg:py-24 border-b border-[#E2EAE3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <p className="text-[12px] sm:text-[13px] font-semibold tracking-[0.12em] uppercase text-[#176B45] mb-2">
              Simple Enquiry Process
            </p>
            <h2 className="text-[30px] sm:text-[34px] lg:text-[38px] font-bold tracking-[-0.02em] text-[#183329] leading-[1.15]">
              How to Enquire &amp; Order
            </h2>
            <p className="mt-3 text-[15px] sm:text-[16px] text-[#64756B] leading-relaxed">
              Submit your medicine or healthcare product enquiry in three straightforward steps.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 bg-[#176B45] hover:bg-[#125637] text-white text-[14px] sm:text-[15px] font-medium px-6 py-3 rounded-[10px] transition-colors self-start lg:self-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[#176B45] focus-visible:ring-offset-2"
          >
            <span>Start Your Enquiry</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* 3-Step Horizontal Process with Connecting Line */}
        <div className="relative">
          <div
            className="hidden md:block absolute top-5 left-0 right-0 h-px bg-[#E2EAE3]"
            aria-hidden="true"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 relative">
            {ORDER_STEPS.map((item) => (
              <div key={item.step} className="space-y-3">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-[8px] bg-[#176B45] text-white font-['Manrope'] text-[14px] font-bold relative z-10 ring-4 ring-white">
                  {item.step}
                </div>
                <h3 className="text-[19px] sm:text-[20px] font-semibold text-[#183329] leading-snug pt-1">
                  {item.title}
                </h3>
                <p className="text-[14px] sm:text-[15px] text-[#64756B] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 p-4 rounded-[10px] bg-[#F5F9F5] border border-[#E2EAE3] flex items-start gap-3">
          <Info className="w-5 h-5 text-[#176B45] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-[13px] sm:text-[14px] text-[#64756B] leading-relaxed">
            <strong className="font-semibold text-[#183329]">Important Note:</strong> Submitting an
            enquiry does not guarantee product availability or constitute a confirmed order. All
            prescription items are verified and fulfilled subject to a valid prescription and
            applicable regulations.
          </p>
        </div>
      </div>
    </section>
  );
}
