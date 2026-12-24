import { BookHeart, Home, Lock, Play, RotateCcw, Star, X } from 'lucide-react';
import { useState } from 'react';
import { ROUND_SIZE, STICKER_COLLECTION } from '../data/gameData';
import { StickerId } from '../types/game';
import { playStickerBounce } from '../utils/audio';
import { BobiMascot, ConfettiBurst, StickerArt } from './CuteArtwork';

interface PauseModalProps {
  onResume: () => void;
  onRestart: () => void;
  onHome: () => void;
}

export function PauseModal({ onResume, onRestart, onHome }: PauseModalProps) {
  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#1e2c18]/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pause-title"
    >
      <div className="anim-pop-in flex w-full max-w-sm flex-col items-center rounded-3xl bg-[#fffdf5] p-6 text-center toy-shadow">
        <BobiMascot mood="idle" className="mb-2 h-24 w-22" />
        <h2 id="pause-title" className="font-display text-3xl font-bold text-[#2b3a22]">
          Istirahat Sebentar
        </h2>
        <p className="mt-1 text-sm font-semibold text-[#5c6e4e]">
          Bobi siap lanjut bermain kapan saja!
        </p>

        <div className="mt-6 flex w-full flex-col gap-3">
          <button
            type="button"
            onClick={onResume}
            className="toy-btn toy-btn-green flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#4e9a45] px-5 py-3 font-display text-lg font-bold text-white cursor-pointer"
          >
            <Play className="h-5 w-5 fill-white" />
            <span>Lanjutkan</span>
          </button>

          <button
            type="button"
            onClick={onRestart}
            className="toy-btn toy-btn-cream flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#f1f6ee] px-5 py-3 font-bold text-[#2b3a22] cursor-pointer"
          >
            <RotateCcw className="h-4.5 w-4.5" />
            <span>Ulangi Ronde</span>
          </button>

          <button
            type="button"
            onClick={onHome}
            className="toy-btn flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-bold text-[#5c6e4e] hover:bg-[#f1f6ee] cursor-pointer"
          >
            <Home className="h-4.5 w-4.5" />
            <span>Pilih Permainan</span>
          </button>
        </div>
      </div>
    </div>
  );
}

interface RoundSummaryModalProps {
  roundStars: number;
  correctCount: number;
  newStickerId: StickerId | null;
  celebrationKey: number;
  onPlayAgain: () => void;
  onOpenStickers: () => void;
  onHome: () => void;
}

export function RoundSummaryModal({
  roundStars,
  correctCount,
  newStickerId,
  celebrationKey,
  onPlayAgain,
  onOpenStickers,
  onHome,
}: RoundSummaryModalProps) {
  const earnedTrophyStars = roundStars >= ROUND_SIZE ? 3 : roundStars >= 3 ? 2 : 1;
  const newSticker = newStickerId
    ? STICKER_COLLECTION.find((s) => s.id === newStickerId) ?? null
    : null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#1e2c18]/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="summary-title"
    >
      <ConfettiBurst activeKey={celebrationKey} />

      <div className="anim-pop-in relative flex w-full max-w-md flex-col items-center rounded-3xl bg-[#fffdf5] p-6 text-center toy-shadow sm:p-7">
        {/* 3 animated reward stars */}
        <div className="mb-1 flex items-end justify-center gap-2">
          {[1, 2, 3].map((num) => {
            const lit = num <= earnedTrophyStars;
            return (
              <Star
                key={num}
                style={{ animationDelay: `${num * 140}ms` }}
                className={`anim-star-award ${num === 2 ? 'h-14 w-14 -translate-y-2' : 'h-11 w-11'} ${
                  lit
                    ? 'fill-[#f7c531] text-[#c7860a] drop-shadow-[0_3px_0_rgba(199,134,10,0.3)]'
                    : 'fill-[#e5ece0] text-[#c4d0bb]'
                }`}
              />
            );
          })}
        </div>

        <BobiMascot mood="cheer" className="h-28 w-26" />

        <h2 id="summary-title" className="mt-1 font-display text-3xl font-bold text-[#2b3a22]">
          {earnedTrophyStars === 3 ? 'Luar Biasa!' : earnedTrophyStars === 2 ? 'Hebat Sekali!' : 'Kerja Bagus!'}
        </h2>
        <p className="mt-1 text-base font-bold text-[#5c6e4e] tabular-nums">
          Kamu berhasil menjawab {correctCount} dari {ROUND_SIZE} soal!
        </p>

        {/* Newly unlocked sticker gift */}
        {newSticker && (
          <div className="mt-4 flex w-full items-center gap-3 rounded-2xl bg-[#fff6d6] p-3 text-left ring-2 ring-[#f5a623]">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white p-1 shadow-sm anim-wiggle">
              <StickerArt id={newSticker.id} className="h-14 w-14" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#b8760d]">Stiker Baru Terbuka!</p>
              <p className="font-display text-lg font-bold text-[#2b3a22]">{newSticker.name}</p>
              <p className="text-xs font-semibold text-[#5c6e4e]">{newSticker.description}</p>
            </div>
          </div>
        )}

        <div className="mt-5 flex w-full flex-col gap-2.5">
          <button
            type="button"
            onClick={onPlayAgain}
            className="toy-btn toy-btn-primary flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#e85d56] px-5 py-3 font-display text-xl font-bold text-white cursor-pointer"
          >
            <RotateCcw className="h-5 w-5" />
            <span>Main Lagi</span>
          </button>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onOpenStickers}
              className="toy-btn toy-btn-cream flex min-h-11 items-center justify-center gap-1.5 rounded-2xl bg-[#edf6fb] px-4 py-2 text-sm font-bold text-[#2375a8] cursor-pointer"
            >
              <BookHeart className="h-4.5 w-4.5" />
              <span>Buku Stiker</span>
            </button>

            <button
              type="button"
              onClick={onHome}
              className="toy-btn toy-btn-cream flex min-h-11 items-center justify-center gap-1.5 rounded-2xl bg-[#f1f6ee] px-4 py-2 text-sm font-bold text-[#2b3a22] cursor-pointer"
            >
              <Home className="h-4.5 w-4.5" />
              <span>Ganti Game</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface StickerAlbumModalProps {
  unlockedStickers: StickerId[];
  onClose: () => void;
}

