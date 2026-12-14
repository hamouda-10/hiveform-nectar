import React, { useEffect, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { FilmModal } from './components/FilmModal';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { OrdersModal } from './components/OrdersModal';
import { ProductModal } from './components/ProductModal';
import { ShopSection } from './components/ShopSection';
import { StorySection } from './components/StorySection';
import { CartItem, OrderRecord, Product } from './types';

const CART_STORAGE_KEY = 'hiveform_cart_v1';
const ORDERS_STORAGE_KEY = 'hiveform_orders_v1';

function loadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() =>
    loadStorage<CartItem[]>(CART_STORAGE_KEY, [])
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    loadStorage<OrderRecord[]>(ORDERS_STORAGE_KEY, [])
  );
  const [promoCode, setPromoCode] = useState<string | null>(null);

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isFilmOpen, setIsFilmOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);

  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  const handleAddToCart = (productId: string, variantId: string, quantity = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === productId && item.variantId === variantId
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: Math.min(20, next[idx].quantity + quantity) };
        return next;
      }
      return [...prev, { productId, variantId, quantity }];
    });
    showToast('تمت إضافة المنتج إلى السلة بنجاح');
  };

  const handleBuyNow = (productId: string, variantId: string, quantity = 1) => {
    handleAddToCart(productId, variantId, quantity);
    setSelectedProduct(null);
    setIsCheckoutOpen(true);
  };

  const handleUpdateQty = (productId: string, variantId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.productId !== productId || item.variantId !== variantId) return item;
          return { ...item, quantity: item.quantity + delta };
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, variantId: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.variantId === variantId)
      )
    );
  };

  const handleProceedCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderConfirmed = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    setPromoCode(null);
  };

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div dir="rtl" className="min-h-screen bg-[#F4DDD0] text-[#3E1A0E]">
      <main>
        <HeroSection
          cartCount={totalCartCount}
          ordersCount={orders.length}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenOrders={() => setIsOrdersOpen(true)}
          onOpenFilm={() => setIsFilmOpen(true)}
          onNavigate={handleNavigate}
        />

        <ShopSection
          onAddToCart={handleAddToCart}
          onSelectProduct={(p) => setSelectedProduct(p)}
        />

        <StorySection
          onOpenFilm={() => setIsFilmOpen(true)}
          onExploreShop={() => handleNavigate('shop')}
        />
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenOrders={() => setIsOrdersOpen(true)}
      />

      {/* Interactive Modals & Drawers */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        promoCode={promoCode}
        onApplyPromo={setPromoCode}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onProceedCheckout={handleProceedCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        items={cart}
        promoCode={promoCode}
        onClose={() => setIsCheckoutOpen(false)}
        onOrderConfirmed={handleOrderConfirmed}
      />

      <FilmModal isOpen={isFilmOpen} onClose={() => setIsFilmOpen(false)} />

      <OrdersModal
        isOpen={isOrdersOpen}
        orders={orders}
        onClose={() => setIsOrdersOpen(false)}
      />

      {/* Subtle Toast Confirmation */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-5 bottom-5 z-50 flex items-center gap-3 rounded-lg bg-[#3E1A0E] px-5 py-3 text-sm font-medium text-[#FAF0E9] shadow-xl"
        >
          <span>{toastMsg}</span>
          <button
            type="button"
            onClick={() => {
              setToastMsg(null);
              setIsCartOpen(true);
            }}
            className="text-xs underline underline-offset-4 text-[#F4DDD0] hover:text-white cursor-pointer"
          >
            عرض السلة
          </button>
        </div>
      )}
    </div>
  );
}
