import React from 'react';
import { Volume2 } from 'lucide-react';
import { speechService } from '../services/speechService';
import { useApp } from '../context/AppContext';

interface TeacherAvatarBubbleProps {
  message: React.ReactNode;
  spokenText?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const TeacherAvatarBubble: React.FC<TeacherAvatarBubbleProps> = ({
  message,
  spokenText,
  size = 'md',
  className = '',
}) => {
  const { soundEnabled, unlockAudio, voiceStatus } = useApp();

  const handleRepeat = () => {
    unlockAudio();
    if (spokenText && soundEnabled) {
      speechService.speak(spokenText, { interrupt: true });
    }
  };

  const avatarSize =
    size === 'sm' ? 'h-16 w-16' : size === 'lg' ? 'h-24 w-24 md:h-28 md:w-28' : 'h-20 w-20 md:h-24 md:w-24';

  return (
    <div className={`flex items-center gap-3 md:gap-4 ${className}`}>
      <button
        type="button"
        onClick={handleRepeat}
        aria-label="Öğretmen Dilek yönergesini sesli dinle"
        title="Yönergeyi tekrar dinlemek için dokun"
        className={`${avatarSize} relative shrink-0 overflow-hidden rounded-full border-4 border-amber-500 bg-white shadow-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer`}
      >
        <img
          src="/assets/avatar.png"
          alt="Öğretmen Dilek avatarı"
          className="h-full w-full object-cover object-top"
        />
      </button>

      <div className="hc-panel relative flex-1 rounded-3xl border-4 border-sky-400 bg-white/95 px-4 py-3 shadow-md md:px-5 md:py-3.5">
        <div className="flex items-start justify-between gap-2">
          <div className="hc-text text-base font-extrabold leading-snug text-purple-950 md:text-lg lg:text-xl">
            {message}
          </div>
          {spokenText && (
            <button
              type="button"
              onClick={handleRepeat}
              aria-label="Yönergeyi tekrar oku"
              title="Tekrar Dinle"
              className="min-h-[56px] min-w-[56px] -my-1 -mr-1 flex shrink-0 items-center justify-center rounded-2xl border-2 border-purple-300 bg-purple-100 text-purple-800 hover:bg-purple-200 cursor-pointer"
            >
              <Volume2 className="h-6 w-6" aria-hidden="true" />
            </button>
          )}
        </div>
        {soundEnabled && voiceStatus !== 'ready' && (
          <p className="mt-1 text-xs font-bold text-slate-500">
            Görsel yönerge aktif (tarayıcıda Türkçe konuşma sesi bulunmazsa metin yönergesi kullanılır).
          </p>
        )}
      </div>
    </div>
  );
};
