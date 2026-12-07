import React from 'react';
import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { Product } from '../types';
import { AtelierVisual } from './AtelierVisual';

interface WishlistDrawerProps {
  isOpen: boolean;
  wishlistIds: string[];
  onClose: () => void;
  onRemoveWishlist: (productId: string) => void;
  onMoveToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  wishlistIds,
  onClose,
  onRemoveWishlist,
  onMoveToCart,
  onSelectProduct,
}) => {
  if (!isOpen) return null;

  const savedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Saved Wishlist"
    >
      <div
        className="fixed inset-0 bg-[#0E0D0D]/55 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative w-full max-w-md bg-[#FAF7F2] h-full flex flex-col border-l border-[#E5DDD4] shadow-2xl z-10">
        <div className="px-6 py-5 border-b border-[#E5DDD4] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Heart className="w-5 h-5 text-[#9E5B63] fill-[#E8B4B8]" />
            <h2 className="font-display text-2xl font-semibold text-[#0E0D0D]">Saved Wishlist</h2>
            <span className="text-xs text-[#6A5F5E] tabular-nums">({savedProducts.length})</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="w-9 h-9 flex items-center justify-center text-[#0E0D0D] hover:bg-[#F3ECE4] rounded-sm"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {savedProducts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 bg-[#F7E8EA] flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-[#9E5B63]" />
              </div>
              <p className="font-display text-2xl font-semibold text-[#0E0D0D] mb-1.5">
                No saved treasures yet
              </p>
              <p className="text-sm text-[#6A5F5E] max-w-xs mb-6">
                Tap the heart icon on any piece to curate your personal Manty Queen wardrobe.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 bg-[#0E0D0D] text-[#FAF7F2] text-xs font-medium tracking-wider uppercase hover:bg-[#9E5B63] transition-colors rounded-sm"
              >
                Explore Boutique
              </button>
            </div>
          ) : (
            savedProducts.map((product) => (
              <div key={product.id} className="flex gap-4 pb-5 border-b border-[#EAE2DA]">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectProduct(product);
                  }}
                  className="w-20 shrink-0 border border-[#E5DDD4]"
                >
                  <AtelierVisual
                    image={product.image}
                    imageFocus={product.imageFocus}
                    alt={product.name}
                    aspectClass="aspect-[3/4]"
                  />
                </button>

                <div className="flex-1 min-w-0 flex flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectProduct(product);
                      }}
                      className="text-left"
                    >
                      <p className="text-[11px] uppercase tracking-wider text-[#6A5F5E]">
                        {product.categoryLabel}
                      </p>
                      <h3 className="font-display text-lg font-semibold text-[#0E0D0D] leading-snug hover:text-[#9E5B63]">
                        {product.name}
                      </h3>
                    </button>

                    <button
                      type="button"
                      onClick={() => onRemoveWishlist(product.id)}
                      aria-label={`Remove ${product.name} from wishlist`}
                      className="text-[#8E817F] hover:text-[#0E0D0D] p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-sm font-semibold text-[#0E0D0D] tabular-nums mt-1">
                    ${product.price.toLocaleString()}
                  </p>

                  <div className="mt-auto pt-3">
                    <button
                      type="button"
                      onClick={() => onMoveToCart(product)}
                      className="h-9 px-3.5 bg-[#0E0D0D] text-[#FAF7F2] hover:bg-[#9E5B63] transition-colors text-[11px] font-medium tracking-wider uppercase inline-flex items-center gap-1.5 rounded-sm"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 text-[#E8B4B8]" />
                      <span>Move to Bag</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
};
