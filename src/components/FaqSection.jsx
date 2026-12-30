import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/pharmacyData';

export default function FaqSection() {
  const [openId, setOpenId] = useState(FAQS[0].id);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="bg-white py-16 sm:py-20 lg:py-28 border-b border-[#E2EAE3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Editorial Heading */}
          <div className="lg:col-span-4 space-y-3">
            <p className="text-[12px] sm:text-[13px] font-semibold tracking-[0.12em] uppercase text-[#176B45]">
              Common Questions
            </p>
            <h2 className="text-[30px] sm:text-[34px] lg:text-[38px] font-bold tracking-[-0.02em] text-[#183329] leading-[1.15]">
              Frequently Asked Questions
            </h2>
            <p className="text-[15px] text-[#64756B] leading-relaxed">
              Helpful information on medicine enquiries, prescriptions, and contacting our pharmacy.
            </p>
          </div>

          {/* Right Minimal Accordion with Subtle Dividers */}
          <div className="lg:col-span-8 border-t border-b border-[#E2EAE3] divide-y divide-[#E2EAE3]">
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
                      className="w-full flex items-center justify-between gap-4 py-5 text-left transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#176B45] rounded"
                    >
                      <span className="text-[15px] sm:text-[16px] font-semibold text-[#183329]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#64756B] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#176B45]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={`faq-panel-${faq.id}`}
                      className="pb-5 pr-8 text-[14px] sm:text-[15px] text-[#64756B] leading-[1.65]"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
