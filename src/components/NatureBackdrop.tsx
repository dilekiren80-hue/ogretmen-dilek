import React from 'react';

interface NatureBackdropProps {
  children: React.ReactNode;
  variant?: 'home' | 'game' | 'inner';
}

export const NatureBackdrop: React.FC<NatureBackdropProps> = ({ children, variant = 'home' }) => {
  return (
    <div className="nature-bg relative min-h-screen w-full overflow-x-hidden bg-gradient-to-b from-[#6fd2ff] via-[#b7ecff] via-60% to-[#8be05b]">
      {/* Soft Sky Clouds */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <svg
          className="animate-cloud absolute left-[4%] top-[6%] w-40 opacity-85 md:w-56"
          viewBox="0 0 200 80"
        >
          <path
            d="M36 66 H162 A24 24 0 0 0 162 24 A34 34 0 0 0 98 14 A28 28 0 0 0 46 28 A20 20 0 0 0 36 66 Z"
            fill="#ffffff"
          />
        </svg>
        <svg
          className="animate-cloud absolute right-[10%] top-[8%] w-36 opacity-80 md:w-52"
          style={{ animationDelay: '-4s' }}
          viewBox="0 0 200 80"
        >
          <path
            d="M36 66 H162 A24 24 0 0 0 162 24 A34 34 0 0 0 98 14 A28 28 0 0 0 46 28 A20 20 0 0 0 36 66 Z"
            fill="#ffffff"
          />
        </svg>

        {/* Left Leafy Tree Branch & Bird (inspired by ANASAYFA.png) */}
        {variant !== 'inner' && (
          <svg
            className="absolute -left-6 -top-4 hidden w-56 lg:block xl:w-72"
            viewBox="0 0 260 220"
          >
            <path d="M0 0 L42 0 L28 210 L0 210 Z" fill="#9a5522" stroke="#5c2f0e" strokeWidth="4" />
            <path d="M24 126 Q95 104 176 116" fill="none" stroke="#9a5522" strokeWidth="14" strokeLinecap="round" />
            <g fill="#59c932" stroke="#236b17" strokeWidth="3">
              <ellipse cx="48" cy="24" rx="44" ry="26" />
              <ellipse cx="102" cy="18" rx="38" ry="24" fill="#7ce045" />
              <ellipse cx="146" cy="38" rx="34" ry="22" />
              <ellipse cx="78" cy="60" rx="38" ry="22" fill="#8be854" />
              <ellipse cx="152" cy="96" rx="22" ry="12" transform="rotate(-18 152 96)" fill="#7ce045" />
              <ellipse cx="182" cy="128" rx="20" ry="11" transform="rotate(24 182 128)" />
            </g>
            {/* Friendly Blue-Yellow Bird */}
            <g transform="translate(88, 66)">
              <ellipse cx="26" cy="30" rx="18" ry="14" fill="#fde047" stroke="#1e3a8a" strokeWidth="2.8" />
              <path d="M8 28 Q26 12 42 26 Q28 36 8 28 Z" fill="#3b82f6" stroke="#1e3a8a" strokeWidth="2.5" />
              <circle cx="38" cy="21" r="10" fill="#fde047" stroke="#1e3a8a" strokeWidth="2.6" />
              <path d="M31 15 Q38 9 45 16 Z" fill="#3b82f6" />
              <circle cx="41" cy="19" r="2.2" fill="#0f172a" />
              <polygon points="48,20 56,23 48,26" fill="#f97316" stroke="#9a3412" strokeWidth="1.5" />
            </g>
          </svg>
        )}

        {/* Rainbow accent on Game screen */}
        {variant === 'game' && (
          <svg
            className="absolute right-0 top-14 hidden w-64 opacity-70 md:block"
            viewBox="0 0 240 140"
          >
            <path d="M20 130 A110 110 0 0 1 235 42" fill="none" stroke="#f43f5e" strokeWidth="12" />
            <path d="M32 130 A98 98 0 0 1 235 54" fill="none" stroke="#fb923c" strokeWidth="12" />
            <path d="M44 130 A86 86 0 0 1 235 66" fill="none" stroke="#facc15" strokeWidth="12" />
            <path d="M56 130 A74 74 0 0 1 235 78" fill="none" stroke="#4ade80" strokeWidth="12" />
            <path d="M68 130 A62 62 0 0 1 235 90" fill="none" stroke="#38bdf8" strokeWidth="12" />
          </svg>
        )}

        {/* Cheerful Floating Butterfly */}
        <svg
          className="animate-float absolute right-[16%] top-[14%] hidden w-16 md:block xl:w-20"
          viewBox="0 0 90 80"
        >
          <path d="M44 40 C20 8 2 22 14 44 C22 54 36 50 44 44 Z" fill="#f472b6" stroke="#831843" strokeWidth="2.8" />
          <path d="M46 40 C70 8 88 22 76 44 C68 54 54 50 46 44 Z" fill="#facc15" stroke="#854d0e" strokeWidth="2.8" />
          <circle cx="24" cy="34" r="5" fill="#fde047" />
          <circle cx="66" cy="34" r="5" fill="#f472b6" />
          <path d="M44 46 C26 52 24 72 38 66 C44 62 44 54 44 46 Z" fill="#fb7185" stroke="#831843" strokeWidth="2.5" />
          <path d="M46 46 C64 52 66 72 52 66 C46 62 46 54 46 46 Z" fill="#fbbf24" stroke="#854d0e" strokeWidth="2.5" />
          <ellipse cx="45" cy="46" rx="4.5" ry="14" fill="#fde047" stroke="#713f12" strokeWidth="2.4" />
          <circle cx="45" cy="29" r="5.5" fill="#fde047" stroke="#713f12" strokeWidth="2.4" />
          <path d="M42 24 Q36 14 31 16" fill="none" stroke="#713f12" strokeWidth="2" strokeLinecap="round" />
          <path d="M48 24 Q54 14 59 16" fill="none" stroke="#713f12" strokeWidth="2" strokeLinecap="round" />
        </svg>

        {/* Rolling Green Meadow Hills & Daisies at Bottom */}
        <svg
          className="absolute bottom-0 left-0 h-32 w-full md:h-40"
          preserveAspectRatio="none"
          viewBox="0 0 1440 200"
        >
          <path
            d="M0 95 Q360 25 720 85 T1440 70 L1440 200 L0 200 Z"
            fill="#8de45c"
          />
          <path
            d="M0 125 Q420 70 860 128 T1440 105 L1440 200 L0 200 Z"
            fill="#68cc39"
          />
        </svg>

        {/* Little Meadow Flowers */}
        <svg className="absolute bottom-3 left-6 hidden w-12 md:block" viewBox="0 0 50 50">
          <circle cx="25" cy="14" r="8" fill="#ffffff" />
          <circle cx="36" cy="25" r="8" fill="#ffffff" />
          <circle cx="25" cy="36" r="8" fill="#ffffff" />
          <circle cx="14" cy="25" r="8" fill="#ffffff" />
          <circle cx="25" cy="25" r="7" fill="#facc15" />
        </svg>
        <svg className="absolute bottom-4 right-10 hidden w-11 md:block" viewBox="0 0 50 50">
          <circle cx="25" cy="14" r="8" fill="#f9a8d4" />
          <circle cx="36" cy="25" r="8" fill="#f9a8d4" />
          <circle cx="25" cy="36" r="8" fill="#f9a8d4" />
          <circle cx="14" cy="25" r="8" fill="#f9a8d4" />
          <circle cx="25" cy="25" r="7" fill="#fde047" />
        </svg>
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 flex min-h-screen flex-col">{children}</div>
    </div>
  );
};
