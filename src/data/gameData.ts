import {
  ColorId,
  ColorShapeQuestion,
  CountQuestion,
  DifficultyLevel,
  FruitType,
  GameModeId,
  GameQuestion,
  LetterQuestion,
  ModeConfig,
  PatternQuestion,
  ProgressData,
  ShapeOption,
  ShapeType,
  StickerId,
  StickerItem,
  VocabKey,
} from '../types/game';

export const SCENE_IMAGES = {
  titleBackdrop: '/src/assets/images/meadow_title_backdrop_1798027074156.jpg',
  playGarden: '/src/assets/images/meadow_play_garden_1798027075365.jpg',
} as const;

export const MODE_CONFIGS: ModeConfig[] = [
  {
    id: 'hitung',
    title: 'Hitung Buah',
    subtitle: 'Belajar angka & tambah',
    image: '/src/assets/images/mode_fruit_meadow_1798027076954.jpg',
    accentClass: 'text-[#d94d46]',
    buttonClass: 'bg-[#e85d56] text-white toy-btn-primary',
    badgeColor: '#e85d56',
  },
  {
    id: 'huruf',
    title: 'Tebak Huruf',
    subtitle: 'Kenali huruf & kata',
    image: '/src/assets/images/mode_abc_treehouse_1798027077583.jpg',
    accentClass: 'text-[#2881b2]',
    buttonClass: 'bg-[#3fa2d6] text-white toy-btn-sky',
    badgeColor: '#3fa2d6',
  },
  {
    id: 'warna',
    title: 'Warna & Bentuk',
    subtitle: 'Cocokkan mainan lucu',
    image: '/src/assets/images/mode_shapes_park_1798027078130.jpg',
    accentClass: 'text-[#c98412]',
    buttonClass: 'bg-[#f5a623] text-[#2b3a22] toy-btn-honey',
    badgeColor: '#f5a623',
  },
  {
    id: 'pola',
    title: 'Kereta Pola',
    subtitle: 'Lengkapi urutan lucu',
    image: '/src/assets/images/mode_train_valley_1798027076809.jpg',
    accentClass: 'text-[#3c8334]',
    buttonClass: 'bg-[#4e9a45] text-white toy-btn-green',
    badgeColor: '#4e9a45',
  },
];

export const FRUIT_META: Record<FruitType, { name: string; plural: string; color: string }> = {
  apel: { name: 'Apel', plural: 'apel', color: '#e54d42' },
  jeruk: { name: 'Jeruk', plural: 'jeruk', color: '#f38c26' },
  pisang: { name: 'Pisang', plural: 'pisang', color: '#f4c829' },
  stroberi: { name: 'Stroberi', plural: 'stroberi', color: '#e85271' },
  semangka: { name: 'Semangka', plural: 'semangka', color: '#45a858' },
};

export const COLOR_META: Record<ColorId, { name: string; fill: string; stroke: string; shade: string }> = {
  merah: { name: 'Merah', fill: '#ea5a52', stroke: '#b93730', shade: '#ff8a82' },
  kuning: { name: 'Kuning', fill: '#f7c531', stroke: '#c7930d', shade: '#ffe27c' },
  biru: { name: 'Biru', fill: '#48a4dc', stroke: '#2375a8', shade: '#87ccf5' },
  hijau: { name: 'Hijau', fill: '#54b05c', stroke: '#327c39', shade: '#8cd893' },
  oranye: { name: 'Oranye', fill: '#f59138', stroke: '#c46414', shade: '#ffbe7d' },
};

export const SHAPE_META: Record<ShapeType, { name: string }> = {
  lingkaran: { name: 'Lingkaran' },
  bintang: { name: 'Bintang' },
  segitiga: { name: 'Segitiga' },
  kotak: { name: 'Kotak' },
  hati: { name: 'Hati' },
  wajik: { name: 'Wajik' },
};

interface VocabEntry {
  key: VocabKey;
  word: string;
  clue: string;
}

