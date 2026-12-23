import { useState, useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { DISHES, SAPA_IMAGES, type Dish, type DishCategory } from '../data/sapaData';
import { SafeImage } from './SafeImage';

const CATEGORY_TABS: { id: DishCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả (8)' },
  { id: 'hot', label: 'Món nóng & lẩu' },
  { id: 'grilled', label: 'Đồ nướng & xôi' },
  { id: 'side', label: 'Quà & đồ uống' },
];

export function CuisineSection() {
  const [category, setCategory] = useState<DishCategory>('all');
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);

  const filteredDishes =
    category === 'all' ? DISHES : DISHES.filter((d) => d.category === category);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedDish(null);
    };
    if (selectedDish) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedDish]);

  return (
    <section id="am-thuc" className="py-20 sm:py-28 bg-mist">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Featured Culinary Header Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mb-14">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-sm font-medium text-pine mb-2">Ẩm thực Tây Bắc</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink tracking-tight leading-tight">
              Hương vị ấm nồng giữa chiều sương vùng cao
            </h2>
            <p className="mt-4 text-base text-muted leading-relaxed">
              Từ nồi lẩu cá hồi nghi ngút khói bên bếp than hồng, vị cay tê nhẹ của hạt mắc khén trên miếng cá tầm nướng đến thanh cơm lam thơm mùi nứa tươi — ẩm thực Sa Pa sinh ra để sưởi ấm những buổi tối 12°C.
            </p>
            <div className="mt-6 pt-5 border-t border-line text-sm text-muted">
              Mẹo nhỏ: Gọi kèm <strong className="font-medium text-ink">rau cải mèo</strong> và <strong className="font-medium text-ink">muối chẩm chéo</strong> để trọn vị vùng cao.
            </div>
          </div>

          <div className="lg:col-span-7 overflow-hidden rounded-xl bg-stone-wash">
            <SafeImage
              src={SAPA_IMAGES.cuisineSalmon}
              alt="Mâm ẩm thực Sa Pa gồm lẩu cá hồi đồng nghi ngút khói, cá tầm nướng, cơm lam và xôi ngũ sắc"
              fallbackLabel="Ẩm thực đặc sản Sa Pa"
              className="w-full h-[300px] sm:h-[380px] lg:h-full object-cover"
            />
          </div>
        </div>

        {/* Interactive Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-line">
          <h3 className="font-display text-2xl font-semibold text-ink">Thực đơn đặc sản gợi ý</h3>
          <div
            role="tablist"
            aria-label="Lọc món ăn theo nhóm"
            className="flex flex-wrap items-center gap-1 p-1 bg-stone-wash rounded-lg"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = tab.id === category;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setCategory(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-pine ${
                    isActive ? 'bg-surface text-ink shadow-xs' : 'text-muted hover:text-ink'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Unboxed Hairline Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
          {filteredDishes.map((dish) => (
            <button
              key={dish.id}
              type="button"
              onClick={() => setSelectedDish(dish)}
              className="group text-left py-6 border-b border-line flex flex-col justify-between gap-3 hover:bg-surface/60 transition-colors px-2 -mx-2 rounded-lg cursor-pointer focus-visible:outline-2 focus-visible:outline-pine"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h4 className="font-display text-xl font-semibold text-ink group-hover:text-pine transition-colors">
                    {dish.name}
                  </h4>
                  <span className="font-mono tabular-nums text-xs sm:text-sm text-muted whitespace-nowrap shrink-0">
                    {dish.priceRange.split(' /')[0]}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted">{dish.categoryLabel}</p>
                <p className="mt-2.5 text-sm sm:text-[15px] text-muted leading-relaxed">
                  {dish.shortDesc}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-pine mt-1">
                Câu chuyện món ăn
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Dish Detail Modal */}
      {selectedDish && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dish-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0d1714]/70 backdrop-blur-xs"
          onClick={() => setSelectedDish(null)}
        >
          <div
            className="relative w-full max-w-xl bg-surface rounded-xl border border-line p-6 sm:p-8 space-y-5 animate-soft-fade"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedDish(null)}
              aria-label="Đóng thông tin món ăn"
              className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-full bg-stone-wash text-ink hover:bg-line/25 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-pine"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="pr-10">
              <p className="text-xs sm:text-sm text-muted">
                {selectedDish.categoryLabel} <span aria-hidden="true" className="mx-1.5">·</span>{' '}
                <span className="font-mono tabular-nums">{selectedDish.priceRange}</span>
              </p>
              <h3 id="dish-modal-title" className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-ink">
                {selectedDish.name}
              </h3>
            </div>

            <p className="text-base text-ink/90 leading-relaxed">{selectedDish.story}</p>

            <div className="space-y-3 pt-4 border-t border-line text-sm">
              <div>
                <span className="font-semibold text-ink">Nguyên liệu chính: </span>
                <span className="text-muted">{selectedDish.ingredients}</span>
              </div>
              <div>
                <span className="font-semibold text-ink">Gợi ý địa điểm thưởng thức: </span>
                <span className="text-muted">{selectedDish.whereToTry}</span>
              </div>
              <div>
                <span className="font-semibold text-ink">Cách ăn ngon nhất: </span>
                <span className="text-muted">{selectedDish.tip}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
