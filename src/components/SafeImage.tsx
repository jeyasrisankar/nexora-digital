import { useState } from 'react';
import { Layers } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  eager?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Nexora Studio Visual',
  eager = false,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-surface-container via-surface-container-low to-surface-container-lowest text-on-surface-variant p-6 text-center ${className}`}
      >
        <span className="w-11 h-11 rounded-[12px] bg-primary-container/20 border border-primary/30 flex items-center justify-center text-primary">
          <Layers className="w-5 h-5" aria-hidden="true" />
        </span>
        <span className="text-sm font-medium text-on-surface">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
