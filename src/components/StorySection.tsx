import React from 'react';

interface StorySectionProps {
  onOpenFilm: () => void;
  onExploreShop: () => void;
}

const PILLARS = [
  {
    num: '01',
    title: 'رصد نباتي وموسمي دقيق',
    desc: 'نتتبع مواسم إزهار السدر وحبة البركة والبرسيم في وديان سيناء والدلتا والواحات، لنقطف كل عسل في ذروة تركيزه الطبيعي.',
  },
  {
    num: '02',
    title: 'فرز وتعبئة على البارد',
    desc: 'لا يتعرض عسل هايف فورم لأي تسخين أو بسترة، فتظل الإنزيمات النشطة والعطور الزهرية الطيّارة كاملة كما خرجت من الخلية.',
  },
  {
    num: '03',
    title: 'حفظ في زجاج مختبري',
    desc: 'يُختم كل برطمان بأغطية كروم محكمة داخل زجاج نقي يمنع تفاعل الأحماض الطبيعية ويحفظ النقاء حتى آخر قطرة.',
  },
];

export const StorySection: React.FC<StorySectionProps> = ({
  onOpenFilm,
  onExploreShop,
}) => {
  return (
    <section
      id="story"
      className="relative border-t border-[#3E1A0E]/12 bg-[#F4DDD0] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
          {/* Editorial copy column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-medium tracking-[0.08em] text-[#992511]">
                فلسفة المختبر · رحلة الرحيق
              </p>
              <h2 className="font-ruqaa mt-2 text-[clamp(34px,4vw,52px)] leading-[1.15] font-bold text-[#3E1A0E]">
                علم النحل بهدوءٍ ودقة
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-[1.8] text-[#3E1A0E]/78">
                نترك للخلية حصتها الكاملة لعبور الشتاء، ونأخذ فقط الفائض الموسمي النقي.
                كل إصدار يحمل رقماً تسلسلياً يوثق منطقته الزراعية ودرجة رطوبته ولونه
                على مقياس العنبر العالمي.
              </p>
            </div>

            <div className="mt-10 divide-y divide-[#3E1A0E]/12 border-y border-[#3E1A0E]/12">
              {PILLARS.map((pillar) => (
                <div key={pillar.num} className="flex gap-5 py-5">
                  <span className="font-mono-num pt-1 text-sm text-[#992511]">
                    {pillar.num}
                  </span>
                  <div>
                    <h3 className="font-ruqaa text-2xl font-bold text-[#3E1A0E]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm leading-[1.7] text-[#3E1A0E]/75">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreShop}
                className="rounded-md bg-[#3E1A0E] px-6 py-3 text-sm font-semibold text-[#F4DDD0] transition-colors hover:bg-[#522414] cursor-pointer"
              >
                تسوق إصدارات الموسم
              </button>
              <button
                type="button"
                onClick={onOpenFilm}
                className="rounded-md border border-[#3E1A0E]/30 px-6 py-3 text-sm font-medium text-[#3E1A0E] transition-colors hover:border-[#3E1A0E] cursor-pointer"
              >
                مشاهدة فيلم الرحيق
              </button>
            </div>
          </div>

          {/* Visual & Hive Metrics Column */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="relative flex-1 overflow-hidden rounded-xl border border-[#3E1A0E]/12 bg-[#3E1A0E] min-h-[280px]">
              <div
                className="hive-pour-crop h-full w-full opacity-95"
                role="img"
                aria-label="لحظة سكب عسل عنبري كثيف داخل استوديو هايف فورم"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3E1A0E]/82 via-[#3E1A0E]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-[#F4DDD0]">
                <p className="font-mono-num text-xs text-[#F4DDD0]/70">
                  ARCHIVE NO. 05 — 2026
                </p>
                <p className="font-ruqaa mt-1 text-3xl leading-tight font-bold">
                  «نستمع إلى النحل قبل أن نفتح الخلية»
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-[#3E1A0E]/15 pt-5 text-center">
              <div>
                <p className="font-mono-num text-2xl font-bold text-[#3E1A0E] tabular-nums">
                  40+
                </p>
                <p className="mt-1 text-xs text-[#3E1A0E]/68">خلية برية مُراقبة</p>
              </div>
              <div>
                <p className="font-mono-num text-2xl font-bold text-[#3E1A0E] tabular-nums">
                  100%
                </p>
                <p className="mt-1 text-xs text-[#3E1A0E]/68">خام غير مبستر</p>
              </div>
              <div>
                <p className="font-mono-num text-2xl font-bold text-[#3E1A0E] tabular-nums">
                  24h
                </p>
                <p className="mt-1 text-xs text-[#3E1A0E]/68">توصيل القاهرة والجيزة</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
