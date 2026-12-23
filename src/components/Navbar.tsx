import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#dia-danh', label: 'Địa danh' },
  { href: '#lich-su', label: 'Lịch sử' },
  { href: '#am-thuc', label: 'Ẩm thực' },
  { href: '#tro-choi', label: 'Trò chơi' },
  { href: '#cam-nang', label: 'Cẩm nang' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-mist/95 backdrop-blur-md border-b border-line'
          : 'bg-mist border-b border-line/70'
      }`}
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-xl font-semibold tracking-tight text-ink whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
        >
          Sa Pa Ký Sự
        </a>

        {/* Zone 2: 5 clean single-line text nav links */}
        <nav aria-label="Điều hướng chính" className="hidden md:flex items-center gap-7 text-sm font-medium text-muted">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 hover:text-ink transition-colors duration-150 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-pine hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#tro-choi"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-pine hover:bg-pine-hover rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
          >
            Chơi ngay
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-ink hover:bg-stone-wash transition-colors focus-visible:outline-2 focus-visible:outline-pine"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {menuOpen && (
        <nav
          aria-label="Điều hướng di động"
          className="md:hidden bg-surface border-t border-line px-5 py-4 flex flex-col gap-1 animate-soft-fade"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-3 text-base font-medium text-ink border-b border-line/60 last:border-b-0 whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#tro-choi"
            onClick={() => setMenuOpen(false)}
            className="mt-3 inline-flex items-center justify-center py-3 px-5 rounded-lg bg-pine text-white text-sm font-medium whitespace-nowrap"
          >
            Chơi ngay
          </a>
        </nav>
      )}
    </header>
  );
}
