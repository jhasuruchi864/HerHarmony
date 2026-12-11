import { useState, useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Sparkles,
  RotateCcw,
  Volume2,
  VolumeX,
  Play,
  Pause,
  ChevronRight,
} from 'lucide-react';

// --- 1. Memory Matching Game ---
const CARD_EMOJIS = ['🌸', '🌙', '🦋', '💖'];
function createShuffledDeck() {
  return [...CARD_EMOJIS, ...CARD_EMOJIS]
    .sort(() => Math.random() - 0.5)
    .map((emoji, idx) => ({ id: idx, emoji, matched: false }));
}

// --- 2. Spin the Wheel ---
const WHEEL_ITEMS = [
  'Sip Warm Tea 🫖',
  '2-Min Stretch 🪷',
  '3 Deep Breaths 🌬️',
  'Kind Affirmation 💖',
  'Look at the Sky ☁️',
  'Smile Break 😊',
];

// --- 3. Word Guessing Game ---
const WORDS = ['HARMONY', 'BLOOM', 'CALM', 'PEACE', 'REST'];

// --- 4. Cute Quiz Game ---
const TRIVIA = [
  {
    q: 'Which phase is often called "Inner Winter" in cycle awareness?',
    options: ['Menstrual', 'Ovulation', 'Follicular'],
    answer: 0,
  },
  {
    q: 'What is a gentle way to support comfort during period cramps?',
    options: ['Warmth & rest', 'Skipping meals', 'Heavy sprinting'],
    answer: 0,
  },
  {
    q: 'How many glasses of water should everyone drink?',
    options: ['Exactly 12', 'Needs vary per person', 'Zero'],
    answer: 1,
  },
];

// --- 5. Fun Facts ---
const FUN_FACTS = [
  'Menstrual cycles naturally vary—anywhere from 21 to 35 days is common for adults.',
  'Gentle movement like walking or stretching can help release endorphins that support mood.',
  'Staying hydrated and eating iron-rich foods with vitamin C supports energy during your period.',
  'Slow, deep breathing activates the parasympathetic nervous system to help your body unwind.',
];

