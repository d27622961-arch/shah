import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { ChevronLeft, ChevronRight, Heart, ShoppingBag, Sparkles, Zap } from 'lucide-react';
import { Product } from '../types';

gsap.registerPlugin(Draggable);

interface GsapInfiniteShowcaseProps {
  products: Product[];
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, color: string, size: string) => void;
  onOrderNow: (product: Product, color: string, size: string) => void;
  onSelectProduct: (product: Product) => void;
}

export const GsapInfiniteShowcase: React.FC<GsapInfiniteShowcaseProps> = ({
  products,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onOrderNow,
  onSelectProduct,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Duplicate items for infinite feel
  const extendedProducts = [...products, ...products, ...products];
  const middleOffset = products.length;

  useEffect(() => {
    if (!trackRef.current || !containerRef.current) return;

    const track = trackRef.current;
    const cards = track.querySelectorAll('.showcase-card');
    if (!cards.length) return;

    // Update active visual depth on cards
    const updateCardScales = () => {
      const containerRect = containerRef.current?.getBoundingClientRect();
      if (!containerRect) return;
      const centerX = containerRect.left + containerRect.width / 2;

      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const cardCenter = rect.left + rect.width / 2;
        const distance = Math.abs(centerX - cardCenter);
        const maxDist = containerRect.width / 2;
        const progress = Math.min(distance / maxDist, 1);

        const scale = gsap.utils.interpolate(1.05, 0.88, progress);
        const opacity = gsap.utils.interpolate(1, 0.65, progress);
        const yOffset = gsap.utils.interpolate(0, 15, progress);

        gsap.set(card, {
          scale: scale,
          opacity: opacity,
          y: yOffset,
          zIndex: Math.round((1 - progress) * 10),
        });
      });
    };

    const ticker = gsap.ticker.add(updateCardScales);

    // Draggable setup
    const draggableInstance = Draggable.create(track, {
      type: 'x',
      edgeResistance: 0.65,
      bounds: {
        minX: -track.scrollWidth + window.innerWidth * 0.75,
        maxX: 0,
      },
      inertia: true,
      onDrag: updateCardScales,
      onThrowUpdate: updateCardScales,
    });

    return () => {
      gsap.ticker.remove(ticker);
      if (draggableInstance[0]) {
        draggableInstance[0].kill();
      }
    };
  }, [products]);

  const slideToIndex = (index: number) => {
    if (!trackRef.current) return;
    const cards = trackRef.current.querySelectorAll('.showcase-card');
    if (!cards[index]) return;

    const targetX = -(cards[index] as HTMLElement).offsetLeft + 40;
    gsap.to(trackRef.current, {
      x: targetX,
      duration: 0.8,
      ease: 'power3.out',
    });
    setCurrentIndex(index % products.length);
  };

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % extendedProducts.length;
    slideToIndex(nextIdx);
  };

  const handlePrev = () => {
    const prevIdx = (currentIndex - 1 + extendedProducts.length) % extendedProducts.length;
    slideToIndex(prevIdx);
  };

  return (
    <div className="w-full py-10 bg-[#33272A] text-[#FAF7F2] overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#C85F83] text-xs font-semibold tracking-[0.2em] uppercase mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Cinematic GSAP Showcase</span>
          </div>
          <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF7F2]">
            Manty Queen Featured Masterpieces
          </h3>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous masterpiece"
            className="w-11 h-11 border border-[#FAF7F2]/20 rounded-full flex items-center justify-center hover:bg-[#C85F83] hover:border-[#C85F83] transition-colors text-[#FAF7F2]"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next masterpiece"
            className="w-11 h-11 border border-[#FAF7F2]/20 rounded-full flex items-center justify-center hover:bg-[#C85F83] hover:border-[#C85F83] transition-colors text-[#FAF7F2]"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Draggable Track Container */}
      <div ref={containerRef} className="w-full overflow-hidden px-4 sm:px-8 cursor-grab active:cursor-grabbing">
        <div ref={trackRef} className="flex gap-6 py-6 pl-2 pr-12 select-none touch-pan-y">
          {extendedProducts.map((product, idx) => {
            const isWishlisted = wishlistIds.includes(product.id);
            const defaultColor = product.colors?.[0]?.name || 'Standard';
            const defaultSize = product.sizes?.[0] || 'Standard';

            return (
              <div
                key={`${product.id}-${idx}`}
                className="showcase-card shrink-0 w-72 sm:w-80 bg-[#FAF7F2] text-[#33272A] rounded-sm border border-[#E5DDD4] shadow-xl overflow-hidden flex flex-col transition-transform duration-300 group"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-[#F3ECE4]">
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {product.discountBadge && (
                    <span className="absolute top-3 left-3 bg-[#C85F83] text-white text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-sm shadow">
                      {product.discountBadge}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWishlist(product.id);
                    }}
                    aria-label="Toggle Wishlist"
                    className="absolute top-3 right-3 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-[#33272A] hover:text-[#C85F83] shadow transition-colors"
                  >
                    <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#C85F83] text-[#C85F83]' : ''}`} />
                  </button>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <span className="text-[10px] tracking-[0.18em] uppercase text-[#C85F83] font-semibold">
                      {product.categoryLabel}
                    </span>
                    <h4
                      onClick={() => onSelectProduct(product)}
                      className="font-display text-base font-semibold text-[#33272A] hover:text-[#C85F83] transition-colors cursor-pointer line-clamp-1 mt-0.5"
                    >
                      {product.name}
                    </h4>
                    <p className="text-xs text-[#6B5C60] line-clamp-1 mt-1">
                      {product.shortDescription}
                    </p>
                  </div>

                  <div className="space-y-3 pt-2 border-t border-[#E5DDD4]">
                    <div className="flex items-baseline justify-between">
                      <span className="font-display text-base font-semibold text-[#33272A] tabular-nums">
                        Rs. {product.price.toLocaleString()}
                      </span>
                      {product.compareAtPrice && (
                        <span className="text-xs text-[#8E7E82] line-through tabular-nums">
                          Rs. {product.compareAtPrice.toLocaleString()}
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => onAddToCart(product, defaultColor, defaultSize)}
                        className="py-2.5 bg-[#33272A] text-[#FAF7F2] hover:bg-[#C85F83] transition-colors text-[11px] font-semibold tracking-wider uppercase rounded-sm flex items-center justify-center gap-1.5"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add Bag</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onOrderNow(product, defaultColor, defaultSize)}
                        className="py-2.5 bg-[#C85F83] text-white hover:bg-[#33272A] transition-colors text-[11px] font-semibold tracking-wider uppercase rounded-sm flex items-center justify-center gap-1.5"
                      >
                        <Zap className="w-3.5 h-3.5" />
                        <span>Quick Order</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
