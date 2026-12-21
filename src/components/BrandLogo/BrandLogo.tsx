import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  showTagline?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  showTagline = false,
  className = '',
}) => {
  const strokeColor = variant === 'dark' ? '#68784B' : '#D6B98C';
  const textColor = variant === 'dark' ? 'text-brown' : 'text-cream';
  const subColor = variant === 'dark' ? 'text-brown/70' : 'text-cream/75';

  return (
    <div className={`inline-flex items-center gap-3 shrink-0 ${className}`}>
      <svg
        width="36"
        height="40"
        viewBox="0 0 36 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Minimal botanical arch */}
        <path
          d="M5 35V18C5 10.268 10.82 4 18 4C25.18 4 31 10.268 31 18V35"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M3 35H33"
          stroke={strokeColor}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        {/* Minimal almond kernel inside arch */}
        <path
          d="M18 10.5C14.2 14.4 12.2 18.8 12.2 22.8C12.2 26.6 14.8 29.5 18 29.5C21.2 29.5 23.8 26.6 23.8 22.8C23.8 18.8 21.8 14.4 18 10.5Z"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Subtle vertical grain line inside almond */}
        <path
          d="M18 14.5V26"
          stroke={strokeColor}
          strokeWidth="1.1"
          strokeLinecap="round"
          strokeDasharray="2 2.5"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-serif text-xl sm:text-2xl font-bold tracking-tight whitespace-nowrap ${textColor}`}
        >
          Golden Orchard
        </span>
        {showTagline && (
          <span className={`text-[11px] tracking-wide mt-1 whitespace-nowrap ${subColor}`}>
            Harvested Richness, Delivered Fresh.
          </span>
        )}
      </div>
    </div>
  );
};
