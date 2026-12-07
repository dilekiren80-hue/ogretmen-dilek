import React from 'react';
import { Volume2, VolumeX, Maximize, Minimize, Contrast, Sparkles, Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { speechService } from '../services/speechService';

interface TopActionBarProps {
  showHomeButton?: boolean;
  onBeforeNavigate?: () => void;
  compact?: boolean;
}

export const TopActionBar: React.FC<TopActionBarProps> = ({
  showHomeButton = false,
  onBeforeNavigate,
  compact = false,
}) => {
  const navigate = useNavigate();
  const {
    soundEnabled,
    toggleSound,
    isFullscreen,
    toggleFullscreen,
    highContrast,
    toggleHighContrast,
    reducedMotion,
    toggleReducedMotion,
  } = useApp();

  const btnSize = compact ? 'min-w-[56px] min-h-[56px] w-14 h-14' : 'min-w-[56px] min-h-[56px] w-14 h-14 md:w-16 md:h-16';

  return (
    <div className="flex flex-wrap items-center justify-end gap-2 md:gap-3" role="toolbar" aria-label="Hızlı erişim kontrolleri">
      {showHomeButton && (
        <button
          type="button"
          onClick={() => {
            speechService.cancel();
            onBeforeNavigate?.();
            navigate('/');
          }}
          aria-label="Ana Sayfaya Dön"
          title="Ana Sayfa"
          className={`${btnSize} glossy-btn flex items-center justify-center rounded-full border-4 border-pink-700 bg-gradient-to-b from-pink-400 to-rose-500 text-white cursor-pointer`}
        >
          <Home className="h-7 w-7" aria-hidden="true" />
        </button>
      )}

      <button
        type="button"
        onClick={toggleSound}
        aria-label={soundEnabled ? 'Sesi Kapat' : 'Sesi Aç'}
        aria-pressed={soundEnabled}
        title={soundEnabled ? 'Ses Açık (Kapatmak için dokun)' : 'Ses Kapalı (Açmak için dokun)'}
        className={`${btnSize} glossy-btn flex items-center justify-center rounded-full border-4 cursor-pointer ${
          soundEnabled
            ? 'border-amber-700 bg-gradient-to-b from-amber-200 to-amber-400 text-purple-900'
            : 'border-slate-600 bg-gradient-to-b from-slate-200 to-slate-300 text-slate-700'
        }`}
      >
        {soundEnabled ? (
          <Volume2 className="h-7 w-7" aria-hidden="true" />
        ) : (
          <VolumeX className="h-7 w-7" aria-hidden="true" />
        )}
      </button>

      <button
        type="button"
        onClick={toggleFullscreen}
        aria-label={isFullscreen ? 'Tam Ekrandan Çık' : 'Tam Ekran Yap'}
        aria-pressed={isFullscreen}
        title={isFullscreen ? 'Tam Ekrandan Çık' : 'Tam Ekran'}
        className={`${btnSize} glossy-btn flex items-center justify-center rounded-full border-4 border-amber-700 bg-gradient-to-b from-amber-100 to-amber-300 text-purple-900 cursor-pointer`}
      >
        {isFullscreen ? (
          <Minimize className="h-7 w-7" aria-hidden="true" />
        ) : (
          <Maximize className="h-7 w-7" aria-hidden="true" />
        )}
      </button>

      <button
        type="button"
        onClick={toggleHighContrast}
        aria-label={highContrast ? 'Yüksek Kontrastı Kapat' : 'Yüksek Kontrastı Aç'}
        aria-pressed={highContrast}
        title="Yüksek Kontrast Modu"
        className={`${btnSize} glossy-btn flex items-center justify-center rounded-full border-4 cursor-pointer ${
          highContrast
            ? 'border-black bg-yellow-300 text-black'
            : 'border-indigo-700 bg-gradient-to-b from-indigo-100 to-indigo-300 text-indigo-950'
        }`}
      >
        <Contrast className="h-6 w-6" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={toggleReducedMotion}
        aria-label={reducedMotion ? 'Animasyonları Aç' : 'Azaltılmış Hareketi Aç'}
        aria-pressed={reducedMotion}
        title={reducedMotion ? 'Azaltılmış Hareket Açık' : 'Hareketi Azalt'}
        className={`${btnSize} glossy-btn flex items-center justify-center rounded-full border-4 cursor-pointer ${
          reducedMotion
            ? 'border-teal-800 bg-teal-400 text-white'
            : 'border-teal-700 bg-gradient-to-b from-teal-100 to-teal-300 text-teal-950'
        }`}
      >
        <Sparkles className="h-6 w-6" aria-hidden="true" />
      </button>
    </div>
  );
};