export function StickerAlbumModal({ unlockedStickers, onClose }: StickerAlbumModalProps) {
  const [bouncingId, setBouncingId] = useState<StickerId | null>(null);
  const [selected, setSelected] = useState<StickerId | null>(
    unlockedStickers[unlockedStickers.length - 1] ?? null
  );

  const activeSticker = selected
    ? STICKER_COLLECTION.find((s) => s.id === selected) ?? null
    : null;

  const handleTapSticker = (id: StickerId) => {
    if (!unlockedStickers.includes(id)) return;
    playStickerBounce();
    setSelected(id);
    setBouncingId(null);
    window.requestAnimationFrame(() => setBouncingId(id));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1e2c18]/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sticker-title"
    >
      <div className="anim-pop-in flex max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-[#fffdf5] toy-shadow">
        <div className="flex items-center justify-between border-b border-[#e6ede0] px-6 py-4">
          <div>
            <h2 id="sticker-title" className="font-display text-2xl font-bold text-[#2b3a22]">
              Buku Stiker Ceria
            </h2>
            <p className="text-sm font-semibold text-[#5c6e4e] tabular-nums">
              {unlockedStickers.length} dari {STICKER_COLLECTION.length} stiker terkumpul — ketuk stiker untuk mendengar suara lucu!
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup buku stiker"
            className="toy-btn flex h-11 w-11 items-center justify-center rounded-full bg-[#f1f6ee] text-[#2b3a22] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4">
            {STICKER_COLLECTION.map((sticker) => {
              const isUnlocked = unlockedStickers.includes(sticker.id);
              const isBouncing = bouncingId === sticker.id;
              const isSelected = selected === sticker.id && isUnlocked;

              return (
                <button
                  key={sticker.id}
                  type="button"
                  onClick={() => handleTapSticker(sticker.id)}
                  disabled={!isUnlocked}
                  className={`flex min-h-28 flex-col items-center justify-center gap-1.5 rounded-2xl p-3 text-center transition-transform ${
                    isUnlocked
                      ? `cursor-pointer bg-white toy-shadow hover:scale-105 ${
                          isSelected ? 'ring-3 ring-[#f5a623]' : ''
                        }`
                      : 'bg-[#eef3ea] opacity-70 cursor-default'
                  }`}
                >
                  <div className={isBouncing ? 'anim-hop' : ''}>
                    {isUnlocked ? (
                      <StickerArt id={sticker.id} className="h-14 w-14 sm:h-16 sm:w-16" />
                    ) : (
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#dde5d7] text-[#8a9880]">
                        <Lock className="h-6 w-6" />
                      </div>
                    )}
                  </div>
                  <span className="font-display text-xs font-bold text-[#2b3a22] sm:text-sm">
                    {isUnlocked ? sticker.name : 'Terkunci'}
                  </span>
                </button>
              );
            })}
          </div>

          {activeSticker && unlockedStickers.includes(activeSticker.id) && (
            <div className="mt-5 flex items-center gap-4 rounded-2xl bg-[#f4f9ef] p-4">
              <StickerArt id={activeSticker.id} className="h-16 w-16 shrink-0" />
              <div>
                <p className="font-display text-xl font-bold text-[#2b3a22]">
                  {activeSticker.name}
                </p>
                <p className="text-sm font-semibold text-[#5c6e4e]">
                  {activeSticker.description}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
