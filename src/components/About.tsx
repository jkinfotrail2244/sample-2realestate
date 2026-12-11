import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, ChevronDown, ChevronUp } from 'lucide-react';
import { COMPANY_STATS, INVESTMENT_LAND_IMAGE } from '../utils/landCatalog';
import { LandImage } from './LandImage';

gsap.registerPlugin(ScrollTrigger);

const DUE_DILIGENCE_PILLARS = [
  '30-year independent deed & encumbrance title examination',
  'Licensed cadastral survey & physical stone boundary verification',
  'Road frontage, drainage, and municipal utility clearance audit',
  'Transparent escrow closing with zero hidden brokerage charges',
];

export function About() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const parallaxImgRef = useRef<HTMLDivElement | null>(null);
  const statsRef = useRef<HTMLDivElement | null>(null);
  const [storyExpanded, setStoryExpanded] = useState(false);
  const [statDisplayValues, setStatDisplayValues] = useState<number[]>(
    COMPANY_STATS.map((s) => s.value)
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (parallaxImgRef.current) {
        const img = parallaxImgRef.current.querySelector('img');
        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -6, scale: 1.08 },
            {
              yPercent: 6,
              scale: 1.08,
              ease: 'none',
              scrollTrigger: {
                trigger: parallaxImgRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      }

      if (statsRef.current) {
        const proxy = { progress: 0 };
        gsap.to(proxy, {
          progress: 1,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 85%',
            once: true,
          },
          onUpdate: () => {
            setStatDisplayValues(
              COMPANY_STATS.map((stat) =>
                Math.max(1, Math.round(stat.value * proxy.progress))
              )
            );
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative border-t border-white/10 bg-[#111111] py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-stretch gap-12 px-6 md:px-10 lg:grid-cols-12 lg:gap-16">
        {/* Left Parallax Land Image */}
        <div
          ref={parallaxImgRef}
          className="relative min-h-[420px] overflow-hidden rounded-sm border border-white/12 bg-[#050505] lg:col-span-6 lg:min-h-[600px]"
        >
          <LandImage
            src={INVESTMENT_LAND_IMAGE}
            alt="Aerial perspective of LUXONN highland land development with paved ridge road"
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/75 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between border-t border-white/20 pt-4 text-xs text-white/85">
            <span>Central Highland Corridor</span>
            <span className="font-mono tabular-nums text-[#E7C98B]">
              Clear Freehold Titles
            </span>
          </div>
        </div>

        {/* Right Editorial Narrative + Stats */}
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-xs font-medium tracking-[0.26em] text-[#D4A95F] uppercase">
            OUR LEGACY
          </p>
          <h2 className="font-display-heading mt-3 text-[clamp(2.4rem,4.5vw,4rem)] text-white">
            BUILDING FUTURES.{' '}
            <br />
            CREATING VALUE.
          </h2>

          <div className="mt-6 space-y-5 text-base leading-relaxed text-[#C7C7C7]">
            <p>
              At LUXONN, we believe that every extraordinary future begins with
              the right piece of land. We connect individuals, families,
              businesses, and investors with exceptional land opportunities in
              carefully selected locations.
            </p>
            <p>
              From premium residential plots to strategically positioned
              commercial and investment lands, our commitment is to provide a
              transparent, professional, and seamless land ownership experience.
            </p>
          </div>

          <div className="mt-8">
            <button
              type="button"
              onClick={() => setStoryExpanded((prev) => !prev)}
              aria-expanded={storyExpanded}
              className="inline-flex min-h-[44px] items-center gap-3 rounded-sm border border-[#D4A95F]/60 bg-transparent px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#E7C98B] uppercase transition-colors duration-200 hover:bg-[#D4A95F] hover:text-[#050505] focus-visible:outline-2 focus-visible:outline-[#D4A95F]"
            >
              <span>Discover Our Story</span>
              {storyExpanded ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
          </div>

          {storyExpanded && (
            <div className="mt-6 rounded-sm border border-white/12 bg-[#1A1A1A] p-6">
              <h3 className="text-xs font-semibold tracking-[0.2em] text-[#D4A95F] uppercase">
                The LUXONN Acquisition Standard
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A0A0A0]">
                Fewer than 12% of land parcels evaluated by our advisory desk meet
                our legal, topographic, and access criteria for client
                presentation.
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-white/90">
                {DUE_DILIGENCE_PILLARS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A95F]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 3 Verified Stat Counters */}
          <div
            ref={statsRef}
            className="mt-12 grid grid-cols-1 gap-6 border-t border-white/15 pt-8 sm:grid-cols-3"
          >
            {COMPANY_STATS.map((stat, idx) => (
              <div key={stat.id}>
                <div className="font-display-heading tabular-nums text-5xl text-[#D4A95F]">
                  {statDisplayValues[idx]}
                  {stat.suffix}
                </div>
                <div className="mt-1 text-xs font-medium tracking-wider text-[#A0A0A0] uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
