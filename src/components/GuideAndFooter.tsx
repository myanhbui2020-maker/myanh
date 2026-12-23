import { TRAVEL_TIPS } from '../data/sapaData';

export function GuideAndFooter() {
  return (
    <>
      <section id="cam-nang" className="py-20 sm:py-24 bg-mist">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-pine mb-2">Cẩm nang bỏ túi</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink tracking-tight leading-tight">
              Chuẩn bị nhẹ nhàng cho chuyến đi Sa Pa trọn vẹn
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 border-t border-line pt-10">
            {TRAVEL_TIPS.map((tip) => (
              <div key={tip.number} className="flex gap-5">
                <span className="font-mono tabular-nums text-sm font-medium text-pine shrink-0 pt-1">
                  {tip.number}.
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-ink mb-2">
                    {tip.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-muted leading-relaxed">
                    {tip.content}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-surface border-t border-line py-12">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <a href="#top" className="font-display text-xl font-semibold text-ink">
              Sa Pa Ký Sự
            </a>
            <p className="mt-1.5 text-sm text-muted">
              Cẩm nang khám phá Fansipan, mùa hoa núi và văn hóa Tây Bắc · Lào Cai, Việt Nam
            </p>
          </div>
          <nav aria-label="Liên kết chân trang" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
            <a href="#dia-danh" className="hover:text-ink transition-colors whitespace-nowrap">Địa danh</a>
            <a href="#lich-su" className="hover:text-ink transition-colors whitespace-nowrap">Lịch sử</a>
            <a href="#am-thuc" className="hover:text-ink transition-colors whitespace-nowrap">Ẩm thực</a>
            <a href="#tro-choi" className="hover:text-ink transition-colors whitespace-nowrap">Trò chơi</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