export const VOCAB_LIST: VocabEntry[] = [
  { key: 'apel', word: 'APEL', clue: 'Buah merah manis' },
  { key: 'bebek', word: 'BEBEK', clue: 'Suka berenang, kwek kwek' },
  { key: 'bunga', word: 'BUNGA', clue: 'Tumbuh wangi di taman' },
  { key: 'daun', word: 'DAUN', clue: 'Hijau di ranting pohon' },
  { key: 'gajah', word: 'GAJAH', clue: 'Hewan besar berbelalai' },
  { key: 'ikan', word: 'IKAN', clue: 'Berenang lincah di air' },
  { key: 'jeruk', word: 'JERUK', clue: 'Buah bulat rasa segar' },
  { key: 'kucing', word: 'KUCING', clue: 'Teman berbulu, meong' },
  { key: 'matahari', word: 'MATAHARI', clue: 'Bersinar hangat pagi hari' },
  { key: 'mobil', word: 'MOBIL', clue: 'Kendaraan beroda empat' },
  { key: 'payung', word: 'PAYUNG', clue: 'Melindungi saat hujan' },
  { key: 'rumah', word: 'RUMAH', clue: 'Tempat tinggal yang nyaman' },
  { key: 'topi', word: 'TOPI', clue: 'Dipakai di atas kepala' },
  { key: 'awan', word: 'AWAN', clue: 'Putih melayang di langit' },
  { key: 'jam', word: 'JAM', clue: 'Menunjukkan waktu sekarang' },
  { key: 'bulan', word: 'BULAN', clue: 'Bersinar lembut malam hari' },
];

export const STICKER_COLLECTION: StickerItem[] = [
  { id: 'bobi_halo', name: 'Bobi Halo', description: 'Kelinci ramah penyambut taman', accent: '#3fa2d6' },
  { id: 'koko_senyum', name: 'Koko Senyum', description: 'Kucing oranye pecinta cerita', accent: '#f59138' },
  { id: 'apel_manis', name: 'Apel Manis', description: 'Buah merah penuh semangat', accent: '#e85d56' },
  { id: 'bebek_kuning', name: 'Bebek Ceria', description: 'Suka bermain air kwek-kwek', accent: '#f5a623' },
  { id: 'ikan_biru', name: 'Ikan Lincah', description: 'Berenang membuat gelembung', accent: '#3fa2d6' },
  { id: 'bintang_emas', name: 'Bintang Emas', description: 'Penghargaan si anak rajin', accent: '#f5a623' },
  { id: 'pelangi_ceria', name: 'Pelangi Ceria', description: 'Tujuh warna sehabis hujan', accent: '#4e9a45' },
  { id: 'kereta_lucu', name: 'Kereta Pola', description: 'Tut tut melaju di lembah', accent: '#2f9b93' },
  { id: 'kupu_terbang', name: 'Kupu-Kupu', description: 'Menari di atas bunga', accent: '#e86f8c' },
  { id: 'matahari_pagi', name: 'Matahari Pagi', description: 'Menghangatkan hari baru', accent: '#f5a623' },
  { id: 'kue_pesta', name: 'Kue Pesta', description: 'Hadiah manis juara bermain', accent: '#e85d56' },
  { id: 'mahkota_juara', name: 'Mahkota Juara', description: 'Penjelajah hebat Taman Ceria', accent: '#f5a623' },
];

export const PRAISE_MESSAGES = [
  'Hebat sekali!',
  'Pintar banget!',
  'Luar biasa!',
  'Yeay, tepat sekali!',
  'Keren sekali!',
  'Mantap, kamu juara!',
];

export const RETRY_MESSAGES = [
  'Hampir benar! Coba lagi ya!',
  'Yuk lihat pelan-pelan lagi!',
  'Tidak apa-apa, kita coba sekali lagi!',
  'Semangat! Bobi yakin kamu bisa!',
];

export const ROUND_SIZE = 5;

const STORAGE_KEY = 'taman_ceria_progress_v1';

export const DEFAULT_PROGRESS: ProgressData = {
  totalStars: 0,
  bestStreak: 0,
  roundsPlayed: 0,
  unlockedStickers: ['bobi_halo'],
  modeStars: {
    hitung: 0,
    huruf: 0,
    warna: 0,
    pola: 0,
  },
};

export function loadProgress(): ProgressData {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ProgressData>;
    return {
      totalStars: typeof parsed.totalStars === 'number' ? parsed.totalStars : 0,
      bestStreak: typeof parsed.bestStreak === 'number' ? parsed.bestStreak : 0,
      roundsPlayed: typeof parsed.roundsPlayed === 'number' ? parsed.roundsPlayed : 0,
      unlockedStickers: Array.isArray(parsed.unlockedStickers) && parsed.unlockedStickers.length > 0
        ? (parsed.unlockedStickers.filter((id) =>
            STICKER_COLLECTION.some((s) => s.id === id)
          ) as StickerId[])
        : ['bobi_halo'],
      modeStars: {
        hitung: parsed.modeStars?.hitung ?? 0,
        huruf: parsed.modeStars?.huruf ?? 0,
        warna: parsed.modeStars?.warna ?? 0,
        pola: parsed.modeStars?.pola ?? 0,
      },
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(data: ProgressData): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage errors
  }
}

