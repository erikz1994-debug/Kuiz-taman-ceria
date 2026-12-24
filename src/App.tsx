/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { GamePlayView } from './components/GamePlayView';
import { PauseModal, RoundSummaryModal, StickerAlbumModal } from './components/Modals';
import { ParentalGateModal } from './components/ParentalGateModal';
import { ParentsAreaModal } from './components/ParentsAreaModal';
import { PrivacyPolicyView } from './components/PrivacyPolicyView';
import { OfflineIndicator } from './components/PWAControls';
import { TitleScreen } from './components/TitleScreen';
import {
  DEFAULT_PROGRESS,
  generateRoundQuestions,
  loadProgress,
  pickNextSticker,
  PRAISE_MESSAGES,
  RETRY_MESSAGES,
  ROUND_SIZE,
  saveProgress,
} from './data/gameData';
import {
  DifficultyLevel,
  GameModeId,
  GameQuestion,
  GameState,
  MascotMood,
  ProgressData,
  StickerId,
} from './types/game';
import {
  playButton,
  playCelebration,
  playCorrect,
  playHint,
  playPop,
  playTrainWhistle,
  playWrong,
  setAudioMuted,
  speakIndonesian,
  stopSpeaking,
} from './utils/audio';

function getCorrectKey(q: GameQuestion): string {
  switch (q.kind) {
    case 'hitung':
      return String(q.answer);
    case 'huruf':
      return q.answer;
    case 'warna':
      return q.answerId;
    case 'pola':
      return q.answer;
  }
}

