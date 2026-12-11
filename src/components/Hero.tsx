import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, MapPin } from 'lucide-react';
import {
  HERO_AERIAL_IMAGE,
  LAND_PARCELS,
  type LandParcel,
} from '../utils/landCatalog';
import { useSmoothScroll } from './SmoothScroll';

interface HeroProps {
  onSelectParcel: (parcel: LandParcel) => void;
  onBookSiteVisit: () => void;
}

export function Hero({ onSelectParcel, onBookSiteVisit }: HeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const headlineLine1Ref = useRef<HTMLSpanElement | null>(null);
  const headlineLine2Ref = useRef<HTMLSpanElement | null>(null);
  const subtextRef = useRef<HTMLParagraphElement | null>(null);
  const actionsRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<HTMLDivElement | null>(null);
  const { scrollTo } = useSmoothScroll();

  const heroFloatingParcels = LAND_PARCELS.slice(0, 3);

  // Native <video> with 5-second pause after ending before restarting
  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    let restartTimeout: ReturnType<typeof setTimeout> | null = null;
    const handleEnded = () => {
      restartTimeout = setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.currentTime = 0;
          videoRef.current.play().catch(() => {});
        }
      }, 5000);
    };

    videoEl.addEventListener('ended', handleEnded);
    return () => {
      videoEl.removeEventListener('ended', handleEnded);
      if (restartTimeout) clearTimeout(restartTimeout);
    };
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      const lines = [headlineLine1Ref.current, headlineLine2Ref.current].filter(
        Boolean
      );

      if (lines.length > 0) {
        tl.fromTo(
          lines,
          { y: 28, opacity: 0.1 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.14 }
        );
      }

      if (subtextRef.current) {
        tl.fromTo(
          subtextRef.current,
          { y: 18, opacity: 0.15 },
          { y: 0, opacity: 1, duration: 0.6 },
          '-=0.45'
        );
      }

      if (actionsRef.current) {
        tl.fromTo(
          actionsRef.current,
          { y: 16, opacity: 0.15 },
          { y: 0, opacity: 1, duration: 0.55 },
          '-=0.4'
        );
      }

      if (cardsRef.current) {
        const cardItems = cardsRef.current.querySelectorAll('[data-hero-card]');
        if (cardItems.length > 0) {
          tl.fromTo(
            cardItems,
            { x: 32, opacity: 0.15 },
            { x: 0, opacity: 1, duration: 0.65, stagger: 0.12 },
            '-=0.5'
          );
        }
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#050505] pt-24 pb-16"
    >
      {/* Background Aerial Cinema Layer */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <img
          src={HERO_AERIAL_IMAGE}
          alt="Aerial golden hour view of LUXONN terraced hillside land development"
          referrerPolicy="no-referrer"
          className="animate-ken-burns h-full w-full object-cover object-center opacity-85"
        />
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          poster={HERO_AERIAL_IMAGE}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-0"
        />
        {/* Left & Bottom subtle contrast scrims keeping center/right luminous */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/90 via-[#050505]/45 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/40" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1360px] grid-cols-1 items-end gap-12 px-6 md:px-10 lg:grid-cols-12">
        {/* Left Hero Editorial Statement */}
        <div className="lg:col-span-7">
          <p className="mb-4 text-xs font-medium tracking-[0.28em] text-[#E7C98B] uppercase">
            EXCLUSIVE LAND &amp; REAL ESTATE
          </p>

          <h1 className="font-display-heading max-w-3xl text-[clamp(3.15rem,6.6vw,6rem)] text-white">
            <span ref={headlineLine1Ref} className="block">
              OWN THE LAND.
            </span>
            <span ref={headlineLine2Ref} className="block text-[#E7C98B]">
              DEFINE YOUR FUTURE.
            </span>
          </h1>

          <p
            ref={subtextRef}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#E5E5E5] md:text-lg"
          >
            Discover exceptional lands in prime locations, where opportunity meets
            vision and every investment begins with the perfect foundation.
          </p>

          <div
            ref={actionsRef}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => scrollTo('#lands')}
              className="group inline-flex min-h-[46px] items-center gap-3 rounded-sm border border-[#E7C98B]/60 bg-[#D4A95F] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#050505] uppercase shadow-[0_0_28px_rgba(212,169,95,0.35)] transition-all duration-200 hover:border-white hover:bg-[#E7C98B] hover:shadow-[0_0_38px_rgba(231,201,139,0.55)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
            >
              <span>Explore Lands</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={onBookSiteVisit}
              className="inline-flex min-h-[46px] items-center justify-center rounded-sm border border-white/35 bg-black/55 px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-white uppercase backdrop-blur-md shadow-[0_0_24px_rgba(212,169,95,0.14)] transition-all duration-200 hover:border-[#D4A95F] hover:bg-black/75 hover:text-[#E7C98B] hover:shadow-[0_0_30px_rgba(212,169,95,0.3)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D4A95F]"
            >
              Book a Site Visit
            </button>
          </div>
        </div>

        {/* Right Desktop-Only Floating Featured Land Glass Cards */}
        <div
          ref={cardsRef}
          className="hidden lg:col-span-5 lg:flex lg:flex-col lg:items-end lg:gap-4"
        >
          {heroFloatingParcels.map((parcel) => (
            <button
              key={parcel.id}
              type="button"
              data-hero-card
              onClick={() => onSelectParcel(parcel)}
              className="glass group w-full max-w-[390px] rounded-sm p-5 text-left transition-all duration-200 hover:border-[#D4A95F]/80 hover:bg-black/65 focus-visible:outline-2 focus-visible:outline-[#D4A95F]"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 text-xs tracking-wider text-[#E7C98B]">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{parcel.location}</span>
                  </div>
                  <h2 className="mt-1.5 font-display-heading text-2xl tracking-wider text-white group-hover:text-[#E7C98B]">
                    {parcel.name}
                  </h2>
                </div>
                <span className="text-xs font-medium text-[#A0A0A0] whitespace-nowrap shrink-0">
                  {parcel.category}
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-3 text-xs">
                <div>
                  <span className="block text-[#A0A0A0]">Land Extent</span>
                  <span className="font-mono tabular-nums text-white">
                    {parcel.extentLabel}
                  </span>
                </div>
                <div className="text-right">
                  <span className="block text-[#A0A0A0]">Guide Price</span>
                  <span className="font-mono tabular-nums font-medium text-[#D4A95F]">
                    {parcel.priceLabel}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