export function pickNextSticker(unlocked: StickerId[]): StickerId | null {
  const locked = STICKER_COLLECTION.find((s) => !unlocked.includes(s.id));
  return locked ? locked.id : null;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function makeNumberOptions(answer: number, maxAllowed: number): number[] {
  const set = new Set<number>([answer]);
  const candidates = [answer - 2, answer - 1, answer + 1, answer + 2, answer + 3, answer - 3]
    .filter((n) => n >= 1 && n <= maxAllowed);
  for (const c of shuffle(candidates)) {
    if (set.size >= 4) break;
    set.add(c);
  }
  let fallback = 1;
  while (set.size < 4) {
    if (!set.has(fallback)) set.add(fallback);
    fallback++;
  }
  return shuffle(Array.from(set));
}

function generateCountQuestion(difficulty: DifficultyLevel, index: number): CountQuestion {
  const fruits = Object.keys(FRUIT_META) as FruitType[];
  const fruit = pickRandom(fruits);
  const meta = FRUIT_META[fruit];

  if (difficulty === 'mudah' || index === 0) {
    const maxCount = difficulty === 'mudah' ? 6 : 8;
    const minCount = difficulty === 'mudah' ? 2 : 4;
    const total = randInt(minCount, maxCount);
    return {
      kind: 'hitung',
      id: `hitung-${Date.now()}-${index}-${Math.random()}`,
      operation: 'count',
      fruit,
      countA: total,
      countB: 0,
      answer: total,
      options: makeNumberOptions(total, 10),
      prompt: `Ada berapa ${meta.plural} di taman?`,
      spokenPrompt: `Ada berapa ${meta.plural} di taman? Ketuk buahnya untuk menghitung bersama!`,
    };
  }

  // Sedang: visual addition or gentle subtraction
  const isAdd = index % 2 === 1;
  if (isAdd) {
    const a = randInt(2, 5);
    const b = randInt(1, 4);
    const ans = a + b;
    return {
      kind: 'hitung',
      id: `hitung-${Date.now()}-${index}-${Math.random()}`,
      operation: 'add',
      fruit,
      countA: a,
      countB: b,
      answer: ans,
      options: makeNumberOptions(ans, 10),
      prompt: `${a} + ${b} = ? Berapa semua ${meta.plural}?`,
      spokenPrompt: `Berapa hasil ${a} ditambah ${b}?`,
    };
  }

  const total = randInt(4, 8);
  const remove = randInt(1, total - 1);
  const ans = total - remove;
  return {
    kind: 'hitung',
    id: `hitung-${Date.now()}-${index}-${Math.random()}`,
    operation: 'subtract',
    fruit,
    countA: total,
    countB: remove,
    answer: ans,
    options: makeNumberOptions(ans, 9),
    prompt: `${total} − ${remove} = ? Berapa ${meta.plural} yang tersisa?`,
    spokenPrompt: `Ada ${total} ${meta.plural}, diambil ${remove}. Berapa yang tersisa?`,
  };
}

const ALPHABET = 'ABCDEFGHJKLMNPRSTUVWYZ'.split('');

function generateLetterQuestions(difficulty: DifficultyLevel, count: number): LetterQuestion[] {
  const picked = shuffle(VOCAB_LIST).slice(0, count);
  return picked.map((entry, idx) => {
    const missingIndex =
      difficulty === 'mudah'
        ? 0
        : idx % 2 === 0
        ? 0
        : randInt(1, entry.word.length - 1);
    const answer = entry.word[missingIndex];
    const distractors = shuffle(ALPHABET.filter((ch) => ch !== answer)).slice(0, 3);
    const options = shuffle([answer, ...distractors]);
    return {
      kind: 'huruf',
      id: `huruf-${Date.now()}-${idx}-${entry.key}`,
      vocabKey: entry.key,
      word: entry.word,
      missingIndex,
      answer,
      options,
      clue: entry.clue,
      spokenPrompt:
        missingIndex === 0
          ? `Kata ${entry.word.toLowerCase()} dimulai dengan huruf apa?`
          : `Lengkapi huruf yang hilang untuk kata ${entry.word.toLowerCase()}.`,
    };
  });
}

function generateColorShapeQuestion(difficulty: DifficultyLevel, index: number): ColorShapeQuestion {
  const shapes = Object.keys(SHAPE_META) as ShapeType[];
  const colors = Object.keys(COLOR_META) as ColorId[];
  const optionCount = difficulty === 'mudah' ? 4 : 6;

  const targetShape = pickRandom(shapes);
  const targetColor = pickRandom(colors);
  const targetId = `${targetShape}-${targetColor}`;
  const targetLabel = `${SHAPE_META[targetShape].name} ${COLOR_META[targetColor].name}`;

  const used = new Set<string>([targetId]);
  const options: ShapeOption[] = [
    { id: targetId, shape: targetShape, color: targetColor, label: targetLabel },
  ];

  // Add smart distractors: same shape different color, same color different shape
  const distractorPairs: [ShapeType, ColorId][] = [];
  const otherColors = shuffle(colors.filter((c) => c !== targetColor));
  const otherShapes = shuffle(shapes.filter((s) => s !== targetShape));

  if (otherColors.length > 0) distractorPairs.push([targetShape, otherColors[0]]);
  if (otherShapes.length > 0) distractorPairs.push([otherShapes[0], targetColor]);

  for (const [s, c] of distractorPairs) {
    const id = `${s}-${c}`;
    if (!used.has(id) && options.length < optionCount) {
      used.add(id);
      options.push({
        id,
        shape: s,
        color: c,
        label: `${SHAPE_META[s].name} ${COLOR_META[c].name}`,
      });
    }
  }

  while (options.length < optionCount) {
    const s = pickRandom(shapes);
    const c = pickRandom(colors);
    const id = `${s}-${c}`;
    if (!used.has(id)) {
      used.add(id);
      options.push({
        id,
        shape: s,
        color: c,
        label: `${SHAPE_META[s].name} ${COLOR_META[c].name}`,
      });
    }
  }

  return {
    kind: 'warna',
    id: `warna-${Date.now()}-${index}-${Math.random()}`,
    targetShape,
    targetColor,
    answerId: targetId,
    options: shuffle(options),
    prompt: `Cari ${targetLabel}!`,
    spokenPrompt: `Bantu Bobi mencari ${targetLabel}!`,
  };
}

function generatePatternQuestion(difficulty: DifficultyLevel, index: number): PatternQuestion {
  const fruits = shuffle(Object.keys(FRUIT_META) as FruitType[]);
  const a = fruits[0];
  const b = fruits[1];
  const c = fruits[2];

  let full: FruitType[];
  let missingIndex: number;

  if (difficulty === 'mudah') {
    if (index % 3 === 2) {
      // A A B A A ?
      full = [a, a, b, a, a, b];
      missingIndex = 5;
    } else {
      // A B A B ?
      full = [a, b, a, b, a];
      missingIndex = 4;
    }
  } else {
    const patternType = index % 3;
    if (patternType === 0) {
      // A B C A B ?
      full = [a, b, c, a, b, c];
      missingIndex = 5;
    } else if (patternType === 1) {
      // A B ? B A B
      full = [a, b, a, b, a, b];
      missingIndex = 2;
    } else {
      // A A B A ? B
      full = [a, a, b, a, a, b];
      missingIndex = 4;
    }
  }

  const answer = full[missingIndex];
  const sequence = full.map((item, i) => (i === missingIndex ? null : item));
  const options = shuffle([answer, ...shuffle(fruits.filter((f) => f !== answer)).slice(0, 3)]);

  return {
    kind: 'pola',
    id: `pola-${Date.now()}-${index}-${Math.random()}`,
    sequence,
    missingIndex,
    answer,
    options,
    prompt: 'Siapa yang naik gerbong kosong?',
    spokenPrompt: 'Lihat urutan buah di kereta! Buah apa yang cocok untuk gerbong kosong?',
  };
}

export function generateRoundQuestions(
  mode: GameModeId,
  difficulty: DifficultyLevel
): GameQuestion[] {
  if (mode === 'huruf') {
    return generateLetterQuestions(difficulty, ROUND_SIZE);
  }
  const list: GameQuestion[] = [];
  for (let i = 0; i < ROUND_SIZE; i++) {
    if (mode === 'hitung') {
      list.push(generateCountQuestion(difficulty, i));
    } else if (mode === 'warna') {
      list.push(generateColorShapeQuestion(difficulty, i));
    } else {
      list.push(generatePatternQuestion(difficulty, i));
    }
  }
  return list;
}
