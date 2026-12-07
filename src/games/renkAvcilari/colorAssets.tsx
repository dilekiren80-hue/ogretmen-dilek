import React from 'react';

export type GameColorId = 'kirmizi' | 'sari' | 'mavi' | 'yesil' | 'mor';

export interface ColorMeta {
  id: GameColorId;
  name: string;
  spokenLower: string;
  hex: string;
  strokeHex: string;
  softBg: string;
  textColor: string;
}

export const GAME_COLORS: ColorMeta[] = [
  {
    id: 'kirmizi',
    name: 'Kırmızı',
    spokenLower: 'kırmızı',
    hex: '#e11d2e',
    strokeHex: '#991b1b',
    softBg: '#fee2e2',
    textColor: '#b91c1c',
  },
  {
    id: 'sari',
    name: 'Sarı',
    spokenLower: 'sarı',
    hex: '#facc15',
    strokeHex: '#a16207',
    softBg: '#fef9c3',
    textColor: '#a16207',
  },
  {
    id: 'mavi',
    name: 'Mavi',
    spokenLower: 'mavi',
    hex: '#1d7afc',
    strokeHex: '#1e40af',
    softBg: '#dbeafe',
    textColor: '#1d4ed8',
  },
  {
    id: 'yesil',
    name: 'Yeşil',
    spokenLower: 'yeşil',
    hex: '#22a843',
    strokeHex: '#166534',
    softBg: '#dcfce7',
    textColor: '#15803d',
  },
  {
    id: 'mor',
    name: 'Mor',
    spokenLower: 'mor',
    hex: '#8b3dff',
    strokeHex: '#5b21b6',
    softBg: '#f3e8ff',
    textColor: '#6d28d9',
  },
];

export function getColorMeta(id: GameColorId): ColorMeta {
  return GAME_COLORS.find((c) => c.id === id) ?? GAME_COLORS[0];
}

export interface ColorObjectDef {
  id: string;
  label: string;
  color: GameColorId;
}

export const COLOR_OBJECTS: ColorObjectDef[] = [
  // KIRMIZI (6 unambiguous red objects)
  { id: 'red-apple', label: 'Kırmızı Elma', color: 'kirmizi' },
  { id: 'red-strawberry', label: 'Kırmızı Çilek', color: 'kirmizi' },
  { id: 'red-tomato', label: 'Kırmızı Domates', color: 'kirmizi' },
  { id: 'red-ladybug', label: 'Kırmızı Uğur Böceği', color: 'kirmizi' },
  { id: 'red-cherry', label: 'Kırmızı Kiraz', color: 'kirmizi' },
  { id: 'red-heart', label: 'Kırmızı Kalp', color: 'kirmizi' },

  // SARI (6 unambiguous yellow objects)
  { id: 'yellow-banana', label: 'Sarı Muz', color: 'sari' },
  { id: 'yellow-sun', label: 'Sarı Güneş', color: 'sari' },
  { id: 'yellow-lemon', label: 'Sarı Limon', color: 'sari' },
  { id: 'yellow-duck', label: 'Sarı Ördek', color: 'sari' },
  { id: 'yellow-star', label: 'Sarı Yıldız', color: 'sari' },
  { id: 'yellow-crown', label: 'Sarı Taç', color: 'sari' },

  // MAVİ (6 unambiguous blue objects)
  { id: 'blue-car', label: 'Mavi Araba', color: 'mavi' },
  { id: 'blue-whale', label: 'Mavi Balina', color: 'mavi' },
  { id: 'blue-drop', label: 'Mavi Su Damlası', color: 'mavi' },
  { id: 'blue-bird', label: 'Mavi Kuş', color: 'mavi' },
  { id: 'blue-balloon', label: 'Mavi Balon', color: 'mavi' },
  { id: 'blue-cap', label: 'Mavi Şapka', color: 'mavi' },

  // YEŞİL (6 unambiguous green objects)
  { id: 'green-broccoli', label: 'Yeşil Brokoli', color: 'yesil' },
  { id: 'green-frog', label: 'Yeşil Kurbağa', color: 'yesil' },
  { id: 'green-leaf', label: 'Yeşil Yaprak', color: 'yesil' },
  { id: 'green-pear', label: 'Yeşil Armut', color: 'yesil' },
  { id: 'green-turtle', label: 'Yeşil Kaplumbağa', color: 'yesil' },
  { id: 'green-clover', label: 'Yeşil Yonca', color: 'yesil' },

  // MOR (6 unambiguous purple objects)
  { id: 'purple-grapes', label: 'Mor Üzüm', color: 'mor' },
  { id: 'purple-eggplant', label: 'Mor Patlıcan', color: 'mor' },
  { id: 'purple-butterfly', label: 'Mor Kelebek', color: 'mor' },
  { id: 'purple-octopus', label: 'Mor Ahtapot', color: 'mor' },
  { id: 'purple-flower', label: 'Mor Çiçek', color: 'mor' },
  { id: 'purple-umbrella', label: 'Mor Şemsiye', color: 'mor' },
];

