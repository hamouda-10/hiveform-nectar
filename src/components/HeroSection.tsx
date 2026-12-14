import React, { useEffect, useState } from 'react';
import { ShoppingBag, ClipboardList } from 'lucide-react';
import { HoneyCanvas } from './HoneyCanvas';

interface HeroSectionProps {
  cartCount: number;
  ordersCount: number;
  onOpenCart: () => void;
  onOpenOrders: () => void;
  onOpenFilm: () => void;
  onNavigate: (sectionId: string) => void;
}

const MENU_ITEMS = [
  { id: 'hero', label: 'الرئيسية' },
  { id: 'hero', label: 'الرحيق', active: true },
  { id: 'shop', label: 'المتجر' },
  { id: 'story', label: 'علم النحل' },
  { id: 'contact', label: 'تواصل معنا' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  cartCount,
  ordersCount,
  onOpenCart,
  onOpenOrders,
  onOpenFilm,
  onNavigate,
}) => {
  const [ready, setReady] = useState(false);
  const [stageScale, setStageScale] = useState(1);
  const [isPortrait, setIsPortrait] = useState(false);

  useEffect(() => {
    const updateScale = () => {
      const w = window.innerWidth;
      const h = Math.max(window.innerHeight, 620);
      const portrait = w / h < 1;
      setIsPortrait(portrait);
      const s = portrait
        ? Math.min(w / 760, (h * 0.64) / 900)
        : Math.min(w / 1440, h / 900);
      setStageScale(s);
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  useEffect(() => {
    let done = false;
    const trigger = () => {
      if (done) return;
      done = true;
      requestAnimationFrame(() => setReady(true));
    };

    const timer = window.setTimeout(trigger, 1100);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(trigger).catch(trigger);
    } else {
      trigger();
    }

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section
      id="hero"
      className={`hive-hero-bg relative w-full overflow-hidden select-none ${
        ready ? 'ready' : ''
      }`}
      style={{ height: '100svh', minHeight: '620px', maxHeight: '1080px' }}
    >
      {/* Fixed 1440x900 artboard scaled to viewport, flush with bottom edge */}
      <div
        className="pointer-events-none absolute bottom-0 left-1/2"
        style={{
          width: '1440px',
          height: '900px',
          transform: `translateX(-50%) scale(${stageScale})`,
          transformOrigin: '50% 100%',
        }}
        dir="ltr"
      >
        {/* Giant two-part Arabic Ruq'ah calligraphy behind the honey */}
        <span
          className="wd font-ruqaa absolute whitespace-nowrap text-[#3E1A0E]"
          style={{
            ['--d' as string]: '0.15s',
            fontSize: isPortrait ? '138px' : '192px',
            lineHeight: 1,
            fontWeight: 700,
            left: isPortrait ? '810px' : '875px',
            top: isPortrait ? '170px' : '175px',
          }}
        >
          رحيق
        </span>

        <span
          className="wd font-ruqaa absolute whitespace-nowrap text-[#3E1A0E]"
          style={{
            ['--d' as string]: '0.30s',
            fontSize: isPortrait ? '132px' : '184px',
            lineHeight: 1,
            fontWeight: 700,
            left: isPortrait ? '250px' : '170px',
            top: isPortrait ? '495px' : '400px',
          }}
        >
          العنبر
        </span>

        {/* Live WebGL keyed honey video canvas */}
        <HoneyCanvas
          scale={stageScale}
          className="absolute"
          style={{ left: '0px', top: '90px', width: '1440px', height: '810px' }}
          ariaLabel="كتلة عسل عنبرية سائلة تطفو فوق قاعدة كروم وتحملها خيوط سوداء"
        />

        {/* Frosted glass "05" tag overlapping the honey edge */}
        <div
          className="wd hive-glass-tag absolute flex items-center justify-center rounded-[14px]"
          style={{
            ['--d' as string]: '0.55s',
            width: '174px',
            height: '110px',
            left: isPortrait ? '670px' : '768px',
            top: isPortrait ? '468px' : '500px',
          }}
        >
          <span
            className="font-mono-num text-[76px] leading-none tracking-[0.02em]"
            style={{ color: 'rgba(255, 236, 224, 0.72)' }}
          >
            05
          </span>
        </div>
      </div>

      {/* Subtle bottom seam blend into page canvas */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
        style={{
          background:
            'linear-gradient(to bottom, rgba(244,221,208,0) 0%, rgba(244,221,208,0.65) 100%)',
        }}
      />

      {/* HUD UI Layer */}
      <div className="pointer-events-none absolute inset-0 z-10">
        {/* Top Right (RTL Start): Logo Lockup */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('hero');
          }}
          aria-label="هايف فورم الرئيسية"
          className="rv pointer-events-auto absolute top-6 right-5 flex items-center gap-3 sm:top-9 sm:right-10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3E1A0E]"
          style={{ ['--d' as string]: '0.10s' }}
        >
          <span className="font-ruqaa flex h-8 w-9 items-center justify-center border-[1.3px] border-[#3E1A0E] text-xl leading-none font-bold text-[#3E1A0E]">
            هـ
          </span>
          <span className="font-ruqaa text-2xl leading-none font-bold text-[#3E1A0E] sm:text-[26px]">
            هايف فورم
          </span>
        </a>

        {/* Top Center: Title */}
        <div
          className="rv-center absolute left-1/2 top-24 text-center sm:top-7"
          style={{ ['--d' as string]: '0.20s' }}
        >
          <h1 className="font-ruqaa text-[clamp(28px,3.2vw,46px)] leading-[1.08] font-bold text-[#3E1A0E]">
            ساعة الذهب
          </h1>
          <p className="mt-1.5 text-[12px] tracking-[0.12em] text-[#3E1A0E]/80">
            ٢٧ فبراير · قطفة الموسم
          </p>
          <svg
            viewBox="0 0 24 24"
            className="mx-auto mt-2 h-5 w-5 fill-[#3E1A0E]"
            aria-hidden="true"
          >
            <path d="M12 2.2l2.8 6.1 6.7.7-5 4.5 1.4 6.6L12 16.8 6.1 20.1l1.4-6.6-5-4.5 6.7-.7L12 2.2z" />
          </svg>
        </div>

        {/* Top Left (RTL End): Corner-bracket Action Box (Cart + Orders) */}
        <div
          className="rv hive-brackets pointer-events-auto absolute top-6 left-5 flex h-10 items-center gap-3 px-4 sm:top-9 sm:left-10 sm:h-11 sm:gap-4 sm:px-5"
          style={{ ['--d' as string]: '0.25s' }}
        >
          <button
            type="button"
            onClick={onOpenOrders}
            className="relative flex items-center gap-1.5 text-xs font-medium text-[#3E1A0E] transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3E1A0E] cursor-pointer whitespace-nowrap"
            aria-label="طلباتي السابقة"
            title="طلباتي السابقة"
          >
            <ClipboardList className="h-4 w-4 stroke-[1.7]" />
            <span className="hidden sm:inline">طلباتي</span>
            {ordersCount > 0 && (
              <span className="font-mono-num text-[11px] text-[#992511]">
                ({ordersCount})
              </span>
            )}
          </button>
          <span className="h-4 w-px bg-[#3E1A0E]/25" aria-hidden="true" />
          <button
            type="button"
            onClick={onOpenCart}
            className="relative flex items-center gap-1.5 text-xs font-semibold text-[#3E1A0E] transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3E1A0E] cursor-pointer whitespace-nowrap"
            aria-label="فتح سلة التسوق"
          >
            <ShoppingBag className="h-4 w-4 stroke-[1.8]" />
            <span>السلة</span>
            <span className="font-mono-num inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-sm bg-[#3E1A0E] px-1 text-[11px] leading-none text-[#F4DDD0]">
              {cartCount}
            </span>
          </button>
        </div>

        {/* Right Side (RTL Start): Vertical Section Menu */}
        <nav
          aria-label="أقسام الموقع"
          className="pointer-events-auto absolute top-[128px] right-10 hidden md:block"
        >
          <ul className="flex flex-col gap-1.5">
            {MENU_ITEMS.map((item, idx) => (
              <li
                key={item.label}
                className="rv"
                style={{ ['--d' as string]: `${0.3 + idx * 0.06}s` }}
              >
                <button
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`group flex items-center gap-2.5 text-right transition-colors cursor-pointer whitespace-nowrap ${
                    item.active
                      ? 'font-ruqaa text-xl font-bold text-[#3E1A0E]'
                      : 'text-[13px] font-medium text-[#3E1A0E]/55 hover:text-[#3E1A0E]'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.active && (
                    <span
                      className="inline-block h-0 w-0 border-y-[4.5px] border-r-[6px] border-y-transparent border-r-[#3E1A0E]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Rail */}
        <div
          className="rv-mid absolute right-10 top-[54%] hidden flex-col items-center gap-3.5 text-[11px] text-[#3E1A0E] lg:flex"
          style={{ ['--d' as string]: '0.50s' }}
          aria-hidden="true"
        >
          <span className="font-mono-num tracking-[0.12em]">001</span>
          <span className="h-[1.3px] w-3 bg-[#3E1A0E]" />
          <span className="h-[18px] w-[20px] bg-[#A98470]/85" />
          <span className="h-[1.3px] w-3 bg-[#3E1A0E]" />
          <span className="font-mono-num tracking-[0.12em]">006</span>
        </div>

        {/* Left Rail */}
        <div
          className="rv-mid absolute left-10 top-[54%] hidden flex-col items-center gap-3 text-[11px] font-semibold text-[#3E1A0E] lg:flex"
          style={{ ['--d' as string]: '0.50s' }}
          aria-hidden="true"
        >
          <span className="h-[1.3px] w-3 bg-[#3E1A0E]" />
          <span className="font-ruqaa text-base leading-none font-bold">عربي</span>
          <span className="h-[1.3px] w-3 bg-[#3E1A0E]" />
        </div>

        {/* Left Side (RTL End): Beekeeper Scientist Bio Card */}
        <div
          className="absolute top-[132px] left-10 hidden items-start gap-5 md:flex"
          style={{ maxWidth: '330px' }}
        >
          <div className="text-right">
            <div
              className="rv font-ruqaa inline-block bg-[#4A1D0F] px-3 py-1 text-lg leading-tight font-bold text-[#F6E2D6]"
              style={{ ['--d' as string]: '0.40s' }}
            >
              م. أورلوف
            </div>
            <p
              className="rv mt-2 mb-3 text-[11px] font-medium tracking-[0.06em] text-[#3E1A0E]/60"
              style={{ ['--d' as string]: '0.46s' }}
            >
              باحث ونحّال · أرشيف الرحيق
            </p>
            <div
              className="rv hidden flex-col gap-0.5 text-[11.5px] leading-[1.65] text-[#3E1A0E]/82 lg:flex"
              style={{ ['--d' as string]: '0.54s' }}
            >
              <span>يرعى أربعين خلية برية في التلال</span>
              <span>المشمسة ويدرس تحوّل الزهر إلى</span>
              <span>ضوءٍ سائل. تُفحص كل قطفة يدوياً</span>
              <span>لصفاء اللون ونقاء الإنزيمات الحية.</span>
            </div>
          </div>

          <div
            className="rv hive-portrait-crop shrink-0 shadow-[0_10px_28px_rgba(62,26,14,0.14)]"
            role="img"
            aria-label="صورة الباحث والنحّال م. أورلوف"
            style={{
              ['--d' as string]: '0.35s',
              ['--pw' as string]: '86px',
              ['--ph' as string]: '116px',
              width: '86px',
              height: '116px',
            }}
          />
        </div>

        {/* Bottom Right (RTL Start): Scroll Cue to Shop */}
        <button
          type="button"
          onClick={() => onNavigate('shop')}
          className="rv pointer-events-auto absolute right-5 bottom-8 flex items-center gap-3 text-[#3E1A0E] transition-opacity hover:opacity-70 sm:right-10 sm:bottom-12 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3E1A0E]"
          style={{ ['--d' as string]: '0.68s' }}
        >
          <svg
            viewBox="0 0 14 16"
            className="h-4 w-3.5 stroke-[#3E1A0E] stroke-[1.6]"
            fill="none"
            aria-hidden="true"
          >
            <path d="M7 1v13M2 9.5L7 14.5l5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="font-ruqaa text-xl leading-none font-bold sm:text-2xl">
            تصفح المتجر
          </span>
        </button>

        {/* Bottom Left (RTL End): Dark Corner WATCH Film Card */}
        <button
          type="button"
          onClick={onOpenFilm}
          aria-label="شاهد فيلم مختبر الرحيق"
          className="rv pointer-events-auto absolute bottom-0 left-0 flex h-[96px] w-[196px] overflow-hidden rounded-tr-[18px] bg-[#3E1A0E] text-[#F4DDD0] transition-opacity hover:opacity-95 sm:h-[138px] sm:w-[292px] sm:rounded-tr-[22px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#F4DDD0]"
          style={{ ['--d' as string]: '0.60s' }}
        >
          <div className="hive-pour-crop h-full flex-1" aria-hidden="true" />
          <div className="flex w-[44px] shrink-0 flex-col items-center justify-center gap-2 bg-[#3E1A0E] sm:w-[58px]">
            <svg viewBox="0 0 12 14" className="h-3 w-3 fill-[#F4DDD0]" aria-hidden="true">
              <path d="M1 1.5l10 5.5L1 12.5V1.5z" />
            </svg>
            <span className="writing-vertical text-[11px] font-medium tracking-[0.12em] text-[#F4DDD0]">
              شاهد
            </span>
          </div>
        </button>
      </div>
    </section>
  );
};
