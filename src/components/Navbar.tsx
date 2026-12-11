import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Menu, Search, X } from 'lucide-react';
import { useSmoothScroll } from './SmoothScroll';

interface NavbarProps {
  onOpenSearch: () => void;
  onBookSiteVisit: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Lands', href: '#lands' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Navbar({ onOpenSearch, onBookSiteVisit }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const magneticBtnRef = useRef<HTMLButtonElement | null>(null);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !headerRef.current) return;

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { y: -18, opacity: 0.85 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', clearProps: 'transform' }
        );
      }
    }, headerRef);

    return () => ctx.revert();
  }, []);

  const handleMagneticMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = magneticBtnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const offsetX = (e.clientX - rect.left - rect.width / 2) * 0.22;
    const offsetY = (e.clientY - rect.top - rect.height / 2) * 0.22;
    gsap.to(btn, {
      x: offsetX,
      y: offsetY,
      duration: 0.25,
      ease: 'power2.out',
    });
  };

  const handleMagneticLeave = () => {
    const btn = magneticBtnRef.current;
    if (!btn) return;
    gsap.to(btn, {
      x: 0,
      y: 0,
      duration: 0.35,
      ease: 'elastic.out(1, 0.5)',
    });
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    scrollTo(href);
  };

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-black/75 backdrop-blur-xl border-b border-white/12 shadow-[0_12px_40px_rgba(0,0,0,0.65)]'
          : 'bg-gradient-to-b from-black/60 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-8 px-6 py-4 md:px-10">
        {/* Zone 1: Brand wordmark + L in gold circle */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D4A95F]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D4A95F] font-display-heading text-base font-bold text-[#050505]">
            L
          </span>
          <span className="font-display-heading text-2xl tracking-[0.22em] text-white">
            LUXONN
          </span>
        </a>

        {/* Zone 2: Center navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="group relative py-1 text-sm font-medium tracking-wide text-white/85 transition-colors duration-200 hover:text-[#E7C98B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D4A95F]"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[1px] w-0 bg-[#D4A95F] transition-all duration-200 group-hover:w-full"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Search + Mobile Menu + Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search land listings"
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 bg-black/40 text-white/90 transition-colors duration-200 hover:border-[#D4A95F] hover:text-[#D4A95F] focus-visible:outline-2 focus-visible:outline-[#D4A95F]"
          >
            <Search className="h-4 w-4" strokeWidth={1.75} />
          </button>

          <button
            ref={magneticBtnRef}
            type="button"
            onClick={onBookSiteVisit}
            onMouseMove={handleMagneticMove}
            onMouseLeave={handleMagneticLeave}
            className="hidden sm:inline-flex items-center justify-center rounded-sm border border-[#E7C98B]/60 bg-[#D4A95F] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#050505] uppercase shadow-[0_0_24px_rgba(212,169,95,0.28)] transition-all duration-200 hover:border-white hover:bg-[#E7C98B] hover:shadow-[0_0_32px_rgba(231,201,139,0.45)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
          >
            Book Site Visit
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="flex h-11 w-11 items-center justify-center rounded-sm border border-white/20 bg-black/50 text-white md:hidden focus-visible:outline-2 focus-visible:outline-[#D4A95F]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#050505]/95 px-6 py-6 backdrop-blur-xl md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="flex min-h-[44px] items-center justify-between border-b border-white/10 py-2 text-base font-medium text-white/90 hover:text-[#D4A95F]"
              >
                <span>{link.label}</span>
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookSiteVisit();
              }}
              className="mt-3 flex min-h-[44px] w-full items-center justify-center rounded-sm bg-[#D4A95F] px-5 py-3 text-xs font-semibold tracking-[0.16em] text-[#050505] uppercase"
            >
              Book Site Visit
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
