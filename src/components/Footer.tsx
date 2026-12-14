import React from 'react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenCart: () => void;
  onOpenOrders: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenCart,
  onOpenOrders,
}) => {
  return (
    <footer
      id="contact"
      className="border-t border-[#3E1A0E]/15 bg-[#3E1A0E] py-14 text-[#F4DDD0]"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="font-ruqaa flex h-8 w-9 items-center justify-center border border-[#F4DDD0]/50 text-xl font-bold">
                هـ
              </span>
              <span className="font-ruqaa text-3xl font-bold">هايف فورم</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-[1.8] text-[#F4DDD0]/75">
              استوديو علمي ومتجر متخصص في العسل المصري الخام ومنتجات الخلية النقية.
              المعادي، القاهرة — جمهورية مصر العربية.
            </p>
            <p className="font-mono-num mt-3 text-xs text-[#F4DDD0]/60" dir="ltr">
              hello@hiveform.eg · +20 10 9482 7731
            </p>
          </div>

          {/* Links */}
          <div className="md:col-span-3">
            <h3 className="font-ruqaa text-xl font-bold text-[#FAF0E9]">أقسام الموقع</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F4DDD0]/75">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('hero')}
                  className="hover:text-[#FAF0E9] transition-colors cursor-pointer"
                >
                  الرئيسية والرحيق
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="hover:text-[#FAF0E9] transition-colors cursor-pointer"
                >
                  متجر العسل الخام
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('story')}
                  className="hover:text-[#FAF0E9] transition-colors cursor-pointer"
                >
                  علم النحل والقصة
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="hover:text-[#FAF0E9] transition-colors cursor-pointer"
                >
                  سلة المشتريات
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenOrders}
                  className="hover:text-[#FAF0E9] transition-colors cursor-pointer"
                >
                  طلباتي السابقة
                </button>
              </li>
            </ul>
          </div>

          {/* Local Payment Methods */}
          <div className="md:col-span-4">
            <h3 className="font-ruqaa text-xl font-bold text-[#FAF0E9]">
              وسائل الدفع المحلية المعتمدة
            </h3>
            <p className="mt-4 text-sm leading-[1.9] text-[#F4DDD0]/78">
              الدفع عند الاستلام · إنستاباي (InstaPay) · فودافون كاش والمحافظ
              الإلكترونية · فوري باي · بطاقات ميزة وفيزا وماستركارد بالجنيه المصري.
            </p>
            <p className="mt-3 text-xs text-[#F4DDD0]/55">
              توصيل مبرد وسريع خلال 24 ساعة داخل القاهرة والجيزة، ومن 1 إلى 4 أيام
              عمل لجميع محافظات مصر.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#F4DDD0]/14 pt-6 text-xs text-[#F4DDD0]/55 sm:flex-row">
          <p>© {new Date().getFullYear()} هايف فورم — جميع الحقوق محفوظة.</p>
          <p>جنيه مصري (EGP) · جودة موثقة معملياً</p>
        </div>
      </div>
    </footer>
  );
};
