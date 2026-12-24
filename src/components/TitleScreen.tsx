import { BookHeart, Play, ShieldCheck, Star, Volume2, VolumeX } from 'lucide-react';
import { useState } from 'react';
import { MODE_CONFIGS, SCENE_IMAGES, STICKER_COLLECTION } from '../data/gameData';
import { DifficultyLevel, GameModeId, ProgressData } from '../types/game';
import { BobiMascot, KokoMascot, LivingMeadowOverlay } from './CuteArtwork';
import { PWAInstallButton } from './PWAControls';

interface TitleScreenProps {
  selectedMode: GameModeId;
  difficulty: DifficultyLevel;
  progress: ProgressData;
  muted: boolean;
  onSelectMode: (mode: GameModeId) => void;
  onStartMode: (mode: GameModeId) => void;
  onChangeDifficulty: (level: DifficultyLevel) => void;
  onOpenStickers: () => void;
  onOpenParents: () => void;
  onToggleMute: () => void;
}

export function TitleScreen({
  selectedMode,
  difficulty,
  progress,
  muted,
  onSelectMode,
  onStartMode,
  onChangeDifficulty,
  onOpenStickers,
  onOpenParents,
  onToggleMute,
}: TitleScreenProps) {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const [backdropFailed, setBackdropFailed] = useState(false);

  return (
    <div className="relative min-h-dvh w-full overflow-x-hidden bg-[#dff0fb] flex flex-col justify-between">
      {/* Full-viewport storybook meadow backdrop */}
      {!backdropFailed ? (
        <img
          src={SCENE_IMAGES.titleBackdrop}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setBackdropFailed(true)}
          className="anim-backdrop pointer-events-none fixed inset-0 h-full w-full object-cover object-bottom"
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#bfe4fa] via-[#e5f5e0] to-[#98cf72]"
        />
      )}

      {/* Soft readable sunlit gradient veil on the left for clear title lockup */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-gradient-to-b from-white/25 via-transparent to-[#2b3a22]/15"
      />

      <LivingMeadowOverlay />

      {/* Quiet top perimeter controls (no navbar/footer) */}
      <div className="relative z-20 flex w-full flex-wrap items-center justify-end gap-2.5 px-4 pt-4 sm:gap-3 sm:px-8 sm:pt-5">
        <PWAInstallButton />

        <div
          className="flex items-center gap-1.5 rounded-full bg-[#fffdf5]/92 px-3.5 py-2 text-sm font-bold text-[#2b3a22] toy-shadow"
          aria-label={`Total bintang ${progress.totalStars}`}
        >
          <Star className="h-4.5 w-4.5 fill-[#f5a623] text-[#d4860a]" />
          <span className="tabular-nums font-display text-base">{progress.totalStars}</span>
        </div>

        <button
          type="button"
          onClick={onOpenStickers}
          className="toy-btn toy-btn-cream flex min-h-11 items-center gap-2 rounded-full bg-[#fffdf5] px-4 py-2 text-sm font-bold text-[#2b3a22] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#3fa2d6]"
        >
          <BookHeart className="h-4.5 w-4.5 text-[#e85d56]" />
          <span>Buku Stiker</span>
          <span className="tabular-nums text-xs text-[#5c6e4e]">
            {progress.unlockedStickers.length}/{STICKER_COLLECTION.length}
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenParents}
          className="toy-btn toy-btn-cream flex min-h-11 items-center gap-2 rounded-full bg-[#fffdf5] px-4 py-2 text-sm font-bold text-[#2b3a22] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#3fa2d6]"
        >
          <ShieldCheck className="h-4.5 w-4.5 text-[#3fa2d6]" />
          <span>Orang Tua</span>
        </button>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? 'Nyalakan suara' : 'Matikan suara'}
          className="toy-btn toy-btn-cream flex h-11 w-11 items-center justify-center rounded-full bg-[#fffdf5] text-[#2b3a22] cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#3fa2d6]"
        >
          {muted ? <VolumeX className="h-5 w-5 text-[#9ca396]" /> : <Volume2 className="h-5 w-5 text-[#4e9a45]" />}
        </button>
      </div>

      {/* Main Title + Mascots + Mode Hub */}
      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 pb-5 pt-2 sm:px-8">
        <div className="grid items-end gap-6 lg:grid-cols-12">
          {/* Left calm space: Bespoke SVG title lockup, difficulty switch & Start CTA */}
          <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
            {/* Bespoke inline SVG storybook title lockup */}
            <div className="mb-3 w-full max-w-[440px]">
              <svg viewBox="0 0 460 124" className="h-auto w-full drop-shadow-[0_4px_0_rgba(255,253,245,0.95)]" role="img" aria-label="Taman Ceria">
                <defs>
                  <linearGradient id="titleLeafGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ffdc5e" />
                    <stop offset="100%" stopColor="#f59a23" />
                  </linearGradient>
                </defs>
                {/* Small decorative leaf sprigs */}
                <path d="M22 44 Q4 30 16 18 Q30 22 22 44 Z" fill="#59b555" stroke="#2d6e28" strokeWidth="2.5" />
                <path d="M428 38 Q444 22 432 12 Q416 18 428 38 Z" fill="#59b555" stroke="#2d6e28" strokeWidth="2.5" />
                <text
                  x="230"
                  y="74"
                  textAnchor="middle"
                  fontFamily="Fredoka, sans-serif"
                  fontWeight="700"
                  fontSize="68"
                  fill="#fffdf5"
                  stroke="#356e2e"
                  strokeWidth="12"
                  paintOrder="stroke"
                >
                  Taman
                </text>
                <text
                  x="230"
                  y="114"
                  textAnchor="middle"
                  fontFamily="Fredoka, sans-serif"
                  fontWeight="700"
                  fontSize="58"
                  fill="url(#titleLeafGrad)"
                  stroke="#9c560b"
                  strokeWidth="10"
                  paintOrder="stroke"
                >
                  Ceria
                </text>
              </svg>
            </div>

            <p className="mb-5 max-w-md text-base font-bold leading-relaxed text-[#2b3a22] bg-[#fffdf5]/72 rounded-2xl px-4 py-2 sm:text-lg">
              Belajar berhitung, huruf, warna, dan pola seru bersama Bobi si Kelinci!
            </p>

            {/* Controls row: Difficulty + Start CTA */}
            <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <button
                type="button"
                onClick={() => onStartMode(selectedMode)}
                className="toy-btn toy-btn-primary flex min-h-13 items-center gap-2.5 rounded-2xl bg-[#e85d56] px-8 py-3 font-display text-xl font-bold text-white cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white"
              >
                <Play className="h-5 w-5 fill-white" />
                <span>Mulai Bermain</span>
              </button>

              <div
                className="flex items-center gap-1 rounded-2xl bg-[#fffdf5]/92 p-1.5 toy-shadow"
                role="group"
                aria-label="Pilih tingkat kesulitan"
              >
                <button
                  type="button"
                  onClick={() => onChangeDifficulty('mudah')}
                  className={`min-h-10 rounded-xl px-4 py-2 text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    difficulty === 'mudah'
                      ? 'bg-[#4e9a45] text-white'
                      : 'text-[#4c5e40] hover:bg-[#edf5e8]'
                  }`}
                >
                  Pemula (4–5 thn)
                </button>
                <button
                  type="button"
                  onClick={() => onChangeDifficulty('sedang')}
                  className={`min-h-10 rounded-xl px-4 py-2 text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    difficulty === 'sedang'
                      ? 'bg-[#3fa2d6] text-white'
                      : 'text-[#4c5e40] hover:bg-[#e7f4fb]'
                  }`}
                >
                  Jagoan (6–8 thn)
                </button>
              </div>
            </div>
          </div>

          {/* Right side: Animated Bobi & Koko waving together */}
          <div className="flex items-end justify-center gap-2 lg:col-span-5 lg:justify-end lg:pr-6">
            <BobiMascot mood="wave" className="h-36 w-32 sm:h-44 sm:w-40" />
            <KokoMascot className="h-28 w-28 sm:h-36 sm:w-36" />
          </div>
        </div>

        {/* 4 Illustrated Mini-Game Mode Cards */}
        <section aria-label="Pilih permainan" className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MODE_CONFIGS.map((mode) => {
            const isSelected = selectedMode === mode.id;
            const stars = progress.modeStars[mode.id] ?? 0;
            const hasError = imgErrors[mode.id];

            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => {
                  onSelectMode(mode.id);
                  onStartMode(mode.id);
                }}
                onMouseEnter={() => onSelectMode(mode.id)}
                className={`toy-btn group flex flex-col overflow-hidden rounded-3xl bg-[#fffdf5] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#f5a623] ${
                  isSelected
                    ? 'ring-3 ring-[#f5a623] shadow-[0_7px_0_rgba(196,126,14,0.45),0_14px_28px_rgba(43,58,34,0.18)]'
                    : 'toy-shadow'
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#eaf5e3]">
                  {!hasError ? (
                    <img
                      src={mode.image}
                      alt={mode.title}
                      referrerPolicy="no-referrer"
                      onError={() => setImgErrors((prev) => ({ ...prev, [mode.id]: true }))}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className="flex h-full w-full items-center justify-center font-display text-2xl font-bold text-white"
                      style={{ backgroundColor: mode.badgeColor }}
                    >
                      {mode.title}
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <h2 className={`font-display text-xl font-bold leading-tight ${mode.accentClass}`}>
                      {mode.title}
                    </h2>
                    <p className="mt-1 text-sm font-semibold text-[#5c6e4e]">{mode.subtitle}</p>
                  </div>

                  <div className="mt-3 flex items-center justify-between text-xs font-bold text-[#5c6e4e]">
                    <span className="flex items-center gap-1 tabular-nums">
                      <Star className="h-4 w-4 fill-[#f5a623] text-[#d4860a]" />
                      {stars} bintang
                    </span>
                    <span className="text-[#2b3a22] group-hover:translate-x-0.5 transition-transform">
                      Mainkan →
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </section>
      </main>

      {/* Single flat control-hint line */}
      <footer className="relative z-10 pb-3 text-center text-xs font-bold text-[#fffdf5] drop-shadow-[0_1px_2px_rgba(43,58,34,0.85)]">
        Ketuk permainan untuk mulai · Tekan 1–4 pilih jawaban · H petunjuk · M suara
      </footer>
    </div>
  );
}
