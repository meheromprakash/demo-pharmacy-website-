import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/pharmacyData';

export default function SearchModal({ isOpen, onClose, onSelectCategory, onEnquireTerm }) {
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
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const filteredCategories = trimmed
    ? CATEGORIES.filter(
        (cat) =>
          cat.title.toLowerCase().includes(trimmed) ||
          cat.description.toLowerCase().includes(trimmed) ||
          cat.searchableTerms.some((term) => term.toLowerCase().includes(trimmed))
      )
    : CATEGORIES;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-[#172B3A]/45"
      role="dialog"
      aria-modal="true"
      aria-label="Search medicines and healthcare products"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-xl border border-[#E5EBF0] shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-[#E5EBF0]">
          <Search className="w-5 h-5 text-[#687787] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search categories, medicines, vitamins, or devices..."
            className="w-full text-sm sm:text-base text-[#172B3A] placeholder:text-[#687787] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-md text-[#687787] hover:text-[#172B3A] hover:bg-[#F4F7FA] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-4 sm:p-5 space-y-4">
          {filteredCategories.length > 0 ? (
            <div className="space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#687787]">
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
                    className="flex items-center justify-between gap-3 p-3 rounded-lg border border-[#E5EBF0] hover:border-[#123B63]/40 hover:bg-[#F4F7FA] text-left transition-colors cursor-pointer"
                  >
                    <div>
                      <div className="text-sm font-semibold text-[#172B3A]">{cat.title}</div>
                      <div className="text-xs text-[#687787] line-clamp-1">{cat.description}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#123B63] shrink-0" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-6 space-y-3">
              <p className="text-sm text-[#687787]">
                No matching category found for &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  onEnquireTerm(query.trim());
                  onClose();
                }}
                className="inline-flex items-center gap-2 bg-[#21966B] hover:bg-[#1A7A57] text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors cursor-pointer"
              >
                <span>Enquire About &ldquo;{query.trim()}&rdquo;</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}

          {trimmed && filteredCategories.length > 0 && (
            <div className="pt-3 border-t border-[#E5EBF0] flex items-center justify-between gap-3">
              <span className="text-xs text-[#687787]">
                Looking for a specific medicine or product?
              </span>
              <button
                type="button"
                onClick={() => {
                  onEnquireTerm(query.trim());
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#21966B] hover:text-[#1A7A57] cursor-pointer"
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
