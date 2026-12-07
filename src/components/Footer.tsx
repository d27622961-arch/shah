import React, { useState } from 'react';
import { Crown, MessageCircle, Send } from 'lucide-react';
import { WHATSAPP_CONCIERGE_NUMBER } from '../data/products';
import { CategoryId } from '../types';

interface FooterProps {
  onSelectCategory: (category: CategoryId) => void;
  onNavigateHome: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory, onNavigateHome }) => {
  const [emailInput, setEmailInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setSubscribed(true);
      setEmailInput('');
    }
  };

  const whatsappHref = `https://wa.me/${WHATSAPP_CONCIERGE_NUMBER}?text=${encodeURIComponent(
    'Hello Manty Queen! I would like to inquire about your Pakistani fashion and beauty collections.'
  )}`;

  return (
    <footer className="bg-[#0E0D0D] text-[#FAF7F2] border-t border-[#262121]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Brand Column */}
        <div className="lg:col-span-4 space-y-4">
          <button
            type="button"
            onClick={onNavigateHome}
            className="flex flex-col text-left focus-visible:outline-2 focus-visible:outline-[#C85F83]"
          >
            <div className="flex items-center gap-1.5 text-[#C85F83]">
              <Crown className="w-3.5 h-3.5 fill-current" />
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#B8ACA9]">
                Luxury Atelier
              </span>
            </div>
            <span className="font-display text-2xl font-bold tracking-[0.12em] uppercase text-[#FAF7F2] mt-0.5">
              MANTY QUEEN
            </span>
          </button>
          <p className="text-sm text-[#B8ACA9] leading-relaxed">
            Elegance in Every Detail. Discover premium Pakistani fashion, bridal lehengas, fresh
            pearl jewellery, FlorMar beauty, and home living across Pakistan 🇵🇰.
          </p>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#E8B4B8] hover:text-[#FAF7F2] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Concierge (Pakistan)</span>
          </a>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-2 space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C85F83]">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm text-[#D7CECB]">
            <li>
              <button onClick={onNavigateHome} className="hover:text-[#C85F83] transition-colors">
                Home
              </button>
            </li>
            <li>
              <button
                onClick={() => onSelectCategory('dresses')}
                className="hover:text-[#C85F83] transition-colors"
              >
                Collections
              </button>
            </li>
            <li>
              <button
                onClick={() => onSelectCategory('jewellery')}
                className="hover:text-[#C85F83] transition-colors"
              >
                Jewellery
              </button>
            </li>
            <li>
              <button
                onClick={() => onSelectCategory('beauty')}
                className="hover:text-[#C85F83] transition-colors"
              >
                Beauty &amp; Skincare
              </button>
            </li>
            <li>
              <button
                onClick={() => onSelectCategory('sale')}
                className="hover:text-[#C85F83] transition-colors text-[#C85F83] font-medium"
              >
                Sale &amp; Offers
              </button>
            </li>
          </ul>
        </div>

        {/* Customer Care */}
        <div className="lg:col-span-2 space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C85F83]">
            Customer Care
          </h3>
          <ul className="space-y-2 text-sm text-[#D7CECB]">
            <li>Cash on Delivery (COD)</li>
            <li>Shipping Across Pakistan</li>
            <li>Returns &amp; Exchanges</li>
            <li>FAQs &amp; Size Guide</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        {/* Newsletter Subscription */}
        <div className="lg:col-span-4 space-y-4">
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C85F83]">
            Newsletter
          </h3>
          <p className="text-sm text-[#D7CECB]">
            “Subscribe for exclusive offers &amp; new arrivals.”
          </p>

          {subscribed ? (
            <div className="p-3 bg-[#C85F83]/20 border border-[#C85F83] text-xs text-[#FAF7F2]">
              Thank you for subscribing to Manty Queen VIP updates!
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex items-center">
              <input
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 h-11 px-3.5 bg-[#171515] border border-[#332B2B] text-sm text-[#FAF7F2] placeholder:text-[#8E817F] focus:outline-none focus:border-[#C85F83]"
              />
              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="h-11 px-4 bg-[#C85F83] text-[#FAF7F2] hover:bg-[#FAF7F2] hover:text-[#33272A] transition-colors flex items-center justify-center shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}

          <p className="text-xs text-[#8E817F]">
            Pakistan &nbsp;|&nbsp; Lahore · Karachi · Islamabad
          </p>
        </div>
      </div>

      <div className="border-t border-[#262121] py-5 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8E817F]">
        <p>&copy; {new Date().getFullYear()} Manty Queen Pakistan. All rights reserved.</p>
        <p>Elegance in Every Detail 🇵🇰</p>
      </div>
    </footer>
  );
};
