import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { CategoryId, Product } from '../types';
import { AtelierVisual } from './AtelierVisual';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onSelectCategory: (category: CategoryId) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
  onSelectCategory,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter((p) => {
      const text = `${p.name} ${p.categoryLabel} ${p.material} ${p.shortDescription} ${p.colors
        .map((c) => c.name)
        .join(' ')} ${p.sku}`.toLowerCase();
      return text.includes(q);
    });
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-12 sm:pt-20 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search Manty Queen"
    >
      <div
        className="fixed inset-0 bg-[#0E0D0D]/60 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-2xl bg-[#FAF7F2] border border-[#E5DDD4] shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#E5DDD4]">
          <Search className="w-5 h-5 text-[#9E5B63] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search dresses, silk abayas, Pakistani bridal, 22k gold, blush, skincare..."
            className="flex-1 bg-transparent text-sm sm:text-base text-[#0E0D0D] placeholder:text-[#8E817F] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-9 h-9 flex items-center justify-center text-[#0E0D0D] hover:bg-[#F3ECE4] rounded-sm"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 py-3 bg-[#F3ECE4]/60 border-b border-[#E5DDD4] flex items-center gap-2 overflow-x-auto">
          <span className="text-[11px] uppercase tracking-wider text-[#6A5F5E] shrink-0 mr-1">
            Houses:
          </span>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                onSelectCategory(cat.id);
                onClose();
              }}
              className="px-3 py-1 bg-[#FAF7F2] border border-[#DFD5CC] hover:border-[#0E0D0D] text-xs font-medium text-[#0E0D0D] whitespace-nowrap shrink-0 transition-colors"
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="max-h-[400px] overflow-y-auto divide-y divide-[#EAE2DA]">
          {results.length === 0 ? (
            <div className="py-12 px-6 text-center">
              <p className="font-display text-2xl text-[#0E0D0D] mb-1">No matching pieces</p>
              <p className="text-xs text-[#6A5F5E]">
                Try searching for "Silk", "Abaya", "Bridal", "Pearl", or "Serum".
              </p>
            </div>
          ) : (
            results.map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => {
                  onSelectProduct(product);
                  onClose();
                }}
                className="w-full px-5 py-3.5 flex items-center gap-4 text-left hover:bg-[#F3ECE4]/70 transition-colors group"
              >
                <div className="w-14 shrink-0 border border-[#E5DDD4]">
                  <AtelierVisual
                    image={product.image}
                    imageFocus={product.imageFocus}
                    alt={product.name}
                    aspectClass="aspect-[3/4]"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] uppercase tracking-wider text-[#9E5B63]">
                    {product.categoryLabel}
                  </p>
                  <p className="font-display text-lg font-semibold text-[#0E0D0D] truncate group-hover:text-[#9E5B63]">
                    {product.name}
                  </p>
                  <p className="text-xs text-[#6A5F5E] truncate">{product.material}</p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-sm font-semibold text-[#0E0D0D] tabular-nums">
                    ${product.price.toLocaleString()}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#6A5F5E] group-hover:text-[#0E0D0D]" />
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
