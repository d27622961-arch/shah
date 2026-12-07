import React from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_CONCIERGE_NUMBER } from '../data/products';

export const AtelierStory: React.FC = () => {
  const conciergeHref = `https://wa.me/${WHATSAPP_CONCIERGE_NUMBER}?text=${encodeURIComponent(
    'Hello Manty Queen Atelier! I would like to book a personal styling or bridal fitting consultation.'
  )}`;

  return (
    <section
      id="atelier-story"
      className="bg-[#0E0D0D] text-[#FAF7F2] border-t border-b border-[#262121] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6 space-y-6">
          <p className="text-xs tracking-[0.22em] uppercase text-[#E8B4B8]">
            The Manty Queen Atelier
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.1] text-[#FAF7F2]"
            style={{ textWrap: 'balance' }}
          >
            Tailored for Quiet Opulence &amp; Timeless Poise.
          </h2>
          <p className="text-sm sm:text-base text-[#D7CECB] leading-relaxed max-w-xl">
            Every Manty Queen creation begins with tactile honesty—30-momme mulberry silk,
            breathable Japanese crepe, freshwater baroque pearls, and botanical Damascus rose
            actives. From private bridal measurements to curated evening beauty rituals, our
            concierge guides every order personally.
          </p>

          <div className="grid grid-cols-3 gap-6 pt-4 border-t border-[#2A2424]">
            <div>
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#E8B4B8] tabular-nums">
                140+ hrs
              </p>
              <p className="text-xs text-[#B8ACA9] mt-1">Hand bridal embroidery per gown</p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#E8B4B8] tabular-nums">
                100%
              </p>
              <p className="text-xs text-[#B8ACA9] mt-1">Pure mulberry silk &amp; clean actives</p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#E8B4B8] tabular-nums">
                24/7
              </p>
              <p className="text-xs text-[#B8ACA9] mt-1">WhatsApp atelier styling desk</p>
            </div>
          </div>

          <div className="pt-2">
            <a
              href={conciergeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#E8B4B8] text-[#0E0D0D] hover:bg-[#FAF7F2] transition-colors text-xs font-semibold tracking-[0.14em] uppercase rounded-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Consult via WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-4">
          <div className="aspect-[3/4] overflow-hidden border border-[#2C2525]">
            <img
              src="/src/assets/images/product_bridal_collection_1796211543145.jpg"
              alt="Manty Queen Bridal Couture craftsmanship"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-[3/4] overflow-hidden border border-[#2C2525] translate-y-6">
            <img
              src="/src/assets/images/product_beauty_skincare_1796211543601.jpg"
              alt="Manty Queen Beauty and Botanical Skincare collection"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
