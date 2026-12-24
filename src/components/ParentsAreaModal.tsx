import {
  FileText,
  RotateCcw,
  ShieldCheck,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { MODE_CONFIGS, STICKER_COLLECTION } from '../data/gameData';
import { ProgressData } from '../types/game';
import { playButton } from '../utils/audio';

interface ParentsAreaModalProps {
  progress: ProgressData;
  onOpenPrivacy: () => void;
  onResetProgress: () => void;
  onClose: () => void;
}

export function ParentsAreaModal({
  progress,
  onOpenPrivacy,
  onResetProgress,
  onClose,
}: ParentsAreaModalProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1e2c18]/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="parents-area-title"
    >
      <div className="anim-pop-in flex max-h-[90dvh] w-full max-w-xl flex-col overflow-hidden rounded-3xl bg-[#fffdf5] toy-shadow">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#e6ede0] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-6 w-6 text-[#4e9a45]" />
            <div>
              <h2 id="parents-area-title" className="font-display text-2xl font-bold text-[#2b3a22]">
                Area Orang Tua
              </h2>
              <p className="text-xs font-semibold text-[#5c6e4e]">
                Ringkasan belajar, privasi anak, & pengaturan perangkat
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              playButton();
              onClose();
            }}
            aria-label="Tutup area orang tua"
            className="toy-btn flex h-11 w-11 items-center justify-center rounded-full bg-[#f1f6ee] text-[#2b3a22] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 space-y-5 overflow-y-auto p-6">
          {/* Progress summary */}
          <section aria-label="Ringkasan progres belajar">
            <h3 className="font-display text-lg font-bold text-[#2b3a22]">
              Progres Belajar di Perangkat Ini
            </h3>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-2xl bg-[#f4f9ef] p-3 text-center">
                <p className="font-display text-2xl font-bold text-[#2b3a22] tabular-nums">
                  {progress.totalStars}
                </p>
                <p className="text-xs font-semibold text-[#5c6e4e]">Total Bintang</p>
              </div>
              <div className="rounded-2xl bg-[#f4f9ef] p-3 text-center">
                <p className="font-display text-2xl font-bold text-[#2b3a22] tabular-nums">
                  {progress.roundsPlayed}
                </p>
                <p className="text-xs font-semibold text-[#5c6e4e]">Ronde Selesai</p>
              </div>
              <div className="rounded-2xl bg-[#f4f9ef] p-3 text-center">
                <p className="font-display text-2xl font-bold text-[#2b3a22] tabular-nums">
                  {progress.bestStreak}
                </p>
                <p className="text-xs font-semibold text-[#5c6e4e]">Rekor Beruntun</p>
              </div>
              <div className="rounded-2xl bg-[#f4f9ef] p-3 text-center">
                <p className="font-display text-2xl font-bold text-[#2b3a22] tabular-nums">
                  {progress.unlockedStickers.length}/{STICKER_COLLECTION.length}
                </p>
                <p className="text-xs font-semibold text-[#5c6e4e]">Stiker</p>
              </div>
            </div>

            <div className="mt-4 divide-y divide-[#e6ede0] border-y border-[#e6ede0]">
              {MODE_CONFIGS.map((mode) => (
                <div key={mode.id} className="flex items-center justify-between py-2.5 text-sm">
                  <span className="font-bold text-[#2b3a22]">{mode.title}</span>
                  <span className="flex items-center gap-1 font-bold text-[#5c6e4e] tabular-nums">
                    <Star className="h-4 w-4 fill-[#f5a623] text-[#d4860a]" />
                    {progress.modeStars[mode.id] ?? 0} bintang
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Privacy policy entry */}
          <section aria-label="Kebijakan privasi">
            <h3 className="font-display text-lg font-bold text-[#2b3a22]">
              Privasi & Keamanan Anak
            </h3>
            <p className="mt-1 text-sm leading-relaxed font-semibold text-[#5c6e4e]">
              Taman Ceria bebas iklan pihak ketiga, tanpa pelacakan, dan seluruh progres hanya disimpan di perangkat ini.
            </p>
            <button
              type="button"
              onClick={() => {
                playButton();
                onOpenPrivacy();
              }}
              className="toy-btn toy-btn-sky mt-3 flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl bg-[#3fa2d6] px-5 py-2.5 font-display text-base font-bold text-white cursor-pointer"
            >
              <FileText className="h-4.5 w-4.5" />
              <span>Baca Kebijakan Privasi</span>
            </button>
          </section>

          {/* Reset local data */}
          <section aria-label="Kelola data lokal" className="border-t border-[#e6ede0] pt-4">
            <h3 className="font-display text-lg font-bold text-[#2b3a22]">
              Kelola Data Lokal
            </h3>

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => {
                  playButton();
                  setConfirmReset(true);
                }}
                className="toy-btn mt-2 flex min-h-11 items-center gap-2 rounded-2xl border border-[#e7c4c2] bg-[#fff5f4] px-4 py-2 text-sm font-bold text-[#b93730] cursor-pointer hover:bg-[#fde7e5]"
              >
                <Trash2 className="h-4 w-4" />
                <span>Hapus Semua Progres Belajar</span>
              </button>
            ) : (
              <div className="mt-2 rounded-2xl bg-[#fff5f4] p-4 border border-[#efc9c7]">
                <p className="text-sm font-bold text-[#8c2621]">
                  Yakin ingin menghapus semua bintang dan stiker di perangkat ini?
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      playButton();
                      onResetProgress();
                      setConfirmReset(false);
                    }}
                    className="toy-btn flex min-h-10 items-center gap-1.5 rounded-xl bg-[#d94d46] px-4 py-2 text-sm font-bold text-white cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Ya, Hapus Data</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playButton();
                      setConfirmReset(false);
                    }}
                    className="toy-btn min-h-10 rounded-xl bg-white px-4 py-2 text-sm font-bold text-[#4c5e40] border border-[#dce4d5] cursor-pointer"
                  >
                    Batal
                  </button>
                </div>
              </div>
            )}

            <p className="mt-4 text-xs font-semibold text-[#708065]">
              Taman Ceria · Penyimpanan lokal offline · Tautan publik kebijakan privasi: <span className="font-mono text-[#2b3a22]">/privasi.html</span>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
