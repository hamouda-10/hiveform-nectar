import React, { useEffect, useState } from 'react';
import { Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import {
  FREE_SHIPPING_THRESHOLD,
  PRODUCTS,
  PROMO_CODES,
  formatEGP,
  getCartTotals,
} from '../data/products';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  promoCode: string | null;
  onApplyPromo: (code: string | null) => void;
  onClose: () => void;
  onUpdateQty: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
  onProceedCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  promoCode,
  onApplyPromo,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onProceedCheckout,
}) => {
  const [promoInput, setPromoInput] = useState(promoCode ?? '');
  const [promoError, setPromoError] = useState('');

  useEffect(() => {
    setPromoInput(promoCode ?? '');
  }, [promoCode]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totals = getCartTotals(items, promoCode, 'cairo', 'cod');
  const progressPct = Math.min(
    100,
    Math.round((totals.afterDiscount / FREE_SHIPPING_THRESHOLD) * 100)
  );

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (!cleaned) {
      onApplyPromo(null);
      setPromoError('');
      return;
    }
    if (!PROMO_CODES[cleaned]) {
      setPromoError('كود الخصم غير صحيح. جرّب NECTAR10');
      return;
    }
    setPromoError('');
    onApplyPromo(cleaned);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#240E07]/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="سلة التسوق"
      onClick={onClose}
    >
      <aside
        className="animate-drawer-left flex h-full w-full max-w-[440px] flex-col bg-[#FAF0E9] shadow-2xl border-r border-[#3E1A0E]/15"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#3E1A0E]/12 px-6 py-5">
          <div>
            <h2 className="font-ruqaa text-3xl leading-none font-bold text-[#3E1A0E]">
              سلة المشتريات
            </h2>
            <p className="mt-1 text-xs text-[#3E1A0E]/60">
              {items.reduce((acc, i) => acc + i.quantity, 0)} منتجات مختارة
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق السلة"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#3E1A0E]/15 text-[#3E1A0E] transition-colors hover:bg-[#3E1A0E] hover:text-[#F4DDD0] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Free shipping progress */}
        {items.length > 0 && (
          <div className="border-b border-[#3E1A0E]/10 bg-[#F4DDD0]/55 px-6 py-3.5">
            {totals.qualifiesFreeShipping ? (
              <p className="text-xs font-semibold text-[#3E1A0E]">
                مبروك! طلبك مؤهل للشحن المجاني وإلغاء رسوم الدفع عند الاستلام.
              </p>
            ) : (
              <p className="text-xs text-[#3E1A0E]/80">
                أضف منتجات بقيمة{' '}
                <span className="font-mono-num font-bold text-[#992511]">
                  {formatEGP(totals.remainingForFreeShipping)}
                </span>{' '}
                للحصول على شحن مجاني داخل مصر.
              </p>
            )}
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#3E1A0E]/12">
              <div
                className="h-full rounded-full bg-[#992511] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Items List */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="h-12 w-12 stroke-[1.2] text-[#3E1A0E]/35" />
              <p className="font-ruqaa mt-4 text-3xl text-[#3E1A0E]">السلة فارغة حالياً</p>
              <p className="mt-2 max-w-[260px] text-sm text-[#3E1A0E]/68">
                تصفح مجموعة العسل الخام ومنتجات الخلية واختر ما يناسب ذوقك.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 rounded-md bg-[#3E1A0E] px-6 py-2.5 text-sm font-medium text-[#F4DDD0] hover:bg-[#522414] cursor-pointer"
              >
                متابعة التسوق
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#3E1A0E]/12">
              {items.map((item) => {
                const product = PRODUCTS.find((p) => p.id === item.productId);
                const variant = product?.variants.find((v) => v.id === item.variantId);
                if (!product || !variant) return null;

                return (
                  <li key={`${item.productId}-${item.variantId}`} className="flex gap-4 py-4">
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      className="h-20 w-20 shrink-0 rounded-lg object-cover border border-[#3E1A0E]/10 bg-[#E8CEBD]"
                    />
                    <div className="flex flex-1 flex-col justify-between min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-ruqaa truncate text-xl font-bold text-[#3E1A0E]">
                            {product.name}
                          </h3>
                          <p className="text-xs text-[#3E1A0E]/60">
                            {variant.label} · {formatEGP(variant.priceEGP)} للعبوة
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.productId, item.variantId)}
                          aria-label={`حذف ${product.name}`}
                          className="p-1 text-[#3E1A0E]/45 transition-colors hover:text-[#992511] cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center rounded-md border border-[#3E1A0E]/18 bg-[#F4DDD0]/45">
                          <button
                            type="button"
                            aria-label="زيادة الكمية"
                            onClick={() => onUpdateQty(item.productId, item.variantId, 1)}
                            className="flex h-7 w-7 items-center justify-center text-[#3E1A0E] hover:bg-[#3E1A0E]/10 cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                          <span className="font-mono-num w-8 text-center text-xs font-semibold text-[#3E1A0E]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label="تقليل الكمية"
                            onClick={() => onUpdateQty(item.productId, item.variantId, -1)}
                            className="flex h-7 w-7 items-center justify-center text-[#3E1A0E] hover:bg-[#3E1A0E]/10 cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                        </div>

                        <span className="font-mono-num text-sm font-bold text-[#3E1A0E] tabular-nums">
                          {formatEGP(variant.priceEGP * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer totals & checkout CTA */}
        {items.length > 0 && (
          <div className="border-t border-[#3E1A0E]/12 bg-[#F4DDD0]/40 px-6 py-5">
            {/* Promo Code */}
            <form onSubmit={handlePromoSubmit} className="mb-4">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-[#3E1A0E]/45" />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="كود الخصم (مثال: NECTAR10)"
                    className="w-full rounded-md border border-[#3E1A0E]/18 bg-[#FAF0E9] py-2 pr-8 pl-3 text-xs text-[#3E1A0E] placeholder:text-[#3E1A0E]/45 focus:border-[#3E1A0E] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-md border border-[#3E1A0E]/25 bg-[#FAF0E9] px-4 py-2 text-xs font-semibold text-[#3E1A0E] hover:bg-[#3E1A0E] hover:text-[#F4DDD0] transition-colors cursor-pointer"
                >
                  تطبيق
                </button>
              </div>
              {promoError && (
                <p className="mt-1.5 text-[11px] text-[#992511]">{promoError}</p>
              )}
              {promoCode && !promoError && (
                <div className="mt-1.5 flex items-center justify-between text-[11px] text-[#3E1A0E]">
                  <span>تم تطبيق كود {promoCode}: {totals.promoLabel}</span>
                  <button
                    type="button"
                    onClick={() => {
                      onApplyPromo(null);
                      setPromoInput('');
                    }}
                    className="underline hover:text-[#992511] cursor-pointer"
                  >
                    إزالة
                  </button>
                </div>
              )}
            </form>

            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#3E1A0E]/75">
                <span>المجموع الفرعي</span>
                <span className="font-mono-num tabular-nums">{formatEGP(totals.subtotal)}</span>
              </div>
              {totals.discount > 0 && (
                <div className="flex justify-between text-[#992511]">
                  <span>الخصم</span>
                  <span className="font-mono-num tabular-nums">
                    - {formatEGP(totals.discount)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-[#3E1A0E]/75">
                <span>الشحن التقديري (القاهرة)</span>
                <span className="font-mono-num tabular-nums">
                  {totals.shippingFee === 0 ? 'مجاني' : formatEGP(totals.shippingFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#3E1A0E]/12 pt-2.5 text-base font-bold text-[#3E1A0E]">
                <span>الإجمالي التقديري</span>
                <span className="font-mono-num tabular-nums">
                  {formatEGP(totals.afterDiscount + totals.shippingFee)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onProceedCheckout}
              className="mt-4 w-full rounded-md bg-[#3E1A0E] py-3.5 text-sm font-semibold text-[#F4DDD0] transition-colors hover:bg-[#522414] cursor-pointer"
            >
              إتمام الطلب واختيار طريقة الدفع
            </button>
            <p className="mt-2.5 text-center text-[11px] text-[#3E1A0E]/60">
              يدعم: الدفع عند الاستلام · إنستاباي · فودافون كاش · فوري · ميزة
            </p>
          </div>
        )}
      </aside>
    </div>
  );
};
