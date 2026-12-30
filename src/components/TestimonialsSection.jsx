import React from 'react';
import { MessageSquareQuote } from 'lucide-react';
import { PLACEHOLDER_TESTIMONIALS } from '../data/pharmacyData';

export default function TestimonialsSection() {
  return (
    <section className="bg-[#F4F7FA] py-16 sm:py-20 border-b border-[#E5EBF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#21966B] mb-2">
              Customer Feedback (Demo)
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#172B3A]">
              Customer Experience Highlights
            </h2>
          </div>
          <span className="inline-flex items-center px-3 py-1 rounded-md bg-white border border-[#E5EBF0] text-xs font-medium text-[#687787] self-start sm:self-auto">
            Placeholder Demo Content — Replace with Verified Feedback
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PLACEHOLDER_TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="bg-white p-6 sm:p-7 rounded-xl border border-[#E5EBF0] flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <MessageSquareQuote className="w-5 h-5 text-[#123B63]" aria-hidden="true" />
                  <span className="text-[11px] font-medium uppercase tracking-wider text-[#687787] bg-[#F4F7FA] px-2.5 py-0.5 rounded">
                    {item.label}
                  </span>
                </div>
                <blockquote className="text-sm sm:text-base text-[#172B3A] leading-relaxed">
                  {item.quote}
                </blockquote>
              </div>

              <figcaption className="pt-4 border-t border-[#E5EBF0]">
                <div className="text-sm font-semibold text-[#172B3A]">{item.author}</div>
                <div className="text-xs text-[#687787] mt-0.5">{item.context}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
