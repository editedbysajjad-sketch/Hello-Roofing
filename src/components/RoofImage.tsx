import React, { useState } from 'react';
import { Home } from 'lucide-react';

interface RoofImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export const RoofImage: React.FC<RoofImageProps> = ({
  src,
  alt,
  className = '',
  loading = 'eager',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-navy-900 to-navy-950 text-white p-6 text-center ${className}`}
      >
        <Home className="w-8 h-8 text-gold-500 mb-3" aria-hidden="true" />
        <span className="font-display text-sm font-semibold tracking-tight text-white/90">
          {fallbackTitle ?? 'Just Roofs LLC'}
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
};
