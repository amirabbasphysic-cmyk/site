import { useEffect, useState } from 'react';

interface MediaImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function MediaImage({ src, alt, className = '', fallbackTitle }: MediaImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-surface-container-low via-surface-container to-surface-container-lowest text-on-surface-variant px-6 text-center ${className}`}
      >
        <div className="w-8 h-8 border border-outline-variant mb-3 flex items-center justify-center">
          <span className="w-2 h-2 bg-primary/70" aria-hidden="true" />
        </div>
        {fallbackTitle && (
          <p className="font-display text-sm tracking-wide text-on-surface-variant">{fallbackTitle}</p>
        )}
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
