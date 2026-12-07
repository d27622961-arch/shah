import React, { useState } from 'react';
import { Crown, Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { CategoryId } from '../types';

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  onNavigateHome: () => void;
  onSelectCategory: (category: CategoryId) => void;
  onOpenSearch: () => void;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  wishlistCount,
  onNavigateHome,
  onSelectCategory,
  onOpenSearch,
  onOpenWishlist,
  onOpenCart,
}) => {
  const [announcementVisible, setAnnouncementVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (action: () => void) => {
    setMobileMenuOpen(false);
    action();
  };

  return (
    <div className="sticky top-0 z-40 w-full">
      {/* 1. Top Announcement Bar */}
      {announcementVisible && (
        <div className="bg-[#0E0D0D] text-[#FAF7F2] text-xs py-2 px-4 flex items-center justify-between border-b border-[#2A2424]">
          <div className="w-4 shrink-0" aria-hidden="true" />
          <p className="truncate text-center tracking-wide text-[#F3ECE4] font-medium">
            🚚 Free Delivery All Over Pakistan &nbsp;|&nbsp; Cash on Delivery Available
          </p>
          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden sm:inline text-[#E8B4B8] text-[11px] font-medium">
              🎁 Get 10% OFF on Your First Order →
            </span>
            <button
              type="button"
              onClick={() => setAnnouncementVisible(false)}
              aria-label="Dismiss announcement"
              className="text-[#B8ACA9] hover:text-[#FAF7F2] transition-colors p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* 2. Main Header */}
      <header className="bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E5DDD4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
          {/* Left Logo with Crown & Tagline */}
          <button
            type="button"
            onClick={() => handleNavClick(onNavigateHome)}
            className="flex flex-col text-left focus-visible:outline-2 focus-visible:outline-[#C85F83] shrink-0"
          >
            <div className="flex items-center gap-1.5 text-[#C85F83]">
              <Crown className="w-3.5 h-3.5 fill-current" />
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#6B5C60] font-medium">
                Luxury Atelier
              </span>
            </div>
            <span className="font-calligraphy text-4xl sm:text-[42px] text-[#C85F83] leading-none mt-1">
              Manty Queen
            </span>
            <span className="text-[11px] font-display italic text-[#C2B6B9] tracking-wider mt-0.5">
              “Haute Couture &amp; Bridal Elegance”
            </span>
          </button>

          {/* Center Navigation */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#33272A]"
          >
            <button
              type="button"
              onClick={() => onSelectCategory('all' as any)}
              className="hover:text-[#C85F83] transition-colors py-1 whitespace-nowrap"
            >
              Collections
            </button>
            <button
              type="button"
              onClick={() => onSelectCategory('dresses')}
              className="hover:text-[#C85F83] transition-colors py-1 whitespace-nowrap"
            >
              Fashion
            </button>
            <button
              type="button"
              onClick={() => onSelectCategory('beauty')}
              className="hover:text-[#C85F83] transition-colors py-1 whitespace-nowrap"
            >
              Beauty
            </button>
            <button
              type="button"
              onClick={() => onSelectCategory('jewellery')}
              className="hover:text-[#C85F83] transition-colors py-1 whitespace-nowrap"
            >
              Jewellery
            </button>
            <button
              type="button"
              onClick={() => onSelectCategory('accessories')}
              className="hover:text-[#C85F83] transition-colors py-1 whitespace-nowrap"
            >
              Accessories
            </button>
            <button
              type="button"
              onClick={() => onSelectCategory('home-living')}
              className="hover:text-[#C85F83] transition-colors py-1 whitespace-nowrap"
            >
              Home &amp; Living
            </button>
            <button
              type="button"
              onClick={() => onSelectCategory('sale')}
              className="text-[#C85F83] hover:text-[#33272A] transition-colors py-1 whitespace-nowrap font-semibold"
            >
              Sale
            </button>
          </nav>

          {/* Right Icons: Search, Wishlist, Cart */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search store"
              className="w-10 h-10 flex items-center justify-center text-[#33272A] hover:bg-[#F3ECE4] transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-[#C85F83]"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label={`Wishlist (${wishlistCount} items)`}
              className="relative w-10 h-10 flex items-center justify-center text-[#33272A] hover:bg-[#F3ECE4] transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-[#C85F83]"
            >
              <Heart className="w-[18px] h-[18px]" />
              {wishlistCount > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 flex items-center justify-center bg-[#C85F83] text-[#FAF7F2] text-[10px] font-semibold tabular-nums rounded-full">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Shopping bag (${cartCount} items)`}
              className="h-10 px-4 bg-[#33272A] text-[#FAF7F2] hover:bg-[#C85F83] transition-colors flex items-center gap-2 text-xs font-medium tracking-wider uppercase whitespace-nowrap shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-[#C85F83]"
            >
              <ShoppingBag className="w-4 h-4 text-[#E8B4B8]" />
              <span className="hidden sm:inline">Bag</span>
              <span className="tabular-nums text-[#E8B4B8]">({cartCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-[#33272A] hover:bg-[#F3ECE4] rounded-sm"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FAF7F2] border-t border-[#E5DDD4] px-4 py-5 space-y-2">
            {[
              { label: 'All Collections', action: () => onSelectCategory('all' as any) },
              { label: 'Luxury Fashion', action: () => onSelectCategory('dresses') },
              { label: 'Beauty & Skincare', action: () => onSelectCategory('beauty') },
              { label: 'Jewellery & Sets', action: () => onSelectCategory('jewellery') },
              { label: 'Accessories', action: () => onSelectCategory('accessories') },
              { label: 'Home & Living', action: () => onSelectCategory('home-living') },
              { label: 'Sale Collections', action: () => onSelectCategory('sale') },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.action)}
                className="w-full text-left py-2.5 px-3 text-sm font-medium text-[#33272A] hover:bg-[#F3ECE4] transition-colors flex items-center justify-between"
              >
                <span>{item.label}</span>
                <span className="text-[#C85F83] text-xs">Explore →</span>
              </button>
            ))}
          </div>
        )}
      </header>
    </div>
  );
};
