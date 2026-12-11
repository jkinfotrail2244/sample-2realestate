import { useEffect } from 'react';
import { Check, FileCheck2, MapPin, Navigation, X, Zap } from 'lucide-react';
import { formatCurrency, type LandParcel } from '../utils/landCatalog';
import { LandImage } from './LandImage';

interface ParcelDetailModalProps {
  parcel: LandParcel | null;
  onClose: () => void;
  onInquire: (parcel: LandParcel, mode: 'inquiry' | 'visit') => void;
}

export function ParcelDetailModal({
  parcel,
  onClose,
  onInquire,
}: ParcelDetailModalProps) {
  useEffect(() => {
    if (!parcel) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [parcel, onClose]);

  if (!parcel) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="parcel-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md md:p-8"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-sm border border-white/15 bg-[#111111] shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close land details"
          className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-sm border border-white/25 bg-black/75 text-white transition-colors hover:border-[#D4A95F] hover:text-[#D4A95F]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="relative min-h-[260px] md:col-span-5 md:min-h-[480px]">
            <LandImage
              src={parcel.image}
              alt={`${parcel.name} aerial parcel view`}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#111111]/40" />
            <div className="absolute bottom-5 left-5 right-5 border-t border-white/20 pt-3 font-mono text-xs text-white/85">
              {parcel.coordinatesLabel}
            </div>
          </div>

          <div className="p-7 md:col-span-7 md:p-9">
            <div className="flex flex-wrap items-center gap-2 text-xs tracking-wider text-[#E7C98B]">
              <span>{parcel.category} Land</span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span>{parcel.status}</span>
            </div>

            <h2
              id="parcel-modal-title"
              className="font-display-heading mt-2 text-4xl text-white"
            >
              {parcel.name}
            </h2>

            <div className="mt-2 flex items-center gap-2 text-sm text-[#A0A0A0]">
              <MapPin className="h-4 w-4 text-[#D4A95F]" />
              <span>
                {parcel.location} · {parcel.region}
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#D4D4D4]">
              {parcel.summary}
            </p>

            {/* Key Valuation & Extent Grid */}
            <div className="mt-6 grid grid-cols-2 gap-4 border-y border-white/12 py-4">
              <div>
                <span className="text-xs text-[#A0A0A0]">Total Extent</span>
                <div className="mt-1 font-mono tabular-nums text-sm font-medium text-white">
                  {parcel.extentLabel}
                </div>
              </div>
              <div>
                <span className="text-xs text-[#A0A0A0]">Total Allocation Price</span>
                <div className="mt-1 font-mono tabular-nums text-base font-semibold text-[#D4A95F]">
                  {formatCurrency(parcel.totalPriceUsd)}
                </div>
              </div>
            </div>

            {/* Verified Specifications */}
            <dl className="mt-5 space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A95F]" />
                <div>
                  <dt className="text-[#A0A0A0]">Title &amp; Deed</dt>
                  <dd className="mt-0.5 text-white">{parcel.deedType}</dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Navigation className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A95F]" />
                <div>
                  <dt className="text-[#A0A0A0]">Road Frontage &amp; Access</dt>
                  <dd className="mt-0.5 text-white">{parcel.roadFrontage}</dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Zap className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A95F]" />
                <div>
                  <dt className="text-[#A0A0A0]">Verified Utilities</dt>
                  <dd className="mt-0.5 text-white">{parcel.utilities}</dd>
                </div>
              </div>
            </dl>

            <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-[#C7C7C7]">
              {parcel.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4A95F]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onInquire(parcel, 'visit')}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-sm bg-[#D4A95F] px-5 py-3 text-xs font-semibold tracking-[0.16em] text-[#050505] uppercase hover:bg-[#E7C98B]"
              >
                Schedule Site Visit
              </button>
              <button
                type="button"
                onClick={() => onInquire(parcel, 'inquiry')}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-sm border border-white/25 px-5 py-3 text-xs font-semibold tracking-[0.16em] text-white uppercase hover:border-[#D4A95F] hover:text-[#E7C98B]"
              >
                Request Dossier
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