export default function HappyBreakZone() {
  const shouldReduceMotion = useReducedMotion();
  const [activeGame, setActiveGame] = useState('memory');

  // Memory state
  const [deck, setDeck] = useState(createShuffledDeck);
  const [flipped, setFlipped] = useState([]);
  const [moves, setMoves] = useState(0);

  // Wheel state
  const [wheelAngle, setWheelAngle] = useState(0);
  const [wheelResult, setWheelResult] = useState('');

  // Word Guess state
  const [wordIdx, setWordIdx] = useState(0);
  const [guessed, setGuessed] = useState([]);
  const [wordScore, setWordScore] = useState(0);

  // Cute Quiz state
  const [qIdx, setQIdx] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  // Mood Quiz state
  const [moodQuizAns, setMoodQuizAns] = useState({ q1: '', q2: '', q3: '' });

  // Fun Facts state
  const [factIdx, setFactIdx] = useState(0);

  // Relaxation Zone state
  const [breathPhase, setBreathPhase] = useState('Inhale');
  const [timerSec, setTimerSec] = useState(120);
  const [timerRunning, setTimerRunning] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const audioCtxRef = useRef(null);
  const oscRef = useRef(null);

  // Breathing cycle
  useEffect(() => {
    if (shouldReduceMotion) return;
    const phases = ['Inhale', 'Hold', 'Exhale'];
    let i = 0;
    const id = setInterval(() => {
      i = (i + 1) % phases.length;
      setBreathPhase(phases[i]);
    }, 4000);
    return () => clearInterval(id);
  }, [shouldReduceMotion]);

  // Relaxation timer
  useEffect(() => {
    if (!timerRunning || timerSec <= 0) {
      if (timerSec <= 0) setTimerRunning(false);
      return;
    }
    const id = setInterval(() => setTimerSec((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [timerRunning, timerSec]);

  // Cleanup Web Audio on unmount
  useEffect(() => {
    return () => {
      if (oscRef.current) {
        try {
          oscRef.current.stop();
        } catch {}
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const toggleSound = () => {
    if (soundOn) {
      if (oscRef.current) {
        try {
          oscRef.current.stop();
        } catch {}
        oscRef.current = null;
      }
      setSoundOn(false);
    } else {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') ctx.resume();

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(220, ctx.currentTime);
      gain.gain.setValueAtTime(0.03, ctx.currentTime);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      oscRef.current = osc;
      setSoundOn(true);
    }
  };

  // Memory handlers
  const handleFlip = (idx) => {
    if (flipped.length === 2 || flipped.includes(idx) || deck[idx].matched) return;
    const next = [...flipped, idx];
    setFlipped(next);
    if (next.length === 2) {
      setMoves((m) => m + 1);
      const [a, b] = next;
      if (deck[a].emoji === deck[b].emoji) {
        setDeck((prev) =>
          prev.map((c, i) => (i === a || i === b ? { ...c, matched: true } : c))
        );
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 650);
      }
    }
  };

  const resetMemory = () => {
    setDeck(createShuffledDeck());
    setFlipped([]);
    setMoves(0);
  };

  // Wheel handler
  const spinWheel = () => {
    const extra = 720 + Math.floor(Math.random() * 360);
    setWheelAngle((a) => a + extra);
    const pick = WHEEL_ITEMS[Math.floor(Math.random() * WHEEL_ITEMS.length)];
    setWheelResult(pick);
  };

  // Word Guess
  const currentWord = WORDS[wordIdx];
  const wordSolved = currentWord.split('').every((ch) => guessed.includes(ch));
  const handleGuessLetter = (letter) => {
    if (guessed.includes(letter) || wordSolved) return;
    const next = [...guessed, letter];
    setGuessed(next);
    if (currentWord.split('').every((ch) => next.includes(ch))) {
      setWordScore((s) => s + 1);
    }
  };
  const nextWord = () => {
    setWordIdx((i) => (i + 1) % WORDS.length);
    setGuessed([]);
  };

  // Trivia handler
  const answerTrivia = (optIdx) => {
    if (optIdx === TRIVIA[qIdx].answer) setQuizScore((s) => s + 1);
    if (qIdx + 1 < TRIVIA.length) {
      setQIdx((i) => i + 1);
    } else {
      setQuizDone(true);
    }
  };

  const resetTrivia = () => {
    setQIdx(0);
    setQuizScore(0);
    setQuizDone(false);
  };

  const moodQuizComplete = moodQuizAns.q1 && moodQuizAns.q2 && moodQuizAns.q3;

  return (
    <section
      id="break-zone"
      className="relative py-24 sm:py-32 px-4 sm:px-6 bg-gradient-to-b from-[#FFF9F5] via-[#DCD5F3]/35 to-[#F8DCE8]/35 overflow-hidden"
    >
      {/* Floating Stars & Butterflies */}
      <motion.span
        aria-hidden="true"
        animate={shouldReduceMotion ? {} : { y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none hidden sm:block absolute top-20 left-[10%] text-2xl"
      >
        ⭐
      </motion.span>
      <motion.span
        aria-hidden="true"
        animate={shouldReduceMotion ? {} : { y: [0, -12, 0] }}
        transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="pointer-events-none hidden sm:block absolute top-28 right-[12%] text-2xl"
      >
        🦋
      </motion.span>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD9CE]/80 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#493748]">
            <Sparkles className="h-3.5 w-3.5" />
            Happy Break Zone
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-5xl font-semibold text-[#493748]">
            A Little Break Just for You.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#493748]/80">
            Relax, smile and enjoy some little happy moments.
          </p>
        </div>

        {/* Mini Games Switcher & Stage */}
        <div className="glass-card rounded-[2.25rem] p-6 sm:p-8 mb-10">
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-6">
            {[
              { id: 'memory', label: 'Memory Match' },
              { id: 'wheel', label: 'Spin the Wheel' },
              { id: 'word', label: 'Word Guess' },
              { id: 'quiz', label: 'Cute Quiz' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveGame(tab.id)}
                className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  activeGame === tab.id
                    ? 'bg-[#493748] text-[#FFF9F5] shadow-md'
                    : 'bg-white/80 text-[#493748] hover:bg-[#F8DCE8]/70'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* 1. Memory Matching Game */}
          {activeGame === 'memory' && (
            <div className="max-w-md mx-auto text-center">
              <div className="flex items-center justify-between text-xs font-semibold text-[#493748]/75 mb-4">
                <span>Moves: {moves}</span>
                <button
                  type="button"
                  onClick={resetMemory}
                  className="inline-flex items-center gap-1 text-[#6B4E69] hover:underline cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Restart
                </button>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {deck.map((card, idx) => {
                  const isOpen = flipped.includes(idx) || card.matched;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => handleFlip(idx)}
                      className={`h-16 sm:h-20 rounded-2xl text-2xl flex items-center justify-center transition-all cursor-pointer border border-white ${
                        isOpen
                          ? 'bg-gradient-to-br from-[#F8DCE8] to-[#DCD5F3] shadow-inner'
                          : 'bg-white/85 shadow-md hover:scale-105'
                      }`}
                    >
                      {isOpen ? card.emoji : '✨'}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 2. Spin the Wheel */}
          {activeGame === 'wheel' && (
            <div className="text-center max-w-md mx-auto">
              <motion.div
                animate={{ rotate: wheelAngle }}
                transition={{ duration: 1.6, ease: 'easeOut' }}
                className="mx-auto w-40 h-40 rounded-full bg-gradient-to-tr from-[#F8DCE8] via-[#DCD5F3] to-[#FFD9CE] border-4 border-white shadow-xl flex items-center justify-center text-4xl"
              >
                🎡
              </motion.div>
              <button
                type="button"
                onClick={spinWheel}
                className="mt-5 rounded-full bg-[#493748] px-6 py-2.5 text-sm font-semibold text-[#FFF9F5] shadow-md hover:scale-[1.03] transition-transform cursor-pointer"
              >
                Spin the Wheel
              </button>
              {wheelResult && (
                <p className="mt-4 text-sm font-semibold text-[#6B4E69] bg-white/80 rounded-2xl py-2 px-4 inline-block">
                  Your Happy Break: {wheelResult}
                </p>
              )}
            </div>
          )}

          {/* 3. Word Guessing Game */}
          {activeGame === 'word' && (
            <div className="text-center max-w-lg mx-auto">
              <p className="text-xs font-semibold text-[#493748]/70 mb-2">
                Words Solved: {wordScore}
              </p>
              <div className="flex justify-center gap-2 my-4">
                {currentWord.split('').map((ch, i) => (
                  <span
                    key={i}
                    className="w-9 h-11 rounded-xl bg-white/90 border border-[#493748]/15 flex items-center justify-center font-display text-xl font-semibold text-[#493748]"
                  >
                    {guessed.includes(ch) ? ch : '_'}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap justify-center gap-1.5 mt-4">
                {'ABCDEFGHILMNOPRSTUY'.split('').map((letter) => (
                  <button
                    key={letter}
                    type="button"
                    onClick={() => handleGuessLetter(letter)}
                    disabled={guessed.includes(letter)}
                    className={`w-8 h-8 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      guessed.includes(letter)
                        ? 'bg-[#DCD5F3]/50 text-[#493748]/40'
                        : 'bg-white/90 text-[#493748] hover:bg-[#F8DCE8]'
                    }`}
                  >
                    {letter}
                  </button>
                ))}
              </div>
              {wordSolved && (
                <div className="mt-4">
                  <p className="text-sm font-semibold text-[#6B4E69] mb-2">
                    Yay! You guessed {currentWord}! 🌸
                  </p>
                  <button
                    type="button"
                    onClick={nextWord}
                    className="rounded-full bg-[#493748] px-5 py-2 text-xs font-semibold text-[#FFF9F5] cursor-pointer"
                  >
                    Next Word
                  </button>
                </div>
              )}
            </div>
          )}

          {/* 4. Cute Quiz Game */}
          {activeGame === 'quiz' && (
            <div className="max-w-lg mx-auto text-center">
              {!quizDone ? (
                <>
                  <p className="text-xs font-semibold text-[#6B4E69]">
                    Question {qIdx + 1} of {TRIVIA.length}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#493748]">
                    {TRIVIA[qIdx].q}
                  </h3>
                  <div className="mt-4 space-y-2">
                    {TRIVIA[qIdx].options.map((opt, i) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => answerTrivia(i)}
                        className="w-full rounded-2xl bg-white/85 px-4 py-2.5 text-sm font-medium text-[#493748] hover:bg-[#F8DCE8]/70 transition-colors cursor-pointer"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <div>
                  <p className="font-display text-2xl font-semibold text-[#493748]">
                    You scored {quizScore} / {TRIVIA.length}! 💖
                  </p>
                  <button
                    type="button"
                    onClick={resetTrivia}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#493748] px-5 py-2 text-xs font-semibold text-[#FFF9F5] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Play Again
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mood Quizzes + Fun Facts + Relaxation Zone */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {/* Mood Quiz */}
          <div className="glass-card rounded-[2rem] p-6">
            <h3 className="font-display text-xl font-semibold text-[#493748] mb-3">
              Quick Mood Quiz
            </h3>
            <div className="space-y-3 text-xs">
              <div>
                <p className="font-semibold text-[#493748]/80 mb-1">
                  1. Self-care mood today?
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {['Cozy', 'Playful', 'Quiet'].map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setMoodQuizAns((p) => ({ ...p, q1: v }))}
                      className={`rounded-full px-3 py-1 cursor-pointer ${
                        moodQuizAns.q1 === v ? 'bg-[#493748] text-white' : 'bg-white/80'
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-semibold text-[#493748]/80 mb-1">
                  2. Relaxation that suits you?
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {['Warm Tea', 'Soft Music', 'Nap'].map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setMoodQuizAns((p) => ({ ...p, q2: v }))}
                      className={`rounded-full px-3 py-1 cursor-pointer ${
                        moodQuizAns.q2 === v ? 'bg-[#493748] text-white' : 'bg-white/80'
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-semibold text-[#493748]/80 mb-1">
                  3. Choose your happy moment:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {['Sunshine', 'Journaling', 'Stretching'].map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setMoodQuizAns((p) => ({ ...p, q3: v }))}
                      className={`rounded-full px-3 py-1 cursor-pointer ${
                        moodQuizAns.q3 === v ? 'bg-[#493748] text-white' : 'bg-white/80'
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            {moodQuizComplete && (
              <p className="mt-4 rounded-2xl bg-[#F8DCE8]/70 p-3 text-xs font-medium text-[#493748]">
                Your vibe: <strong>{moodQuizAns.q1}</strong> with{' '}
                <strong>{moodQuizAns.q2}</strong> &amp; <strong>{moodQuizAns.q3}</strong> ✨
              </p>
            )}
          </div>

          {/* Fun Facts */}
          <div className="glass-card rounded-[2rem] p-6 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#493748] mb-3">
                Wellness Fun Facts
              </h3>
              <p className="text-sm text-[#493748]/85 leading-relaxed">
                {FUN_FACTS[factIdx]}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setFactIdx((i) => (i + 1) % FUN_FACTS.length)}
              className="mt-5 inline-flex items-center gap-1 self-start rounded-full bg-white/85 px-4 py-2 text-xs font-semibold text-[#493748] hover:bg-[#DCD5F3]/60 cursor-pointer"
            >
              Next Fact <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Relaxation Zone */}
          <div className="glass-card rounded-[2rem] p-6 text-center">
            <h3 className="font-display text-xl font-semibold text-[#493748] mb-3">
              Relaxation Zone
            </h3>
            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : { scale: breathPhase === 'Inhale' ? 1.15 : breathPhase === 'Hold' ? 1.15 : 0.92 }
              }
              transition={{ duration: 3.5, ease: 'easeInOut' }}
              className="mx-auto w-24 h-24 rounded-full bg-gradient-to-br from-[#DCD5F3] to-[#F8DCE8] flex items-center justify-center text-xs font-semibold text-[#493748] shadow-inner border border-white"
            >
              {breathPhase}
            </motion.div>

            <p className="mt-4 text-sm font-semibold text-[#493748]">
              Timer: {Math.floor(timerSec / 60)}:
              {String(timerSec % 60).padStart(2, '0')}
            </p>
            <div className="mt-3 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                className="inline-flex items-center gap-1 rounded-full bg-[#493748] px-3.5 py-1.5 text-xs font-semibold text-white cursor-pointer"
              >
                {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {timerRunning ? 'Pause' : 'Start'}
              </button>
              <button
                type="button"
                onClick={toggleSound}
                className="inline-flex items-center gap-1 rounded-full bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-[#493748] border border-[#493748]/15 cursor-pointer"
              >
                {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                {soundOn ? 'Mute' : 'Play Sound'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
