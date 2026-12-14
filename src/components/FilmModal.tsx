import React, { useEffect, useState } from 'react';
import { Pause, Play, X } from 'lucide-react';
import { HoneyCanvas } from './HoneyCanvas';

interface FilmModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FilmModal: React.FC<FilmModalProps> = ({ isOpen, onClose }) => {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setPaused(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#180904]/85 p-4 backdrop-blur-md sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="فيلم مختبر هايف فورم"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative w-full max-w-[960px] overflow-hidden rounded-2xl border border-[#F4DDD0]/20 bg-[#2C1209] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#F4DDD0]/12 px-6 py-4 text-[#F4DDD0]">
          <div>
            <h2 className="font-ruqaa text-2xl font-bold">فيلم الرحيق — ساعة الذهب 05</h2>
            <p className="text-xs text-[#F4DDD0]/65">
              توثيق بصري لحركة العسل الخام على سرعة بطيئة · مختبر هايف فورم
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق الفيلم"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F4DDD0]/25 text-[#F4DDD0] hover:bg-[#F4DDD0] hover:text-[#3E1A0E] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="hive-hero-bg relative aspect-video w-full overflow-hidden">
          <HoneyCanvas
            scale={0.85}
            paused={paused}
            className="h-full w-full"
            ariaLabel="عرض فيلم العسل العنبري السائل"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2C1209]/70 via-transparent to-transparent" />

          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-[#FAF0E9] sm:p-6">
            <div>
              <p className="font-ruqaa text-xl sm:text-2xl">
                «كل قطرة تحمل أثر أزهار الموسم»
              </p>
              <p className="font-mono-num mt-0.5 text-[11px] text-[#FAF0E9]/70">
                0.5× SLOW CHURN · LOOP 9.76s
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="inline-flex items-center gap-2 rounded-md border border-[#FAF0E9]/35 bg-[#2C1209]/70 px-4 py-2 text-xs font-medium text-[#FAF0E9] backdrop-blur-sm hover:bg-[#FAF0E9] hover:text-[#2C1209] transition-colors cursor-pointer"
            >
              {paused ? (
                <>
                  <Play className="h-3.5 w-3.5" />
                  تشغيل
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  إيقاف مؤقت
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
