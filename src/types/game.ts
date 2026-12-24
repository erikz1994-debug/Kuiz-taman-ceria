export type GameState = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'ROUND_SUMMARY';

export type GameModeId = 'hitung' | 'huruf' | 'warna' | 'pola';

export type DifficultyLevel = 'mudah' | 'sedang';

export type MascotMood = 'idle' | 'happy' | 'thinking' | 'cheer' | 'encourage' | 'wave';

export type FruitType = 'apel' | 'jeruk' | 'pisang' | 'stroberi' | 'semangka';

export type ShapeType = 'lingkaran' | 'bintang' | 'segitiga' | 'kotak' | 'hati' | 'wajik';

export type ColorId = 'merah' | 'kuning' | 'biru' | 'hijau' | 'oranye';

export type VocabKey =
  | 'apel'
  | 'bebek'
  | 'bunga'
  | 'daun'
  | 'gajah'
  | 'ikan'
  | 'jeruk'
  | 'kucing'
  | 'matahari'
  | 'mobil'
  | 'payung'
  | 'rumah'
  | 'topi'
  | 'awan'
  | 'jam'
  | 'bulan';

export interface ModeConfig {
  id: GameModeId;
  title: string;
  subtitle: string;
  image: string;
  accentClass: string;
  buttonClass: string;
  badgeColor: string;
}

export interface CountQuestion {
  kind: 'hitung';
  id: string;
  operation: 'count' | 'add' | 'subtract';
  fruit: FruitType;
  countA: number;
  countB: number;
  answer: number;
  options: number[];
  prompt: string;
  spokenPrompt: string;
}

export interface LetterQuestion {
  kind: 'huruf';
  id: string;
  vocabKey: VocabKey;
  word: string;
  missingIndex: number;
  answer: string;
  options: string[];
  clue: string;
  spokenPrompt: string;
}

export interface ShapeOption {
  id: string;
  shape: ShapeType;
  color: ColorId;
  label: string;
}

export interface ColorShapeQuestion {
  kind: 'warna';
  id: string;
  targetShape: ShapeType;
  targetColor: ColorId;
  answerId: string;
  options: ShapeOption[];
  prompt: string;
  spokenPrompt: string;
}

export interface PatternQuestion {
  kind: 'pola';
  id: string;
  sequence: (FruitType | null)[];
  missingIndex: number;
  answer: FruitType;
  options: FruitType[];
  prompt: string;
  spokenPrompt: string;
}

export type GameQuestion =
  | CountQuestion
  | LetterQuestion
  | ColorShapeQuestion
  | PatternQuestion;

export type StickerId =
  | 'bobi_halo'
  | 'koko_senyum'
  | 'apel_manis'
  | 'pelangi_ceria'
  | 'kereta_lucu'
  | 'bebek_kuning'
  | 'bintang_emas'
  | 'kupu_terbang'
  | 'kue_pesta'
  | 'ikan_biru'
  | 'matahari_pagi'
  | 'mahkota_juara';

export interface StickerItem {
  id: StickerId;
  name: string;
  description: string;
  accent: string;
}

export interface ProgressData {
  totalStars: number;
  bestStreak: number;
  roundsPlayed: number;
  unlockedStickers: StickerId[];
  modeStars: Record<GameModeId, number>;
}
