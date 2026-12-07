import React from 'react';
import type { CategoryId } from '../types/game';

interface CategoryIconProps {
  categoryId: CategoryId;
  className?: string;
}

export const CategoryIcon: React.FC<CategoryIconProps> = ({ categoryId, className = 'w-16 h-16' }) => {
  switch (categoryId) {
    case 'renkler':
      return (
        <svg viewBox="0 0 100 72" className={className} aria-hidden="true">
          <path d="M14 56 A36 36 0 0 1 86 56" fill="none" stroke="#ef4444" strokeWidth="7" strokeLinecap="round" />
          <path d="M21 56 A29 29 0 0 1 79 56" fill="none" stroke="#f97316" strokeWidth="7" strokeLinecap="round" />
          <path d="M28 56 A22 22 0 0 1 72 56" fill="none" stroke="#facc15" strokeWidth="7" strokeLinecap="round" />
          <path d="M35 56 A15 15 0 0 1 65 56" fill="none" stroke="#22c55e" strokeWidth="7" strokeLinecap="round" />
          <path d="M42 56 A8 8 0 0 1 58 56" fill="none" stroke="#3b82f6" strokeWidth="7" strokeLinecap="round" />
          <g fill="#ffffff" stroke="#93c5fd" strokeWidth="2.2">
            <circle cx="16" cy="57" r="9" />
            <circle cx="25" cy="54" r="10" />
            <circle cx="33" cy="58" r="8" />
            <circle cx="67" cy="58" r="8" />
            <circle cx="75" cy="54" r="10" />
            <circle cx="84" cy="57" r="9" />
          </g>
        </svg>
      );
    case 'sekiller':
      return (
        <svg viewBox="0 0 100 76" className={className} aria-hidden="true">
          {/* Smiling Blue Circle */}
          <circle cx="24" cy="48" r="16" fill="#38bdf8" stroke="#0369a1" strokeWidth="3" />
          <circle cx="19" cy="45" r="2.2" fill="#0f172a" />
          <circle cx="29" cy="45" r="2.2" fill="#0f172a" />
          <path d="M20 51 Q24 55 28 51" fill="none" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
          {/* Smiling Yellow Triangle */}
          <polygon points="50,8 28,54 72,54" fill="#facc15" stroke="#a16207" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="44" cy="36" r="2.3" fill="#0f172a" />
          <circle cx="56" cy="36" r="2.3" fill="#0f172a" />
          <path d="M45 43 Q50 47 55 43" fill="none" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
          {/* Smiling Coral Square */}
          <rect x="64" y="34" width="28" height="28" rx="6" fill="#fb7185" stroke="#be123c" strokeWidth="3" />
          <circle cx="73" cy="46" r="2.2" fill="#0f172a" />
          <circle cx="83" cy="46" r="2.2" fill="#0f172a" />
          <path d="M74 53 Q78 57 82 53" fill="none" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'matematik':
      return (
        <svg viewBox="0 0 100 72" className={className} aria-hidden="true">
          <text x="8" y="54" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="42" fill="#22c55e" stroke="#14532d" strokeWidth="2.5">1</text>
          <text x="36" y="54" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="44" fill="#f59e0b" stroke="#78350f" strokeWidth="2.5">2</text>
          <text x="67" y="54" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="42" fill="#a855f7" stroke="#581c87" strokeWidth="2.5">3</text>
        </svg>
      );
    case 'dil-ve-ses':
      return (
        <svg viewBox="0 0 100 76" className={className} aria-hidden="true">
          <path d="M12 20 Q32 14 50 22 Q68 14 88 20 L84 62 Q66 56 50 64 Q34 56 16 62 Z" fill="#ffffff" stroke="#6b21a8" strokeWidth="3.5" strokeLinejoin="round" />
          <line x1="50" y1="22" x2="50" y2="64" stroke="#9333ea" strokeWidth="3" />
          <text x="20" y="47" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="20" fill="#2563eb">A</text>
          <text x="41" y="45" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="20" fill="#ea580c">B</text>
          <text x="63" y="47" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="20" fill="#16a34a">C</text>
        </svg>
      );
    case 'doga-ve-bilim':
      return (
        <svg viewBox="0 0 100 76" className={className} aria-hidden="true">
          <ellipse cx="38" cy="60" rx="22" ry="8" fill="#92400e" />
          <path d="M38 58 Q38 38 38 28" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <path d="M38 38 C20 34 14 20 26 14 C36 16 40 28 38 38 Z" fill="#4ade80" stroke="#166534" strokeWidth="2.8" />
          <path d="M38 32 C54 28 60 14 48 10 C38 12 36 22 38 32 Z" fill="#22c55e" stroke="#166534" strokeWidth="2.8" />
          {/* Magnifying glass */}
          <circle cx="70" cy="36" r="15" fill="#bae6fd" stroke="#1e3a8a" strokeWidth="3.5" />
          <path d="M64 29 A8 8 0 0 1 74 28" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="59" y1="48" x2="49" y2="60" stroke="#78350f" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );
    case 'stem-kodlama':
      return (
        <svg viewBox="0 0 100 76" className={className} aria-hidden="true">
          <line x1="44" y1="14" x2="44" y2="23" stroke="#1e3a8a" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="44" cy="11" r="4.5" fill="#38bdf8" stroke="#1e3a8a" strokeWidth="2.5" />
          <rect x="22" y="22" width="44" height="32" rx="12" fill="#f8fafc" stroke="#1e3a8a" strokeWidth="3.5" />
          <rect x="29" y="29" width="30" height="18" rx="7" fill="#0f172a" />
          <circle cx="38" cy="38" r="3" fill="#38bdf8" />
          <circle cx="50" cy="38" r="3" fill="#38bdf8" />
          <path d="M40 43 Q44 46 48 43" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="30" y="55" width="28" height="13" rx="6" fill="#38bdf8" stroke="#1e3a8a" strokeWidth="3" />
          {/* Gear */}
          <circle cx="78" cy="48" r="11" fill="#fbbf24" stroke="#b45309" strokeWidth="3" strokeDasharray="5 3" />
          <circle cx="78" cy="48" r="4" fill="#ffffff" stroke="#b45309" strokeWidth="2" />
        </svg>
      );
    case 'masallar':
      return (
        <svg viewBox="0 0 100 76" className={className} aria-hidden="true">
          {/* Fairy Castle rising from book */}
          <rect x="42" y="24" width="16" height="28" fill="#f472b6" stroke="#831843" strokeWidth="2.5" />
          <polygon points="50,8 39,25 61,25" fill="#6366f1" stroke="#312e81" strokeWidth="2.5" />
          <rect x="27" y="34" width="13" height="18" fill="#c084fc" stroke="#581c87" strokeWidth="2.5" />
          <polygon points="33.5,22 24,35 43,35" fill="#ec4899" stroke="#831843" strokeWidth="2.2" />
          <rect x="60" y="34" width="13" height="18" fill="#c084fc" stroke="#581c87" strokeWidth="2.5" />
          <polygon points="66.5,22 57,35 76,35" fill="#ec4899" stroke="#831843" strokeWidth="2.2" />
          {/* Open book */}
          <path d="M14 52 Q32 45 50 53 Q68 45 86 52 L82 66 Q66 60 50 67 Q34 60 18 66 Z" fill="#fef3c7" stroke="#92400e" strokeWidth="3" />
          <circle cx="22" cy="24" r="3" fill="#facc15" />
          <circle cx="80" cy="22" r="3.5" fill="#facc15" />
        </svg>
      );
    case 'muzik':
      return (
        <svg viewBox="0 0 100 76" className={className} aria-hidden="true">
          {/* Drum */}
          <ellipse cx="50" cy="36" rx="22" ry="9" fill="#fef3c7" stroke="#b45309" strokeWidth="3" />
          <path d="M28 36 L28 56 A22 9 0 0 0 72 56 L72 36" fill="#ef4444" stroke="#991b1b" strokeWidth="3" />
          <path d="M32 42 L40 58 L50 43 L60 58 L68 42" fill="none" stroke="#facc15" strokeWidth="3" strokeLinejoin="round" />
          {/* Drumsticks */}
          <line x1="25" y1="16" x2="46" y2="34" stroke="#92400e" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="24" cy="15" r="3.5" fill="#fbbf24" />
          <line x1="75" y1="16" x2="54" y2="34" stroke="#92400e" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="76" cy="15" r="3.5" fill="#fbbf24" />
          {/* Music notes */}
          <circle cx="15" cy="48" r="5" fill="#ea580c" />
          <path d="M20 48 L20 30 L28 28" fill="none" stroke="#ea580c" strokeWidth="3" strokeLinecap="round" />
          <circle cx="84" cy="42" r="5" fill="#2563eb" />
          <path d="M89 42 L89 24 L95 22" fill="none" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'dikkat-hafiza':
      return (
        <svg viewBox="0 0 100 76" className={className} aria-hidden="true">
          {/* 4 colorful puzzle pieces */}
          <rect x="22" y="12" width="26" height="26" rx="5" fill="#a855f7" stroke="#581c87" strokeWidth="2.8" />
          <rect x="50" y="12" width="26" height="26" rx="5" fill="#facc15" stroke="#854d0e" strokeWidth="2.8" />
          <rect x="22" y="40" width="26" height="26" rx="5" fill="#38bdf8" stroke="#0369a1" strokeWidth="2.8" />
          <rect x="50" y="40" width="26" height="26" rx="5" fill="#f43f5e" stroke="#9f1239" strokeWidth="2.8" />
          <circle cx="49" cy="25" r="5.5" fill="#a855f7" />
          <circle cx="35" cy="39" r="5.5" fill="#38bdf8" />
          <circle cx="63" cy="39" r="5.5" fill="#facc15" />
          <circle cx="49" cy="53" r="5.5" fill="#f43f5e" />
        </svg>
      );
    case 'duygular-degerler':
      return (
        <svg viewBox="0 0 100 76" className={className} aria-hidden="true">
          {/* Smiling heart */}
          <path
            d="M34 60 C16 48 12 34 18 24 C23 16 32 18 34 25 C36 18 45 16 50 24 C56 34 52 48 34 60 Z"
            fill="#fb7185"
            stroke="#be123c"
            strokeWidth="3"
          />
          <circle cx="28" cy="34" r="2.2" fill="#4c0519" />
          <circle cx="40" cy="34" r="2.2" fill="#4c0519" />
          <path d="M29 41 Q34 45 39 41" fill="none" stroke="#4c0519" strokeWidth="2.2" strokeLinecap="round" />
          {/* Happy sun face */}
          <circle cx="71" cy="40" r="19" fill="#fde047" stroke="#a16207" strokeWidth="3" />
          <circle cx="65" cy="36" r="2.4" fill="#422006" />
          <circle cx="77" cy="36" r="2.4" fill="#422006" />
          <path d="M64 45 Q71 51 78 45" fill="none" stroke="#422006" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'yasam-becerileri':
      return (
        <svg viewBox="0 0 100 76" className={className} aria-hidden="true">
          {/* Chef hat */}
          <path
            d="M28 40 C18 38 18 22 30 22 C34 11 54 11 58 22 C70 22 70 38 60 40 L58 52 L30 52 Z"
            fill="#ffffff"
            stroke="#0f766e"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <line x1="30" y1="45" x2="58" y2="45" stroke="#14b8a6" strokeWidth="2.5" />
          {/* Rolling pin */}
          <g transform="rotate(-18 62 56)">
            <rect x="44" y="50" width="38" height="12" rx="6" fill="#f59e0b" stroke="#92400e" strokeWidth="2.8" />
            <rect x="34" y="53" width="10" height="6" rx="3" fill="#d97706" stroke="#78350f" strokeWidth="2.2" />
            <rect x="82" y="53" width="10" height="6" rx="3" fill="#d97706" stroke="#78350f" strokeWidth="2.2" />
          </g>
        </svg>
      );
    case 'sanat':
      return (
        <svg viewBox="0 0 100 76" className={className} aria-hidden="true">
          {/* Paint palette */}
          <path
            d="M44 14 C24 14 12 28 14 44 C16 58 30 66 44 64 C52 63 52 55 56 54 C62 53 72 58 76 46 C80 32 66 14 44 14 Z"
            fill="#fde68a"
            stroke="#92400e"
            strokeWidth="3"
          />
          <circle cx="30" cy="30" r="5.5" fill="#ef4444" />
          <circle cx="46" cy="24" r="5.5" fill="#3b82f6" />
          <circle cx="60" cy="31" r="5.5" fill="#22c55e" />
          <circle cx="28" cy="46" r="5.5" fill="#a855f7" />
          <circle cx="43" cy="50" r="5" fill="#ffffff" stroke="#92400e" strokeWidth="2" />
          {/* Brush */}
          <line x1="86" y1="16" x2="62" y2="62" stroke="#92400e" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M62 62 C57 65 55 70 61 70 C66 70 66 64 62 62 Z" fill="#ec4899" stroke="#831843" strokeWidth="2" />
        </svg>
      );
  }
};
