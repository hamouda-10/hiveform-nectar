import React, { useEffect, useState } from 'react';
import {
  Banknote,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  QrCode,
  Smartphone,
  Wallet,
  X,
} from 'lucide-react';
import {
  GOVERNORATES,
  PAYMENT_METHODS,
  PRODUCTS,
  formatEGP,
  getCartTotals,
} from '../data/products';
import { CartItem, OrderRecord, PaymentMethodId } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  promoCode: string | null;
  onClose: () => void;
  onOrderConfirmed: (order: OrderRecord) => void;
}

const INSTAPAY_ADDRESS = 'hiveform@instapay';
const WALLET_NUMBER = '010 9482 7731';

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  items,
  promoCode,
  onClose,
  onOrderConfirmed,
}) => {
  const [step, setStep] = useState<'shipping' | 'payment' | 'confirmed'>('shipping');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [governorateId, setGovernorateId] = useState('cairo');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>('instapay');

  // Payment specific fields
  const [walletSender, setWalletSender] = useState('');
  const [instapayRef, setInstapayRef] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [fawryCode, setFawryCode] = useState('782 941 0532');

  const [error, setError] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (isOpen && step === 'confirmed' && items.length > 0) {
      setStep('shipping');
      setConfirmedOrder(null);
    }
    if (isOpen) {
      setError('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totals = getCartTotals(items, promoCode, governorateId, paymentMethod);

  const handleCopy = (key: string, value: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1500);
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || fullName.trim().length < 3) {
      setError('يرجى كتابة الاسم الكامل بشكل صحيح.');
      return;
    }
    if (!/^01[0125][0-9]{8}$/.test(phone.replace(/\s|-/g, ''))) {
      setError('يرجى إدخال رقم هاتف مصري صحيح يبدأ بـ 010 أو 011 أو 012 أو 015.');
      return;
    }
    if (!address.trim() || address.trim().length < 8) {
      setError('يرجى كتابة العنوان التفصيلي لتسهيل التوصيل.');
      return;
    }
    setError('');
    setFawryCode(
      `${Math.floor(700 + Math.random() * 299)} ${Math.floor(
        100 + Math.random() * 899
      )} ${Math.floor(1000 + Math.random() * 8999)}`
    );
    setStep('payment');
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    let paymentRef = '';

    if (paymentMethod === 'wallet') {
      if (!/^01[0125][0-9]{8}$/.test(walletSender.replace(/\s|-/g, ''))) {
        setError('يرجى إدخال رقم المحفظة المحوّل منها (11 رقم).');
        return;
      }
      paymentRef = `محفظة: ${walletSender.trim()}`;
    } else if (paymentMethod === 'instapay') {
      if (instapayRef.trim().length < 3) {
        setError('يرجى إدخال عنوان إنستاباي أو رقم العملية المرجعي.');
        return;
      }
      paymentRef = `إنستاباي: ${instapayRef.trim()}`;
    } else if (paymentMethod === 'card') {
      const digits = cardNumber.replace(/\D/g, '');
      if (digits.length < 12 || !cardName.trim() || cardExpiry.length < 4 || cardCvv.length < 3) {
        setError('يرجى استكمال بيانات البطاقة البنكية بشكل صحيح (تجريبي آمن).');
        return;
      }
      paymentRef = `بطاقة تنتهي بـ ${digits.slice(-4)}`;
    } else if (paymentMethod === 'fawry') {
      paymentRef = `كود فوري: ${fawryCode}`;
    } else {
      paymentRef = 'نقداً عند الاستلام';
    }

    setError('');

    const orderItems = items
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        const variant = product?.variants.find((v) => v.id === item.variantId);
        if (!product || !variant) return null;
        return {
          productName: `${product.name}`,
          variantLabel: variant.label,
          quantity: item.quantity,
          unitPrice: variant.priceEGP,
          image: product.image,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const newOrder: OrderRecord = {
      id: `HF-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toLocaleString('ar-EG', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      items: orderItems,
      customer: {
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        governorateName: totals.gov.name,
        address: address.trim(),
        notes: notes.trim() || undefined,
      },
      paymentMethod,
      paymentLabel: totals.paymentMethodInfo.label,
      paymentRef,
      subtotal: totals.subtotal,
      discount: totals.discount,
      shippingFee: totals.shippingFee,
      paymentFee: totals.paymentFee,
      total: totals.total,
      etaDays: totals.gov.etaDays,
      status:
        paymentMethod === 'fawry'
          ? 'في انتظار سداد كود فوري'
          : paymentMethod === 'cod'
            ? 'مؤكد — جارٍ التجهيز للشحن'
            : 'تم استلام طلب التحويل — قيد المراجعة',
    };

    setConfirmedOrder(newOrder);
    onOrderConfirmed(newOrder);
    setStep('confirmed');
  };

  const renderPaymentIcon = (id: PaymentMethodId) => {
    switch (id) {
      case 'cod':
        return <Banknote className="h-5 w-5" />;
      case 'instapay':
        return <QrCode className="h-5 w-5" />;
      case 'wallet':
        return <Smartphone className="h-5 w-5" />;
      case 'card':
        return <CreditCard className="h-5 w-5" />;
      case 'fawry':
        return <Wallet className="h-5 w-5" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#240E07]/65 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="إتمام الطلب والدفع"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative max-h-[94vh] w-full max-w-[920px] overflow-y-auto rounded-2xl border border-[#3E1A0E]/15 bg-[#FAF0E9] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#3E1A0E]/12 px-6 py-4 sm:px-8">
          <div>
            <h2 className="font-ruqaa text-3xl font-bold text-[#3E1A0E]">
              {step === 'confirmed' ? 'تم تأكيد طلبك بنجاح' : 'إتمام الطلب والدفع'}
            </h2>
            {step !== 'confirmed' && (
              <div className="mt-1 flex items-center gap-3 text-xs text-[#3E1A0E]/60">
                <span className={step === 'shipping' ? 'font-bold text-[#3E1A0E]' : ''}>
                  1. بيانات التوصيل
                </span>
                <span>←</span>
                <span className={step === 'payment' ? 'font-bold text-[#3E1A0E]' : ''}>
                  2. طريقة الدفع المحلية
                </span>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#3E1A0E]/15 text-[#3E1A0E] hover:bg-[#3E1A0E] hover:text-[#F4DDD0] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Confirmed Receipt */}
        {step === 'confirmed' && confirmedOrder ? (
          <div className="p-6 sm:p-10">
            <div className="mx-auto max-w-xl text-center">
              <CheckCircle2 className="mx-auto h-14 w-14 text-[#992511]" strokeWidth={1.5} />
              <h3 className="font-ruqaa mt-4 text-4xl font-bold text-[#3E1A0E]">
                شكراً لاختيارك هايف فورم
              </h3>
              <p className="mt-2 text-sm text-[#3E1A0E]/75">
                {confirmedOrder.status} · رقم الطلب:{' '}
                <span className="font-mono-num font-bold text-[#3E1A0E]">
                  {confirmedOrder.id}
                </span>
              </p>
            </div>

            <div className="mx-auto mt-8 max-w-2xl rounded-xl border border-[#3E1A0E]/14 bg-[#F4DDD0]/45 p-6">
              <div className="grid grid-cols-1 gap-4 border-b border-[#3E1A0E]/12 pb-5 text-sm sm:grid-cols-2">
                <div>
                  <span className="block text-xs text-[#3E1A0E]/55">العميل والتوصيل</span>
                  <p className="mt-1 font-semibold text-[#3E1A0E]">
                    {confirmedOrder.customer.fullName}
                  </p>
                  <p className="font-mono-num text-xs text-[#3E1A0E]/80">
                    {confirmedOrder.customer.phone}
                  </p>
                  <p className="mt-1 text-xs text-[#3E1A0E]/75">
                    {confirmedOrder.customer.governorateName} — {confirmedOrder.customer.address}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#992511]">
                    التوصيل المتوقع: {confirmedOrder.etaDays}
                  </p>
                </div>
                <div>
                  <span className="block text-xs text-[#3E1A0E]/55">طريقة الدفع</span>
                  <p className="mt-1 font-semibold text-[#3E1A0E]">
                    {confirmedOrder.paymentLabel}
                  </p>
                  <p className="mt-0.5 text-xs text-[#3E1A0E]/75">
                    {confirmedOrder.paymentRef}
                  </p>
                  <p className="mt-2 text-xs text-[#3E1A0E]/55">
                    تاريخ الطلب: {confirmedOrder.createdAt}
                  </p>
                </div>
              </div>

              <ul className="divide-y divide-[#3E1A0E]/10 py-3">
                {confirmedOrder.items.map((it, idx) => (
                  <li key={idx} className="flex items-center justify-between py-2.5 text-sm">
                    <div className="flex items-center gap-3">
                      <img
                        src={it.image}
                        alt={it.productName}
                        className="h-11 w-11 rounded-md object-cover border border-[#3E1A0E]/10"
                      />
                      <div>
                        <p className="font-medium text-[#3E1A0E]">{it.productName}</p>
                        <p className="text-xs text-[#3E1A0E]/60">
                          {it.variantLabel} × {it.quantity}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono-num font-semibold text-[#3E1A0E] tabular-nums">
                      {formatEGP(it.unitPrice * it.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="space-y-1.5 border-t border-[#3E1A0E]/12 pt-4 text-sm">
                <div className="flex justify-between text-[#3E1A0E]/75">
                  <span>المجموع الفرعي</span>
                  <span className="font-mono-num">{formatEGP(confirmedOrder.subtotal)}</span>
                </div>
                {confirmedOrder.discount > 0 && (
                  <div className="flex justify-between text-[#992511]">
                    <span>الخصم</span>
                    <span className="font-mono-num">- {formatEGP(confirmedOrder.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#3E1A0E]/75">
                  <span>الشحن ({confirmedOrder.customer.governorateName})</span>
                  <span className="font-mono-num">
                    {confirmedOrder.shippingFee === 0
                      ? 'مجاني'
                      : formatEGP(confirmedOrder.shippingFee)}
                  </span>
                </div>
                {confirmedOrder.paymentFee > 0 && (
                  <div className="flex justify-between text-[#3E1A0E]/75">
                    <span>رسوم الدفع عند الاستلام</span>
                    <span className="font-mono-num">{formatEGP(confirmedOrder.paymentFee)}</span>
                  </div>
                )}
                <div className="flex justify-between border-t border-[#3E1A0E]/12 pt-2.5 text-base font-bold text-[#3E1A0E]">
                  <span>الإجمالي المستحق</span>
                  <span className="font-mono-num">{formatEGP(confirmedOrder.total)}</span>
                </div>
              </div>
            </div>

            <div className="mt-7 text-center">
              <p className="mb-4 text-xs text-[#3E1A0E]/60">
                هذا نموذج شراء تفاعلي تجريبي؛ يتم حفظ طلبك محلياً في قائمة «طلباتي» داخل المتصفح.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="rounded-md bg-[#3E1A0E] px-8 py-3 text-sm font-semibold text-[#F4DDD0] hover:bg-[#522414] cursor-pointer"
              >
                العودة إلى المتجر
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Form Column */}
            <div className="p-6 sm:p-8 lg:col-span-7">
              {error && (
                <div className="mb-4 rounded-md border border-[#992511]/30 bg-[#992511]/8 px-4 py-3 text-xs font-medium text-[#992511]">
                  {error}
                </div>
              )}

              {step === 'shipping' ? (
                <form onSubmit={handleNextStep} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#3E1A0E]">
                      الاسم الكامل *
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="مثال: أحمد محمود عبد الرحمن"
                      className="mt-1.5 w-full rounded-md border border-[#3E1A0E]/20 bg-[#F4DDD0]/35 px-3.5 py-2.5 text-sm text-[#3E1A0E] focus:border-[#3E1A0E] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-[#3E1A0E]">
                        رقم الهاتف المحمول *
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="01012345678"
                        dir="ltr"
                        className="mt-1.5 w-full rounded-md border border-[#3E1A0E]/20 bg-[#F4DDD0]/35 px-3.5 py-2.5 text-right font-mono-num text-sm text-[#3E1A0E] focus:border-[#3E1A0E] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#3E1A0E]">
                        البريد الإلكتروني (اختياري)
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        dir="ltr"
                        className="mt-1.5 w-full rounded-md border border-[#3E1A0E]/20 bg-[#F4DDD0]/35 px-3.5 py-2.5 text-right text-sm text-[#3E1A0E] focus:border-[#3E1A0E] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#3E1A0E]">
                      المحافظة *
                    </label>
                    <select
                      value={governorateId}
                      onChange={(e) => setGovernorateId(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-[#3E1A0E]/20 bg-[#F4DDD0]/35 px-3.5 py-2.5 text-sm text-[#3E1A0E] focus:border-[#3E1A0E] focus:outline-none cursor-pointer"
                    >
                      {GOVERNORATES.map((gov) => (
                        <option key={gov.id} value={gov.id}>
                          {gov.name} — {formatEGP(gov.shippingFee)} ({gov.etaDays})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#3E1A0E]">
                      العنوان التفصيلي *
                    </label>
                    <textarea
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="المنطقة، اسم الشارع، رقم العمارة، الدور، الشقة، وأقرب علامة مميزة"
                      className="mt-1.5 w-full rounded-md border border-[#3E1A0E]/20 bg-[#F4DDD0]/35 px-3.5 py-2.5 text-sm text-[#3E1A0E] focus:border-[#3E1A0E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#3E1A0E]">
                      ملاحظات للمندوب (اختياري)
                    </label>
                    <input
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="مثال: الاتصال قبل الوصول بنصف ساعة"
                      className="mt-1.5 w-full rounded-md border border-[#3E1A0E]/20 bg-[#F4DDD0]/35 px-3.5 py-2.5 text-sm text-[#3E1A0E] focus:border-[#3E1A0E] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-2 w-full rounded-md bg-[#3E1A0E] py-3.5 text-sm font-semibold text-[#F4DDD0] hover:bg-[#522414] transition-colors cursor-pointer"
                  >
                    متابعة لاختيار طريقة الدفع
                  </button>
                </form>
              ) : (
                <form onSubmit={handleConfirmOrder} className="space-y-4">
                  <div className="space-y-2.5">
                    {PAYMENT_METHODS.map((pm) => {
                      const selected = paymentMethod === pm.id;
                      const feeNote =
                        pm.extraFee > 0 && !totals.qualifiesFreeShipping
                          ? `+ ${formatEGP(pm.extraFee)}`
                          : 'بدون رسوم';

                      return (
                        <button
                          key={pm.id}
                          type="button"
                          onClick={() => {
                            setPaymentMethod(pm.id);
                            setError('');
                          }}
                          className={`flex w-full items-start gap-3.5 rounded-xl border p-4 text-right transition-colors cursor-pointer ${
                            selected
                              ? 'border-[#3E1A0E] bg-[#F4DDD0]/75'
                              : 'border-[#3E1A0E]/15 bg-transparent hover:border-[#3E1A0E]/40'
                          }`}
                        >
                          <div
                            className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md ${
                              selected
                                ? 'bg-[#3E1A0E] text-[#F4DDD0]'
                                : 'bg-[#3E1A0E]/8 text-[#3E1A0E]'
                            }`}
                          >
                            {renderPaymentIcon(pm.id)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-bold text-[#3E1A0E]">
                                {pm.label}
                              </span>
                              <span className="font-mono-num shrink-0 text-[11px] text-[#3E1A0E]/65">
                                {feeNote}
                              </span>
                            </div>
                            <p className="mt-0.5 text-xs text-[#3E1A0E]/70">
                              {pm.subtitle}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Contextual payment details */}
                  <div className="rounded-xl border border-[#3E1A0E]/14 bg-[#F4DDD0]/50 p-4 text-sm">
                    <p className="text-xs leading-[1.7] text-[#3E1A0E]/80">
                      {totals.paymentMethodInfo.instructions}
                    </p>

                    {paymentMethod === 'instapay' && (
                      <div className="mt-3 space-y-3">
                        <div className="flex items-center justify-between rounded-md border border-[#3E1A0E]/15 bg-[#FAF0E9] px-3 py-2">
                          <div>
                            <span className="block text-[11px] text-[#3E1A0E]/55">
                              عنوان إنستاباي (IPA)
                            </span>
                            <span className="font-mono-num text-sm font-bold text-[#3E1A0E]">
                              {INSTAPAY_ADDRESS}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleCopy('ipa', INSTAPAY_ADDRESS)}
                            className="inline-flex items-center gap-1 rounded border border-[#3E1A0E]/20 px-2.5 py-1 text-xs text-[#3E1A0E] hover:bg-[#3E1A0E] hover:text-[#F4DDD0] cursor-pointer"
                          >
                            {copiedKey === 'ipa' ? (
                              <>
                                <Check className="h-3 w-3" />
                                تم النسخ
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" />
                                نسخ
                              </>
                            )}
                          </button>
                        </div>
                        <input
                          type="text"
                          value={instapayRef}
                          onChange={(e) => setInstapayRef(e.target.value)}
                          placeholder="عنوان إنستاباي المحوّل منه أو رقم المرجع"
                          className="w-full rounded-md border border-[#3E1A0E]/20 bg-[#FAF0E9] px-3 py-2 text-xs text-[#3E1A0E] focus:border-[#3E1A0E] focus:outline-none"
                        />
                      </div>
                    )}

                    {paymentMethod === 'wallet' && (
                      <div className="mt-3 space-y-3">
                        <div className="flex items-center justify-between rounded-md border border-[#3E1A0E]/15 bg-[#FAF0E9] px-3 py-2">
                          <div>
                            <span className="block text-[11px] text-[#3E1A0E]/55">
                              رقم المحفظة الرسمية (فودافون كاش)
                            </span>
                            <span
                              dir="ltr"
                              className="font-mono-num text-sm font-bold text-[#3E1A0E]"
                            >
                              {WALLET_NUMBER}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleCopy('wallet', WALLET_NUMBER.replace(/\s/g, ''))}
                            className="inline-flex items-center gap-1 rounded border border-[#3E1A0E]/20 px-2.5 py-1 text-xs text-[#3E1A0E] hover:bg-[#3E1A0E] hover:text-[#F4DDD0] cursor-pointer"
                          >
                            {copiedKey === 'wallet' ? (
                              <>
                                <Check className="h-3 w-3" />
                                تم النسخ
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" />
                                نسخ
                              </>
                            )}
                          </button>
                        </div>
                        <input
                          type="tel"
                          value={walletSender}
                          onChange={(e) => setWalletSender(e.target.value)}
                          placeholder="رقم المحفظة التي تم التحويل منها (11 رقم)"
                          dir="ltr"
                          className="w-full rounded-md border border-[#3E1A0E]/20 bg-[#FAF0E9] px-3 py-2 text-right font-mono-num text-xs text-[#3E1A0E] focus:border-[#3E1A0E] focus:outline-none"
                        />
                      </div>
                    )}

                    {paymentMethod === 'card' && (
                      <div className="mt-3 space-y-2.5">
                        <input
                          type="text"
                          value={cardName}
                          onChange={(e) => setCardName(e.target.value)}
                          placeholder="الاسم كما هو مدوّن على البطاقة"
                          className="w-full rounded-md border border-[#3E1A0E]/20 bg-[#FAF0E9] px-3 py-2 text-xs text-[#3E1A0E] focus:border-[#3E1A0E] focus:outline-none"
                        />
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          placeholder="XXXX XXXX XXXX XXXX"
                          dir="ltr"
                          maxLength={19}
                          className="w-full rounded-md border border-[#3E1A0E]/20 bg-[#FAF0E9] px-3 py-2 text-right font-mono-num text-xs text-[#3E1A0E] focus:border-[#3E1A0E] focus:outline-none"
                        />
                        <div className="grid grid-cols-2 gap-2.5">
                          <input
                            type="text"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            placeholder="MM/YY"
                            dir="ltr"
                            maxLength={5}
                            className="w-full rounded-md border border-[#3E1A0E]/20 bg-[#FAF0E9] px-3 py-2 text-right font-mono-num text-xs text-[#3E1A0E] focus:border-[#3E1A0E] focus:outline-none"
                          />
                          <input
                            type="text"
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value)}
                            placeholder="CVV"
                            dir="ltr"
                            maxLength={4}
                            className="w-full rounded-md border border-[#3E1A0E]/20 bg-[#FAF0E9] px-3 py-2 text-right font-mono-num text-xs text-[#3E1A0E] focus:border-[#3E1A0E] focus:outline-none"
                          />
                        </div>
                      </div>
                    )}

                    {paymentMethod === 'fawry' && (
                      <div className="mt-3 flex items-center justify-between rounded-md border border-[#3E1A0E]/15 bg-[#FAF0E9] px-3 py-2.5">
                        <div>
                          <span className="block text-[11px] text-[#3E1A0E]/55">
                            كود السداد المرجعي في فوري (صالح 24 ساعة)
                          </span>
                          <span
                            dir="ltr"
                            className="font-mono-num text-base font-bold text-[#992511]"
                          >
                            {fawryCode}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy('fawry', fawryCode.replace(/\s/g, ''))}
                          className="inline-flex items-center gap-1 rounded border border-[#3E1A0E]/20 px-2.5 py-1 text-xs text-[#3E1A0E] hover:bg-[#3E1A0E] hover:text-[#F4DDD0] cursor-pointer"
                        >
                          {copiedKey === 'fawry' ? (
                            <>
                              <Check className="h-3 w-3" />
                              تم النسخ
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              نسخ
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setStep('shipping')}
                      className="rounded-md border border-[#3E1A0E]/25 px-5 py-3 text-sm font-medium text-[#3E1A0E] hover:bg-[#3E1A0E]/8 cursor-pointer"
                    >
                      رجوع
                    </button>
                    <button
                      type="submit"
                      className="flex-1 rounded-md bg-[#3E1A0E] py-3 text-sm font-semibold text-[#F4DDD0] hover:bg-[#522414] transition-colors cursor-pointer"
                    >
                      تأكيد الطلب ({formatEGP(totals.total)})
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Order Summary Column */}
            <div className="border-t border-[#3E1A0E]/12 bg-[#F4DDD0]/40 p-6 sm:p-8 lg:col-span-5 lg:border-t-0 lg:border-r">
              <h3 className="font-ruqaa text-2xl font-bold text-[#3E1A0E]">ملخص الطلب</h3>
              <ul className="mt-4 divide-y divide-[#3E1A0E]/10">
                {items.map((item) => {
                  const product = PRODUCTS.find((p) => p.id === item.productId);
                  const variant = product?.variants.find((v) => v.id === item.variantId);
                  if (!product || !variant) return null;
                  return (
                    <li
                      key={`${item.productId}-${item.variantId}`}
                      className="flex items-center justify-between gap-3 py-3 text-sm"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={product.image}
                          alt={product.imageAlt}
                          className="h-12 w-12 shrink-0 rounded-md object-cover border border-[#3E1A0E]/10"
                        />
                        <div className="min-w-0">
                          <p className="truncate font-medium text-[#3E1A0E]">
                            {product.name}
                          </p>
                          <p className="text-xs text-[#3E1A0E]/60">
                            {variant.label} × {item.quantity}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono-num shrink-0 font-semibold text-[#3E1A0E] tabular-nums">
                        {formatEGP(variant.priceEGP * item.quantity)}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-4 space-y-2 border-t border-[#3E1A0E]/12 pt-4 text-sm">
                <div className="flex justify-between text-[#3E1A0E]/75">
                  <span>المجموع الفرعي</span>
                  <span className="font-mono-num tabular-nums">{formatEGP(totals.subtotal)}</span>
                </div>
                {totals.discount > 0 && (
                  <div className="flex justify-between text-[#992511]">
                    <span>خصم ({promoCode})</span>
                    <span className="font-mono-num tabular-nums">
                      - {formatEGP(totals.discount)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-[#3E1A0E]/75">
                  <span>الشحن ({totals.gov.name})</span>
                  <span className="font-mono-num tabular-nums">
                    {totals.shippingFee === 0 ? 'مجاني' : formatEGP(totals.shippingFee)}
                  </span>
                </div>
                {totals.paymentFee > 0 && (
                  <div className="flex justify-between text-[#3E1A0E]/75">
                    <span>رسوم الدفع عند الاستلام</span>
                    <span className="font-mono-num tabular-nums">
                      {formatEGP(totals.paymentFee)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between border-t border-[#3E1A0E]/15 pt-3 text-lg font-bold text-[#3E1A0E]">
                  <span>الإجمالي النهائي</span>
                  <span className="font-mono-num tabular-nums">{formatEGP(totals.total)}</span>
                </div>
              </div>

              <p className="mt-5 text-[11px] leading-[1.7] text-[#3E1A0E]/60">
                موعد التوصيل التقديري: {totals.gov.etaDays}. تُحفظ كل المعاملات في تجربة
                عرض تفاعلية بالجنيه المصري.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
