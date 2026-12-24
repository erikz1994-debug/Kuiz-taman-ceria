import { Lock, ShieldCheck, X } from 'lucide-react';
import { FormEvent, useCallback, useEffect, useState } from 'react';
import { playButton, playCorrect, playWrong } from '../utils/audio';

interface MathChallenge {
  a: number;
  b: number;
  answer: number;
  label: string;
}

function generateChallenge(): MathChallenge {
  const a = Math.floor(Math.random() * 6) + 4; // 4..9
  const b = Math.floor(Math.random() * 6) + 4; // 4..9
  return {
    a,
    b,
    answer: a * b,
    label: `${a} × ${b} = ?`,
  };
}

interface ParentalGateModalProps {
  purposeLabel?: string;
  onSuccess: () => void;
  onClose: () => void;
}

export function ParentalGateModal({
  purposeLabel = 'Area Orang Tua',
  onSuccess,
  onClose,
}: ParentalGateModalProps) {
  const [challenge, setChallenge] = useState<MathChallenge>(() => generateChallenge());
  const [input, setInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [shaking, setShaking] = useState(false);

  const refreshChallenge = useCallback(() => {
    setChallenge(generateChallenge());
    setInput('');
    setAttempts(0);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleDigit = (digit: string) => {
    playButton();
    setErrorMsg('');
    setInput((prev) => (prev.length >= 3 ? prev : prev + digit));
  };

  const handleBackspace = () => {
    playButton();
    setErrorMsg('');
    setInput((prev) => prev.slice(0, -1));
  };

  const verifyAnswer = () => {
    if (!input.trim()) return;
    const numeric = Number(input.trim());

    if (numeric === challenge.answer) {
      playCorrect();
      onSuccess();
      return;
    }

    playWrong();
    setShaking(true);
    window.setTimeout(() => setShaking(false), 480);

    const nextAttempts = attempts + 1;
    if (nextAttempts >= 3) {
      setErrorMsg('Jawaban belum tepat. Soal baru sudah dibuat, silakan coba lagi.');
      refreshChallenge();
    } else {
      setAttempts(nextAttempts);
      setInput('');
      setErrorMsg('Jawaban belum tepat. Silakan periksa kembali.');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    verifyAnswer();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1e2c18]/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="parental-gate-title"
    >
      <div
        className={`anim-pop-in relative w-full max-w-sm rounded-3xl bg-[#fffdf5] p-6 text-center toy-shadow ${
          shaking ? 'anim-shake' : ''
        }`}
      >
        <button
          type="button"
          onClick={() => {
            playButton();
            onClose();
          }}
          aria-label="Tutup kunci orang tua"
          className="toy-btn absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#f1f6ee] text-[#2b3a22] cursor-pointer focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#3fa2d6]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eaf4fb] text-[#2375a8]">
          <Lock className="h-7 w-7" />
        </div>

        <h2 id="parental-gate-title" className="font-display text-2xl font-bold text-[#2b3a22]">
          Kunci Orang Tua
        </h2>
        <p className="mt-1 text-sm font-semibold text-[#5c6e4e]">
          Khusus orang dewasa. Selesaikan soal berikut untuk membuka {purposeLabel}.
        </p>

        <form onSubmit={handleSubmit} className="mt-5">
          <div className="rounded-2xl bg-[#f1f6ee] px-4 py-3">
            <span className="font-display text-3xl font-bold tracking-wide text-[#2b3a22] tabular-nums">
              {challenge.label}
            </span>
          </div>

          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={3}
            value={input}
            onChange={(e) => {
              setErrorMsg('');
              setInput(e.target.value.replace(/\D/g, '').slice(0, 3));
            }}
            placeholder="Ketik jawaban"
            aria-label="Jawaban soal orang tua"
            className="mt-3 h-13 w-full rounded-2xl border-2 border-[#d4e0ca] bg-white text-center font-display text-2xl font-bold text-[#2b3a22] tabular-nums placeholder:font-body placeholder:text-base placeholder:font-semibold placeholder:text-[#98a68f] focus:border-[#3fa2d6] focus:outline-none"
          />

          {errorMsg && (
            <p className="mt-2 text-xs font-bold text-[#c9413b]" role="alert">
              {errorMsg}
            </p>
          )}

          {/* Tactile numeric keypad for tablet/mobile convenience */}
          <div className="mt-3 grid grid-cols-3 gap-2">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
              <button
                key={digit}
                type="button"
                onClick={() => handleDigit(digit)}
                className="toy-btn min-h-12 rounded-xl bg-[#f3f7ef] font-display text-xl font-bold text-[#2b3a22] tabular-nums hover:bg-[#e4eedc] cursor-pointer"
              >
                {digit}
              </button>
            ))}
            <button
              type="button"
              onClick={handleBackspace}
              className="toy-btn min-h-12 rounded-xl bg-[#fdeae9] text-sm font-bold text-[#b93730] hover:bg-[#fad8d6] cursor-pointer"
            >
              Hapus
            </button>
            <button
              type="button"
              onClick={() => handleDigit('0')}
              className="toy-btn min-h-12 rounded-xl bg-[#f3f7ef] font-display text-xl font-bold text-[#2b3a22] tabular-nums hover:bg-[#e4eedc] cursor-pointer"
            >
              0
            </button>
            <button
              type="submit"
              disabled={!input}
              className="toy-btn toy-btn-green min-h-12 rounded-xl bg-[#4e9a45] text-sm font-bold text-white disabled:opacity-50 cursor-pointer"
            >
              Buka
            </button>
          </div>
        </form>

        <div className="mt-4 flex items-center justify-center gap-1.5 text-xs font-semibold text-[#5c6e4e]">
          <ShieldCheck className="h-4 w-4 text-[#4e9a45]" />
          <span>Melindungi anak dari akses pengaturan & tautan luar</span>
        </div>
      </div>
    </div>
  );
}
