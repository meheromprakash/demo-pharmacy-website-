import React, { useState } from 'react';
import { ArrowRight, Info } from 'lucide-react';
import { SAMPLE_PRODUCTS } from '../data/pharmacyData';

const FILTER_TABS = [
  'All Products',
  'OTC & Relief',
  'Vitamins & Wellness',
  'Personal & Baby Care',
  'First Aid',
  'Medical Devices',
];

export default function ProductCatalogue({ onEnquireProduct }) {
  const [activeFilter, setActiveFilter] = useState('All Products');

  const filteredProducts =
    activeFilter === 'All Products'
      ? SAMPLE_PRODUCTS
      : SAMPLE_PRODUCTS.filter((p) => p.filterGroup === activeFilter);

  return (
    <section
      id="catalogue"
      className="bg-white py-16 sm:py-20 lg:py-24 border-b border-[#E2EAE3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Illustrative Notice */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="text-[12px] sm:text-[13px] font-semibold tracking-[0.12em] uppercase text-[#176B45] mb-2">
              Featured Catalogue
            </p>
            <h2 className="text-[30px] sm:text-[34px] lg:text-[38px] font-bold tracking-[-0.02em] text-[#183329] leading-[1.15]">
              Everyday Medicines &amp; Healthcare Essentials
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 text-[12px] sm:text-[13px] text-[#64756B] bg-[#F5F9F5] border border-[#E2EAE3] px-3.5 py-2 rounded-[8px] self-start lg:self-auto">
            <Info className="w-4 h-4 text-[#176B45] shrink-0" aria-hidden="true" />
            <span>Sample product catalogue — availability and pricing are illustrative.</span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-[#E2EAE3]"
          role="tablist"
          aria-label="Filter sample products by category"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab)}
                className={`px-3.5 py-2 rounded-[8px] text-[13px] sm:text-[14px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#176B45] text-white'
                    : 'bg-[#F5F9F5] text-[#183329] hover:bg-[#EAF5ED] border border-[#E2EAE3]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* 12-Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="group bg-white rounded-[10px] border border-[#E2EAE3] hover:border-[#176B45]/40 transition-colors duration-200 flex flex-col overflow-hidden"
            >
              <div className="aspect-[4/3] bg-[#F5F9F5] overflow-hidden border-b border-[#E2EAE3]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                  loading="lazy"
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#176B45]">
                    {product.category}
                  </span>
                  <h3 className="mt-1 text-[18px] font-semibold text-[#183329] leading-snug">
                    {product.name}
                  </h3>
                  <p className="mt-1.5 text-[13px] sm:text-[14px] text-[#64756B] leading-relaxed">
                    {product.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E2EAE3] flex items-center justify-between gap-3">
                  <span className="font-['Manrope'] text-[17px] font-bold text-[#183329]">
                    {product.price}
                  </span>
                  <button
                    type="button"
                    onClick={() => onEnquireProduct(product)}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#176B45] hover:text-[#125637] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#176B45] rounded"
                  >
                    <span>Enquire</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
