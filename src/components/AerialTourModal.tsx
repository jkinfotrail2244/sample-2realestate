import { useEffect, useState } from 'react';
import { Compass, Layers, MapPin, Pause, Play, X } from 'lucide-react';
import {
  AGRICULTURAL_LAND_IMAGE,
  COASTAL_LAND_IMAGE,
  COMMERCIAL_LAND_IMAGE,
  HERO_AERIAL_IMAGE,
  RESIDENTIAL_LAND_IMAGE,
} from '../utils/landCatalog';
import { LandImage } from './LandImage';

interface AerialTourModalProps {
  open: boolean;
  onClose: () => void;
  onBookTour: () => void;
}

const TOUR_CHAPTERS = [
  {
    id: 'terraces',
    title: '01. Terraced Residential Highlands',
    location: 'Horton & Western Foothills',
    elevation: '420m ASL · 30 ft Paved Loop',
    summary:
      'Aerial flyover across stone-walled residential plateaus, contoured drainage channels, and mature tree buffers.',
    image: HERO_AERIAL_IMAGE,
  },
  {
    id: 'residential-avenues',
    title: '02. Tree-Lined Residential Enclaves',
    location: 'Colombo 07 Ridge Corridor',
    elevation: 'Boundary Monuments Verified',
    summary:
      'Low-altitude inspection of individual plot boundaries, 68-foot frontages, and direct avenue connections.',
    image: RESIDENTIAL_LAND_IMAGE,
  },
  {
    id: 'commercial-belt',
    title: '03. Metro Commercial Boulevard',
    location: 'Port Gateway Arterial',
    elevation: '4-Lane Highway Frontage',
    summary:
      'Twilight drone approach highlighting high-visibility corner commercial land and arterial traffic access.',
    image: COMMERCIAL_LAND_IMAGE,
  },
  {
    id: 'coastal-headland',
    title: '04. Southern Coastal Headland',
    location: 'Thalpe Maritime Cliffline',
    elevation: '28m Natural Granite Bluff',
    summary:
      'Panoramic oceanfront cliffline flight tracing setback boundaries and private coastal road approach.',
    image: COASTAL_LAND_IMAGE,
  },
  {
    id: 'agricultural-basin',
    title: '05. Fertile Agricultural Estates',
    location: 'Knuckles Foothill Basin',
    elevation: '12.0 Acres Consolidated Grant',
    summary:
      'Morning ridge pass over contoured valleys, natural stream irrigation, and compacted estate roads.',
    image: AGRICULTURAL_LAND_IMAGE,
  },
];

export function AerialTourModal({
  open,
  onClose,
  onBookTour,
}: AerialTourModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showBoundaries, setShowBoundaries] = useState(true);

  useEffect(() => {
    if (!open || !isPlaying) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TOUR_CHAPTERS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [open, isPlaying]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const chapter = TOUR_CHAPTERS[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="LUXONN Aerial Drone Land Tour"
      className="fixed inset-0 z-[75] flex items-center justify-center bg-black/88 p-4 backdrop-blur-lg md:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-sm border border-white/15 bg-[#111111]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div className="flex items-center gap-3">
            <Compass className="h-4 w-4 text-[#D4A95F]" />
            <span className="font-display-heading text-xl tracking-widest text-white">
              LUXONN AERIAL LAND TOUR
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowBoundaries((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors ${
                showBoundaries
                  ? 'border-[#D4A95F] bg-[#D4A95F]/15 text-[#E7C98B]'
                  : 'border-white/15 text-[#A0A0A0] hover:text-white'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              <span>Survey Overlay</span>
            </button>
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Pause aerial flyover' : 'Play aerial flyover'}
              className="flex h-9 w-9 items-center justify-center rounded-sm border border-white/20 text-white hover:border-[#D4A95F] hover:text-[#D4A95F]"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close aerial tour"
              className="flex h-9 w-9 items-center justify-center rounded-sm border border-white/20 text-white hover:border-[#D4A95F] hover:text-[#D4A95F]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Viewport */}
        <div className="relative h-[420px] overflow-hidden bg-[#050505] md:h-[480px]">
          <LandImage
            src={chapter.image}
            alt={chapter.title}
            className={`h-full w-full object-cover transition-transform duration-[4500ms] ease-out ${
              isPlaying ? 'scale-108' : 'scale-100'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/25 to-transparent" />

          {/* Optional Cadastral Boundary Overlay */}
          {showBoundaries && (
            <svg
              viewBox="0 0 800 400"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
            >
              <polygon
                points="190,150 560,120 620,275 230,305"
                fill="rgba(212,169,95,0.08)"
                stroke="#D4A95F"
                strokeWidth="1.5"
                strokeDasharray="6 4"
              />
              <circle cx="190" cy="150" r="4" fill="#E7C98B" />
              <circle cx="560" cy="120" r="4" fill="#E7C98B" />
              <circle cx="620" cy="275" r="4" fill="#E7C98B" />
              <circle cx="230" cy="305" r="4" fill="#E7C98B" />
            </svg>
          )}

          <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-4 p-6 md:flex-row md:items-end md:p-8">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 text-xs text-[#E7C98B]">
                <MapPin className="h-3.5 w-3.5" />
                <span>{chapter.location}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{chapter.elevation}</span>
              </div>
              <h3 className="font-display-heading mt-2 text-3xl text-white md:text-4xl">
                {chapter.title}
              </h3>
              <p className="mt-2 text-sm text-[#D4D4D4]">{chapter.summary}</p>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onBookTour();
              }}
              className="inline-flex min-h-[42px] shrink-0 items-center justify-center rounded-sm bg-[#D4A95F] px-5 py-2.5 text-xs font-semibold tracking-[0.16em] text-[#050505] uppercase hover:bg-[#E7C98B]"
            >
              Book Helicopter / On-Site Tour
            </button>
          </div>
        </div>

        {/* Chapter Switcher */}
        <div className="grid grid-cols-2 gap-2 border-t border-white/10 bg-[#050505] p-4 sm:grid-cols-5">
          {TOUR_CHAPTERS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`rounded-sm border p-3 text-left transition-colors ${
                idx === activeIndex
                  ? 'border-[#D4A95F] bg-[#1A1A1A] text-white'
                  : 'border-white/10 bg-[#111111] text-[#A0A0A0] hover:text-white'
              }`}
            >
              <div className="font-mono text-[11px] text-[#D4A95F]">
                Chapter 0{idx + 1}
              </div>
              <div className="mt-1 truncate text-xs font-medium">
                {item.title.replace(/^\d+\.\s*/, '')}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
