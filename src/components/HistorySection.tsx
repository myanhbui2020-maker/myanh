import { useState } from 'react';
import { HISTORY_TIMELINE, SAPA_IMAGES } from '../data/sapaData';
import { SafeImage } from './SafeImage';

export function HistorySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = HISTORY_TIMELINE[activeIndex];

  return (
    <section id="lich-su" className="py-20 sm:py-28 bg-surface border-y border-line">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-pine mb-2">Dòng chảy thời gian</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink tracking-tight leading-tight">
              Từ bãi đá cổ Mường Hoa đến thị xã du lịch trên mây
            </h2>
          </div>
          <p className="lg:col-span-5 text-base text-muted leading-relaxed">
            Ít ai biết tên gọi “Sa Pa” bắt nguồn từ một bãi cát họp chợ giữa thung lũng. Lịch sử nơi đây là sự đan xen giữa văn hóa bản địa ngàn đời và hơn một thế kỷ kiến tạo trên dãy Hoàng Liên Sơn.
          </p>
        </div>

        {/* Full-width atmospheric heritage photograph */}
        <div className="relative overflow-hidden rounded-xl bg-[#1a2623] h-[280px] sm:h-[380px] mb-14">
          <SafeImage
            src={SAPA_IMAGES.historyTerraces}
            alt="Ruộng bậc thang cổ và bãi đá chạm khắc tại thung lũng Mường Hoa Sa Pa trong sương sớm"
            fallbackLabel="Thung lũng Mường Hoa"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0d1714]/75 via-transparent to-transparent"
          />
          <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-white/90">
            <span>Thung lũng Mường Hoa · Quần thể bãi đá cổ di tích quốc gia</span>
            <span className="font-mono tabular-nums">1.000+ TCN — 2026</span>
          </div>
        </div>

        {/* Interactive editorial timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col divide-y divide-line border-y border-line">
            {HISTORY_TIMELINE.map((event, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={event.year}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isSelected}
                  className={`w-full text-left py-4 px-3 transition-colors duration-150 flex items-baseline gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-pine ${
                    isSelected ? 'bg-stone-wash text-ink' : 'hover:bg-mist text-muted hover:text-ink'
                  }`}
                >
                  <span className={`font-mono tabular-nums text-xs sm:text-sm font-medium shrink-0 w-24 ${isSelected ? 'text-pine' : 'text-muted'}`}>
                    {event.year}
                  </span>
                  <span className={`text-sm sm:text-base leading-snug ${isSelected ? 'font-semibold text-ink' : 'font-medium'}`}>
                    {event.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            key={current.year}
            className="lg:col-span-7 lg:pl-6 py-2 animate-soft-fade"
          >
            <p className="text-sm text-muted tabular-nums mb-3">
              <span className="font-mono font-medium text-pine">{current.year}</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>Giai đoạn {current.era}</span>
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ink tracking-tight leading-snug">
              {current.title}
            </h3>
            <p className="mt-4 text-lg text-ink/90 leading-relaxed font-medium">
              {current.summary}
            </p>
            <p className="mt-4 text-base text-muted leading-relaxed max-w-2xl">
              {current.detail}
            </p>
            <div className="mt-8 flex items-center gap-4 pt-6 border-t border-line">
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev - 1 + HISTORY_TIMELINE.length) % HISTORY_TIMELINE.length)}
                className="px-4 py-2 text-sm font-medium text-ink bg-stone-wash hover:bg-line/20 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                Mốc trước
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev + 1) % HISTORY_TIMELINE.length)}
                className="px-4 py-2 text-sm font-medium text-white bg-pine hover:bg-pine-hover rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                Mốc tiếp theo
              </button>
              <span className="ml-auto font-mono tabular-nums text-xs text-muted">
                {String(activeIndex + 1).padStart(2, '0')} / {String(HISTORY_TIMELINE.length).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
