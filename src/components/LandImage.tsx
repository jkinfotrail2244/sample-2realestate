import { useState } from 'react';
import { Mountain } from 'lucide-react';

interface LandImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function LandImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  loading = 'lazy',
}: LandImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1A1A1A] via-[#111111] to-[#050505] p-6 text-center ${className}`}
      >
        <Mountain className="mb-3 h-8 w-8 text-[#D4A95F]/70" strokeWidth={1.5} />
        <span className="text-xs tracking-[0.2em] text-[#A0A0A0] uppercase">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
