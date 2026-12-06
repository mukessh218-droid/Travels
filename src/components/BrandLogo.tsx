import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  compact = false,
  className = '',
}) => {
  const isLight = variant === 'light';
  const primaryText = isLight ? 'text-[#FBF9F4]' : 'text-[#112A21]';
  const secondaryText = isLight ? 'text-[#DFC48C]' : 'text-[#A68649]';
  const badgeBg = isLight ? '#162238' : '#0F172A';
  const ringStroke = isLight ? '#DFC48C' : '#C8A86B';
  const mountainFill = isLight ? '#243858' : '#1E304B';
  const carBodyStroke = '#FBF9F4';
  const accentGold = '#DFC48C';

  return (
    <span className={`inline-flex items-center gap-3.5 select-none ${className}`}>
      <svg
        width={compact ? 46 : 54}
        height={compact ? 46 : 54}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 drop-shadow-sm"
      >
        <defs>
          <clipPath id="car-logo-clip">
            <circle cx="32" cy="32" r="28" />
          </clipPath>
        </defs>

        {/* Medallion Shield */}
        <circle cx="32" cy="32" r="30" fill={badgeBg} />
        <circle
          cx="32"
          cy="32"
          r="28.3"
          stroke={ringStroke}
          strokeWidth="1.25"
          strokeOpacity="0.85"
        />

        <g clipPath="url(#car-logo-clip)">
          {/* Subtle Hill Horizon Behind Car */}
          <path
            d="M4 34L17 21L26.5 29L38 18.5L52 31L60 25V46H4V34Z"
            fill={mountainFill}
            fillOpacity="0.85"
          />

          {/* Rising Sun Glow */}
          <circle cx="45.5" cy="18.5" r="4.5" fill={accentGold} fillOpacity="0.9" />

          {/* Sweeping Road Ribbon Under Car */}
          <path
            d="M6 45.5C18 42.5 44 42.5 58 45.5"
            stroke={accentGold}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M12 49.5C24 47.5 40 47.5 52 49.5"
            stroke={accentGold}
            strokeOpacity="0.45"
            strokeWidth="1.2"
            strokeDasharray="3 3"
            strokeLinecap="round"
          />

          {/* Sleek Touring Car Silhouette */}
          <path
            d="M11.5 39.5L13 34.5C13.5 32.8 15 31.8 17 31.4L21.5 30.5L26.5 25.2C27.8 23.8 29.6 23.2 32 23.2H39.8C42.2 23.2 44.2 24.2 45.8 26.2L49.2 30.6L52.6 31.5C54.3 32 55.2 33.4 55 35.4L54.4 39.5H49.2C48.8 36.7 46.5 34.8 43.8 34.8C41.1 34.8 38.8 36.7 38.4 39.5H25.8C25.4 36.7 23.1 34.8 20.4 34.8C17.7 34.8 15.4 36.7 15 39.5H11.5Z"
            fill="#111C30"
            stroke={carBodyStroke}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />

          {/* Cabin Window Line */}
          <path
            d="M23.8 30.2L27.5 26.1C28.4 25.2 29.6 24.8 31.2 24.8H39.2C41 24.8 42.4 25.5 43.6 27L46.4 30.2H23.8Z"
            fill={accentGold}
            fillOpacity="0.22"
            stroke={accentGold}
            strokeOpacity="0.8"
            strokeWidth="1.05"
            strokeLinejoin="round"
          />
          <line
            x1="34.5"
            y1="25"
            x2="34.5"
            y2="30.2"
            stroke={accentGold}
            strokeOpacity="0.7"
            strokeWidth="1"
          />

          {/* Headlamp Accent */}
          <path
            d="M51 33.2H54.2"
            stroke={accentGold}
            strokeWidth="1.6"
            strokeLinecap="round"
          />

          {/* Wheels */}
          <circle
            cx="20.4"
            cy="39.6"
            r="3.7"
            fill="#0F172A"
            stroke={accentGold}
            strokeWidth="1.5"
          />
          <circle cx="20.4" cy="39.6" r="1.2" fill={carBodyStroke} />

          <circle
            cx="43.8"
            cy="39.6"
            r="3.7"
            fill="#0F172A"
            stroke={accentGold}
            strokeWidth="1.5"
          />
          <circle cx="43.8" cy="39.6" r="1.2" fill={carBodyStroke} />
        </g>
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-[0.14em] uppercase whitespace-nowrap ${
            compact ? 'text-base sm:text-lg' : 'text-lg sm:text-[1.35rem]'
          } ${primaryText}`}
        >
          YELAGIRI HILLS
        </span>
        <span className="mt-1 flex items-center gap-2 whitespace-nowrap">
          <span className="h-[1px] w-3.5 bg-[#C8A86B]" />
          <span
            className={`text-[10px] font-semibold tracking-[0.22em] uppercase ${secondaryText}`}
          >
            Cab Services · 1998
          </span>
        </span>
      </span>
    </span>
  );
};
