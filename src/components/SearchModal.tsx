import { useEffect, useState } from 'react';
import { ArrowUpRight, MapPin, Search, X } from 'lucide-react';
import {
  LAND_PARCELS,
  searchLands,
  type LandParcel,
} from '../utils/landCatalog';
import { LandImage } from './LandImage';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectParcel: (parcel: LandParcel) => void;
}

export function SearchModal({
  open,
  onClose,
  onSelectParcel,
}: SearchModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const matches = searchLands(LAND_PARCELS, query);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search LUXONN land portfolio"
      className="fixed inset-0 z-[70] flex items-start justify-center bg-black/80 p-4 pt-20 backdrop-blur-md md:p-8 md:pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl overflow-hidden rounded-sm border border-white/15 bg-[#111111] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/12 px-5 py-4">
          <Search className="h-5 w-5 text-[#D4A95F]" />
          <label htmlFor="land-search-input" className="sr-only">
            Search lands by location, title, or category
          </label>
          <input
            id="land-search-input"
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by location, land category, or estate name..."
            className="w-full bg-transparent text-sm text-white placeholder-[#A0A0A0] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close land search"
            className="flex h-9 w-9 items-center justify-center rounded-sm border border-white/15 text-white/80 hover:border-[#D4A95F] hover:text-[#D4A95F]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-5">
          {matches.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-sm text-[#A0A0A0]">
                No land holdings matched &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-4 text-xs font-semibold tracking-widest text-[#D4A95F] uppercase underline underline-offset-4"
              >
                Reset Search
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {matches.map((parcel) => (
                <button
                  key={parcel.id}
                  type="button"
                  onClick={() => {
                    onSelectParcel(parcel);
                    onClose();
                  }}
                  className="group flex w-full items-center gap-4 rounded-sm border border-white/10 bg-[#050505]/70 p-3 text-left transition-colors hover:border-[#D4A95F]/60"
                >
                  <div className="h-16 w-24 shrink-0 overflow-hidden rounded-sm">
                    <LandImage
                      src={parcel.image}
                      alt={parcel.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] tracking-wider text-[#E7C98B] uppercase">
                      {parcel.category} · {parcel.status}
                    </div>
                    <div className="truncate font-display-heading text-xl text-white group-hover:text-[#E7C98B]">
                      {parcel.name}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-[#A0A0A0]">
                      <MapPin className="h-3 w-3 shrink-0 text-[#D4A95F]" />
                      <span className="truncate">{parcel.location}</span>
                    </div>
                  </div>
                  <div className="hidden text-right sm:block">
                    <div className="font-mono tabular-nums text-xs text-white">
                      {parcel.extentLabel}
                    </div>
                    <div className="mt-1 font-mono tabular-nums text-xs font-medium text-[#D4A95F]">
                      {parcel.priceLabel}
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A0A0A0] group-hover:text-[#D4A95F]" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
