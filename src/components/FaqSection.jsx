import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/pharmacyData';

export default function FaqSection() {
  const [openId, setOpenId] = useState(FAQS[0].id);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="bg-white py-16 sm:py-20 lg:py-24 border-b border-[#E5EBF0]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#21966B] mb-2">
            Common Questions
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#172B3A]">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-base text-[#687787]">
            Helpful information on medicine enquiries, prescriptions, and contacting our pharmacy.
          </p>
        </div>

        <div className="divide-y divide-[#E5EBF0] border border-[#E5EBF0] rounded-xl bg-white overflow-hidden">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id}>
                <h3>
                  <button
                    type="button"
                    onClick={() => toggleItem(faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left hover:bg-[#F4F7FA]/60 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#123B63]"
                  >
                    <span className="text-sm sm:text-base font-semibold text-[#172B3A]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#687787] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#123B63]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={`faq-panel-${faq.id}`}
                    className="px-5 sm:px-6 pb-5 pt-0 text-sm text-[#687787] leading-relaxed"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
