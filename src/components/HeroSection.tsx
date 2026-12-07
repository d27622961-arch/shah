import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, CheckCircle2, ShieldCheck, Truck } from 'lucide-react';
import { CategoryId } from '../types';

interface HeroSectionProps {
  onExploreCollection: (cat: CategoryId) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreCollection }) => {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative bg-[#0A0909] text-[#FAF7F2] overflow-hidden border-b border-[#2E2528]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Hero Content & Badges */}
        <div className="lg:col-span-6 space-y-6 z-10">
          <p className="hero-stagger font-calligraphy text-4xl sm:text-5xl text-[#C85F83] leading-none">
            Elegance in Every Detail
          </p>

          <h1
            className="hero-stagger font-display text-3xl sm:text-4xl lg:text-[46px] font-medium leading-[1.12] tracking-tight text-[#FAF7F2]"
            style={{ textWrap: 'balance' }}
          >
            Pakistani Luxury Fashion • Couture • Beauty
          </h1>

          <p className="hero-stagger text-sm sm:text-base text-[#6B5C60] leading-relaxed max-w-lg">
            Discover exquisite Pakistani bridal lehengas, embroidered chiffon party wear, freshwater
            pearl jewellery, FlorMar beauty essentials, and home decor crafted with meticulous grace.
          </p>

          <div className="hero-stagger flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => onExploreCollection('dresses')}
              className="px-7 py-4 bg-[#33272A] text-[#FAF7F2] hover:bg-[#C85F83] transition-colors text-xs font-semibold tracking-[0.14em] uppercase flex items-center gap-2.5 rounded-sm shadow-sm"
            >
              <span>Shop Now</span>
              <ArrowRight className="w-4 h-4 text-[#E8B4B8]" />
            </button>

            <button
              type="button"
              onClick={() => onExploreCollection('sale')}
              className="px-7 py-4 border border-[#C85F83] text-[#C85F83] hover:bg-[#C85F83] hover:text-[#FAF7F2] transition-colors text-xs font-semibold tracking-[0.14em] uppercase rounded-sm"
            >
              Explore Sale Offers
            </button>
          </div>

          {/* Premium Feature Badges */}
          <div className="hero-stagger grid grid-cols-3 gap-4 pt-6 border-t border-[#E5DDD4]">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#C85F83] shrink-0" />
              <span className="text-xs font-medium text-[#33272A]">Premium Quality</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#C85F83] shrink-0" />
              <span className="text-xs font-medium text-[#33272A]">Fast Delivery</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#C85F83] shrink-0" />
              <span className="text-xs font-medium text-[#33272A]">Secure Payments</span>
            </div>
          </div>
        </div>

        {/* Right Hero Image & Promotional Cards */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
          <div className="sm:col-span-8 relative aspect-[3/4] overflow-hidden border border-[#E5DDD4] shadow-md bg-[#F3ECE4]">
            <img
              src="/src/assets/images/hero_couture_editorial_1796211542549.jpg"
              alt="Manty Queen Luxury Pakistani Fashion Editorial"
              referrerPolicy="no-referrer"
              loading="eager"
              fetchPriority="high"
              className="w-full h-full object-cover object-top"
            />
          </div>

          <div className="sm:col-span-4 flex flex-col gap-4">
            {/* Card 1 */}
            <div className="bg-[#0E0D0D] text-[#FAF7F2] p-5 border border-[#2A2424] shadow-md">
              <p className="text-[10px] uppercase tracking-wider text-[#C85F83] mb-1">
                Special Offer
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#FAF7F2] mb-1">
                Flat 10% OFF
              </h3>
              <p className="text-xs text-[#D7CECB] mb-3">On Your First Order</p>
              <span className="inline-block bg-[#C85F83] text-[#FAF7F2] text-[10px] font-mono font-bold tracking-wider px-2.5 py-1">
                Use Code: MQ10
              </span>
            </div>

            {/* Card 2 */}
            <div className="bg-[#F3ECE4] text-[#33272A] p-5 border border-[#E5DDD4] shadow-sm">
              <p className="text-[10px] uppercase tracking-wider text-[#C85F83] mb-1">
                Nationwide
              </p>
              <h3 className="font-display text-xl font-semibold text-[#33272A] mb-1">
                Cash on Delivery
              </h3>
              <p className="text-xs text-[#6B5C60]">Across Pakistan 🇵🇰</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
