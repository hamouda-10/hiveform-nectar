import React, { useEffect } from 'react';
import { ClipboardList, X } from 'lucide-react';
import { formatEGP } from '../data/products';
import { OrderRecord } from '../types';

interface OrdersModalProps {
  isOpen: boolean;
  orders: OrderRecord[];
  onClose: () => void;
}

export const OrdersModal: React.FC<OrdersModalProps> = ({ isOpen, orders, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#240E07]/60 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="سجل الطلبات السابقة"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative max-h-[88vh] w-full max-w-[680px] overflow-y-auto rounded-2xl border border-[#3E1A0E]/15 bg-[#FAF0E9] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#3E1A0E]/12 px-6 py-4">
          <h2 className="font-ruqaa text-3xl font-bold text-[#3E1A0E]">طلباتي السابقة</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#3E1A0E]/15 text-[#3E1A0E] hover:bg-[#3E1A0E] hover:text-[#F4DDD0] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
          {orders.length === 0 ? (
            <div className="py-12 text-center">
              <ClipboardList className="mx-auto h-11 w-11 stroke-[1.3] text-[#3E1A0E]/35" />
              <p className="font-ruqaa mt-3 text-2xl text-[#3E1A0E]">لا توجد طلبات مسجلة بعد</p>
              <p className="mt-1.5 text-sm text-[#3E1A0E]/68">
                عند إتمام أي طلب سيظهر لك هنا مع تفاصيل التوصيل وإيصال الدفع.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-xl border border-[#3E1A0E]/14 bg-[#F4DDD0]/40 p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#3E1A0E]/10 pb-3">
                    <div>
                      <span className="font-mono-num text-sm font-bold text-[#3E1A0E]">
                        {order.id}
                      </span>
                      <span className="mx-2 text-[#3E1A0E]/30">·</span>
                      <span className="text-xs text-[#3E1A0E]/65">{order.createdAt}</span>
                    </div>
                    <span className="text-xs font-semibold text-[#992511]">
                      {order.status}
                    </span>
                  </div>

                  <ul className="my-3 space-y-1.5 text-sm text-[#3E1A0E]/82">
                    {order.items.map((it, idx) => (
                      <li key={idx} className="flex justify-between">
                        <span>
                          {it.productName} ({it.variantLabel}) × {it.quantity}
                        </span>
                        <span className="font-mono-num">
                          {formatEGP(it.unitPrice * it.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#3E1A0E]/10 pt-3 text-xs text-[#3E1A0E]/70">
                    <span>
                      {order.paymentLabel} · {order.customer.governorateName}
                    </span>
                    <span className="font-mono-num text-sm font-bold text-[#3E1A0E]">
                      الإجمالي: {formatEGP(order.total)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
