import { Globe, Instagram, Linkedin } from 'lucide-react';
import { COMPANY_CONTACT, type LandCategory } from '../utils/landCatalog';
import { useSmoothScroll } from './SmoothScroll';

interface FooterProps {
  onSelectCategory: (category: LandCategory) => void;
  onBookSiteVisit: () => void;
  onOpenLegal: (doc: 'privacy' | 'terms') => void;
}

const EXPLORE_LINKS: Array<{ label: string; category: LandCategory }> = [
  { label: 'Residential Lands', category: 'Residential' },
  { label: 'Commercial Lands', category: 'Commercial' },
  { label: 'Investment Lands', category: 'Investment' },
  { label: 'Agricultural Lands', category: 'Agricultural' },
  { label: 'Coastal & Scenic Lands', category: 'Coastal' },
];

export function Footer({
  onSelectCategory,
  onBookSiteVisit,
  onOpenLegal,
}: FooterProps) {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="border-t border-white/12 bg-[#050505] pt-20 pb-10">
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 pb-16 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1 — Brand */}
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D4A95F] font-display-heading text-base font-bold text-[#050505]">
                L
              </span>
              <span className="font-display-heading text-2xl tracking-[0.22em] text-white">
                LUXONN
              </span>
            </div>
            <p className="mt-4 text-xs font-medium tracking-[0.2em] text-[#E7C98B] uppercase">
              Exceptional Lands. Extraordinary Futures.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#A0A0A0]">
              Connecting people with exceptional land opportunities and creating
              lasting value through trusted real estate expertise.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#contact');
                }}
                aria-label="LUXONN LinkedIn Advisory"
                className="flex h-9 w-9 items-center justify-center rounded-sm border border-white/15 text-[#A0A0A0] transition-colors hover:border-[#D4A95F] hover:text-[#D4A95F]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="#showcase"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#showcase');
                }}
                aria-label="LUXONN Instagram Portfolio"
                className="flex h-9 w-9 items-center justify-center rounded-sm border border-white/15 text-[#A0A0A0] transition-colors hover:border-[#D4A95F] hover:text-[#D4A95F]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#home');
                }}
                aria-label="LUXONN Global Estates"
                className="flex h-9 w-9 items-center justify-center rounded-sm border border-white/15 text-[#A0A0A0] transition-colors hover:border-[#D4A95F] hover:text-[#D4A95F]"
              >
                <Globe className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2 — Explore Lands */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.22em] text-[#D4A95F] uppercase">
              Explore Lands
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#B5B5B5]">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.category}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(item.category)}
                    className="transition-colors hover:text-[#E7C98B]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Company */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.22em] text-[#D4A95F] uppercase">
              Company
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#B5B5B5]">
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('#about')}
                  className="transition-colors hover:text-[#E7C98B]"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('#services')}
                  className="transition-colors hover:text-[#E7C98B]"
                >
                  Our Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('#lands')}
                  className="transition-colors hover:text-[#E7C98B]"
                >
                  Featured Lands
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onBookSiteVisit}
                  className="transition-colors hover:text-[#E7C98B]"
                >
                  Book a Site Visit
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('#contact')}
                  className="transition-colors hover:text-[#E7C98B]"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.22em] text-[#D4A95F] uppercase">
              Contact
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#B5B5B5]">
              <li>{COMPANY_CONTACT.address}</li>
              <li className="font-mono tabular-nums text-white">
                {COMPANY_CONTACT.phone}
              </li>
              <li>{COMPANY_CONTACT.email}</li>
              <li className="text-[#A0A0A0]">{COMPANY_CONTACT.hours}</li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#A0A0A0] sm:flex-row sm:items-center">
          <p>Copyright &copy; 2026 LUXONN. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="transition-colors hover:text-[#E7C98B]"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="transition-colors hover:text-[#E7C98B]"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
