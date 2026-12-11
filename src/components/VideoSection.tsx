import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play } from 'lucide-react';
import { COASTAL_LAND_IMAGE } from '../utils/landCatalog';
import { LandImage } from './LandImage';

gsap.registerPlugin(ScrollTrigger);

interface VideoSectionProps {
  onOpenTour: () => void;
}

export function VideoSection({ onOpenTour }: VideoSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const pulseBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (pulseBtnRef.current) {
        gsap.to(pulseBtnRef.current, {
          scale: 1.07,
          duration: 1.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      if (frameRef.current) {
        gsap.fromTo(
          frameRef.current,
          { scale: 1, borderRadius: '0px' },
          {
            scale: 0.94,
            borderRadius: '16px',
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top center',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="tour"
      ref={sectionRef}
      className="relative flex min-h-[82vh] w-full items-center justify-center overflow-hidden border-t border-white/10 bg-[#050505] py-12"
    >
      <div
        ref={frameRef}
        className="relative mx-auto flex h-[78vh] min-h-[540px] w-full items-center justify-center overflow-hidden bg-[#111111]"
      >
        <LandImage
          src={COASTAL_LAND_IMAGE}
          alt="Aerial coastal headland land tour perspective"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[#050505]/60 backdrop-blur-[2px]" />

        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
          <p className="text-xs font-medium tracking-[0.28em] text-[#E7C98B] uppercase">
            A DIFFERENT PERSPECTIVE
          </p>
          <h2 className="font-display-heading mt-3 text-[clamp(2.8rem,5.5vw,5rem)] text-white">
            SEE THE POSSIBILITIES
          </h2>
          <p className="mt-4 max-w-xl text-base text-[#E0E0E0] md:text-lg">
            Experience our exceptional lands from above. Inspect boundary lines,
            road access, topography, and coastal horizons in full aerial detail.
          </p>

          <button
            ref={pulseBtnRef}
            type="button"
            onClick={onOpenTour}
            aria-label="Watch the Land Tour"
            className="group mt-10 flex flex-col items-center gap-4 focus-visible:outline-2 focus-visible:outline-[#D4A95F]"
          >
            <span className="flex h-24 w-24 items-center justify-center rounded-full border border-[#E7C98B]/80 bg-[#D4A95F]/20 text-white backdrop-blur-md shadow-[0_0_45px_rgba(212,169,95,0.4)] transition-colors duration-200 group-hover:bg-[#D4A95F] group-hover:text-[#050505]">
              <Play className="ml-1 h-8 w-8 fill-current" />
            </span>
            <span className="text-xs font-semibold tracking-[0.24em] text-[#E7C98B] uppercase group-hover:text-white">
              Watch the Land Tour
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
