import React from 'react';
import { PLACEHOLDER_TESTIMONIALS } from '../data/pharmacyData';

export default function TestimonialsSection() {
  return (
    <section className="bg-[#F5F9F5] py-16 sm:py-20 lg:py-24 border-b border-[#E2EAE3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <p className="text-[12px] sm:text-[13px] font-semibold tracking-[0.12em] uppercase text-[#176B45] mb-2">
              Customer Feedback (Demo)
            </p>
            <h2 className="text-[30px] sm:text-[34px] lg:text-[38px] font-bold tracking-[-0.02em] text-[#183329] leading-[1.15]">
              Customer Experience Highlights
            </h2>
          </div>
          <span className="inline-flex items-center px-3 py-1 rounded-[8px] bg-white border border-[#E2EAE3] text-[12px] font-medium text-[#64756B] self-start sm:self-auto">
            Placeholder Demo Content — Replace with Verified Feedback
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PLACEHOLDER_TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="bg-white p-6 sm:p-7 rounded-[10px] border border-[#E2EAE3] flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-[#176B45] bg-[#EAF5ED] px-2.5 py-1 rounded-md">
                  {item.label}
                </span>
                <blockquote className="text-[15px] text-[#183329] leading-[1.65]">
                  {item.quote}
                </blockquote>
              </div>

              <figcaption className="pt-4 border-t border-[#E2EAE3]">
                <div className="text-[14px] font-semibold text-[#183329]">{item.author}</div>
                <div className="text-[12px] text-[#64756B] mt-0.5">{item.context}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
