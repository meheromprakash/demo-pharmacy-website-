import React from 'react';
import { ArrowRight, FileText, AlertCircle } from 'lucide-react';
import { CATEGORIES } from '../data/pharmacyData';

export default function CategoriesSection({ onSelectCategory }) {
  return (
    <section
      id="categories"
      className="bg-[#F5F9F5] py-16 sm:py-20 lg:py-24 border-b border-[#E2EAE3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-[12px] sm:text-[13px] font-semibold tracking-[0.12em] uppercase text-[#176B45] mb-2">
              Medicines &amp; Healthcare Products
            </p>
            <h2 className="text-[30px] sm:text-[34px] lg:text-[38px] font-bold tracking-[-0.02em] text-[#183329] leading-[1.15]">
              Explore Our Healthcare Range
            </h2>
          </div>
          <p className="text-[15px] text-[#64756B] max-w-md leading-relaxed">
            Find essential healthcare and wellness products across multiple categories.
          </p>
        </div>

        {/* Structured Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((category) => (
            <article
              key={category.id}
              className="group bg-white rounded-[10px] border border-[#E2EAE3] hover:border-[#176B45]/40 transition-colors duration-200 flex flex-col overflow-hidden"
            >
              <div className="relative aspect-[4/3] bg-[#F5F9F5] overflow-hidden border-b border-[#E2EAE3]">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                  loading="lazy"
                />
                {category.requiresPrescription && (
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 bg-[#176B45] text-white text-[11px] font-medium px-2.5 py-1 rounded-md">
                    <FileText className="w-3 h-3" aria-hidden="true" />
                    Prescription Required
                  </span>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="text-[19px] font-semibold text-[#183329] leading-snug">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] text-[#64756B] leading-relaxed">
                    {category.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectCategory(category.title)}
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#176B45] hover:text-[#125637] transition-colors cursor-pointer self-start focus:outline-none focus-visible:ring-2 focus-visible:ring-[#176B45] rounded"
                >
                  <span>Explore Category</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Prescription Compliance Notice */}
        <div className="mt-8 p-4 sm:p-5 rounded-[10px] bg-white border border-[#E2EAE3] flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-[#176B45] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-[13px] sm:text-[14px] text-[#64756B] leading-relaxed">
            <strong className="font-semibold text-[#183329]">Prescription Notice:</strong>{' '}
            Prescription medicines require a valid prescription from a qualified medical practitioner
            and are dispensed strictly subject to applicable legal and regulatory requirements.
          </p>
        </div>
      </div>
    </section>
  );
}
