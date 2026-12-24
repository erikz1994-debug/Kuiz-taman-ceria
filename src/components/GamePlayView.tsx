import {
  ArrowLeft,
  ArrowRight,
  Lightbulb,
  Pause,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useState } from 'react';
import {
  COLOR_META,
  FRUIT_META,
  MODE_CONFIGS,
  ROUND_SIZE,
  SCENE_IMAGES,
  SHAPE_META,
} from '../data/gameData';
import {
  ColorShapeQuestion,
  CountQuestion,
  GameModeId,
  GameQuestion,
  LetterQuestion,
  MascotMood,
  PatternQuestion,
} from '../types/game';
import {
  BobiMascot,
  ConfettiBurst,
  FruitIcon,
  LivingMeadowOverlay,
  ShapeToy,
  ToyTrainEngine,
  VocabIcon,
} from './CuteArtwork';

interface GamePlayViewProps {
  mode: GameModeId;
  question: GameQuestion;
  questionIndex: number;
  roundStars: number;
  roundResults: boolean[];
  muted: boolean;
  mascotMood: MascotMood;
  feedbackText: string;
  isSolved: boolean;
  wrongChoiceKey: string | null;
  disabledChoices: string[];
  hintActive: boolean;
  tappedCountIndices: number[];
  confettiKey: number;
  onTapCountFruit: (fruitIdx: number, newCount: number) => void;
  onAnswer: (choiceValue: string | number) => void;
  onNextQuestion: () => void;
  onHint: () => void;
  onRepeatSpeech: () => void;
  onPause: () => void;
  onHome: () => void;
  onToggleMute: () => void;
}

