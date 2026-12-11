import { ArrowUpRight, LandPlot, MapPinned, Search, TrendingUp } from 'lucide-react';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

const SERVICES = [
  {
    number: '01',
    title: 'Land Buying',
    icon: Search,
    landTypeDefault: 'Residential Land',
    description:
      'Discover carefully selected residential, commercial, and investment lands that align with your goals and budget.',
  },
  {
    number: '02',
    title: 'Land Selling',
    icon: MapPinned,
    landTypeDefault: 'Other',
    description:
      'Connect your land with the right buyers through professional marketing, strategic positioning, and expert guidance.',
  },
  {
    number: '03',
    title: 'Land Investment',
    icon: TrendingUp,
    landTypeDefault: 'Investment Land',
    description:
      'Explore strategically located land opportunities with strong potential for long-term growth and value.',
  },
  {
    number: '04',
    title: 'Land Development & Consultation',
    icon: LandPlot,
    landTypeDefault: 'Commercial Land',
    description:
      'Receive professional guidance on land selection, development potential, documentation, and ownership processes.',
  },
] as const;

export function Services({ onSelectService }: ServicesProps) {
  return (
    <section
      id="services"
      className="relative border-t border-white/10 bg-[#111111] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.26em] text-[#D4A95F] uppercase">
            WHAT WE DO
          </p>
          <h2 className="font-display-heading mt-3 text-[clamp(2.4rem,4.5vw,4rem)] text-white">
            EXPERTISE BEYOND LAND SALES
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.number}
                className="glass group relative flex flex-col justify-between overflow-hidden rounded-sm border-t-2 border-t-transparent p-7 transition-all duration-300 hover:border-t-[#D4A95F]"
              >
                {/* Radial gold blur appearing behind card content on hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[#D4A95F]/0 blur-2xl transition-all duration-300 group-hover:bg-[#D4A95F]/20"
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs tracking-[0.22em] text-[#D4A95F]">
                      {service.number}
                    </span>
                    <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-white/15 bg-[#050505]/70 text-[#E7C98B] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-110 group-hover:border-[#D4A95F]/60">
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </div>
                  </div>

                  <h3 className="font-display-heading mt-8 text-2xl tracking-wider text-white">
                    {service.number}. {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#B5B5B5]">
                    {service.description}
                  </p>
                </div>

                <div className="relative z-10 mt-8 border-t border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.landTypeDefault)}
                    className="inline-flex min-h-[38px] items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#E7C98B] uppercase transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-[#D4A95F]"
                  >
                    <span>Consult Advisory</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
