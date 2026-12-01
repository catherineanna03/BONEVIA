import { useState } from 'react';
import { Sprout } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SafeImage({ src, alt, className = '', fallbackLabel }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EEF3E5] text-[#244B32] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sprout className="w-10 h-10 mb-3 text-[#6E9861]" strokeWidth={1.75} />
        <p className="text-sm font-semibold">{fallbackLabel || alt}</p>
        <p className="text-xs text-[#343A30]/70 mt-1">BONEVIA Organic Fertilizer</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
