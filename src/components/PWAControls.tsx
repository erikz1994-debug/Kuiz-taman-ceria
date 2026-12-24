import { Download, Share, WifiOff, X } from 'lucide-react';
import { useState } from 'react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  // Already running as an installed standalone app
  if (isInstalled) {
    return null;
  }

  // Chromium / Android / Desktop flow
  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => {
          void install();
        }}
        className="toy-btn toy-btn-green flex min-h-11 items-center gap-2 rounded-full bg-[#4e9a45] px-4 py-2 text-sm font-bold text-white cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white"
      >
        <Download className="h-4.5 w-4.5" />
        <span>Pasang App</span>
      </button>
    );
  }

  // iOS Safari guided installation flow
  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="toy-btn toy-btn-green flex min-h-11 items-center gap-2 rounded-full bg-[#4e9a45] px-4 py-2 text-sm font-bold text-white cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white"
        >
          <Download className="h-4.5 w-4.5" />
          <span>Pasang iOS</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1e2c18]/50 p-4 backdrop-blur-[2px]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
          >
            <div className="anim-pop-in relative w-full max-w-sm rounded-3xl bg-[#fffdf5] p-6 text-center toy-shadow">
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                aria-label="Tutup panduan"
                className="toy-btn absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#f1f6ee] text-[#2b3a22] cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>

              <img
                src="/apple-touch-icon.png"
                alt="Ikon Taman Ceria"
                className="mx-auto mb-3 h-18 w-18 rounded-2xl shadow-md"
              />
              <h3 id="ios-install-title" className="font-display text-2xl font-bold text-[#2b3a22]">
                Pasang di iPhone / iPad
              </h3>
              <ol className="mt-4 space-y-2.5 text-left text-sm font-semibold text-[#4c5e40]">
                <li className="flex items-start gap-2.5 rounded-2xl bg-[#f1f6ee] p-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#4e9a45] text-xs font-bold text-white tabular-nums">
                    1
                  </span>
                  <span>
                    Ketuk tombol <strong className="inline-flex items-center gap-1 text-[#2b3a22]"><Share className="h-3.5 w-3.5" /> Bagikan</strong> di bilah Safari.
                  </span>
                </li>
                <li className="flex items-start gap-2.5 rounded-2xl bg-[#f1f6ee] p-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#4e9a45] text-xs font-bold text-white tabular-nums">
                    2
                  </span>
                  <span>
                    Gulir ke bawah lalu pilih <strong className="text-[#2b3a22]">Tambah ke Layar Utama</strong>.
                  </span>
                </li>
              </ol>

              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="toy-btn toy-btn-primary mt-5 min-h-11 w-full rounded-2xl bg-[#e85d56] px-5 py-2.5 font-display text-lg font-bold text-white cursor-pointer"
              >
                Mengerti
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-2xl bg-[#2b3a22]/92 px-4 py-2 text-xs font-bold text-[#fffdf5] toy-shadow"
    >
      <WifiOff className="h-4 w-4 text-[#ffd65a]" />
      <span>Mode Offline · Game tetap bisa dimainkan</span>
    </div>
  );
}
