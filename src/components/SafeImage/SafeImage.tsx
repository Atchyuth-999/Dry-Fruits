import React, { useState } from 'react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  eager?: boolean;
  fallbackLabel?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  eager = false,
  fallbackLabel,
  className = '',
  ...rest
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-cream border border-sage/40 text-brown/70 p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 36 40"
          fill="none"
          aria-hidden="true"
          className="mb-2 opacity-70"
        >
          <path
            d="M18 8C13.8 12.6 11.5 17.5 11.5 22C11.5 26.2 14.4 29.5 18 29.5C21.6 29.5 24.5 26.2 24.5 22C24.5 17.5 22.2 12.6 18 8Z"
            stroke="#68784B"
            strokeWidth="1.5"
          />
        </svg>
        <span className="text-xs font-medium">{fallbackLabel || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
};
