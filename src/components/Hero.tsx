import { ArrowRight } from 'lucide-react';
import { SAPA_IMAGES } from '../data/sapaData';
import { SafeImage } from './SafeImage';

const HERO_FACTS = [
  { value: '3.143m', label: 'Độ cao đỉnh Fansipan' },
  { value: '3 điểm', label: 'Hành trình biểu tượng' },
  { value: '120+ năm', label: 'Dấu ấn lịch sử Sa Pa' },
  { value: '8 món', label: 'Tinh hoa ẩm thực vùng cao' },
];

export function Hero() {
  return (
    <section id="top" className="bg-mist">
      <div className="relative w-full h-[560px] sm:h-[620px] lg:h-[680px] overflow-hidden bg-[#14201c]">
        <SafeImage
          src={SAPA_IMAGES.heroFansipan}
          alt="Bình minh trên đỉnh Fansipan — Nóc nhà Đông Dương giữa biển mây Sa Pa"
          fallbackLabel="Đỉnh Fansipan · 3.143m"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0d1714]/88 via-[#0d1714]/45 to-[#0d1714]/20"
        />
        <div className="relative z-10 h-full mx-auto max-w-[1200px] px-5 sm:px-8 flex flex-col justify-end pb-14 sm:pb-20">
          <p className="text-sm font-medium text-white/85 tracking-wide mb-4">
            Lào Cai, Tây Bắc Việt Nam <span aria-hidden="true" className="mx-2 opacity-60">·</span> 22°20′B 103°50′Đ
          </p>
          <h1 className="font-display text-white font-semibold leading-[1.1] tracking-tight text-[clamp(2.25rem,4.4vw,3.75rem)] max-w-3xl">
            Chạm mây trên đỉnh Fansipan, lạc giữa mùa hoa Sa Pa
          </h1>
          <p className="mt-5 text-base sm:text-lg text-white/88 leading-relaxed max-w-2xl">
            Hành trình khám phá ba địa danh biểu tượng — Nóc nhà Đông Dương, Điểm hoa núi Hàm Rồng & đồi hoa tím, cùng bản cổ Cát Cát — bên dòng chảy lịch sử, ẩm thực nóng hổi và những trò chơi vùng cao vui nhộn.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a
              href="#dia-danh"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white text-ink text-sm font-semibold hover:bg-stone-wash transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Khám phá 3 địa danh
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#tro-choi"
              className="text-sm font-medium text-white hover:text-white/80 underline underline-offset-4 decoration-white/50 hover:decoration-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Thử thách leo núi & hái hoa
            </a>
          </div>
        </div>
      </div>

      {/* Unboxed 4-column key fact strip below the hero image */}
      <div className="border-b border-line bg-surface">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-7 sm:py-8 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {HERO_FACTS.map((fact) => (
            <div key={fact.label} className="flex flex-col gap-1">
              <span className="font-mono tabular-nums text-xl sm:text-2xl font-medium text-ink">
                {fact.value}
              </span>
              <span className="text-sm text-muted">{fact.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
