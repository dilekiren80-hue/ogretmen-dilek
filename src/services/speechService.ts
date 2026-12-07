export type SoundEffectType = 'correct' | 'tryAgain' | 'roundComplete' | 'gameWin' | 'click' | 'flip';

export type VoiceStatus = 'ready' | 'fallback-visual' | 'unsupported';

interface SpeechListener {
  (status: VoiceStatus, voiceName: string | null): void;
}

const FEMALE_TR_VOICE_HINTS = [
  'yelda',
  'emel',
  'filiz',
  'aylin',
  'selin',
  'defne',
  'seda',
  'zeynep',
  'female',
  'kadın',
  'google türkçe',
  'microsoft emel',
];

class TurkishSpeechService {
  private selectedVoice: SpeechSynthesisVoice | null = null;
  private voiceStatus: VoiceStatus = 'unsupported';
  private hasUserInteracted = false;
  private enabled = true;
  private audioCtx: AudioContext | null = null;
  private listeners = new Set<SpeechListener>();
  private initialized = false;
  private lastSpokenAt = 0;
  private lastSpokenText = '';

  public init(): void {
    if (this.initialized || typeof window === 'undefined') return;
    this.initialized = true;

    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      this.voiceStatus = 'unsupported';
      this.notifyListeners();
      return;
    }

    const refresh = () => {
      this.resolveTurkishVoice();
    };

    refresh();
    window.speechSynthesis.addEventListener?.('voiceschanged', refresh);
    if ('onvoiceschanged' in window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = refresh;
    }
  }

  private resolveTurkishVoice(): void {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      this.voiceStatus = 'unsupported';
      this.selectedVoice = null;
      this.notifyListeners();
      return;
    }

    const voices = window.speechSynthesis.getVoices() || [];
    const turkishVoices = voices.filter((v) => {
      const lang = (v.lang || '').toLowerCase();
      return lang === 'tr-tr' || lang.startsWith('tr-') || lang === 'tr' || lang.startsWith('tr_');
    });

    if (turkishVoices.length === 0) {
      this.selectedVoice = null;
      this.voiceStatus = 'fallback-visual';
      this.notifyListeners();
      return;
    }

    const femalePreferred = turkishVoices.find((v) => {
      const nameLower = v.name.toLowerCase();
      return FEMALE_TR_VOICE_HINTS.some((hint) => nameLower.includes(hint));
    });

    this.selectedVoice = femalePreferred ?? turkishVoices[0];
    this.voiceStatus = 'ready';
    this.notifyListeners();
  }

  public subscribe(listener: SpeechListener): () => void {
    this.listeners.add(listener);
    listener(this.voiceStatus, this.selectedVoice?.name ?? null);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notifyListeners(): void {
    const name = this.selectedVoice?.name ?? null;
    this.listeners.forEach((fn) => fn(this.voiceStatus, name));
  }

  public unlockByUserInteraction(): void {
    this.hasUserInteracted = true;
    this.init();
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
  }

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (!enabled) {
      this.cancel();
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public getStatus(): { status: VoiceStatus; voiceName: string | null } {
    return {
      status: this.voiceStatus,
      voiceName: this.selectedVoice?.name ?? null,
    };
  }

  public cancel(): void {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore browser quirks when speechSynthesis is unavailable
      }
    }
  }

  public speak(text: string, options?: { interrupt?: boolean; rate?: number; pitch?: number }): boolean {
    if (!text.trim()) return false;
    if (!this.enabled || !this.hasUserInteracted) return false;
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      return false;
    }

    // Prevent rapid identical spam
    const now = Date.now();
    if (text === this.lastSpokenText && now - this.lastSpokenAt < 650) {
      return false;
    }
    this.lastSpokenText = text;
    this.lastSpokenAt = now;

    // Prevent overlapping speech
    if (options?.interrupt !== false) {
      this.cancel();
    }

    if (!this.selectedVoice) {
      this.resolveTurkishVoice();
    }

    // If no Turkish voice is installed in browser, do not speak gibberish in an English voice — rely on clear visual instruction
    if (this.voiceStatus !== 'ready' && !this.selectedVoice) {
      return false;
    }

    try {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'tr-TR';
      if (this.selectedVoice) {
        utterance.voice = this.selectedVoice;
      }
      utterance.rate = options?.rate ?? 0.96;
      utterance.pitch = options?.pitch ?? 1.08;
      utterance.volume = 1;
      window.speechSynthesis.speak(utterance);
      return true;
    } catch {
      return false;
    }
  }

  private ensureAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioContextCtor =
      window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextCtor) return null;
    if (!this.audioCtx) {
      this.audioCtx = new AudioContextCtor();
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  /**
   * Original procedural Web Audio API sound effects (zero external dependencies, offline-ready).
   */
  public playEffect(effect: SoundEffectType): void {
    if (!this.enabled || !this.hasUserInteracted) return;
    const ctx = this.ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    const playNote = (
      freq: number,
      startOffset: number,
      duration: number,
      type: OscillatorType = 'sine',
      volume = 0.16
    ) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(0.001, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(volume, now + startOffset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + duration + 0.02);
    };

    switch (effect) {
      case 'correct':
        playNote(523.25, 0, 0.14, 'triangle', 0.18); // C5
        playNote(659.25, 0.08, 0.16, 'triangle', 0.18); // E5
        playNote(783.99, 0.16, 0.24, 'sine', 0.2); // G5
        break;
      case 'tryAgain':
        playNote(330, 0, 0.14, 'sine', 0.11); // soft gentle tone, never harsh buzz
        playNote(293.66, 0.1, 0.18, 'sine', 0.1);
        break;
      case 'roundComplete':
        playNote(523.25, 0, 0.14, 'triangle', 0.18);
        playNote(659.25, 0.1, 0.14, 'triangle', 0.18);
        playNote(783.99, 0.2, 0.16, 'triangle', 0.18);
        playNote(1046.5, 0.3, 0.32, 'sine', 0.22);
        break;
      case 'gameWin':
        [523.25, 659.25, 783.99, 880, 1046.5].forEach((f, idx) => {
          playNote(f, idx * 0.1, 0.28, 'triangle', 0.19);
        });
        break;
      case 'flip':
        playNote(440, 0, 0.08, 'sine', 0.1);
        playNote(554.37, 0.05, 0.09, 'sine', 0.09);
        break;
      case 'click':
        playNote(587.33, 0, 0.06, 'sine', 0.08);
        break;
    }
  }
}

export const speechService = new TurkishSpeechService();

export const POSITIVE_FEEDBACK_PHRASES = [
  'Harikasın!',
  'Aferin sana!',
  'Çok güzel buldun!',
  'Süpersin!',
  'Bravo, çok dikkatlisin!',
];

export const TRY_AGAIN_PHRASES = [
  'Hadi bir daha bakalım!',
  'Yaklaştın, başka bir nesneyi dene!',
  'Tekrar deneyelim, sen yapabilirsin!',
];

export function pickRandomPhrase(list: string[]): string {
  return list[Math.floor(Math.random() * list.length)];
}
