import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { CATEGORIES, SAMPLE_PRODUCTS } from '../data/pharmacyData';

export default function SearchModal({
  onClose,
  onSelectCategory,
  onEnquireProduct,
  onEnquireTerm,
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 50);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const trimmed = query.trim().toLowerCase();

  const matchingProducts = trimmed
    ? SAMPLE_PRODUCTS.filter(
        (prod) =>
          prod.name.toLowerCase().includes(trimmed) ||
          prod.category.toLowerCase().includes(trimmed) ||
          prod.description.toLowerCase().includes(trimmed)
      )
    : [];

  const filteredCategories = trimmed
    ? CATEGORIES.filter(
        (cat) =>
          cat.title.toLowerCase().includes(trimmed) ||
          cat.description.toLowerCase().includes(trimmed) ||
          cat.searchableTerms.some((term) => term.toLowerCase().includes(trimmed))
      )
    : CATEGORIES;

  const hasResults = matchingProducts.length > 0 || filteredCategories.length > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-[#183329]/45"
      role="dialog"
      aria-modal="true"
      aria-label="Search medicines and healthcare products"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-[10px] border border-[#E2EAE3] shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-[#E2EAE3]">
          <Search className="w-5 h-5 text-[#64756B] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products (e.g. Paracetamol, Thermometer) or categories..."
            className="w-full text-[15px] text-[#183329] placeholder:text-[#64756B] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-lg text-[#64756B] hover:text-[#183329] hover:bg-[#F5F9F5] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-4 sm:p-5 space-y-5">
          {matchingProducts.length > 0 && (
            <div className="space-y-2.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#64756B]">
                Sample Products
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {matchingProducts.map((prod) => (
                  <button
                    key={prod.id}
                    type="button"
                    onClick={() => {
                      onEnquireProduct(prod);
                      onClose();
                    }}
                    className="flex items-center justify-between gap-3 p-3 rounded-lg border border-[#E2EAE3] hover:border-[#176B45]/45 hover:bg-[#F5F9F5] text-left transition-colors cursor-pointer"
                  >
                    <div>
                      <div className="text-sm font-semibold text-[#183329]">{prod.name}</div>
                      <div className="text-xs text-[#64756B]">
                        {prod.category} &bull; {prod.price}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#176B45] shrink-0" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {filteredCategories.length > 0 && (
            <div className="space-y-2.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#64756B]">
                {trimmed ? 'Matching Categories' : 'Healthcare Categories'}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {filteredCategories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      onSelectCategory(cat.title);
                      onClose();
                    }}
                    className="flex items-center justify-between gap-3 p-3 rounded-lg border border-[#E2EAE3] hover:border-[#176B45]/45 hover:bg-[#F5F9F5] text-left transition-colors cursor-pointer"
                  >
                    <div>
                      <div className="text-sm font-semibold text-[#183329]">{cat.title}</div>
                      <div className="text-xs text-[#64756B] line-clamp-1">{cat.description}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#176B45] shrink-0" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {!hasResults && (
            <div className="text-center py-6 space-y-3">
              <p className="text-sm text-[#64756B]">
                No matching product or category found for &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  onEnquireTerm(query.trim());
                  onClose();
                }}
                className="inline-flex items-center gap-2 bg-[#176B45] hover:bg-[#125637] text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors cursor-pointer"
              >
                <span>Enquire About &ldquo;{query.trim()}&rdquo;</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}

          {trimmed && hasResults && (
            <div className="pt-3 border-t border-[#E2EAE3] flex items-center justify-between gap-3">
              <span className="text-xs text-[#64756B]">
                Looking for a specific medicine or product?
              </span>
              <button
                type="button"
                onClick={() => {
                  onEnquireTerm(query.trim());
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#176B45] hover:text-[#25865A] cursor-pointer"
              >
                <span>Submit Availability Enquiry</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
