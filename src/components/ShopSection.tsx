import React, { useMemo, useState } from 'react';
import { Check, Eye, Search, ShoppingBag } from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD, PRODUCTS, formatEGP } from '../data/products';
import { Product, ProductCategory } from '../types';

interface ShopSectionProps {
  onAddToCart: (productId: string, variantId: string, quantity?: number) => void;
  onSelectProduct: (product: Product) => void;
}

const CATEGORIES: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'جميع المنتجات' },
  { id: 'monofloral', label: 'عسل أحادي الزهرة' },
  { id: 'hive', label: 'منتجات الخلية' },
  { id: 'sets', label: 'مجموعات التذوق' },
];

type SortMode = 'popular' | 'price-asc' | 'price-desc';

export const ShopSection: React.FC<ShopSectionProps> = ({
  onAddToCart,
  onSelectProduct,
}) => {
  const [category, setCategory] = useState<ProductCategory>('all');
  const [sortBy, setSortBy] = useState<SortMode>('popular');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    PRODUCTS.forEach((p) => {
      initial[p.id] = p.variants[Math.min(1, p.variants.length - 1)].id;
    });
    return initial;
  });
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const catMatch = category === 'all' || p.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q)
      );
    });

    const getMinPrice = (p: Product) => Math.min(...p.variants.map((v) => v.priceEGP));

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return getMinPrice(a) - getMinPrice(b);
      if (sortBy === 'price-desc') return getMinPrice(b) - getMinPrice(a);
      return b.popularScore - a.popularScore;
    });
  }, [category, searchQuery, sortBy]);

  const handleQuickAdd = (product: Product) => {
    const variantId = selectedVariants[product.id] ?? product.variants[0].id;
    onAddToCart(product.id, variantId, 1);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1100);
  };

  return (
    <section
      id="shop"
      className="relative bg-[#FAF0E9] py-20 sm:py-24 border-t border-[#3E1A0E]/12"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Section header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.08em] text-[#992511]">
              مختبر ومتجر هايف فورم · أسعار شاملة داخل مصر
            </p>
            <h2 className="font-ruqaa mt-2 text-[clamp(34px,4.2vw,54px)] leading-[1.15] font-bold text-[#3E1A0E]">
              مجموعة الرحيق المختارة
            </h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#3E1A0E]/75">
              إصدارات محدودة من العسل الخام ومنتجات الخلية المصرية النقية، مفحوصة معملياً
              ومعبأة على البارد في زجاج يحفظ عبير الزهرة الأول.
            </p>
          </div>

          <div className="border-t border-[#3E1A0E]/15 pt-4 text-sm text-[#3E1A0E]/80 md:border-t-0 md:border-r md:pt-0 md:pr-6">
            <p className="font-semibold text-[#3E1A0E]">
              شحن مجاني للطلبات فوق{' '}
              <span className="font-mono-num">{formatEGP(FREE_SHIPPING_THRESHOLD)}</span>
            </p>
            <p className="mt-1 text-xs text-[#3E1A0E]/65">
              دفع عند الاستلام · إنستاباي · فودافون كاش · فوري · ميزة
            </p>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="mt-12 flex flex-col gap-4 border-y border-[#3E1A0E]/12 py-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Interactive category tabs */}
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="تصنيفات المنتجات">
            {CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat.id)}
                  className={`px-4 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap rounded-md ${
                    active
                      ? 'bg-[#3E1A0E] text-[#F4DDD0]'
                      : 'text-[#3E1A0E]/75 hover:bg-[#3E1A0E]/8 hover:text-[#3E1A0E]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Search & Sort */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#3E1A0E]/45" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث عن نوع عسل أو منطقة..."
                aria-label="ابحث في المنتجات"
                className="w-full rounded-md border border-[#3E1A0E]/18 bg-[#F4DDD0]/45 py-2 pr-9 pl-3 text-sm text-[#3E1A0E] placeholder:text-[#3E1A0E]/45 focus:border-[#3E1A0E] focus:outline-none sm:w-56"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortMode)}
              aria-label="ترتيب المنتجات"
              className="rounded-md border border-[#3E1A0E]/18 bg-[#F4DDD0]/45 px-3 py-2 text-sm text-[#3E1A0E] focus:border-[#3E1A0E] focus:outline-none cursor-pointer"
            >
              <option value="popular">الأكثر مبيعاً</option>
              <option value="price-asc">السعر: من الأقل للأعلى</option>
              <option value="price-desc">السعر: من الأعلى للأقل</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-16 rounded-lg border border-[#3E1A0E]/12 bg-[#F4DDD0]/40 p-12 text-center">
            <p className="font-ruqaa text-3xl text-[#3E1A0E]">لا توجد نتائج مطابقة</p>
            <p className="mt-2 text-sm text-[#3E1A0E]/70">
              جرب البحث بكلمة أخرى أو إعادة ضبط التصنيف لعرض كل المنتجات.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setSearchQuery('');
              }}
              className="mt-5 rounded-md bg-[#3E1A0E] px-5 py-2.5 text-sm font-medium text-[#F4DDD0] transition-opacity hover:opacity-90 cursor-pointer"
            >
              عرض جميع المنتجات
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const activeVariantId =
                selectedVariants[product.id] ?? product.variants[0].id;
              const activeVariant =
                product.variants.find((v) => v.id === activeVariantId) ??
                product.variants[0];
              const isAdded = justAddedId === product.id;

              return (
                <article
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#3E1A0E]/10 bg-[#F4DDD0]/42 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(62,26,14,0.08)]"
                >
                  {/* Product image 4:3 */}
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#E8CEBD] text-right cursor-pointer"
                    aria-label={`عرض تفاصيل ${product.name}`}
                  >
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#3E1A0E]/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <span className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-md bg-[#FAF0E9]/92 px-3 py-1.5 text-xs font-medium text-[#3E1A0E] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                      <Eye className="h-3.5 w-3.5" />
                      التفاصيل
                    </span>
                  </button>

                  {/* Product info */}
                  <div className="flex flex-1 flex-col p-5">
                    {/* Unboxed clean metadata row */}
                    <div className="flex items-center justify-between gap-2 text-xs text-[#3E1A0E]/60">
                      <span className="truncate">
                        {product.categoryLabel} · {product.origin}
                      </span>
                      <span className="font-mono-num shrink-0 text-[#3E1A0E]/50">
                        {product.code}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="mt-2 text-right cursor-pointer"
                    >
                      <h3 className="font-ruqaa text-[28px] leading-[1.2] font-bold text-[#3E1A0E] transition-colors group-hover:text-[#992511]">
                        {product.name}
                      </h3>
                    </button>

                    <p className="mt-1 text-xs font-medium text-[#992511]/90">
                      {product.tag ? `${product.tag} · ` : ''}
                      {product.subtitle}
                    </p>

                    <p className="mt-2.5 text-sm leading-[1.65] text-[#3E1A0E]/75 line-clamp-2">
                      {product.shortDesc}
                    </p>

                    {/* Weight variants selector */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {product.variants.map((variant) => {
                        const selected = variant.id === activeVariant.id;
                        return (
                          <button
                            key={variant.id}
                            type="button"
                            onClick={() =>
                              setSelectedVariants((prev) => ({
                                ...prev,
                                [product.id]: variant.id,
                              }))
                            }
                            className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                              selected
                                ? 'border-[#3E1A0E] bg-[#3E1A0E] text-[#F4DDD0]'
                                : 'border-[#3E1A0E]/18 bg-transparent text-[#3E1A0E]/80 hover:border-[#3E1A0E]/50'
                            }`}
                          >
                            {variant.label}
                          </button>
                        );
                      })}
                    </div>

                    {/* Baseline aligned price + add to cart */}
                    <div className="mt-auto pt-5">
                      <div className="flex items-center justify-between gap-3 border-t border-[#3E1A0E]/10 pt-4">
                      <div>
                        <span className="block text-[11px] text-[#3E1A0E]/55">
                          السعر شامل الضريبة
                        </span>
                        <span className="font-mono-num text-lg font-bold text-[#3E1A0E] tabular-nums">
                          {formatEGP(activeVariant.priceEGP)}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleQuickAdd(product)}
                        className={`inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-xs font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap ${
                          isAdded
                            ? 'bg-[#992511] text-[#FAF0E9]'
                            : 'bg-[#3E1A0E] text-[#F4DDD0] hover:bg-[#522414]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>تمت الإضافة</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="h-3.5 w-3.5" />
                            <span>أضف للسلة</span>
                          </>
                        )}
                      </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Quiet local payment reassurance strip */}
        <div className="mt-16 grid grid-cols-1 gap-6 border-t border-[#3E1A0E]/12 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-ruqaa text-2xl font-bold text-[#3E1A0E]">فودافون كاش وإنستاباي</p>
            <p className="mt-1 text-xs leading-[1.65] text-[#3E1A0E]/70">
              تحويل محلي فوري بدون أي رسوم إضافية مع تأكيد مباشر لطلبك.
            </p>
          </div>
          <div>
            <p className="font-ruqaa text-2xl font-bold text-[#3E1A0E]">الدفع عند الاستلام</p>
            <p className="mt-1 text-xs leading-[1.65] text-[#3E1A0E]/70">
              متاح في جميع المحافظات المصرية مع حق المعاينة قبل السداد.
            </p>
          </div>
          <div>
            <p className="font-ruqaa text-2xl font-bold text-[#3E1A0E]">فوري والبطاقات البنكية</p>
            <p className="mt-1 text-xs leading-[1.65] text-[#3E1A0E]/70">
              ادفع عبر بطاقات ميزة وفيزا وماستركارد أو كود سداد فوري.
            </p>
          </div>
          <div>
            <p className="font-ruqaa text-2xl font-bold text-[#3E1A0E]">ضمان النقاء المعملي</p>
            <p className="mt-1 text-xs leading-[1.65] text-[#3E1A0E]/70">
              كل دفعة موثقة بشهادة تحليل للرطوبة ونسبة حبوب اللقاح.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