export function GamePlayView({
  mode,
  question,
  questionIndex,
  roundStars,
  roundResults,
  muted,
  mascotMood,
  feedbackText,
  isSolved,
  wrongChoiceKey,
  disabledChoices,
  hintActive,
  tappedCountIndices,
  confettiKey,
  onTapCountFruit,
  onAnswer,
  onNextQuestion,
  onHint,
  onRepeatSpeech,
  onPause,
  onHome,
  onToggleMute,
}: GamePlayViewProps) {
  const [backdropFailed, setBackdropFailed] = useState(false);
  const modeConfig = MODE_CONFIGS.find((m) => m.id === mode) ?? MODE_CONFIGS[0];

  const promptText =
    question.kind === 'huruf'
      ? `Lengkapi huruf untuk "${question.word.toLowerCase()}"`
      : question.prompt;

  return (
    <div className="relative flex min-h-dvh w-full flex-col overflow-x-hidden bg-[#dff0fb]">
      {/* Storybook garden playfield background */}
      {!backdropFailed ? (
        <img
          src={SCENE_IMAGES.playGarden}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setBackdropFailed(true)}
          className="pointer-events-none fixed inset-0 h-full w-full object-cover object-bottom"
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#cdeafa] via-[#edf8e5] to-[#b8e08e]"
        />
      )}

      <LivingMeadowOverlay />
      <ConfettiBurst activeKey={confettiKey} />

      {/* Low-occlusion perimeter HUD (pointer-events-none wrapper) */}
      <header className="pointer-events-none relative z-20 flex w-full items-center justify-between gap-2 px-3 pt-3 sm:px-6 sm:pt-4">
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={onHome}
            aria-label="Kembali ke beranda"
            className="toy-btn toy-btn-cream flex h-11 w-11 items-center justify-center rounded-full bg-[#fffdf5] text-[#2b3a22] cursor-pointer focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#3fa2d6]"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>

          <div className="hidden items-center gap-3 rounded-full bg-[#fffdf5]/94 px-4 py-2 toy-shadow sm:flex">
            <span className={`font-display text-base font-bold ${modeConfig.accentClass}`}>
              {modeConfig.title}
            </span>
            <span aria-hidden="true" className="text-[#c5d1bc]">·</span>
            <div className="flex items-center gap-1.5" aria-label={`Soal ${questionIndex + 1} dari ${ROUND_SIZE}`}>
              {Array.from({ length: ROUND_SIZE }, (_, idx) => {
                const done = idx < roundResults.length;
                const current = idx === questionIndex && !isSolved;
                return (
                  <span
                    key={idx}
                    className={`h-3 w-3 rounded-full transition-transform ${
                      done
                        ? roundResults[idx]
                          ? 'bg-[#4e9a45] scale-105'
                          : 'bg-[#f5a623]'
                        : current
                        ? 'bg-[#3fa2d6] scale-125'
                        : 'bg-[#d8e3cf]'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <div className="flex h-11 items-center gap-1.5 rounded-full bg-[#fffdf5]/94 px-3.5 text-[#2b3a22] toy-shadow">
            <Star className="h-4.5 w-4.5 fill-[#f5a623] text-[#d4860a]" />
            <span className="tabular-nums font-display text-lg font-bold">{roundStars}</span>
          </div>

          <button
            type="button"
            onClick={onHint}
            disabled={isSolved}
            className="toy-btn toy-btn-honey flex h-11 items-center gap-1.5 rounded-full bg-[#ffd65a] px-3.5 text-sm font-bold text-[#3f2c08] cursor-pointer disabled:opacity-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#2b3a22]"
            title="Petunjuk (H)"
          >
            <Lightbulb className="h-4.5 w-4.5" />
            <span className="hidden sm:inline">Petunjuk</span>
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Nyalakan suara' : 'Matikan suara'}
            className="toy-btn toy-btn-cream flex h-11 w-11 items-center justify-center rounded-full bg-[#fffdf5] text-[#2b3a22] cursor-pointer focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#3fa2d6]"
          >
            {muted ? <VolumeX className="h-5 w-5 text-[#9ca396]" /> : <Volume2 className="h-5 w-5 text-[#4e9a45]" />}
          </button>

          <button
            type="button"
            onClick={onPause}
            aria-label="Jeda permainan"
            className="toy-btn toy-btn-cream flex h-11 w-11 items-center justify-center rounded-full bg-[#fffdf5] text-[#2b3a22] cursor-pointer focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#3fa2d6]"
          >
            <Pause className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Main unobstructed play stage */}
      <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center gap-4 px-4 py-4 sm:gap-5 sm:px-6">
        {/* Bobi coach + Speech bubble prompt */}
        <div className="flex w-full max-w-3xl items-center justify-center gap-3 sm:gap-5">
          <BobiMascot mood={mascotMood} className="h-24 w-22 shrink-0 sm:h-30 sm:w-26" />

          <div className="relative flex-1 rounded-3xl bg-[#fffdf5]/95 px-5 py-4 toy-shadow">
            {/* Speech tail */}
            <span
              aria-hidden="true"
              className="absolute -left-2.5 top-1/2 h-5 w-5 -translate-y-1/2 rotate-45 rounded-xs bg-[#fffdf5]"
            />
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-display text-lg font-bold leading-snug text-[#2b3a22] sm:text-2xl">
                  {feedbackText || promptText}
                </p>
                {!feedbackText && (
                  <p className="mt-0.5 text-xs font-bold text-[#5c6e4e] sm:text-sm">
                    {question.kind === 'hitung' && question.operation === 'count'
                      ? 'Ketuk tiap buah untuk menghitung bersama!'
                      : question.kind === 'huruf'
                      ? `Petunjuk: ${question.clue}`
                      : `Soal ${questionIndex + 1} dari ${ROUND_SIZE}`}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={onRepeatSpeech}
                aria-label="Bacakan soal lagi"
                className="toy-btn flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e8f5fc] text-[#2375a8] cursor-pointer hover:bg-[#d1ecfa]"
              >
                <Volume2 className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Interactive mini-game area */}
        <div
          key={question.id}
          className="anim-pop-in flex w-full max-w-4xl flex-col items-center gap-5"
        >
          {question.kind === 'hitung' && (
            <HitungStage
              question={question}
              isSolved={isSolved}
              wrongChoiceKey={wrongChoiceKey}
              disabledChoices={disabledChoices}
              hintActive={hintActive}
              tappedCountIndices={tappedCountIndices}
              onTapCountFruit={onTapCountFruit}
              onAnswer={onAnswer}
            />
          )}

          {question.kind === 'huruf' && (
            <HurufStage
              question={question}
              isSolved={isSolved}
              wrongChoiceKey={wrongChoiceKey}
              disabledChoices={disabledChoices}
              hintActive={hintActive}
              onAnswer={onAnswer}
            />
          )}

          {question.kind === 'warna' && (
            <WarnaStage
              question={question}
              isSolved={isSolved}
              wrongChoiceKey={wrongChoiceKey}
              disabledChoices={disabledChoices}
              hintActive={hintActive}
              onAnswer={onAnswer}
            />
          )}

          {question.kind === 'pola' && (
            <PolaStage
              question={question}
              isSolved={isSolved}
              wrongChoiceKey={wrongChoiceKey}
              disabledChoices={disabledChoices}
              hintActive={hintActive}
              onAnswer={onAnswer}
            />
          )}
        </div>

        {/* Next button shown cleanly when solved */}
        <div className="min-h-14 flex items-center justify-center">
          {isSolved && (
            <button
              type="button"
              onClick={onNextQuestion}
              className="anim-pop-in toy-btn toy-btn-green flex min-h-13 items-center gap-2 rounded-2xl bg-[#4e9a45] px-8 py-3 font-display text-xl font-bold text-white cursor-pointer whitespace-nowrap"
            >
              <span>{questionIndex + 1 >= ROUND_SIZE ? 'Lihat Hadiah' : 'Soal Berikutnya'}</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          )}
        </div>
      </main>
    </div>
  );
}

/* =========================================================
 * Mini-game 1: Hitung Buah (Interactive Tap-to-Count + Math)
 * ========================================================= */
function HitungStage({
  question,
  isSolved,
  wrongChoiceKey,
  disabledChoices,
  hintActive,
  tappedCountIndices,
  onTapCountFruit,
  onAnswer,
}: {
  question: CountQuestion;
  isSolved: boolean;
  wrongChoiceKey: string | null;
  disabledChoices: string[];
  hintActive: boolean;
  tappedCountIndices: number[];
  onTapCountFruit: (idx: number, count: number) => void;
  onAnswer: (val: number) => void;
}) {
  const renderFruitButton = (globalIdx: number, dimmed = false) => {
    const tapOrder = tappedCountIndices.indexOf(globalIdx);
    const isCounted = tapOrder !== -1;

    return (
      <button
        key={globalIdx}
        type="button"
        onClick={() => onTapCountFruit(globalIdx, isCounted ? tapOrder + 1 : tappedCountIndices.length + 1)}
        className={`relative flex h-18 w-18 items-center justify-center rounded-2xl transition-transform cursor-pointer sm:h-22 sm:w-22 ${
          isCounted ? 'anim-fruit-pop bg-[#fff7d6]' : 'hover:scale-105'
        } ${dimmed ? 'opacity-40 scale-90' : ''}`}
        aria-label={`Buah ${FRUIT_META[question.fruit].name} nomor ${globalIdx + 1}`}
      >
        <FruitIcon fruit={question.fruit} className={`h-15 w-15 sm:h-19 sm:w-19 ${dimmed ? 'grayscale' : ''}`} />
        {isCounted && (
          <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#e85d56] font-display text-sm font-bold text-white tabular-nums shadow">
            {tapOrder + 1}
          </span>
        )}
        {dimmed && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center text-4xl font-bold text-[#c93b34]/80"
          >
            ×
          </span>
        )}
      </button>
    );
  };

  return (
    <>
      {/* Picnic mat visual stage */}
      <div className="flex min-h-40 w-full flex-wrap items-center justify-center gap-3 rounded-3xl bg-[#fffdf5]/92 px-6 py-6 toy-shadow sm:min-h-48 sm:gap-4">
        {question.operation === 'count' && (
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
            {Array.from({ length: question.countA }, (_, i) => renderFruitButton(i))}
          </div>
        )}

        {question.operation === 'add' && (
          <div className="flex flex-wrap items-center justify-center gap-4">
            <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-2xl bg-[#f1f8ec] p-3">
              {Array.from({ length: question.countA }, (_, i) => renderFruitButton(i))}
            </div>
            <span className="font-display text-5xl font-bold text-[#4e9a45]">+</span>
            <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-2xl bg-[#fdf3e7] p-3">
              {Array.from({ length: question.countB }, (_, i) => renderFruitButton(question.countA + i))}
            </div>
          </div>
        )}

        {question.operation === 'subtract' && (
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {Array.from({ length: question.countA }, (_, i) =>
              renderFruitButton(i, i >= question.countA - question.countB)
            )}
          </div>
        )}
      </div>

      {/* Answer buttons */}
      <div className="grid w-full max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {question.options.map((opt, idx) => {
          const keyStr = String(opt);
          const isWrong = wrongChoiceKey === keyStr;
          const isDisabled = disabledChoices.includes(keyStr);
          const isCorrect = opt === question.answer;
          const shouldHint = hintActive && isCorrect && !isSolved;

          return (
            <button
              key={opt}
              type="button"
              disabled={isSolved || isDisabled}
              onClick={() => onAnswer(opt)}
              className={`toy-btn relative flex min-h-20 flex-col items-center justify-center rounded-3xl font-display text-4xl font-bold tabular-nums cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#f5a623] ${
                isSolved && isCorrect
                  ? 'bg-[#4e9a45] text-white toy-btn-green scale-105'
                  : isDisabled
                  ? 'bg-[#e7ebe4] text-[#98a392] opacity-60 cursor-not-allowed'
                  : isWrong
                  ? 'anim-shake bg-[#fde2e1] text-[#b93730]'
                  : shouldHint
                  ? 'anim-hint bg-[#ffd65a] text-[#2b3a22] toy-btn-honey ring-4 ring-white'
                  : 'bg-[#fffdf5] text-[#2b3a22] toy-btn-cream hover:bg-[#fff8e6]'
              }`}
            >
              <span>{opt}</span>
              <span className="absolute left-3 top-2 text-xs font-body font-bold opacity-40">
                {idx + 1}
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}

/* =========================================================
 * Mini-game 2: Tebak Huruf (Missing Letter Vocabulary)
 * ========================================================= */
function HurufStage({
  question,
  isSolved,
  wrongChoiceKey,
  disabledChoices,
  hintActive,
  onAnswer,
}: {
  question: LetterQuestion;
  isSolved: boolean;
  wrongChoiceKey: string | null;
  disabledChoices: string[];
  hintActive: boolean;
  onAnswer: (val: string) => void;
}) {
  return (
    <>
      <div className="flex w-full flex-col items-center justify-center gap-4 rounded-3xl bg-[#fffdf5]/94 px-6 py-6 toy-shadow sm:flex-row sm:gap-10">
        <div className="flex h-36 w-36 shrink-0 items-center justify-center rounded-3xl bg-[#edf6fb] anim-wiggle">
          <VocabIcon vocabKey={question.vocabKey} className="h-28 w-28" />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
          {question.word.split('').map((ch, idx) => {
            const isMissing = idx === question.missingIndex;
            const showFilled = !isMissing || isSolved;

            return (
              <div
                key={idx}
                className={`flex h-14 w-12 items-center justify-center rounded-2xl font-display text-3xl font-bold sm:h-18 sm:w-15 sm:text-4xl transition-transform ${
                  isMissing
                    ? isSolved
                      ? 'bg-[#4e9a45] text-white toy-btn-green scale-110'
                      : 'bg-[#fff2c2] text-[#b8760d] border-3 border-dashed border-[#f5a623]'
                    : 'bg-[#f1f6ee] text-[#2b3a22]'
                }`}
              >
                {showFilled ? ch : '?'}
              </div>
            );
          })}
        </div>
      </div>

      {/* Letter choice tiles */}
      <div className="grid w-full max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {question.options.map((letter, idx) => {
          const isWrong = wrongChoiceKey === letter;
          const isDisabled = disabledChoices.includes(letter);
          const isCorrect = letter === question.answer;
          const shouldHint = hintActive && isCorrect && !isSolved;

          return (
            <button
              key={letter}
              type="button"
              disabled={isSolved || isDisabled}
              onClick={() => onAnswer(letter)}
              className={`toy-btn relative flex min-h-20 flex-col items-center justify-center rounded-3xl font-display text-4xl font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3fa2d6] ${
                isSolved && isCorrect
                  ? 'bg-[#4e9a45] text-white toy-btn-green scale-105'
                  : isDisabled
                  ? 'bg-[#e7ebe4] text-[#98a392] opacity-60 cursor-not-allowed'
                  : isWrong
                  ? 'anim-shake bg-[#fde2e1] text-[#b93730]'
                  : shouldHint
                  ? 'anim-hint bg-[#ffd65a] text-[#2b3a22] toy-btn-honey ring-4 ring-white'
                  : 'bg-[#fffdf5] text-[#2375a8] toy-btn-cream hover:bg-[#edf7fc]'
              }`}
            >
              <span>{letter}</span>
              <span className="absolute left-3 top-2 text-xs font-body font-bold text-[#5c6e4e] opacity-45">
                {idx + 1}
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}

/* =========================================================
 * Mini-game 3: Warna & Bentuk (Expressive Smiling Shapes)
 * ========================================================= */
function WarnaStage({
  question,
  isSolved,
  wrongChoiceKey,
  disabledChoices,
  hintActive,
  onAnswer,
}: {
  question: ColorShapeQuestion;
  isSolved: boolean;
  wrongChoiceKey: string | null;
  disabledChoices: string[];
  hintActive: boolean;
  onAnswer: (val: string) => void;
}) {
  const colorMeta = COLOR_META[question.targetColor];
  const shapeMeta = SHAPE_META[question.targetShape];

  return (
    <>
      {/* Target callout */}
      <div className="flex items-center gap-3 rounded-2xl bg-[#fffdf5]/94 px-6 py-3 toy-shadow">
        <span className="text-sm font-bold text-[#5c6e4e]">Target:</span>
        <span
          className="h-5 w-5 rounded-full border-2"
          style={{ backgroundColor: colorMeta.fill, borderColor: colorMeta.stroke }}
          aria-hidden="true"
        />
        <span className="font-display text-2xl font-bold text-[#2b3a22]">
          {shapeMeta.name} {colorMeta.name}
        </span>
      </div>

      {/* Toy shapes tray */}
      <div
        className={`grid w-full max-w-3xl gap-4 ${
          question.options.length === 6 ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-2 sm:grid-cols-4'
        }`}
      >
        {question.options.map((opt, idx) => {
          const isWrong = wrongChoiceKey === opt.id;
          const isDisabled = disabledChoices.includes(opt.id);
          const isCorrect = opt.id === question.answerId;
          const shouldHint = hintActive && isCorrect && !isSolved;

          return (
            <button
              key={opt.id}
              type="button"
              disabled={isSolved || isDisabled}
              onClick={() => onAnswer(opt.id)}
              aria-label={opt.label}
              className={`toy-btn relative flex min-h-34 flex-col items-center justify-center gap-1 rounded-3xl p-4 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#f5a623] ${
                isSolved && isCorrect
                  ? 'bg-[#e6f7e3] ring-4 ring-[#4e9a45] scale-105'
                  : isDisabled
                  ? 'bg-[#e7ebe4]/80 opacity-45 cursor-not-allowed'
                  : isWrong
                  ? 'anim-shake bg-[#fde2e1]'
                  : shouldHint
                  ? 'anim-hint bg-[#fff2c2] ring-4 ring-[#f5a623]'
                  : 'bg-[#fffdf5]/95 toy-btn-cream hover:bg-[#fff9ea]'
              }`}
            >
              <ShapeToy
                shape={opt.shape}
                color={opt.color}
                className={`h-22 w-22 sm:h-24 sm:w-24 ${isSolved && isCorrect ? 'anim-hop' : ''}`}
              />
              {idx < 4 && (
                <span className="absolute left-3 top-2 text-xs font-bold text-[#5c6e4e] opacity-40">
                  {idx + 1}
                </span>
              )}
              {isSolved && isCorrect && (
                <span className="text-xs font-bold text-[#2d6e28]">{opt.label}</span>
              )}
            </button>
          );
        })}
      </div>
    </>
  );
}

/* =========================================================
 * Mini-game 4: Kereta Pola (Animated Toy Train Pattern)
 * ========================================================= */
function PolaStage({
  question,
  isSolved,
  wrongChoiceKey,
  disabledChoices,
  hintActive,
  onAnswer,
}: {
  question: PatternQuestion;
  isSolved: boolean;
  wrongChoiceKey: string | null;
  disabledChoices: string[];
  hintActive: boolean;
  onAnswer: (val: string) => void;
}) {
  return (
    <>
      {/* Train Track Stage */}
      <div className="relative w-full overflow-x-auto rounded-3xl bg-[#fffdf5]/90 px-4 pb-5 pt-7 toy-shadow">
        <div
          className={`mx-auto flex min-w-max items-end justify-center gap-2 px-2 ${
            isSolved ? 'anim-train-depart' : 'anim-train-bob'
          }`}
        >
          {/* Carriages */}
          {question.sequence.map((item, idx) => {
            const isMissing = item === null;
            const displayedFruit = isMissing ? (isSolved ? question.answer : null) : item;
            const carColor = idx % 2 === 0 ? '#ffd65a' : '#ff9f87';
            const carBorder = idx % 2 === 0 ? '#c4890d' : '#c45b42';

            return (
              <div key={idx} className="relative flex items-end">
                <div className="flex flex-col items-center">
                  {/* Passenger */}
                  <div className="-mb-3 flex h-16 w-16 items-center justify-center sm:h-18 sm:w-18">
                    {displayedFruit ? (
                      <FruitIcon
                        fruit={displayedFruit}
                        className={`h-15 w-15 sm:h-17 sm:w-17 ${isMissing && isSolved ? 'anim-pop-in' : ''}`}
                      />
                    ) : (
                      <div className="flex h-13 w-13 items-center justify-center rounded-2xl border-3 border-dashed border-[#3fa2d6] bg-[#e8f6fd] font-display text-3xl font-bold text-[#2375a8]">
                        ?
                      </div>
                    )}
                  </div>
                  {/* Wooden carriage box */}
                  <div
                    className="h-9 w-16 rounded-xl border-3 sm:w-20"
                    style={{ backgroundColor: carColor, borderColor: carBorder }}
                  />
                  {/* Wheels */}
                  <div className="-mt-2 flex w-14 justify-between px-1">
                    <span className="h-4.5 w-4.5 rounded-full border-3 border-[#4e341e] bg-[#e85d56]" />
                    <span className="h-4.5 w-4.5 rounded-full border-3 border-[#4e341e] bg-[#e85d56]" />
                  </div>
                </div>
                {/* Connector bar */}
                <span className="mb-4 h-1.5 w-2.5 rounded-full bg-[#6d4e34]" aria-hidden="true" />
              </div>
            );
          })}

          {/* Locomotive engine */}
          <ToyTrainEngine className="-ml-1 h-22 w-26 shrink-0 sm:h-24 sm:w-28" />
        </div>

        {/* Wooden track rails */}
        <div className="mt-1 h-2 w-full rounded-full bg-[#8b5a2b]/80" aria-hidden="true" />
      </div>

      {/* Passenger options */}
      <div className="grid w-full max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {question.options.map((fruit, idx) => {
          const isWrong = wrongChoiceKey === fruit;
          const isDisabled = disabledChoices.includes(fruit);
          const isCorrect = fruit === question.answer;
          const shouldHint = hintActive && isCorrect && !isSolved;

          return (
            <button
              key={fruit}
              type="button"
              disabled={isSolved || isDisabled}
              onClick={() => onAnswer(fruit)}
              aria-label={FRUIT_META[fruit].name}
              className={`toy-btn relative flex min-h-24 flex-col items-center justify-center gap-1 rounded-3xl p-3 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#4e9a45] ${
                isSolved && isCorrect
                  ? 'bg-[#e6f7e3] ring-4 ring-[#4e9a45] scale-105'
                  : isDisabled
                  ? 'bg-[#e7ebe4] opacity-45 cursor-not-allowed'
                  : isWrong
                  ? 'anim-shake bg-[#fde2e1]'
                  : shouldHint
                  ? 'anim-hint bg-[#fff2c2] ring-4 ring-[#f5a623]'
                  : 'bg-[#fffdf5] toy-btn-cream hover:bg-[#f6fbf2]'
              }`}
            >
              <FruitIcon fruit={fruit} className="h-14 w-14 sm:h-16 sm:w-16" />
              <span className="text-xs font-bold text-[#4a5d3e]">{FRUIT_META[fruit].name}</span>
              <span className="absolute left-3 top-2 text-xs font-bold text-[#5c6e4e] opacity-40">
                {idx + 1}
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}
