import { useState, useEffect } from 'react';
import { ArrowUpRight, X, MapPin, Clock, Calendar } from 'lucide-react';
import { LANDMARKS, FLOWER_SEASONS, type Landmark } from '../data/sapaData';
import { SafeImage } from './SafeImage';

export function LandmarksSection() {
  const [selectedLandmark, setSelectedLandmark] = useState<Landmark | null>(null);
  const [activeSeasonId, setActiveSeasonId] = useState<string>(FLOWER_SEASONS[0].id);

  const [fansipan, diemHoa, catCat] = LANDMARKS;
  const activeSeason = FLOWER_SEASONS.find((s) => s.id === activeSeasonId) ?? FLOWER_SEASONS[0];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedLandmark(null);
    };
    if (selectedLandmark) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedLandmark]);

  return (
    <section id="dia-danh" className="py-20 sm:py-28 bg-mist">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-medium text-pine mb-2">Ba điểm đến nổi bật</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink tracking-tight leading-tight">
            Từ đỉnh mây Hoàng Liên Sơn đến thung lũng hoa và bản cổ
          </h2>
          <p className="mt-4 text-base text-muted leading-relaxed">
            Ba lát cắt đặc trưng tạo nên hồn cốt của Sa Pa: sự kỳ vĩ nơi độ cao 3.143m, vẻ mềm mại của những mùa hoa núi, và nếp sống nguyên bản của người H’Mông bên dòng thác Cát Cát.
          </p>
        </div>

        {/* Landmark 01: Dominant asymmetric lead split */}
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pb-16 border-b border-line">
          <div className="lg:col-span-7 overflow-hidden rounded-xl bg-stone-wash">
            <SafeImage
              src={fansipan.image}
              alt={fansipan.imageAlt}
              fallbackLabel={fansipan.name}
              className="w-full h-[320px] sm:h-[420px] lg:h-full lg:min-h-[440px] object-cover transition-transform duration-500 hover:scale-[1.02]"
            />
          </div>
          <div className="lg:col-span-5 flex flex-col justify-between py-1">
            <div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-muted tabular-nums">
                <span className="font-mono font-medium text-pine">{fansipan.index}. {fansipan.subtitle}</span>
                <span aria-hidden="true">·</span>
                <span>{fansipan.elevation}</span>
                <span aria-hidden="true">·</span>
                <span>{fansipan.distance}</span>
              </div>
              <h3 className="mt-3 font-display text-3xl font-semibold text-ink tracking-tight">
                {fansipan.name}
              </h3>
              <p className="mt-4 text-base text-muted leading-relaxed">
                {fansipan.summary}
              </p>
              <ul className="mt-6 space-y-3 border-t border-line pt-6">
                {fansipan.highlights.slice(0, 3).map((item) => (
                  <li key={item} className="text-sm text-ink/90 leading-relaxed flex gap-3">
                    <span className="font-mono text-pine/70 shrink-0">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 flex items-center justify-between gap-4 pt-5 border-t border-line">
              <span className="text-xs sm:text-sm text-muted">
                Mùa đẹp: <strong className="font-medium text-ink">{fansipan.bestSeason}</strong>
              </span>
              <button
                type="button"
                onClick={() => setSelectedLandmark(fansipan)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-pine hover:text-pine-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
              >
                Xem chi tiết
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </article>

        {/* Landmarks 02 & 03: Balanced paired showcase */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-stretch">
          {[diemHoa, catCat].map((place) => (
            <article key={place.id} className="flex flex-col h-full">
              <div className="overflow-hidden rounded-xl bg-stone-wash aspect-[4/3]">
                <SafeImage
                  src={place.image}
                  alt={place.imageAlt}
                  fallbackLabel={place.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
              <div className="mt-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-muted tabular-nums">
                    <span className={`font-mono font-medium ${place.id === 'diem-hoa' ? 'text-rhodo' : 'text-pine'}`}>
                      {place.index}. {place.subtitle}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{place.elevation}</span>
                    <span aria-hidden="true">·</span>
                    <span>{place.distance}</span>
                  </div>
                  <h3 className="mt-2.5 font-display text-2xl sm:text-[1.75rem] font-semibold text-ink tracking-tight">
                    {place.name}
                  </h3>
                  <p className="mt-3 text-base text-muted leading-relaxed">
                    {place.summary}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-line flex items-center justify-between gap-4">
                  <span className="text-xs sm:text-sm text-muted">
                    Thời lượng: <strong className="font-medium text-ink">{place.duration}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedLandmark(place)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-pine hover:text-pine-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
                  >
                    Xem chi tiết
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Interactive 4-Season Flower Guide for Điểm Hoa */}
        <div className="mt-20 bg-surface border border-line rounded-xl p-6 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-8 border-b border-line">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-rhodo mb-1.5">Lịch ngắm hoa bốn mùa</p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
                Điểm hoa Sa Pa nở gì theo từng tháng?
              </h3>
            </div>
            <div
              role="tablist"
              aria-label="Chọn mùa ngắm hoa"
              className="flex flex-wrap items-center gap-1 p-1 bg-stone-wash rounded-lg self-start"
            >
              {FLOWER_SEASONS.map((season) => {
                const isActive = season.id === activeSeasonId;
                return (
                  <button
                    key={season.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveSeasonId(season.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-pine ${
                      isActive
                        ? 'bg-surface text-ink shadow-xs'
                        : 'text-muted hover:text-ink'
                    }`}
                  >
                    {season.season}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            key={activeSeason.id}
            className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-soft-fade"
          >
            <div className="lg:col-span-7">
              <p className="font-mono text-sm text-muted tabular-nums mb-2">{activeSeason.months}</p>
              <h4 className="font-display text-xl sm:text-2xl font-semibold text-ink leading-snug">
                {activeSeason.headline}
              </h4>
              <p className="mt-3 text-base text-muted leading-relaxed">
                {activeSeason.description}
              </p>
            </div>
            <div className="lg:col-span-5 lg:border-l lg:border-line lg:pl-8 space-y-5">
              <div>
                <p className="text-xs font-semibold text-muted mb-2">Các loài hoa nổi bật</p>
                <p className="text-sm sm:text-base text-ink font-medium leading-relaxed">
                  {activeSeason.flowers.join(' · ')}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-muted mb-1">Góc ngắm đẹp nhất</p>
                <p className="text-sm text-ink/90 leading-relaxed">{activeSeason.bestSpot}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Landmark Detail Modal */}
      {selectedLandmark && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="landmark-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0d1714]/70 backdrop-blur-xs"
          onClick={() => setSelectedLandmark(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-surface rounded-xl border border-line animate-soft-fade"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedLandmark(null)}
              aria-label="Đóng cửa sổ chi tiết"
              className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface/95 text-ink border border-line hover:bg-stone-wash transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-pine"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden bg-stone-wash">
              <SafeImage
                src={selectedLandmark.image}
                alt={selectedLandmark.imageAlt}
                fallbackLabel={selectedLandmark.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-sm font-medium text-pine mb-1">
                  {selectedLandmark.index}. {selectedLandmark.subtitle}
                </p>
                <h3 id="landmark-modal-title" className="font-display text-2xl sm:text-3xl font-semibold text-ink">
                  {selectedLandmark.name}
                </h3>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted tabular-nums">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-pine" />
                    {selectedLandmark.elevation} · {selectedLandmark.distance}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-pine" />
                    {selectedLandmark.bestSeason}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-pine" />
                    {selectedLandmark.duration}
                  </span>
                </div>
              </div>

              <p className="text-base text-ink/90 leading-relaxed">{selectedLandmark.story}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-line">
                <div>
                  <h4 className="text-sm font-semibold text-ink mb-3">Điểm nhấn không nên bỏ lỡ</h4>
                  <ul className="space-y-2.5 text-sm text-muted leading-relaxed">
                    {selectedLandmark.highlights.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="text-pine shrink-0">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-ink mb-3">Kinh nghiệm tham quan</h4>
                  <ul className="space-y-2.5 text-sm text-muted leading-relaxed">
                    {selectedLandmark.tips.map((tip) => (
                      <li key={tip} className="flex gap-2.5">
                        <span className="text-rhodo shrink-0">—</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-5 border-t border-line text-sm text-muted leading-relaxed">
                <strong className="font-semibold text-ink">Cách di chuyển: </strong>
                {selectedLandmark.accessInfo}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
