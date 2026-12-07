import { useEffect, useState } from 'react';
import { Check, MessageCircle } from 'lucide-react';
import { AtelierStory } from './components/AtelierStory';
import { CartDrawer } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { CheckoutView } from './components/CheckoutView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductDetailView } from './components/ProductDetailView';
import { SearchModal } from './components/SearchModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { WHATSAPP_CONCIERGE_NUMBER } from './data/products';
import { AppView, CartItem, CategoryId, PlacedOrder, Product } from './types';

const CART_STORAGE_KEY = 'manty_queen_cart_v3';
const WISHLIST_STORAGE_KEY = 'manty_queen_wishlist_v3';

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all' as any);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<PlacedOrder | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [toastText, setToastText] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // ignore
    }
  }, [wishlistIds]);

  const showToast = (message: string) => {
    setToastText(message);
    window.setTimeout(() => {
      setToastText((prev) => (prev === message ? null : prev));
    }, 2400);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (
    product: Product,
    selectedColor: string,
    selectedSize: string,
    quantity = 1
  ) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedColor === selectedColor &&
          item.selectedSize === selectedSize
      );
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + quantity };
        return updated;
      }
      return [...prev, { product, selectedColor, selectedSize, quantity }];
    });
    showToast(`${product.name} (${selectedColor}) added to bag`);
  };

  const handleOrderNow = (product: Product, selectedColor: string, selectedSize: string) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedColor === selectedColor &&
          item.selectedSize === selectedSize
      );
      if (idx > -1) return prev;
      return [...prev, { product, selectedColor, selectedSize, quantity: 1 }];
    });
    setCartOpen(false);
    setConfirmedOrder(null);
    setView('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateCartQty = (
    productId: string,
    selectedColor: string,
    selectedSize: string,
    delta: number
  ) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId &&
          item.selectedColor === selectedColor &&
          item.selectedSize === selectedSize
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (
    productId: string,
    selectedColor: string,
    selectedSize: string
  ) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.selectedColor === selectedColor &&
            item.selectedSize === selectedSize
          )
      )
    );
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      showToast(exists ? 'Removed from wishlist' : 'Saved to your Manty Queen wishlist');
      return next;
    });
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setView('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (category: CategoryId) => {
    setActiveCategory(category);
    setView('home');
    setSelectedProduct(null);
    window.setTimeout(() => {
      const el = document.getElementById('collections-catalog');
      el?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleNavigateHome = () => {
    setView('home');
    setSelectedProduct(null);
    setConfirmedOrder(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProceedToCheckout = () => {
    setCartOpen(false);
    setConfirmedOrder(null);
    setView('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlaceOrder = (order: PlacedOrder) => {
    setConfirmedOrder(order);
    setCart([]);
    setView('confirmation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const floatingWhatsappUrl = `https://wa.me/${WHATSAPP_CONCIERGE_NUMBER}?text=${encodeURIComponent(
    'Hello Manty Queen, I would like to place an order or inquire about your Pakistani luxury collections.'
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#0A0909] text-[#FAF7F2]">
      <Header
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        onNavigateHome={handleNavigateHome}
        onSelectCategory={handleSelectCategory}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        {view === 'home' && (
          <>
            <HeroSection onExploreCollection={handleSelectCategory} />
            <CatalogSection
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              onAddToCart={(product, color, size) => handleAddToCart(product, color, size, 1)}
              onOrderNow={handleOrderNow}
              onSelectProduct={handleSelectProduct}
            />
            <AtelierStory />
          </>
        )}

        {view === 'product' && selectedProduct && (
          <ProductDetailView
            key={selectedProduct.id}
            product={selectedProduct}
            wishlistIds={wishlistIds}
            onBack={handleNavigateHome}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onOrderNow={handleOrderNow}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {(view === 'checkout' || view === 'confirmation') && (
          <CheckoutView
            items={cart}
            confirmedOrder={confirmedOrder}
            onBackToBoutique={handleNavigateHome}
            onPlaceOrder={handlePlaceOrder}
          />
        )}
      </main>

      <Footer onSelectCategory={handleSelectCategory} onNavigateHome={handleNavigateHome} />

      {/* Floating WhatsApp Button */}
      <a
        href={floatingWhatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Manty Queen WhatsApp Concierge"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-[#25D366] text-white flex items-center justify-center rounded-full shadow-lg hover:scale-110 transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-[#33272A]"
      >
        <MessageCircle className="w-7 h-7 fill-current" />
      </a>

      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <WishlistDrawer
        isOpen={wishlistOpen}
        wishlistIds={wishlistIds}
        onClose={() => setWishlistOpen(false)}
        onRemoveWishlist={handleToggleWishlist}
        onMoveToCart={(product) => {
          handleAddToCart(product, product.colors[0].name, product.sizes[0], 1);
          setWishlistOpen(false);
          setCartOpen(true);
        }}
        onSelectProduct={handleSelectProduct}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={handleSelectProduct}
        onSelectCategory={handleSelectCategory}
      />

      {toastText && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-5 z-50 bg-[#33272A] text-[#FAF7F2] border border-[#C85F83]/40 px-4 py-3 shadow-xl flex items-center gap-2.5 text-xs font-medium max-w-sm"
        >
          <Check className="w-4 h-4 text-[#C85F83] shrink-0" />
          <span>{toastText}</span>
        </div>
      )}
    </div>
  );
}
