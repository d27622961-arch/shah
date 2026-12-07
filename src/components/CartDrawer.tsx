import React from 'react';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { WHATSAPP_CONCIERGE_NUMBER } from '../data/products';
import { CartItem } from '../types';
import { AtelierVisual } from './AtelierVisual';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, color: string, size: string, delta: number) => void;
  onRemoveItem: (productId: string, color: string, size: string) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const freeShippingThreshold = 250;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const progressPct = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  const quickWhatsappMessage = encodeURIComponent(
    `Hello Manty Queen Boutique! I would like to place an order for my shopping bag:\n\n` +
      items
        .map(
          (item, i) =>
            `${i + 1}. ${item.product.name} (${item.selectedColor}, ${item.selectedSize}) × ${
              item.quantity
            } — $${(item.product.price * item.quantity).toLocaleString()}`
        )
        .join('\n') +
      `\n\nEstimated Subtotal: $${subtotal.toLocaleString()}\nPlease confirm delivery details.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div
        className="fixed inset-0 bg-[#0E0D0D]/55 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative w-full max-w-md bg-[#FAF7F2] h-full flex flex-col border-l border-[#E5DDD4] shadow-2xl z-10">
        <div className="px-6 py-5 border-b border-[#E5DDD4] flex items-center justify-between bg-[#FAF7F2]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#0E0D0D]" />
            <h2 className="font-display text-2xl font-semibold text-[#0E0D0D]">Shopping Bag</h2>
            <span className="text-xs text-[#6A5F5E] tabular-nums">
              ({items.reduce((acc, i) => acc + i.quantity, 0)})
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="w-9 h-9 flex items-center justify-center text-[#0E0D0D] hover:bg-[#F3ECE4] rounded-sm"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {items.length > 0 && (
          <div className="px-6 py-3 bg-[#F3ECE4] border-b border-[#E5DDD4]">
            <p className="text-xs text-[#1E1A1A] mb-2">
              {remainingForFreeShipping === 0 ? (
                <span className="font-medium text-[#0E0D0D]">
                  Complimentary atelier gift packaging &amp; shipping unlocked.
                </span>
              ) : (
                <span>
                  Add{' '}
                  <strong className="font-semibold tabular-nums">
                    ${remainingForFreeShipping.toLocaleString()}
                  </strong>{' '}
                  more for complimentary global shipping.
                </span>
              )}
            </p>
            <div className="w-full h-1.5 bg-[#E2D8CE] overflow-hidden">
              <div
                className="h-full bg-[#0E0D0D] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 bg-[#F3ECE4] flex items-center justify-center mb-4">
                <ShoppingBag className="w-6 h-6 text-[#9E5B63]" />
              </div>
              <p className="font-display text-2xl font-semibold text-[#0E0D0D] mb-1.5">
                Your bag is empty
              </p>
              <p className="text-sm text-[#6A5F5E] max-w-xs mb-6">
                Explore silk dresses, hand-beaded abayas, bridal couture, and botanical skincare.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 bg-[#0E0D0D] text-[#FAF7F2] text-xs font-medium tracking-wider uppercase hover:bg-[#9E5B63] transition-colors rounded-sm"
              >
                Continue Exploring
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
                className="flex gap-4 pb-5 border-b border-[#EAE2DA]"
              >
                <div className="w-20 shrink-0 border border-[#E5DDD4]">
                  <AtelierVisual
                    image={item.product.image}
                    imageFocus={item.product.imageFocus}
                    alt={item.product.name}
                    aspectClass="aspect-[3/4]"
                  />
                </div>

                <div className="flex-1 min-w-0 flex flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#6A5F5E]">
                        {item.product.categoryLabel}
                      </p>
                      <h3 className="font-display text-lg font-semibold text-[#0E0D0D] leading-snug">
                        {item.product.name}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onRemoveItem(item.product.id, item.selectedColor, item.selectedSize)
                      }
                      aria-label={`Remove ${item.product.name}`}
                      className="text-[#8E817F] hover:text-[#0E0D0D] p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs text-[#6A5F5E] mt-1">
                    {item.selectedColor} · {item.selectedSize}
                  </p>

                  <div className="mt-auto pt-3 flex items-center justify-between">
                    <div className="flex items-center border border-[#D8CDC3] bg-[#FAF7F2]">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateQty(item.product.id, item.selectedColor, item.selectedSize, -1)
                        }
                        aria-label="Decrease item quantity"
                        className="w-8 h-8 flex items-center justify-center text-[#0E0D0D] hover:bg-[#F3ECE4]"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center text-xs font-medium tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateQty(item.product.id, item.selectedColor, item.selectedSize, 1)
                        }
                        aria-label="Increase item quantity"
                        className="w-8 h-8 flex items-center justify-center text-[#0E0D0D] hover:bg-[#F3ECE4]"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="text-sm font-semibold text-[#0E0D0D] tabular-nums">
                      ${(item.product.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-[#E5DDD4] bg-[#F3ECE4]/70 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#6A5F5E]">Subtotal</span>
              <span className="text-lg font-semibold text-[#0E0D0D] tabular-nums">
                ${subtotal.toLocaleString()}
              </span>
            </div>
            <p className="text-xs text-[#6A5F5E]">
              Taxes and delivery confirmed at checkout or via WhatsApp concierge.
            </p>

            <button
              type="button"
              onClick={onProceedToCheckout}
              className="w-full h-12 bg-[#0E0D0D] text-[#FAF7F2] hover:bg-[#9E5B63] transition-colors text-xs font-semibold tracking-[0.14em] uppercase rounded-sm"
            >
              Proceed to Checkout
            </button>

            <a
              href={`https://wa.me/${WHATSAPP_CONCIERGE_NUMBER}?text=${quickWhatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-11 bg-[#F7E8EA] border border-[#E8B4B8] text-[#0E0D0D] hover:bg-[#E8B4B8] transition-colors text-xs font-semibold tracking-[0.12em] uppercase flex items-center justify-center gap-2 rounded-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Order Bag on WhatsApp</span>
            </a>
          </div>
        )}
      </aside>
    </div>
  );
};
