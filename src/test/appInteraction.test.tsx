import { describe, expect, it, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from '../context/AppContext';
import { AppRoutes } from '../App';

function renderAt(initialRoute: string) {
  return render(
    <AppProvider>
      <MemoryRouter initialEntries={[initialRoute]}>
        <AppRoutes />
      </MemoryRouter>
    </AppProvider>
  );
}

describe('Öğretmen Dilek UI & Etkileşim Testleri', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders nature-themed homepage with brand avatar, logo, slogan, 3 age filters, and 12 categories', () => {
    renderAt('/');

    expect(screen.getByAltText('Öğretmen Dilek')).toBeInTheDocument();
    expect(screen.getByAltText('Öğretmen Dilek Logosu')).toBeInTheDocument();
    expect(screen.getByText('Küçük Adımlar, Büyük Keşifler!')).toBeInTheDocument();

    // Age filters
    expect(screen.getByRole('button', { name: /3–4 Yaş/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /4–5 Yaş/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /5–6 Yaş/i })).toBeInTheDocument();

    // Sound and fullscreen buttons
    expect(screen.getByRole('button', { name: /Sesi Kapat|Sesi Aç/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Tam Ekran Yap/i })).toBeInTheDocument();

    // 12 categories
    const categoryNames = [
      'Renkler',
      'Şekiller',
      'Sayılar',
      'Dil ve Ses',
      'Doğa ve Bilim',
      'STEM ve Kodlama',
      'Masallar',
      'Müzik ve Ritim',
      'Dikkat ve Hafıza',
      'Duygular ve Değerler',
      'Yaşam Becerileri',
      'Sanat Atölyesi',
    ];
    for (const label of categoryNames) {
      expect(screen.getByText(label)).toBeInTheDocument();
    }
  });

  it('navigates to Renkler category and transparently marks unfinished games as Hazır Değil', () => {
    renderAt('/kategori/renkler');
    expect(screen.getByText('Renk Avcıları')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Hemen Oyna/i })).toBeInTheDocument();
    expect(screen.getAllByText(/Hazır Değil/i).length).toBeGreaterThanOrEqual(4);
  });

  it('plays Renk Avcıları in 2-player mode: equal boards, no pre-marking, zero penalty, waiting state, round transition & restart', () => {
    vi.useFakeTimers();
    renderAt('/oyun/renk-avcilari/oyna');

    expect(screen.getByTestId('round-indicator')).toHaveTextContent('1 / 5');
    const panel1 = screen.getByTestId('player-panel-1');
    const panel2 = screen.getByTestId('player-panel-2');

    const p1Targets = Array.from(panel1.querySelectorAll('button[data-is-target="true"]'));
    const p1Distractors = Array.from(panel1.querySelectorAll('button[data-is-target="false"]'));
    const p2Targets = Array.from(panel2.querySelectorAll('button[data-is-target="true"]'));

    // Equal target counts, none pre-marked at start
    expect(p1Targets.length).toBe(3);
    expect(p2Targets.length).toBe(3);
    p1Targets.forEach((btn) => expect(btn).toHaveAttribute('aria-pressed', 'false'));

    // Wrong tap -> zero penalty
    fireEvent.click(p1Distractors[0]);
    expect(screen.getByTestId('player-stars-1')).toHaveTextContent('0');

    // Correct tap -> +1 star, repeated tap earns zero extra stars
    fireEvent.click(p1Targets[0]);
    expect(screen.getByTestId('player-stars-1')).toHaveTextContent('1');
    fireEvent.click(p1Targets[0]);
    expect(screen.getByTestId('player-stars-1')).toHaveTextContent('1');

    // Player 1 completes remaining targets -> waiting overlay appears while Player 2 still plays
    fireEvent.click(p1Targets[1]);
    fireEvent.click(p1Targets[2]);
    expect(screen.getByTestId('player-stars-1')).toHaveTextContent('3');
    expect(screen.getByTestId('player-waiting-1')).toBeInTheDocument();
    expect(screen.getByTestId('round-indicator')).toHaveTextContent('1 / 5');

    // Player 2 completes all targets -> transitions to Round 2
    p2Targets.forEach((btn) => fireEvent.click(btn));
    expect(screen.getByTestId('player-stars-2')).toHaveTextContent('3');

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(screen.getByTestId('round-indicator')).toHaveTextContent('2 / 5');

    // Restart resets all state cleanly
    fireEvent.click(screen.getByTestId('restart-game-btn'));
    expect(screen.getByTestId('round-indicator')).toHaveTextContent('1 / 5');
    expect(screen.getByTestId('player-stars-1')).toHaveTextContent('0');
    expect(screen.getByTestId('player-stars-2')).toHaveTextContent('0');
  });

  it('completes all 5 rounds in single-player mode and shows encouraging result screen without loser labels', () => {
    vi.useFakeTimers();
    renderAt('/oyun/renk-avcilari/ayarlar');

    // Switch to single player and launch
    fireEvent.click(screen.getByRole('button', { name: /Tek Oyuncu/i }));
    fireEvent.click(screen.getByRole('button', { name: /Oyunu Başlat/i }));

    for (let round = 1; round <= 5; round++) {
      expect(screen.getByTestId('round-indicator')).toHaveTextContent(`${round} / 5`);
      const panel1 = screen.getByTestId('player-panel-1');
      const targets = Array.from(panel1.querySelectorAll('button[data-is-target="true"]'));
      targets.forEach((btn) => fireEvent.click(btn));
      act(() => {
        vi.advanceTimersByTime(1050);
      });
    }

    // Result screen displayed with positive praise and zero "kaybeden" wording
    expect(screen.getByText('Harika İş Çıkardınız!')).toBeInTheDocument();
    expect(screen.queryByText(/kaybeden/i)).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Yeniden Oyna/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Ana Sayfaya Dön/i })).toBeInTheDocument();
  });
});
