import React from 'react';
import { ArrowRight, FileText, AlertCircle } from 'lucide-react';
import { CATEGORIES } from '../data/pharmacyData';

export default function CategoriesSection({ onSelectCategory }) {
  return (
    <section id="categories" className="bg-[#F4F7FA] py-16 sm:py-20 lg:py-24 border-b border-[#E5EBF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#21966B] mb-2">
            Medicines &amp; Healthcare Products
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#172B3A]">
            Explore Our Healthcare Range
          </h2>
          <p className="mt-3 text-base text-[#687787] leading-relaxed">
            Find essential healthcare and wellness products across multiple categories.
          </p>
        </div>

        {/* Responsive Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((category) => (
            <article
              key={category.id}
              className="group bg-white rounded-xl border border-[#E5EBF0] hover:border-[#123B63]/35 transition-all duration-200 flex flex-col overflow-hidden"
            >
              <div className="relative aspect-[4/3] bg-[#F4F7FA] overflow-hidden border-b border-[#E5EBF0]">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
                  loading="lazy"
                />
                {category.requiresPrescription && (
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 bg-[#123B63] text-white text-[11px] font-medium px-2.5 py-1 rounded-md">
                    <FileText className="w-3 h-3" aria-hidden="true" />
                    Prescription Required
                  </span>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="text-base font-semibold text-[#172B3A] leading-snug">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#687787] leading-relaxed">
                    {category.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectCategory(category.title)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#123B63] hover:text-[#21966B] transition-colors cursor-pointer self-start focus:outline-none focus-visible:ring-2 focus-visible:ring-[#123B63] rounded"
                >
                  <span>Explore Category</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Prescription Compliance Notice */}
        <div className="mt-8 p-4 sm:p-5 rounded-lg bg-white border border-[#E5EBF0] flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-[#123B63] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm text-[#687787] leading-relaxed">
            <strong className="font-semibold text-[#172B3A]">Prescription Notice:</strong>{' '}
            Prescription medicines require a valid prescription from a qualified medical practitioner
            and are dispensed strictly subject to applicable legal and regulatory requirements.
          </p>
        </div>
      </div>
    </section>
  );
}
