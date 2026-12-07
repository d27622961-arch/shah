import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
} from 'lucide-react';
import { PRODUCTS, WHATSAPP_CONCIERGE_NUMBER } from '../data/products';
import { Product } from '../types';
import { AtelierVisual } from './AtelierVisual';
import { ProductCard } from './ProductCard';

interface ProductDetailViewProps {
  product: Product;
  wishlistIds: string[];
  onBack: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, color: string, size: string, quantity: number) => void;
  onOrderNow: (product: Product, color: string, size: string) => void;
  onSelectProduct: (product: Product) => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  wishlistIds,
  onBack,
  onToggleWishlist,
  onAddToCart,
  onOrderNow,
  onSelectProduct,
}) => {
  const [selectedColor, setSelectedColor] = useState(product.colors[0].name);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [careOpen, setCareOpen] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const isWishlisted = wishlistIds.includes(product.id);

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  const handleAdd = () => {
    onAddToCart(product, selectedColor, selectedSize, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  const whatsappDirectText = encodeURIComponent(
    `Hello Manty Queen Atelier! I would like to order:\n` +
      `• Product: ${product.name} (${product.sku})\n` +
      `• Color: ${selectedColor}\n` +
      `• ${product.sizeLabel}: ${selectedSize}\n` +
      `• Quantity: ${quantity}\n` +
      `• Total: $${(product.price * quantity).toLocaleString()}\n\n` +
      `Please confirm availability and delivery.`
  );
  const whatsappHref = `https://wa.me/${WHATSAPP_CONCIERGE_NUMBER}?text=${whatsappDirectText}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-14 pb-28 lg:pb-16">
      {/* Breadcrumb */}
      <div className="flex items-center justify-between gap-4 mb-8 pb-4 border-b border-[#E5DDD4]">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#0E0D0D] hover:text-[#9E5B63] transition-colors whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Boutique</span>
        </button>

        <div className="hidden sm:flex items-center gap-2 text-xs text-[#6A5F5E]">
          <span>Manty Queen</span>
          <span aria-hidden="true">/</span>
          <span>{product.categoryLabel}</span>
          <span aria-hidden="true">/</span>
          <span className="text-[#0E0D0D] font-medium truncate max-w-[240px]">{product.name}</span>
        </div>
      </div>

      {/* Contiguous Purchase Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Sticky Gallery */}
        <div className="lg:col-span-6 lg:sticky lg:top-24">
          <div className="border border-[#E5DDD4] bg-[#F3ECE4]">
            <AtelierVisual
              image={product.image}
              imageFocus={product.imageFocus}
              alt={product.name}
              aspectClass="aspect-[3/4]"
            />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 text-xs text-[#6A5F5E]">
            <div className="bg-[#F3ECE4]/70 border border-[#E5DDD4] p-3.5">
              <span className="block text-[11px] uppercase tracking-wider text-[#9E5B63] mb-0.5">
                Fabrication &amp; Notes
              </span>
              <span className="text-[#0E0D0D] font-medium">{product.material}</span>
            </div>
            <div className="bg-[#F3ECE4]/70 border border-[#E5DDD4] p-3.5">
              <span className="block text-[11px] uppercase tracking-wider text-[#9E5B63] mb-0.5">
                Atelier Reference
              </span>
              <span className="text-[#0E0D0D] font-medium tabular-nums">{product.sku}</span>
            </div>
          </div>
        </div>

        {/* Right Purchase Module */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="flex items-center gap-2.5 text-xs tracking-[0.14em] uppercase text-[#6A5F5E] mb-3">
            <span className="text-[#9E5B63] font-medium">{product.categoryLabel}</span>
            {product.tag && (
              <>
                <span aria-hidden="true">·</span>
                <span>{product.tag}</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 text-[#0E0D0D] tabular-nums">
              <Star className="w-3.5 h-3.5 fill-[#0E0D0D] text-[#0E0D0D]" />
              {product.rating.toFixed(1)} ({product.reviewCount})
            </span>
          </div>

          <h1
            className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#0E0D0D] leading-tight mb-4"
            style={{ textWrap: 'balance' }}
          >
            {product.name}
          </h1>

          <div className="flex items-baseline gap-4 mb-6 pb-6 border-b border-[#E5DDD4]">
            <span className="text-2xl font-semibold text-[#0E0D0D] tabular-nums">
              ${product.price.toLocaleString()}
            </span>
            <span className="text-xs text-[#6A5F5E]">
              Complimentary gift box on orders above $250
            </span>
          </div>

          <p className="text-sm sm:text-[15px] text-[#3B3332] leading-relaxed mb-7">
            {product.fullDescription}
          </p>

          {/* Color Selector */}
          <div className="mb-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0E0D0D]">
                Select Color
              </span>
              <span className="text-xs text-[#6A5F5E]">{selectedColor}</span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {product.colors.map((c) => {
                const active = selectedColor === c.name;
                return (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    className={`h-10 px-3.5 border text-xs font-medium flex items-center gap-2 transition-colors rounded-sm ${
                      active
                        ? 'bg-[#0E0D0D] text-[#FAF7F2] border-[#0E0D0D]'
                        : 'bg-[#FAF7F2] text-[#0E0D0D] border-[#D8CDC3] hover:border-[#0E0D0D]'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-white/40"
                      style={{ backgroundColor: c.hex }}
                    />
                    <span>{c.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selector */}
          <div className="mb-7">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0E0D0D]">
                {product.sizeLabel}
              </span>
              <span className="text-xs text-[#6A5F5E]">{selectedSize}</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-h-[40px] px-4 py-2 text-xs font-medium transition-colors rounded-sm whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#9E5B63] ${
                      active
                        ? 'bg-[#0E0D0D] text-[#FAF7F2] border border-[#0E0D0D]'
                        : 'bg-[#FAF7F2] text-[#0E0D0D] border border-[#D8CDC3] hover:border-[#0E0D0D]'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Primary Actions */}
          <div className="space-y-3 mb-8">
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-[#D8CDC3] bg-[#FAF7F2] h-12 shrink-0">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-11 h-full flex items-center justify-center text-[#0E0D0D] hover:bg-[#F3ECE4] transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center text-sm font-medium tabular-nums text-[#0E0D0D]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="w-11 h-full flex items-center justify-center text-[#0E0D0D] hover:bg-[#F3ECE4] transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 h-12 px-6 bg-[#0E0D0D] text-[#FAF7F2] hover:bg-[#2A2424] transition-colors text-xs font-semibold tracking-[0.14em] uppercase flex items-center justify-center gap-2 rounded-sm focus-visible:outline-2 focus-visible:outline-[#9E5B63]"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4 text-[#E8B4B8]" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 text-[#E8B4B8]" />
                    <span>
                      Add to Bag — ${(product.price * quantity).toLocaleString()}
                    </span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                className={`w-12 h-12 flex items-center justify-center border transition-colors rounded-sm shrink-0 focus-visible:outline-2 focus-visible:outline-[#9E5B63] ${
                  isWishlisted
                    ? 'bg-[#E8B4B8] border-[#E8B4B8] text-[#0E0D0D]'
                    : 'bg-[#FAF7F2] border-[#D8CDC3] text-[#0E0D0D] hover:border-[#0E0D0D]'
                }`}
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onOrderNow(product, selectedColor, selectedSize)}
                className="h-12 px-6 bg-[#E8B4B8] text-[#0E0D0D] hover:bg-[#9E5B63] hover:text-[#FAF7F2] transition-colors text-xs font-semibold tracking-[0.12em] uppercase flex items-center justify-center rounded-sm"
              >
                Order Now (Checkout)
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 px-6 bg-[#F7E8EA] border border-[#E8B4B8] text-[#0E0D0D] hover:bg-[#E8B4B8] transition-colors text-xs font-semibold tracking-[0.12em] uppercase flex items-center justify-center gap-2 rounded-sm focus-visible:outline-2 focus-visible:outline-[#9E5B63]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Order via WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Craftsmanship Details */}
          <div className="border-t border-[#E5DDD4] pt-6 space-y-5">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0E0D0D] mb-3">
                Atelier Details
              </h2>
              <ul className="space-y-2 text-sm text-[#3B3332]">
                {product.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#9E5B63] mt-2 shrink-0" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-b border-[#E5DDD4]">
              <button
                type="button"
                onClick={() => setCareOpen((prev) => !prev)}
                aria-expanded={careOpen}
                className="w-full py-4 flex items-center justify-between text-left text-xs font-semibold uppercase tracking-[0.14em] text-[#0E0D0D]"
              >
                <span>Care &amp; Ingredients</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    careOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {careOpen && (
                <p className="pb-4 text-sm text-[#6A5F5E] leading-relaxed">
                  {product.careOrIngredients}
                </p>
              )}
            </div>

            <div className="flex items-center gap-3 text-xs text-[#6A5F5E]">
              <ShieldCheck className="w-4 h-4 text-[#9E5B63] shrink-0" />
              <span>
                Authenticated Manty Queen signature dispatch · Cash on Delivery &amp; WhatsApp
                concierge available
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Pieces */}
      {relatedProducts.length > 0 && (
        <div className="mt-20 pt-12 border-t border-[#E5DDD4]">
          <h2 className="font-display text-3xl font-semibold text-[#0E0D0D] mb-8">
            You May Also Adore
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {relatedProducts.map((rel) => (
              <ProductCard
                key={rel.id}
                product={rel}
                isWishlisted={wishlistIds.includes(rel.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={(prod, c, s) => onAddToCart(prod, c, s, 1)}
                onOrderNow={onOrderNow}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        </div>
      )}

      {/* Mobile Sticky Bottom Buy Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#FAF7F2]/95 backdrop-blur-md border-t border-[#E5DDD4] px-4 py-2.5 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-[#0E0D0D] truncate">{product.name}</p>
          <p className="text-xs text-[#6A5F5E] tabular-nums">
            ${(product.price * quantity).toLocaleString()} · {selectedColor} · {selectedSize}
          </p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="h-10 px-5 bg-[#0E0D0D] text-[#FAF7F2] text-xs font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 rounded-sm"
        >
          {addedFeedback ? 'Added' : 'Add to Bag'}
        </button>
      </div>
    </div>
  );
};
