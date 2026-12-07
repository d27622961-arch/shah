import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Search, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { CategoryId, Product } from '../types';
import { AtelierVisual } from './AtelierVisual';
import { ProductCard } from './ProductCard';
import { GsapInfiniteShowcase } from './GsapInfiniteShowcase';

gsap.registerPlugin(ScrollTrigger);

interface CatalogSectionProps {
  activeCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, color: string, size: string) => void;
  onOrderNow: (product: Product, color: string, size: string) => void;
  onSelectProduct: (product: Product) => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc';
type PriceBand = 'all' | 'under-5000' | '5000-15000' | '15000-50000' | 'over-50000';

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  activeCategory,
  onSelectCategory,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onOrderNow,
  onSelectProduct,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [priceBand, setPriceBand] = useState<PriceBand>('all');
  const sectionRef = useRef<HTMLElement | null>(null);

  const isFilteredView =
    activeCategory !== 'all' ||
    searchQuery.trim().length > 0 ||
    priceBand !== 'all' ||
    sortBy !== 'featured';

  const trendingProducts = useMemo(() => PRODUCTS.filter((p) => p.isTrending || p.isBestSeller), []);
  const newArrivals = useMemo(() => PRODUCTS.filter((p) => p.isNewArrival), []);
  const bestSellers = useMemo(() => PRODUCTS.filter((p) => p.isBestSeller), []);
  const fashionProducts = useMemo(
    () => PRODUCTS.filter((p) => ['dresses', 'sarees', 'wedding', 'abayas'].includes(p.category)),
    []
  );
  const jewelleryProducts = useMemo(
    () => PRODUCTS.filter((p) => ['jewellery', 'bangles'].includes(p.category)),
    []
  );
  const beautyProducts = useMemo(
    () => PRODUCTS.filter((p) => ['beauty', 'makeup'].includes(p.category)),
    []
  );
  const skincareProducts = useMemo(() => PRODUCTS.filter((p) => p.category === 'skincare'), []);
  const accessoriesProducts = useMemo(
    () => PRODUCTS.filter((p) => ['accessories', 'handbags', 'shoes', 'hair-accessories'].includes(p.category)),
    []
  );
  const homeLivingProducts = useMemo(() => PRODUCTS.filter((p) => p.category === 'home-living'), []);
  const specialOffers = useMemo(() => PRODUCTS.filter((p) => p.isSpecialOffer || p.discountBadge), []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) {
        // If sale category is selected, filter by discounted items
        if (activeCategory === 'sale' && !item.discountBadge) return false;
        else if (activeCategory !== 'sale' && item.category !== activeCategory) return false;
      }
      if (priceBand === 'under-5000' && item.price >= 5000) return false;
      if (priceBand === '5000-15000' && (item.price < 5000 || item.price > 15000)) return false;
      if (priceBand === '15000-50000' && (item.price < 15000 || item.price > 50000)) return false;
      if (priceBand === 'over-50000' && item.price <= 50000) return false;
      if (q) {
        const haystack = `${item.name} ${item.categoryLabel} ${item.material} ${item.shortDescription} ${item.colors
          .map((c) => c.name)
          .join(' ')} ${item.sku}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [activeCategory, searchQuery, priceBand, sortBy]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.gsap-house-block').forEach((block) => {
        const cards = block.querySelectorAll('.gsap-product-card');
        if (!cards.length) return;
        gsap.fromTo(
          cards,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: block,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [activeCategory, isFilteredView]);

  const resetFilters = () => {
    onSelectCategory('all' as any);
    setSearchQuery('');
    setPriceBand('all');
    setSortBy('featured');
  };

  return (
    <section
      id="collections-catalog"
      ref={sectionRef}
      className="py-14 lg:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-20"
    >
      {/* 4. SHOP BY CATEGORY (Horizontally Scrollable with ALL requested categories) */}
      <div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#C85F83] font-semibold mb-1">
              Explore Collections
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#33272A]">
              Shop by Category
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onSelectCategory('all' as any)}
            className="text-xs font-semibold tracking-wider uppercase text-[#C85F83] hover:text-[#33272A] transition-colors inline-flex items-center gap-1"
          >
            <span>View All Categories</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Horizontally Scrollable Category Cards */}
        <div className="flex items-center gap-4 overflow-x-auto pb-4 pt-1 scrollbar-thin">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`group flex flex-col items-center shrink-0 w-36 sm:w-44 text-left border transition-all duration-300 bg-[#FAF7F2] p-2.5 rounded-sm ${
                  active
                    ? 'border-[#C85F83] ring-1 ring-[#C85F83]'
                    : 'border-[#E5DDD4] hover:border-[#C85F83]'
                }`}
              >
                <div className="w-full aspect-[3/4] overflow-hidden bg-[#F3ECE4] mb-2.5">
                  <AtelierVisual
                    image={cat.previewImage}
                    imageFocus={cat.imageFocus}
                    alt={cat.name}
                    aspectClass="aspect-[3/4]"
                  />
                </div>
                <div className="w-full flex items-center justify-between gap-1 px-1">
                  <span className="font-display text-sm font-semibold text-[#33272A] group-hover:text-[#C85F83] truncate">
                    {cat.name}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C85F83] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filter Tabs & Search Toolbar */}
      <div>
        <div
          role="tablist"
          aria-label="Filter by collection"
          className="flex items-center gap-2 overflow-x-auto pb-3 border-b border-[#E5DDD4]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === ('all' as any)}
            onClick={() => onSelectCategory('all' as any)}
            className={`px-4 py-2 text-xs font-medium tracking-wider uppercase whitespace-nowrap shrink-0 transition-colors rounded-sm ${
              activeCategory === ('all' as any)
                ? 'bg-[#33272A] text-[#FAF7F2]'
                : 'bg-[#F3ECE4] text-[#33272A] hover:bg-[#C85F83]/30'
            }`}
          >
            All Products
          </button>
          {CATEGORIES.slice(0, 10).map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`px-4 py-2 text-xs font-medium tracking-wider uppercase whitespace-nowrap shrink-0 transition-colors rounded-sm ${
                activeCategory === cat.id
                  ? 'bg-[#33272A] text-[#FAF7F2]'
                  : 'bg-[#F3ECE4] text-[#33272A] hover:bg-[#C85F83]/30'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 bg-[#F3ECE4]/70 border border-[#E5DDD4] p-3 sm:p-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#6B5C60] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dress, bangles, jewellery, lipstick, handbag, skincare, shoes..."
              aria-label="Search boutique products"
              className="w-full h-10 pl-10 pr-9 bg-[#FAF7F2] border border-[#DFD5CC] text-sm text-[#33272A] placeholder:text-[#8E7E82] focus:outline-none focus:border-[#C85F83]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B5C60] hover:text-[#33272A] p-1"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
            <div className="flex items-center gap-2 text-xs text-[#6B5C60] shrink-0">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#C85F83]" />
              <label htmlFor="price-band-select" className="sr-only">
                Price filter
              </label>
              <select
                id="price-band-select"
                value={priceBand}
                onChange={(e) => setPriceBand(e.target.value as PriceBand)}
                className="h-10 px-3 bg-[#FAF7F2] border border-[#DFD5CC] text-xs font-medium text-[#33272A] focus:outline-none focus:border-[#C85F83]"
              >
                <option value="all">All Prices (PKR)</option>
                <option value="under-5000">Under Rs. 5,000</option>
                <option value="5000-15000">Rs. 5,000 – 15,000</option>
                <option value="15000-50000">Rs. 15,000 – 50,000</option>
                <option value="over-50000">Rs. 50,000+</option>
              </select>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <label htmlFor="sort-order-select" className="sr-only">
                Sort products
              </label>
              <select
                id="sort-order-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-10 px-3 bg-[#FAF7F2] border border-[#DFD5CC] text-xs font-medium text-[#33272A] focus:outline-none focus:border-[#C85F83]"
              >
                <option value="featured">Sort: Curated Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            {isFilteredView && (
              <button
                type="button"
                onClick={resetFilters}
                className="h-10 px-3.5 text-xs font-medium text-[#C85F83] hover:text-[#33272A] underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Filtered View OR Distinct Product Sections */}
      {isFilteredView ? (
        <div className="gsap-house-block">
          <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#E5DDD4]">
            <h3 className="font-display text-3xl font-semibold text-[#33272A]">
              {activeCategory === ('all' as any)
                ? 'Filtered Boutique Products'
                : activeCategory === 'sale'
                  ? 'Special Sale Collection'
                  : CATEGORIES.find((c) => c.id === activeCategory)?.name}
            </h3>
            <span className="text-xs text-[#6B5C60] tabular-nums">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
            </span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="py-16 px-6 text-center bg-[#F3ECE4]/60 border border-[#E5DDD4]">
              <p className="font-display text-2xl text-[#33272A] mb-2">
                No products match your current search or filters.
              </p>
              <p className="text-sm text-[#6B5C60] mb-6">
                Try clearing your search keyword or viewing all Manty Queen items.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-6 py-2.5 bg-[#33272A] text-[#FAF7F2] text-xs font-medium tracking-wider uppercase hover:bg-[#C85F83] transition-colors rounded-sm"
              >
                View All Products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlistIds.includes(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  onAddToCart={onAddToCart}
                  onOrderNow={onOrderNow}
                  onSelectProduct={onSelectProduct}
                />
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-20">
          {/* GSAP Draggable & Snapping Infinite Card Showcase */}
          <GsapInfiniteShowcase
            products={PRODUCTS.slice(0, 10)}
            wishlistIds={wishlistIds}
            onToggleWishlist={onToggleWishlist}
            onAddToCart={onAddToCart}
            onOrderNow={onOrderNow}
            onSelectProduct={onSelectProduct}
          />

          {/* 5 & 8. TRENDING PRODUCTS */}
          <div className="gsap-house-block">
            <div className="flex items-end justify-between pb-4 mb-6 border-b border-[#E5DDD4]">
              <div>
                <p className="text-xs text-[#C85F83] tracking-[0.18em] uppercase font-semibold mb-1">
                  ✨ Hot Picks
                </p>
                <h3 className="font-display text-3xl sm:text-[34px] font-semibold text-[#33272A]">
                  Trending Products
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectCategory('all' as any)}
                className="text-xs font-semibold tracking-wider text-[#C85F83] hover:text-[#33272A] transition-colors flex items-center gap-1"
              >
                <span>View All Products</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {trendingProducts.slice(0, 4).map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlistIds.includes(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  onAddToCart={onAddToCart}
                  onOrderNow={onOrderNow}
                  onSelectProduct={onSelectProduct}
                />
              ))}
            </div>
          </div>

          {/* NEW ARRIVALS */}
          <div className="gsap-house-block">
            <div className="flex items-end justify-between pb-4 mb-6 border-b border-[#E5DDD4]">
              <div>
                <p className="text-xs text-[#C85F83] tracking-[0.18em] uppercase font-semibold mb-1">
                  Just Landed
                </p>
                <h3 className="font-display text-3xl sm:text-[34px] font-semibold text-[#33272A]">
                  New Arrivals
                </h3>
              </div>
              <span className="text-xs text-[#6B5C60] tabular-nums">
                {newArrivals.length} Items
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {newArrivals.slice(0, 4).map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlistIds.includes(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  onAddToCart={onAddToCart}
                  onOrderNow={onOrderNow}
                  onSelectProduct={onSelectProduct}
                />
              ))}
            </div>
          </div>

          {/* 9. PROMOTIONAL BANNER 1 */}
          <div className="bg-[#0E0D0D] text-[#FAF7F2] p-8 lg:p-12 border border-[#2A2424] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-[11px] tracking-[0.2em] uppercase text-[#C85F83] font-semibold">
                Beauty Essentials
              </span>
              <h3 className="font-display text-3xl sm:text-4xl font-medium text-[#FAF7F2]">
                Glow Naturally with FlorMar &amp; Skincare
              </h3>
              <p className="text-sm text-[#D7CECB] max-w-md">
                Elevate your daily routine with vitamin C serums, velvet matte lipsticks, and pro
                palettes formulated for luminous South Asian skin tones.
              </p>
              <button
                type="button"
                onClick={() => onSelectCategory('beauty')}
                className="px-6 py-3 bg-[#C85F83] text-[#FAF7F2] hover:bg-[#FAF7F2] hover:text-[#33272A] transition-colors text-xs font-semibold tracking-wider uppercase inline-flex items-center gap-2 rounded-sm"
              >
                <span>Shop Beauty</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="lg:col-span-6 grid grid-cols-2 gap-3">
              <div className="aspect-[4/3] overflow-hidden border border-[#2A2424]">
                <img
                  src="/src/assets/images/beauty_flormar_palette_1796212428222.jpg"
                  alt="Beauty palette"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden border border-[#2A2424]">
                <img
                  src="/src/assets/images/beauty_glossy_lipoils_1796212429886.jpg"
                  alt="Lip oils"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* BEST SELLERS */}
          <div className="gsap-house-block">
            <div className="flex items-end justify-between pb-4 mb-6 border-b border-[#E5DDD4]">
              <div>
                <p className="text-xs text-[#C85F83] tracking-[0.18em] uppercase font-semibold mb-1">
                  Client Favorites
                </p>
                <h3 className="font-display text-3xl sm:text-[34px] font-semibold text-[#33272A]">
                  Best Sellers
                </h3>
              </div>
              <span className="text-xs text-[#6B5C60] tabular-nums">
                {bestSellers.length} Items
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {bestSellers.slice(0, 4).map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlistIds.includes(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  onAddToCart={onAddToCart}
                  onOrderNow={onOrderNow}
                  onSelectProduct={onSelectProduct}
                />
              ))}
            </div>
          </div>

          {/* PAKISTANI FASHION */}
          <div className="gsap-house-block">
            <div className="flex items-end justify-between pb-4 mb-6 border-b border-[#E5DDD4]">
              <div>
                <p className="text-xs text-[#C85F83] tracking-[0.18em] uppercase font-semibold mb-1">
                  Festive &amp; Formal
                </p>
                <h3 className="font-display text-3xl sm:text-[34px] font-semibold text-[#33272A]">
                  Pakistani Fashion
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectCategory('dresses')}
                className="text-xs font-semibold tracking-wider text-[#C85F83] hover:text-[#33272A] transition-colors flex items-center gap-1"
              >
                <span>View Fashion</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {fashionProducts.slice(0, 4).map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlistIds.includes(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  onAddToCart={onAddToCart}
                  onOrderNow={onOrderNow}
                  onSelectProduct={onSelectProduct}
                />
              ))}
            </div>
          </div>

          {/* 9. PROMOTIONAL BANNER 2 */}
          <div className="bg-[#FAF7F2] text-[#33272A] border border-[#E5DDD4] p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1 grid grid-cols-2 gap-3">
              <div className="aspect-[4/3] overflow-hidden border border-[#E5DDD4]">
                <img
                  src="/src/assets/images/jewellery_pearl_necklace_set_1796212640556.jpg"
                  alt="Pearl necklace"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden border border-[#E5DDD4]">
                <img
                  src="/src/assets/images/jewellery_gold_rings_bangles_1796212640704.jpg"
                  alt="Gold rings bangles"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-4">
              <span className="text-[11px] tracking-[0.2em] uppercase text-[#C85F83] font-semibold">
                Jewellery Collection
              </span>
              <h3 className="font-display text-3xl sm:text-4xl font-medium text-[#33272A]">
                Timeless Beauty &amp; Freshwater Pearls
              </h3>
              <p className="text-sm text-[#6B5C60] max-w-md">
                Adorn yourself with multi-strand freshwater pearl necklaces, 22k gold vermeil sets,
                and bridal kundan jhumkas crafted for eternal elegance.
              </p>
              <button
                type="button"
                onClick={() => onSelectCategory('jewellery')}
                className="px-6 py-3 bg-[#33272A] text-[#FAF7F2] hover:bg-[#C85F83] transition-colors text-xs font-semibold tracking-wider uppercase inline-flex items-center gap-2 rounded-sm"
              >
                <span>Shop Jewellery</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* JEWELLERY & BANGLES COLLECTION */}
          <div className="gsap-house-block">
            <div className="flex items-end justify-between pb-4 mb-6 border-b border-[#E5DDD4]">
              <div>
                <p className="text-xs text-[#C85F83] tracking-[0.18em] uppercase font-semibold mb-1">
                  Heirloom Gold &amp; Pearls
                </p>
                <h3 className="font-display text-3xl sm:text-[34px] font-semibold text-[#33272A]">
                  Jewellery Collection
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectCategory('jewellery')}
                className="text-xs font-semibold tracking-wider text-[#C85F83] hover:text-[#33272A] transition-colors flex items-center gap-1"
              >
                <span>View Jewellery</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {jewelleryProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlistIds.includes(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  onAddToCart={onAddToCart}
                  onOrderNow={onOrderNow}
                  onSelectProduct={onSelectProduct}
                />
              ))}
            </div>
          </div>

          {/* ACCESSORIES & HANDBAGS */}
          <div className="gsap-house-block">
            <div className="flex items-end justify-between pb-4 mb-6 border-b border-[#E5DDD4]">
              <div>
                <p className="text-xs text-[#C85F83] tracking-[0.18em] uppercase font-semibold mb-1">
                  Finishing Touches
                </p>
                <h3 className="font-display text-3xl sm:text-[34px] font-semibold text-[#33272A]">
                  Accessories &amp; Handbags
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectCategory('accessories')}
                className="text-xs font-semibold tracking-wider text-[#C85F83] hover:text-[#33272A] transition-colors flex items-center gap-1"
              >
                <span>View Accessories</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {accessoriesProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlistIds.includes(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  onAddToCart={onAddToCart}
                  onOrderNow={onOrderNow}
                  onSelectProduct={onSelectProduct}
                />
              ))}
            </div>
          </div>

          {/* 9. PROMOTIONAL BANNER 3 */}
          <div className="bg-[#0E0D0D] text-[#FAF7F2] p-8 lg:p-12 border border-[#2A2424] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-[11px] tracking-[0.2em] uppercase text-[#C85F83] font-semibold">
                Home &amp; Living
              </span>
              <h3 className="font-display text-3xl sm:text-4xl font-medium text-[#FAF7F2]">
                Decor Your Life with Elegance
              </h3>
              <p className="text-sm text-[#D7CECB] max-w-md">
                Hand-poured Damask rose soy candles and ceramic dried flower vases designed to bring
                tranquil luxury into your home sanctuary.
              </p>
              <button
                type="button"
                onClick={() => onSelectCategory('home-living')}
                className="px-6 py-3 bg-[#C85F83] text-[#FAF7F2] hover:bg-[#FAF7F2] hover:text-[#33272A] transition-colors text-xs font-semibold tracking-wider uppercase inline-flex items-center gap-2 rounded-sm"
              >
                <span>Shop Home Decor</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="lg:col-span-6 aspect-[16/9] overflow-hidden border border-[#2A2424]">
              <img
                src="/src/assets/images/product_beauty_skincare_1796211543601.jpg"
                alt="Home living decor"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* HOME & LIVING */}
          <div className="gsap-house-block">
            <div className="flex items-end justify-between pb-4 mb-6 border-b border-[#E5DDD4]">
              <div>
                <p className="text-xs text-[#C85F83] tracking-[0.18em] uppercase font-semibold mb-1">
                  Sanctuary &amp; Living
                </p>
                <h3 className="font-display text-3xl sm:text-[34px] font-semibold text-[#33272A]">
                  Home &amp; Living Collection
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectCategory('home-living')}
                className="text-xs font-semibold tracking-wider text-[#C85F83] hover:text-[#33272A] transition-colors flex items-center gap-1"
              >
                <span>View Home Decor</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {homeLivingProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlistIds.includes(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  onAddToCart={onAddToCart}
                  onOrderNow={onOrderNow}
                  onSelectProduct={onSelectProduct}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
