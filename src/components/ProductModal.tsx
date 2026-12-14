import React, { useEffect, useState } from 'react';
import { Check, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { formatEGP } from '../data/products';
import { Product } from '../types';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (productId: string, variantId: string, quantity: number) => void;
  onBuyNow: (productId: string, variantId: string, quantity: number) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onBuyNow,
}) => {
  const [selectedVariantId, setSelectedVariantId] = useState('');
  const [qty, setQty] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedVariantId(
        product.variants[Math.min(1, product.variants.length - 1)].id
      );
      setQty(1);
      setAddedFeedback(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  const handleAdd = () => {
    onAddToCart(product.id, activeVariant.id, qty);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1100);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#240E07]/60 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative max-h-[92vh] w-full max-w-[940px] overflow-y-auto rounded-2xl border border-[#3E1A0E]/15 bg-[#FAF0E9] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق النافذة"
          className="absolute top-4 left-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF0E9]/90 text-[#3E1A0E] shadow-sm transition-colors hover:bg-[#3E1A0E] hover:text-[#F4DDD0] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Image */}
          <div className="bg-[#E8CEBD] md:col-span-6">
            <img
              src={product.image}
              alt={product.imageAlt}
              className="h-full min-h-[260px] w-full object-cover md:min-h-[480px]"
            />
          </div>

          {/* Contiguous Purchase Module */}
          <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
            <div>
              <p className="text-xs text-[#3E1A0E]/60">
                {product.categoryLabel} · {product.origin}
              </p>
              <h2
                id="pdp-title"
                className="font-ruqaa mt-2 text-4xl leading-[1.18] font-bold text-[#3E1A0E]"
              >
                {product.name}
              </h2>
              <p className="mt-1 text-xs font-medium text-[#992511]">
                {product.subtitle} · موسم القطف: {product.harvestSeason}
              </p>

              <p className="mt-4 text-sm leading-[1.8] text-[#3E1A0E]/80">
                {product.fullDesc}
              </p>

              {/* Flavor notes */}
              <div className="mt-5">
                <p className="text-xs font-semibold text-[#3E1A0E]">إيحاءات التذوق</p>
                <p className="mt-1 text-sm text-[#3E1A0E]/75">
                  {product.flavorNotes.join(' · ')}
                </p>
              </div>

              {/* Lab Specs */}
              <div className="mt-5 grid grid-cols-3 gap-3 border-y border-[#3E1A0E]/12 py-3.5 text-center">
                <div>
                  <span className="block text-[11px] text-[#3E1A0E]/55">الرطوبة</span>
                  <span className="font-mono-num mt-0.5 block text-xs font-semibold text-[#3E1A0E]">
                    {product.labSpecs.moisture}
                  </span>
                </div>
                <div className="border-x border-[#3E1A0E]/12 px-2">
                  <span className="block text-[11px] text-[#3E1A0E]/55">النقاء</span>
                  <span className="mt-0.5 block text-xs font-semibold text-[#3E1A0E]">
                    {product.labSpecs.purity}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] text-[#3E1A0E]/55">الدرجة</span>
                  <span className="mt-0.5 block text-xs font-semibold text-[#3E1A0E]">
                    {product.labSpecs.colorGrade}
                  </span>
                </div>
              </div>

              {/* Variant Picker */}
              <div className="mt-5">
                <p className="text-xs font-semibold text-[#3E1A0E]">اختر الوزن</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.variants.map((variant) => {
                    const selected = variant.id === activeVariant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`rounded-md border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer tabular-nums ${
                          selected
                            ? 'border-[#3E1A0E] bg-[#3E1A0E] text-[#F4DDD0]'
                            : 'border-[#3E1A0E]/20 text-[#3E1A0E] hover:border-[#3E1A0E]/60'
                        }`}
                      >
                        {variant.label} — {formatEGP(variant.priceEGP)}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Price & CTAs */}
            <div className="mt-7 border-t border-[#3E1A0E]/12 pt-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <span className="block text-xs text-[#3E1A0E]/55">الإجمالي</span>
                  <span className="font-mono-num text-2xl font-bold text-[#3E1A0E] tabular-nums">
                    {formatEGP(activeVariant.priceEGP * qty)}
                  </span>
                </div>

                {/* Quantity stepper */}
                <div className="flex items-center rounded-md border border-[#3E1A0E]/20 bg-[#F4DDD0]/50">
                  <button
                    type="button"
                    aria-label="زيادة الكمية"
                    onClick={() => setQty((n) => Math.min(20, n + 1))}
                    className="flex h-9 w-9 items-center justify-center text-[#3E1A0E] hover:bg-[#3E1A0E]/10 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                  <span className="font-mono-num w-9 text-center text-sm font-semibold text-[#3E1A0E]">
                    {qty}
                  </span>
                  <button
                    type="button"
                    aria-label="تقليل الكمية"
                    onClick={() => setQty((n) => Math.max(1, n - 1))}
                    className="flex h-9 w-9 items-center justify-center text-[#3E1A0E] hover:bg-[#3E1A0E]/10 cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={handleAdd}
                  className={`flex items-center justify-center gap-2 rounded-md px-4 py-3 text-sm font-semibold transition-colors cursor-pointer ${
                    addedFeedback
                      ? 'bg-[#992511] text-[#FAF0E9]'
                      : 'bg-[#3E1A0E] text-[#F4DDD0] hover:bg-[#522414]'
                  }`}
                >
                  {addedFeedback ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>تمت الإضافة للسلة</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" />
                      <span>أضف للسلة</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onBuyNow(product.id, activeVariant.id, qty)}
                  className="rounded-md border border-[#3E1A0E] bg-transparent px-4 py-3 text-sm font-semibold text-[#3E1A0E] transition-colors hover:bg-[#3E1A0E]/8 cursor-pointer"
                >
                  اطلب الآن
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