export default function App() {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [selectedMode, setSelectedMode] = useState<GameModeId>('hitung');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('mudah');
  const [muted, setMuted] = useState(false);
  const [showStickers, setShowStickers] = useState(false);
  const [showParentalGate, setShowParentalGate] = useState(false);
  const [showParentsArea, setShowParentsArea] = useState(false);
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(() =>
    typeof window !== 'undefined' && window.location.hash === '#privasi'
  );

  const [progress, setProgress] = useState<ProgressData>(() => loadProgress());

  // Active round state
  const [questions, setQuestions] = useState<GameQuestion[]>([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [roundStars, setRoundStars] = useState(0);
  const [roundResults, setRoundResults] = useState<boolean[]>([]);
  const [streak, setStreak] = useState(0);
  const [firstTryWrong, setFirstTryWrong] = useState(false);

  // Question interaction state
  const [mascotMood, setMascotMood] = useState<MascotMood>('idle');
  const [feedbackText, setFeedbackText] = useState('');
  const [isSolved, setIsSolved] = useState(false);
  const [wrongChoiceKey, setWrongChoiceKey] = useState<string | null>(null);
  const [disabledChoices, setDisabledChoices] = useState<string[]>([]);
  const [hintActive, setHintActive] = useState(false);
  const [tappedCountIndices, setTappedCountIndices] = useState<number[]>([]);
  const [confettiKey, setConfettiKey] = useState(0);
  const [celebrationKey, setCelebrationKey] = useState(0);
  const [newStickerId, setNewStickerId] = useState<StickerId | null>(null);

  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  }, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#privasi') {
        setShowPrivacyPolicy(true);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      clearTimers();
      stopSpeaking();
    };
  }, [clearTimers]);

  const currentQuestion = questions[questionIndex] ?? null;

  const resetQuestionVisuals = useCallback(() => {
    setMascotMood('idle');
    setFeedbackText('');
    setIsSolved(false);
    setWrongChoiceKey(null);
    setDisabledChoices([]);
    setHintActive(false);
    setTappedCountIndices([]);
    setFirstTryWrong(false);
  }, []);

  const startMode = useCallback(
    (mode: GameModeId) => {
      clearTimers();
      playButton();
      const generated = generateRoundQuestions(mode, difficulty);
      setSelectedMode(mode);
      setQuestions(generated);
      setQuestionIndex(0);
      setRoundStars(0);
      setRoundResults([]);
      setStreak(0);
      setNewStickerId(null);
      resetQuestionVisuals();
      setGameState('PLAYING');
      setShowStickers(false);

      if (generated[0]) {
        schedule(() => {
          speakIndonesian(generated[0].spokenPrompt);
        }, 260);
      }
    },
    [clearTimers, difficulty, resetQuestionVisuals, schedule]
  );

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      setAudioMuted(next);
      return next;
    });
  }, []);

  const goHome = useCallback(() => {
    clearTimers();
    stopSpeaking();
    playButton();
    setShowStickers(false);
    setGameState('TITLE_MENU');
  }, [clearTimers]);

  const handleResetProgress = useCallback(() => {
    saveProgress(DEFAULT_PROGRESS);
    setProgress(DEFAULT_PROGRESS);
  }, []);

  const handleTapCountFruit = useCallback(
    (fruitIdx: number, countNumber: number) => {
      if (isSolved) return;
      playPop(countNumber - 1);
      setTappedCountIndices((prev) => {
        if (prev.includes(fruitIdx)) return prev;
        return [...prev, fruitIdx];
      });
      setMascotMood('thinking');
      schedule(() => {
        setMascotMood((m) => (m === 'thinking' ? 'idle' : m));
      }, 420);
      speakIndonesian(String(countNumber));
    },
    [isSolved, schedule]
  );

  const handleHint = useCallback(() => {
    if (!currentQuestion || isSolved) return;
    playHint();
    setHintActive(true);
    setMascotMood('wave');
    const hintMsg =
      currentQuestion.kind === 'hitung'
        ? 'Coba ketuk buahnya satu per satu, atau pilih yang melompat!'
        : 'Lihat tombol yang melompat ceria ya!';
    setFeedbackText(hintMsg);
    speakIndonesian(hintMsg);
  }, [currentQuestion, isSolved]);

  const handleRepeatSpeech = useCallback(() => {
    if (!currentQuestion) return;
    playButton();
    speakIndonesian(currentQuestion.spokenPrompt);
  }, [currentQuestion]);

  const handleAnswer = useCallback(
    (choiceValue: string | number) => {
      if (!currentQuestion || isSolved) return;
      const choiceKey = String(choiceValue);
      if (disabledChoices.includes(choiceKey)) return;

      const correctKey = getCorrectKey(currentQuestion);

      if (choiceKey === correctKey) {
        const earnedStar = !firstTryWrong;
        const praise = PRAISE_MESSAGES[Math.floor(Math.random() * PRAISE_MESSAGES.length)];

        setIsSolved(true);
        setHintActive(false);
        setWrongChoiceKey(null);
        setMascotMood('happy');
        setFeedbackText(praise);
        setRoundStars((s) => s + (earnedStar ? 1 : 0));
        setRoundResults((r) => [...r, earnedStar]);
        setStreak((st) => st + 1);
        setConfettiKey((k) => k + 1);

        if (currentQuestion.kind === 'pola') {
          playTrainWhistle();
        } else {
          playCorrect();
        }
        speakIndonesian(praise);
      } else {
        const retryMsg = RETRY_MESSAGES[Math.floor(Math.random() * RETRY_MESSAGES.length)];
        setFirstTryWrong(true);
        setStreak(0);
        setWrongChoiceKey(choiceKey);
        setDisabledChoices((prev) => [...prev, choiceKey]);
        setMascotMood('encourage');
        setFeedbackText(retryMsg);
        playWrong();
        speakIndonesian(retryMsg);

        schedule(() => {
          setWrongChoiceKey(null);
        }, 520);
      }
    },
    [currentQuestion, disabledChoices, firstTryWrong, isSolved, schedule]
  );

  const finishRound = useCallback(
    (finalStars: number, finalStreak: number) => {
      clearTimers();
      playCelebration();
      setCelebrationKey((k) => k + 1);

      setProgress((prev) => {
        const nextStreak = Math.max(prev.bestStreak, finalStreak);
        const unlockedCandidate = pickNextSticker(prev.unlockedStickers);
        const nextUnlocked = unlockedCandidate
          ? [...prev.unlockedStickers, unlockedCandidate]
          : prev.unlockedStickers;
        setNewStickerId(unlockedCandidate);

        const updated: ProgressData = {
          totalStars: prev.totalStars + Math.max(1, finalStars),
          bestStreak: nextStreak,
          roundsPlayed: prev.roundsPlayed + 1,
          unlockedStickers: nextUnlocked,
          modeStars: {
            ...prev.modeStars,
            [selectedMode]: (prev.modeStars[selectedMode] ?? 0) + Math.max(1, finalStars),
          },
        };
        saveProgress(updated);
        return updated;
      });

      setGameState('ROUND_SUMMARY');
      speakIndonesian('Yeay! Kamu selesai bermain! Ini hadiah bintang untukmu.');
    },
    [clearTimers, selectedMode]
  );

  const handleNextQuestion = useCallback(() => {
    if (!isSolved) return;
    playButton();
    const nextIdx = questionIndex + 1;
    if (nextIdx >= ROUND_SIZE || nextIdx >= questions.length) {
      finishRound(roundStars, streak);
      return;
    }
    setQuestionIndex(nextIdx);
    resetQuestionVisuals();
    const nextQ = questions[nextIdx];
    if (nextQ) {
      schedule(() => {
        speakIndonesian(nextQ.spokenPrompt);
      }, 240);
    }
  }, [finishRound, isSolved, questionIndex, questions, resetQuestionVisuals, roundStars, schedule, streak]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();

      if (key === 'm') {
        toggleMute();
        return;
      }

      if (showPrivacyPolicy) {
        if (key === 'escape') {
          setShowPrivacyPolicy(false);
          if (window.location.hash === '#privasi') {
            window.history.replaceState(null, '', window.location.pathname);
          }
        }
        return;
      }

      if (showParentsArea) {
        if (key === 'escape') {
          setShowParentsArea(false);
        }
        return;
      }

      if (showParentalGate) {
        return;
      }

      if (showStickers) {
        if (key === 'escape') {
          setShowStickers(false);
        }
        return;
      }

      if (gameState === 'TITLE_MENU') {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          startMode(selectedMode);
        }
        return;
      }

      if (gameState === 'PAUSED') {
        if (key === 'escape' || e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          playButton();
          setGameState('PLAYING');
        }
        return;
      }

      if (gameState === 'ROUND_SUMMARY') {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          startMode(selectedMode);
        }
        return;
      }

      if (gameState === 'PLAYING' && currentQuestion) {
        if (key === 'escape') {
          stopSpeaking();
          playButton();
          setGameState('PAUSED');
          return;
        }
        if (key === 'h') {
          handleHint();
          return;
        }
        if ((e.key === 'Enter' || e.key === ' ') && isSolved) {
          e.preventDefault();
          handleNextQuestion();
          return;
        }
        if (!isSolved && ['1', '2', '3', '4'].includes(key)) {
          const idx = Number(key) - 1;
          if (currentQuestion.kind === 'hitung' && currentQuestion.options[idx] !== undefined) {
            handleAnswer(currentQuestion.options[idx]);
          } else if (currentQuestion.kind === 'huruf' && currentQuestion.options[idx]) {
            handleAnswer(currentQuestion.options[idx]);
          } else if (currentQuestion.kind === 'warna' && currentQuestion.options[idx]) {
            handleAnswer(currentQuestion.options[idx].id);
          } else if (currentQuestion.kind === 'pola' && currentQuestion.options[idx]) {
            handleAnswer(currentQuestion.options[idx]);
          }
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    currentQuestion,
    gameState,
    handleAnswer,
    handleHint,
    handleNextQuestion,
    isSolved,
    selectedMode,
    showParentalGate,
    showParentsArea,
    showPrivacyPolicy,
    showStickers,
    startMode,
    toggleMute,
  ]);

  const correctCount = roundResults.filter(Boolean).length;

  return (
    <div className="min-h-dvh w-full">
      {gameState === 'TITLE_MENU' && (
        <TitleScreen
          selectedMode={selectedMode}
          difficulty={difficulty}
          progress={progress}
          muted={muted}
          onSelectMode={setSelectedMode}
          onStartMode={startMode}
          onChangeDifficulty={(level) => {
            playButton();
            setDifficulty(level);
          }}
          onOpenStickers={() => {
            playButton();
            setShowStickers(true);
          }}
          onOpenParents={() => {
            playButton();
            setShowParentalGate(true);
          }}
          onToggleMute={toggleMute}
        />
      )}

      {gameState !== 'TITLE_MENU' && currentQuestion && (
        <GamePlayView
          mode={selectedMode}
          question={currentQuestion}
          questionIndex={questionIndex}
          roundStars={roundStars}
          roundResults={roundResults}
          muted={muted}
          mascotMood={mascotMood}
          feedbackText={feedbackText}
          isSolved={isSolved}
          wrongChoiceKey={wrongChoiceKey}
          disabledChoices={disabledChoices}
          hintActive={hintActive}
          tappedCountIndices={tappedCountIndices}
          confettiKey={confettiKey}
          onTapCountFruit={handleTapCountFruit}
          onAnswer={handleAnswer}
          onNextQuestion={handleNextQuestion}
          onHint={handleHint}
          onRepeatSpeech={handleRepeatSpeech}
          onPause={() => {
            stopSpeaking();
            playButton();
            setGameState('PAUSED');
          }}
          onHome={goHome}
          onToggleMute={toggleMute}
        />
      )}

      {gameState === 'PAUSED' && (
        <PauseModal
          onResume={() => {
            playButton();
            setGameState('PLAYING');
          }}
          onRestart={() => startMode(selectedMode)}
          onHome={goHome}
        />
      )}

      {gameState === 'ROUND_SUMMARY' && (
        <RoundSummaryModal
          roundStars={roundStars}
          correctCount={correctCount}
          newStickerId={newStickerId}
          celebrationKey={celebrationKey}
          onPlayAgain={() => startMode(selectedMode)}
          onOpenStickers={() => {
            playButton();
            setShowStickers(true);
          }}
          onHome={goHome}
        />
      )}

      {showStickers && (
        <StickerAlbumModal
          unlockedStickers={progress.unlockedStickers}
          onClose={() => {
            playButton();
            setShowStickers(false);
          }}
        />
      )}

      {showParentalGate && (
        <ParentalGateModal
          purposeLabel="Area Orang Tua"
          onSuccess={() => {
            setShowParentalGate(false);
            setShowParentsArea(true);
          }}
          onClose={() => setShowParentalGate(false)}
        />
      )}

      {showParentsArea && (
        <ParentsAreaModal
          progress={progress}
          onOpenPrivacy={() => {
            setShowPrivacyPolicy(true);
            window.history.replaceState(null, '', '#privasi');
          }}
          onResetProgress={handleResetProgress}
          onClose={() => setShowParentsArea(false)}
        />
      )}

      {showPrivacyPolicy && (
        <PrivacyPolicyView
          onBack={() => {
            setShowPrivacyPolicy(false);
            if (window.location.hash === '#privasi') {
              window.history.replaceState(null, '', window.location.pathname);
            }
          }}
        />
      )}

      <OfflineIndicator />
    </div>
  );
}
