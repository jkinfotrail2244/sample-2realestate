import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { SHOWCASE_CATEGORIES, type LandCategory } from '../utils/landCatalog';
import { LandImage } from './LandImage';

gsap.registerPlugin(ScrollTrigger);

interface PropertyShowcaseProps {
  onExploreCategory: (category: LandCategory) => void;
}

export function PropertyShowcase({ onExploreCategory }: PropertyShowcaseProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const getScrollAmount = () => {
        return Math.max(0, track.scrollWidth - window.innerWidth + 80);
      };

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getScrollAmount()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/10 bg-[#050505] py-24 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-16"
    >
      <div className="mx-auto w-full max-w-[1360px] px-6 md:px-10">
        <p className="text-xs font-medium tracking-[0.26em] text-[#D4A95F] uppercase">
          LAND WITHOUT LIMITS
        </p>
        <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="font-display-heading text-[clamp(2.4rem,4.5vw,4rem)] text-white">
            EXCEPTIONAL LOCATIONS. ENDLESS POSSIBILITIES.
          </h2>
          <p className="text-xs tracking-[0.2em] text-[#A0A0A0] uppercase whitespace-nowrap shrink-0">
            Five Distinct Land Portals
          </p>
        </div>
      </div>

      {/* Horizontal Scroll Track on Desktop / Horizontal Snap Scroll on Mobile */}
      <div
        ref={trackRef}
        className="mt-12 flex gap-6 overflow-x-auto px-6 pb-4 snap-x snap-mandatory md:px-10 lg:overflow-visible lg:pb-0 lg:will-change-transform"
      >
        {SHOWCASE_CATEGORIES.map((item, idx) => (
          <article
            key={item.id}
            className="group relative h-[430px] w-[85vw] shrink-0 snap-start overflow-hidden rounded-sm border border-white/12 bg-[#111111] sm:w-[460px] lg:h-[520px] lg:w-[640px]"
          >
            <LandImage
              src={item.image}
              alt={`${item.title} aerial landscape`}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/95 via-[#050505]/40 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-8">
              <span className="font-mono text-xs tracking-[0.24em] text-[#D4A95F] uppercase">
                0{idx + 1} · {item.parcelCount}{' '}
                {item.parcelCount === 1 ? 'Curated Holding' : 'Curated Holdings'}
              </span>
              <h3 className="font-display-heading mt-2 text-4xl text-white md:text-5xl">
                {item.title}
              </h3>
              <p className="mt-2 max-w-md text-sm text-[#D4D4D4] md:text-base">
                {item.subtitle}
              </p>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onExploreCategory(item.category)}
                  className="inline-flex min-h-[42px] items-center gap-2.5 border-b border-[#D4A95F] pb-1.5 text-xs font-semibold tracking-[0.18em] text-[#E7C98B] uppercase transition-colors duration-200 hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-[#D4A95F]"
                >
                  <span>Explore Lands</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
