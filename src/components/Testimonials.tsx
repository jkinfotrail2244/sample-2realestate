import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../utils/landCatalog';

gsap.registerPlugin(ScrollTrigger);

export function Testimonials() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !gridRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gridRef.current?.querySelectorAll('[data-testimonial-card]');
      if (!cards || cards.length === 0) return;

      gsap.fromTo(
        cards,
        { y: 24, opacity: 0.25 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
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
  }, []);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative border-t border-white/10 bg-[#050505] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.26em] text-[#D4A95F] uppercase">
            CLIENT EXPERIENCES
          </p>
          <h2 className="font-display-heading mt-3 text-[clamp(2.4rem,4.5vw,4rem)] text-white">
            TRUST BUILT ON EVERY TRANSACTION
          </h2>
        </div>

        <div
          ref={gridRef}
          className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2"
        >
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              data-testimonial-card
              className="relative overflow-hidden rounded-sm border border-white/12 bg-[#111111] p-8 md:p-10"
            >
              {/* Subtle large gold quotation mark background ornament */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-4 right-7 font-display-heading text-8xl leading-none text-[#D4A95F]/12 select-none"
              >
                &ldquo;
              </span>

              <div className="relative z-10">
                <div
                  className="flex items-center gap-1"
                  aria-label={`${item.rating} out of 5 stars`}
                >
                  {Array.from({ length: item.rating }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="h-4 w-4 fill-[#D4A95F] text-[#D4A95F]"
                    />
                  ))}
                </div>

                <blockquote className="mt-5 text-base leading-relaxed text-[#E5E5E5]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>

                <div className="mt-8 flex items-center gap-4 border-t border-white/10 pt-5">
                  <div
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#D4A95F]/60 bg-[#1A1A1A] font-display-heading text-lg tracking-widest text-[#E7C98B]"
                  >
                    {item.initials}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">
                      {item.name}
                    </div>
                    <div className="mt-0.5 text-xs text-[#A0A0A0]">
                      <span>{item.role}</span>
                      <span aria-hidden="true" className="mx-1.5 text-white/30">
                        ·
                      </span>
                      <span className="text-[#D4A95F]">{item.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
