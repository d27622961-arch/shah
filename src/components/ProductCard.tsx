import React, { useState } from 'react';
import { Eye, Heart, MessageCircle, ShoppingBag, Star } from 'lucide-react';
import { WHATSAPP_CONCIERGE_NUMBER } from '../data/products';
import { Product } from '../types';
import { AtelierVisual } from './AtelierVisual';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, color: string, size: string) => void;
  onOrderNow: (product: Product, color: string, size: string) => void;
  onSelectProduct: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onOrderNow,
  onSelectProduct,
}) => {
  const [selectedColor, setSelectedColor] = useState(product.colors[0].name);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);

  const formatPKR = (amount: number) => `Rs. ${amount.toLocaleString()}`;

  const whatsappQuickHref = `https://wa.me/${WHATSAPP_CONCIERGE_NUMBER}?text=${encodeURIComponent(
    `Hello Manty Queen, I want to order ${product.name} for ${formatPKR(
      product.price
    )} (${selectedColor}, ${selectedSize}). Please confirm availability.`
  )}`;

  return (
    <article className="gsap-product-card group flex flex-col bg-[#141213] border border-[#2E2528] hover:border-[#C85F83] transition-all duration-300 shadow-lg rounded-xs overflow-hidden">
      {/* Image & Discount Badge Frame */}
      <div className="relative overflow-hidden bg-[#1E1A1B]">
        <button
          type="button"
          onClick={() => onSelectProduct(product)}
          className="block w-full text-left focus-visible:outline-2 focus-visible:outline-[#C85F83]"
          aria-label={`View details for ${product.name}`}
        >
          <AtelierVisual
            image={product.image}
            imageFocus={product.imageFocus}
            alt={product.name}
            aspectClass="aspect-[3/4]"
          />
        </button>

        {/* Discount Badge */}
        {product.discountBadge && (
          <span className="absolute top-3 left-3 bg-[#C85F83] text-[#FAF7F2] text-[11px] font-semibold tracking-wider uppercase px-2 py-1 shadow-sm">
            {product.discountBadge}
          </span>
        )}

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={
            isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`
          }
          className={`absolute top-3 right-3 w-9 h-9 flex items-center justify-center rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#C85F83] ${
            isWishlisted
              ? 'bg-[#C85F83] text-[#FAF7F2]'
              : 'bg-[#0A0909]/80 text-[#FAF7F2] hover:bg-[#C85F83] hover:text-[#FAF7F2]'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Quick View Button on Hover */}
        <div className="absolute inset-x-0 bottom-3 px-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            className="w-full h-9 bg-[#0A0909]/90 backdrop-blur-xs text-[#FAF7F2] hover:bg-[#C85F83] transition-colors text-[11px] font-medium tracking-wider uppercase flex items-center justify-center gap-1.5 rounded-xs shadow-sm"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      {/* Card Content & Writing Hierarchy */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center justify-between gap-2 text-[11px] tracking-[0.1em] uppercase text-[#C2B6B9] mb-1">
          <span className="truncate">{product.categoryLabel}</span>
          {product.tag && (
            <span className="text-[#C85F83] font-semibold shrink-0">{product.tag}</span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onSelectProduct(product)}
          className="text-left group-hover:text-[#C85F83] transition-colors focus-visible:outline-2 focus-visible:outline-[#C85F83] mb-1.5"
        >
          <h3 className="font-display text-lg sm:text-xl font-semibold text-[#FAF7F2] group-hover:text-[#C85F83] leading-snug line-clamp-1">
            {product.name}
          </h3>
        </button>

        {/* Star Rating & Reviews */}
        <div className="flex items-center gap-1.5 text-xs text-[#C2B6B9] mb-2">
          <div className="flex items-center text-[#D4AF37]">
            <Star className="w-3.5 h-3.5 fill-current" />
          </div>
          <span className="font-medium text-[#FAF7F2] tabular-nums">{product.rating}</span>
          <span className="text-[#9E8E92] tabular-nums">({product.reviewCount})</span>
        </div>

        {/* PKR Prices */}
        <div className="flex items-baseline gap-2.5 mb-3">
          <span className="text-base font-semibold text-[#C85F83] tabular-nums">
            {formatPKR(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="text-xs text-[#9E8E92] line-through tabular-nums">
              {formatPKR(product.compareAtPrice)}
            </span>
          )}
        </div>

        {/* Color Swatches */}
        <div className="flex items-center justify-between gap-2 mb-4 pt-2 border-t border-[#2E2528]">
          <span className="text-[11px] uppercase tracking-wider text-[#C2B6B9]">
            Color: <strong className="font-medium text-[#FAF7F2]">{selectedColor}</strong>
          </span>
          <div className="flex items-center gap-1.5">
            {product.colors.map((c) => {
              const active = selectedColor === c.name;
              return (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setSelectedColor(c.name)}
                  title={c.name}
                  aria-label={`Select color ${c.name}`}
                  className={`w-4.5 h-4.5 rounded-full border transition-transform ${
                    active
                      ? 'ring-2 ring-[#C85F83] ring-offset-1 ring-offset-[#141213] scale-110'
                      : 'border-[#3A3033] hover:scale-105'
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              );
            })}
          </div>
        </div>

        {/* Add to Cart & WhatsApp Order Buttons */}
        <div className="mt-auto grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onAddToCart(product, selectedColor, selectedSize)}
            className="h-10 px-3 bg-[#26191D] border border-[#C85F83]/40 text-[#FAF7F2] hover:bg-[#C85F83] transition-colors text-[11px] font-semibold tracking-wider uppercase flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xs focus-visible:outline-2 focus-visible:outline-[#C85F83]"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#E8B4B8]" />
            <span>Add to Cart</span>
          </button>

          <a
            href={whatsappQuickHref}
            target="_blank"
            rel="noopener noreferrer"
            className="h-10 px-3 bg-[#1A1718] border border-[#2E2528] text-[#FAF7F2] hover:bg-[#C85F83] hover:text-[#FAF7F2] transition-colors text-[11px] font-semibold tracking-wider uppercase flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xs"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  );
};
