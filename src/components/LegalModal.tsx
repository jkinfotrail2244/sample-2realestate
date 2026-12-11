import { useEffect } from 'react';
import { X } from 'lucide-react';

interface LegalModalProps {
  doc: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export function LegalModal({ doc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!doc) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [doc, onClose]);

  if (!doc) return null;

  const isPrivacy = doc === 'privacy';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-[75] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-sm border border-white/15 bg-[#111111] p-7 md:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h2
            id="legal-modal-title"
            className="font-display-heading text-3xl text-white"
          >
            {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal notice"
            className="flex h-9 w-9 items-center justify-center rounded-sm border border-white/15 text-white hover:border-[#D4A95F]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#C7C7C7]">
          {isPrivacy ? (
            <>
              <p>
                LUXONN Land Advisory respects client confidentiality across all
                private land acquisitions, site visit bookings, and parcel
                evaluations.
              </p>
              <p>
                Contact details submitted through our inquiry forms are used
                solely to coordinate site inspections, deliver survey plans, and
                provide requested title summaries. We do not sell or share
                client records with third-party marketers.
              </p>
            </>
          ) : (
            <>
              <p>
                All parcel extents, road frontages, and guide prices displayed on
                LUXONN represent verified holdings at the time of listing and
                remain subject to formal contract execution and survey
                confirmation.
              </p>
              <p>
                Independent legal counsel and licensed survey inspections are
                facilitated prior to escrow release on every transaction.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