export const ColorSplatIcon: React.FC<{ color: ColorMeta; className?: string }> = ({
  color,
  className = 'h-12 w-12',
}) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    <path
      d="M40 12 C46 12 47 22 53 20 C60 17 65 25 58 31 C65 34 72 38 68 45 C65 51 56 48 56 54 C57 62 50 68 44 62 C41 59 38 69 32 67 C25 65 29 55 23 53 C15 52 11 45 17 39 C22 35 12 31 16 24 C20 18 28 24 31 19 C33 15 35 12 40 12 Z"
      fill={color.hex}
      stroke={color.strokeHex}
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    <circle cx="32" cy="31" r="4.5" fill="#ffffff" fillOpacity="0.45" />
    <circle cx="66" cy="22" r="4" fill={color.hex} stroke={color.strokeHex} strokeWidth="2" />
    <circle cx="15" cy="58" r="3.5" fill={color.hex} stroke={color.strokeHex} strokeWidth="2" />
  </svg>
);

export const ColorObjectSvg: React.FC<{ objectId: string; className?: string }> = ({
  objectId,
  className = 'h-20 w-20',
}) => {
  switch (objectId) {
    // --- KIRMIZI ---
    case 'red-apple':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M50 24 Q52 13 59 12" fill="none" stroke="#6d3b15" strokeWidth="5" strokeLinecap="round" />
          <path d="M54 20 C65 13 73 20 64 27 C59 30 55 26 54 20 Z" fill="#2fb344" stroke="#14532d" strokeWidth="2.5" />
          <path
            d="M50 29 C34 21 15 34 18 57 C21 80 37 90 50 86 C63 90 79 80 82 57 C85 34 66 21 50 29 Z"
            fill="#ef233c"
            stroke="#8f1021"
            strokeWidth="3.8"
          />
          <ellipse cx="34" cy="46" rx="7" ry="12" transform="rotate(-16 34 46)" fill="#ffffff" fillOpacity="0.38" />
        </svg>
      );
    case 'red-strawberry':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path
            d="M50 88 C30 84 18 58 21 38 C24 25 36 22 50 24 C64 22 76 25 79 38 C82 58 70 84 50 88 Z"
            fill="#e11d2e"
            stroke="#881322"
            strokeWidth="3.8"
          />
          <path d="M32 25 L42 14 L50 23 L58 14 L68 25 L57 29 L50 25 L43 29 Z" fill="#22c55e" stroke="#14532d" strokeWidth="2.5" strokeLinejoin="round" />
          <g fill="#fde68a">
            <circle cx="38" cy="43" r="2.6" />
            <circle cx="52" cy="40" r="2.6" />
            <circle cx="64" cy="45" r="2.6" />
            <circle cx="34" cy="58" r="2.6" />
            <circle cx="48" cy="56" r="2.6" />
            <circle cx="61" cy="60" r="2.6" />
            <circle cx="44" cy="72" r="2.6" />
            <circle cx="56" cy="72" r="2.6" />
          </g>
        </svg>
      );
    case 'red-tomato':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <ellipse cx="50" cy="57" rx="35" ry="30" fill="#ef2323" stroke="#991b1b" strokeWidth="3.8" />
          <path d="M50 18 L50 31 M36 27 L50 32 L64 27 M41 36 L50 31 L59 36" stroke="#16a34a" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <ellipse cx="34" cy="48" rx="9" ry="5" transform="rotate(-24 34 48)" fill="#ffffff" fillOpacity="0.4" />
        </svg>
      );
    case 'red-ladybug':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <circle cx="50" cy="27" r="14" fill="#1e293b" />
          <path d="M42 15 Q37 8 32 10 M58 15 Q63 8 68 10" stroke="#1e293b" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          <circle cx="45" cy="24" r="3" fill="#ffffff" />
          <circle cx="55" cy="24" r="3" fill="#ffffff" />
          <circle cx="45" cy="24" r="1.4" fill="#0f172a" />
          <circle cx="55" cy="24" r="1.4" fill="#0f172a" />
          <ellipse cx="50" cy="59" rx="30" ry="29" fill="#e11d2e" stroke="#7f1d1d" strokeWidth="3.8" />
          <line x1="50" y1="31" x2="50" y2="88" stroke="#1e293b" strokeWidth="3.5" />
          <circle cx="35" cy="48" r="5.5" fill="#1e293b" />
          <circle cx="65" cy="48" r="5.5" fill="#1e293b" />
          <circle cx="37" cy="68" r="5.5" fill="#1e293b" />
          <circle cx="63" cy="68" r="5.5" fill="#1e293b" />
        </svg>
      );
    case 'red-cherry':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M32 58 Q40 24 55 18 Q65 28 68 58" fill="none" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="32" cy="68" r="19" fill="#e11d2e" stroke="#881322" strokeWidth="3.8" />
          <circle cx="68" cy="68" r="19" fill="#e11d2e" stroke="#881322" strokeWidth="3.8" />
          <circle cx="26" cy="61" r="4.5" fill="#ffffff" fillOpacity="0.45" />
          <circle cx="62" cy="61" r="4.5" fill="#ffffff" fillOpacity="0.45" />
        </svg>
      );
    case 'red-heart':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path
            d="M50 86 C20 66 12 46 18 30 C24 16 42 16 50 30 C58 16 76 16 82 30 C88 46 80 66 50 86 Z"
            fill="#ef233c"
            stroke="#991b1b"
            strokeWidth="4"
          />
          <ellipse cx="32" cy="36" rx="6" ry="10" transform="rotate(-28 32 36)" fill="#ffffff" fillOpacity="0.4" />
        </svg>
      );

    // --- SARI ---
    case 'yellow-banana':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path
            d="M78 22 C84 52 66 84 22 80 C16 79 14 72 20 68 C46 66 64 48 68 20 C69 15 77 16 78 22 Z"
            fill="#facc15"
            stroke="#a16207"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path d="M70 16 L76 22" stroke="#713f12" strokeWidth="6" strokeLinecap="round" />
          <path d="M36 70 Q58 62 70 36" fill="none" stroke="#fef08a" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      );
    case 'yellow-sun':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <g stroke="#eab308" strokeWidth="6.5" strokeLinecap="round">
            <line x1="50" y1="8" x2="50" y2="19" />
            <line x1="50" y1="81" x2="50" y2="92" />
            <line x1="8" y1="50" x2="19" y2="50" />
            <line x1="81" y1="50" x2="92" y2="50" />
            <line x1="20" y1="20" x2="28" y2="28" />
            <line x1="72" y1="72" x2="80" y2="80" />
            <line x1="80" y1="20" x2="72" y2="28" />
            <line x1="28" y1="72" x2="20" y2="80" />
          </g>
          <circle cx="50" cy="50" r="24" fill="#fde047" stroke="#a16207" strokeWidth="4" />
          <circle cx="42" cy="46" r="2.8" fill="#422006" />
          <circle cx="58" cy="46" r="2.8" fill="#422006" />
          <path d="M42 56 Q50 63 58 56" fill="none" stroke="#422006" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'yellow-lemon':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path
            d="M14 52 C14 44 24 26 50 26 C76 26 86 44 86 52 C86 60 76 78 50 78 C24 78 14 60 14 52 Z"
            fill="#fde047"
            stroke="#a16207"
            strokeWidth="4"
          />
          <ellipse cx="42" cy="41" rx="14" ry="5" transform="rotate(-12 42 41)" fill="#ffffff" fillOpacity="0.5" />
        </svg>
      );
    case 'yellow-duck':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path
            d="M22 60 C20 46 34 46 42 46 C40 30 50 20 62 22 C74 24 78 36 74 44 C82 48 84 68 70 76 C52 84 24 80 22 60 Z"
            fill="#facc15"
            stroke="#a16207"
            strokeWidth="3.8"
          />
          <path d="M74 36 L88 40 L74 44 Z" fill="#f97316" stroke="#9a3412" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="64" cy="33" r="3.5" fill="#1e293b" />
          <path d="M38 58 Q50 52 58 60 Q48 68 38 58 Z" fill="#fde047" stroke="#a16207" strokeWidth="2.5" />
        </svg>
      );
    case 'yellow-star':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <polygon
            points="50,10 61,35 89,38 68,57 74,85 50,71 26,85 32,57 11,38 39,35"
            fill="#facc15"
            stroke="#a16207"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <circle cx="44" cy="46" r="2.6" fill="#422006" />
          <circle cx="56" cy="46" r="2.6" fill="#422006" />
          <path d="M44 55 Q50 61 56 55" fill="none" stroke="#422006" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case 'yellow-crown':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path
            d="M15 74 L22 30 L40 50 L50 22 L60 50 L78 30 L85 74 Z"
            fill="#facc15"
            stroke="#a16207"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <rect x="15" y="72" width="70" height="12" rx="5" fill="#eab308" stroke="#a16207" strokeWidth="3.5" />
          <circle cx="50" cy="58" r="5" fill="#fef08a" stroke="#a16207" strokeWidth="2" />
        </svg>
      );

    // --- MAVİ ---
    case 'blue-car':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path
            d="M18 56 L26 34 C30 26 40 24 54 24 C66 24 74 30 78 44 L86 48 C90 50 92 56 90 66 L14 66 C12 60 14 56 18 56 Z"
            fill="#1d7afc"
            stroke="#1e3a8a"
            strokeWidth="3.8"
            strokeLinejoin="round"
          />
          <path d="M31 46 L36 32 L54 32 L54 46 Z" fill="#bae6fd" stroke="#1e3a8a" strokeWidth="2.6" />
          <path d="M58 46 L58 32 L70 34 L74 46 Z" fill="#bae6fd" stroke="#1e3a8a" strokeWidth="2.6" />
          <circle cx="30" cy="70" r="11" fill="#1e293b" stroke="#0f172a" strokeWidth="2.5" />
          <circle cx="30" cy="70" r="4.5" fill="#e2e8f0" />
          <circle cx="72" cy="70" r="11" fill="#1e293b" stroke="#0f172a" strokeWidth="2.5" />
          <circle cx="72" cy="70" r="4.5" fill="#e2e8f0" />
        </svg>
      );
    case 'blue-whale':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M50 24 Q45 14 38 16 M50 24 Q55 14 62 16" fill="none" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
          <path
            d="M16 58 C16 36 36 28 56 32 C72 36 74 52 80 54 L90 42 C92 52 88 62 80 64 C74 74 58 78 36 76 C22 75 16 68 16 58 Z"
            fill="#1d7afc"
            stroke="#1e3a8a"
            strokeWidth="3.8"
          />
          <circle cx="33" cy="52" r="3.5" fill="#0f172a" />
          <path d="M22 65 Q34 71 48 67" fill="none" stroke="#93c5fd" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'blue-drop':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path
            d="M50 12 C50 12 80 46 80 64 C80 80 67 90 50 90 C33 90 20 80 20 64 C20 46 50 12 50 12 Z"
            fill="#1d7afc"
            stroke="#1e3a8a"
            strokeWidth="4"
          />
          <ellipse cx="38" cy="60" rx="6" ry="12" transform="rotate(-14 38 60)" fill="#ffffff" fillOpacity="0.45" />
        </svg>
      );
    case 'blue-bird':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path
            d="M20 56 C22 34 40 24 58 28 C72 30 78 44 74 58 C70 72 48 78 30 74 L14 78 L20 66 Z"
            fill="#1d7afc"
            stroke="#1e3a8a"
            strokeWidth="3.8"
            strokeLinejoin="round"
          />
          <polygon points="75,42 90,47 75,52" fill="#f59e0b" stroke="#92400e" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="62" cy="40" r="3.8" fill="#0f172a" />
          <path d="M36 52 Q50 44 58 56 Q46 66 36 52 Z" fill="#60a5fa" stroke="#1e3a8a" strokeWidth="2.5" />
        </svg>
      );
    case 'blue-balloon':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M50 74 Q45 84 53 93" fill="none" stroke="#1e3a8a" strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="50" cy="42" rx="28" ry="32" fill="#1d7afc" stroke="#1e3a8a" strokeWidth="4" />
          <polygon points="44,73 56,73 50,79" fill="#1d7afc" stroke="#1e3a8a" strokeWidth="2.5" />
          <ellipse cx="38" cy="32" rx="6" ry="11" transform="rotate(-18 38 32)" fill="#ffffff" fillOpacity="0.45" />
        </svg>
      );
    case 'blue-cap':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M22 60 C22 34 40 24 54 24 C70 24 80 38 80 58 Z" fill="#1d7afc" stroke="#1e3a8a" strokeWidth="4" />
          <path d="M12 62 C36 56 64 56 88 64 C90 70 84 74 74 74 L22 72 C12 72 10 66 12 62 Z" fill="#2563eb" stroke="#1e3a8a" strokeWidth="3.8" />
          <circle cx="52" cy="21" r="4.5" fill="#1d7afc" stroke="#1e3a8a" strokeWidth="2.5" />
        </svg>
      );

    // --- YEŞİL ---
    case 'green-broccoli':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M40 58 L36 86 L64 86 L60 58 Z" fill="#4ade80" stroke="#166534" strokeWidth="3.8" strokeLinejoin="round" />
          <circle cx="32" cy="44" r="16" fill="#22a843" stroke="#166534" strokeWidth="3.5" />
          <circle cx="68" cy="44" r="16" fill="#22a843" stroke="#166534" strokeWidth="3.5" />
          <circle cx="50" cy="32" r="19" fill="#16a34a" stroke="#166534" strokeWidth="3.5" />
          <circle cx="50" cy="48" r="16" fill="#22c55e" />
        </svg>
      );
    case 'green-frog':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <circle cx="34" cy="32" r="12" fill="#22a843" stroke="#14532d" strokeWidth="3.5" />
          <circle cx="66" cy="32" r="12" fill="#22a843" stroke="#14532d" strokeWidth="3.5" />
          <circle cx="34" cy="31" r="6" fill="#ffffff" />
          <circle cx="66" cy="31" r="6" fill="#ffffff" />
          <circle cx="34" cy="31" r="3" fill="#0f172a" />
          <circle cx="66" cy="31" r="3" fill="#0f172a" />
          <ellipse cx="50" cy="60" rx="34" ry="24" fill="#22c55e" stroke="#14532d" strokeWidth="3.8" />
          <path d="M34 62 Q50 74 66 62" fill="none" stroke="#14532d" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'green-leaf':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path
            d="M20 82 C16 42 42 16 84 16 C84 58 58 84 20 82 Z"
            fill="#22a843"
            stroke="#14532d"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path d="M16 86 L72 28 M42 60 L38 42 M56 44 L72 48" stroke="#14532d" strokeWidth="3.8" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'green-pear':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M50 12 L52 24" stroke="#713f12" strokeWidth="5" strokeLinecap="round" />
          <path
            d="M50 22 C60 22 64 36 67 48 C74 58 76 84 50 86 C24 84 26 58 33 48 C36 36 40 22 50 22 Z"
            fill="#22c55e"
            stroke="#14532d"
            strokeWidth="4"
          />
          <ellipse cx="40" cy="62" rx="6" ry="11" transform="rotate(-10 40 62)" fill="#ffffff" fillOpacity="0.36" />
        </svg>
      );
    case 'green-turtle':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <circle cx="80" cy="54" r="11" fill="#4ade80" stroke="#14532d" strokeWidth="3.5" />
          <circle cx="83" cy="51" r="2.5" fill="#0f172a" />
          <rect x="26" y="68" width="12" height="14" rx="5" fill="#4ade80" stroke="#14532d" strokeWidth="3" />
          <rect x="56" y="68" width="12" height="14" rx="5" fill="#4ade80" stroke="#14532d" strokeWidth="3" />
          <path d="M16 68 C16 36 34 26 48 26 C64 26 74 38 74 68 Z" fill="#16a34a" stroke="#14532d" strokeWidth="4" />
          <polygon points="45,38 56,48 52,62 38,62 34,48" fill="#22c55e" stroke="#14532d" strokeWidth="2.5" />
        </svg>
      );
    case 'green-clover':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M50 56 Q52 78 62 90" fill="none" stroke="#15803d" strokeWidth="5.5" strokeLinecap="round" />
          <circle cx="36" cy="36" r="17" fill="#22c55e" stroke="#14532d" strokeWidth="3.5" />
          <circle cx="64" cy="36" r="17" fill="#22c55e" stroke="#14532d" strokeWidth="3.5" />
          <circle cx="36" cy="60" r="17" fill="#22a843" stroke="#14532d" strokeWidth="3.5" />
          <circle cx="64" cy="60" r="17" fill="#22a843" stroke="#14532d" strokeWidth="3.5" />
          <circle cx="50" cy="48" r="7" fill="#4ade80" />
        </svg>
      );

    // --- MOR ---
    case 'purple-grapes':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M50 12 L50 24" stroke="#713f12" strokeWidth="5" strokeLinecap="round" />
          <g fill="#8b3dff" stroke="#4c1d95" strokeWidth="3">
            <circle cx="36" cy="36" r="12" />
            <circle cx="50" cy="34" r="12" />
            <circle cx="64" cy="36" r="12" />
            <circle cx="42" cy="52" r="12" />
            <circle cx="58" cy="52" r="12" />
            <circle cx="50" cy="68" r="12" />
            <circle cx="50" cy="82" r="10" />
          </g>
        </svg>
      );
    case 'purple-eggplant':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path
            d="M64 26 C72 44 68 82 40 86 C20 88 18 70 28 58 C38 46 44 36 52 24 Z"
            fill="#7c3aed"
            stroke="#4c1d95"
            strokeWidth="4"
          />
          <path d="M48 26 L58 14 L68 28 L60 32 L54 27 Z" fill="#22c55e" stroke="#14532d" strokeWidth="2.8" strokeLinejoin="round" />
          <ellipse cx="46" cy="66" rx="5" ry="12" transform="rotate(24 46 66)" fill="#ffffff" fillOpacity="0.35" />
        </svg>
      );
    case 'purple-butterfly':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M48 48 C18 14 6 38 22 56 C30 64 42 58 48 52 Z" fill="#9333ea" stroke="#4c1d95" strokeWidth="3.5" />
          <path d="M52 48 C82 14 94 38 78 56 C70 64 58 58 52 52 Z" fill="#9333ea" stroke="#4c1d95" strokeWidth="3.5" />
          <path d="M48 54 C24 62 24 86 42 78 C46 74 48 64 48 54 Z" fill="#a855f7" stroke="#4c1d95" strokeWidth="3.2" />
          <path d="M52 54 C76 62 76 86 58 78 C54 74 52 64 52 54 Z" fill="#a855f7" stroke="#4c1d95" strokeWidth="3.2" />
          <ellipse cx="50" cy="54" rx="5" ry="18" fill="#581c87" />
          <circle cx="50" cy="32" r="6" fill="#581c87" />
          <path d="M47 26 Q40 14 34 16 M53 26 Q60 14 66 16" fill="none" stroke="#4c1d95" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case 'purple-octopus':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M26 62 Q16 78 24 86 M40 66 Q38 82 44 88 M60 66 Q62 82 56 88 M74 62 Q84 78 76 86" fill="none" stroke="#8b3dff" strokeWidth="9" strokeLinecap="round" />
          <circle cx="50" cy="44" r="26" fill="#8b3dff" stroke="#4c1d95" strokeWidth="4" />
          <circle cx="40" cy="43" r="4.5" fill="#ffffff" />
          <circle cx="60" cy="43" r="4.5" fill="#ffffff" />
          <circle cx="40" cy="43" r="2.2" fill="#0f172a" />
          <circle cx="60" cy="43" r="2.2" fill="#0f172a" />
          <path d="M43 54 Q50 60 57 54" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'purple-flower':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <circle cx="50" cy="24" r="15" fill="#9333ea" stroke="#4c1d95" strokeWidth="3.2" />
          <circle cx="74" cy="42" r="15" fill="#9333ea" stroke="#4c1d95" strokeWidth="3.2" />
          <circle cx="65" cy="70" r="15" fill="#9333ea" stroke="#4c1d95" strokeWidth="3.2" />
          <circle cx="35" cy="70" r="15" fill="#9333ea" stroke="#4c1d95" strokeWidth="3.2" />
          <circle cx="26" cy="42" r="15" fill="#9333ea" stroke="#4c1d95" strokeWidth="3.2" />
          <circle cx="50" cy="50" r="14" fill="#d8b4fe" stroke="#581c87" strokeWidth="3" />
        </svg>
      );
    case 'purple-umbrella':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M50 52 L50 80 C50 88 38 88 38 80" fill="none" stroke="#4c1d95" strokeWidth="5" strokeLinecap="round" />
          <path
            d="M12 56 C14 26 32 16 50 16 C68 16 86 26 88 56 Q76 48 64 56 Q50 48 36 56 Q24 48 12 56 Z"
            fill="#8b3dff"
            stroke="#4c1d95"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return null;
  }
};
