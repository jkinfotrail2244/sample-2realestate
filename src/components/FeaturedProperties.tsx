import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, MapPin } from 'lucide-react';
import {
  LAND_PARCELS,
  filterLandsByCategory,
  type LandCategory,
  type LandParcel,
} from '../utils/landCatalog';
import { LandImage } from './LandImage';

gsap.registerPlugin(ScrollTrigger);

interface FeaturedPropertiesProps {
  activeCategory: LandCategory | 'All';
  onCategoryChange: (category: LandCategory | 'All') => void;
  onSelectParcel: (parcel: LandParcel) => void;
}

const CATEGORIES: Array<LandCategory | 'All'> = [
  'All',
  'Residential',
  'Commercial',
  'Investment',
  'Agricultural',
  'Coastal',
];

export function FeaturedProperties({
  activeCategory,
  onCategoryChange,
  onSelectParcel,
}: FeaturedPropertiesProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const visibleParcels =
    activeCategory === 'All'
      ? LAND_PARCELS.filter((item) => item.featured)
      : filterLandsByCategory(LAND_PARCELS, activeCategory);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !gridRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gridRef.current?.querySelectorAll('[data-land-card]');
      if (!cards || cards.length === 0) return;

      gsap.fromTo(
        cards,
        { y: 28, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [activeCategory]);

  return (
    <section
      id="lands"
      ref={sectionRef}
      className="relative border-t border-white/10 bg-[#050505] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        {/* Header + Filter Controls */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.26em] text-[#D4A95F] uppercase">
              EXCLUSIVE COLLECTION
            </p>
            <h2 className="font-display-heading mt-3 text-[clamp(2.4rem,4.5vw,4rem)] text-white">
              DISCOVER EXCEPTIONAL LANDS
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A0A0A0]">
              Explore our carefully selected collection of premium lands, offering
              exceptional locations and opportunities for your future.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter lands by category"
            className="flex flex-wrap items-center gap-1 rounded-sm border border-white/10 bg-[#111111] p-1.5 lg:flex-nowrap lg:shrink-0"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(category)}
                  className={`min-h-[38px] rounded-sm px-3 py-2 text-xs font-medium tracking-wider transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D4A95F] ${
                    active
                      ? 'bg-[#D4A95F] text-[#050505] font-semibold'
                      : 'text-[#A0A0A0] hover:text-white'
                  }`}
                >
                  {category === 'All' ? 'Featured Trio' : category}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Land Grid */}
        <div
          ref={gridRef}
          data-testid="featured-lands-grid"
          className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleParcels.map((parcel) => (
            <article
              key={parcel.id}
              data-land-card
              className="group relative flex min-h-[500px] flex-col justify-end overflow-hidden rounded-sm border border-white/12 bg-[#111111] transition-all duration-300 hover:border-[#D4A95F]/75 hover:shadow-[0_20px_50px_rgba(212,169,95,0.12)]"
            >
              {/* Full Card Land Image */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <LandImage
                  src={parcel.image}
                  alt={`${parcel.name} — ${parcel.category} land in ${parcel.location}`}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/65 to-transparent" />
              </div>

              {/* Sliding Info Box */}
              <div className="relative z-10 p-7 transition-transform duration-300 ease-out group-hover:-translate-y-1.5">
                {/* Unboxed clean typographic metadata */}
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wider text-[#E7C98B]">
                  <span>{parcel.category} Land</span>
                  <span aria-hidden="true" className="text-white/40">
                    ·
                  </span>
                  <span>{parcel.status}</span>
                </div>

                <h3 className="font-display-heading mt-2 text-3xl tracking-wider text-white">
                  {parcel.name}
                </h3>

                <div className="mt-2 flex items-center gap-1.5 text-sm text-[#D4D4D4]">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D4A95F]" />
                  <span>{parcel.location}</span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-4 border-t border-white/15 pt-4 text-xs">
                  <div>
                    <span className="block text-[#A0A0A0]">Total Extent</span>
                    <span className="mt-1 block font-mono tabular-nums text-sm font-medium text-white">
                      {parcel.extentLabel}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[#A0A0A0]">Guide Valuation</span>
                    <span className="mt-1 block font-mono tabular-nums text-sm font-medium text-[#D4A95F]">
                      {parcel.priceLabel}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectParcel(parcel)}
                  className="mt-6 inline-flex min-h-[44px] w-full items-center justify-between rounded-sm border border-white/20 bg-black/55 px-4 py-3 text-xs font-semibold tracking-[0.16em] text-white uppercase backdrop-blur-md transition-colors duration-200 group-hover:border-[#D4A95F] group-hover:bg-[#D4A95F] group-hover:text-[#050505] focus-visible:outline-2 focus-visible:outline-[#D4A95F]"
                >
                  <span>View Land Details</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
