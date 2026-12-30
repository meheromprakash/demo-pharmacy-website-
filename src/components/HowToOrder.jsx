import React from 'react';
import { ArrowRight, Info } from 'lucide-react';
import { ORDER_STEPS } from '../data/pharmacyData';

export default function HowToOrder() {
  return (
    <section id="how-to-order" className="bg-white py-16 sm:py-20 lg:py-24 border-b border-[#E5EBF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#21966B] mb-2">
              Simple Enquiry Process
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#172B3A]">
              How to Enquire &amp; Order
            </h2>
            <p className="mt-3 text-base text-[#687787] leading-relaxed">
              Submit your medicine or healthcare product enquiry in three straightforward steps.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 bg-[#21966B] hover:bg-[#1A7A57] text-white text-sm font-medium px-6 py-3 rounded-lg transition-colors self-start lg:self-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[#21966B] focus-visible:ring-offset-2"
          >
            <span>Start Your Enquiry</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ORDER_STEPS.map((item) => (
            <div
              key={item.step}
              className="p-6 sm:p-7 rounded-xl bg-[#F4F7FA] border border-[#E5EBF0] flex flex-col"
            >
              <span className="inline-block text-xs font-bold tracking-wider uppercase text-[#123B63] bg-white border border-[#E5EBF0] px-3 py-1 rounded-md self-start mb-4">
                Step {item.step}
              </span>
              <h3 className="text-lg font-semibold text-[#172B3A] leading-snug">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-[#687787] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 p-4 rounded-lg bg-[#F4F7FA] border border-[#E5EBF0] flex items-start gap-3">
          <Info className="w-5 h-5 text-[#123B63] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm text-[#687787] leading-relaxed">
            <strong className="font-semibold text-[#172B3A]">Important Note:</strong> Submitting an
            enquiry does not guarantee product availability or constitute a confirmed order. All
            prescription items are verified and fulfilled subject to a valid prescription and
            applicable regulations.
          </p>
        </div>
      </div>
    </section>
  );
}
