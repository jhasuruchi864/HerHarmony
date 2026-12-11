import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sparkles, RotateCcw, Heart } from 'lucide-react';

const MOODS = [
  {
    id: 'happy',
    label: 'Happy',
    emoji: '😊',
    pos: 'top-2 left-3 sm:top-6 sm:left-12',
    eyes: 'happy',
    mouth: 'smile',
    message: 'Keep shining, beautiful!',
    delay: 0,
  },
  {
    id: 'tired',
    label: 'Tired',
    emoji: '😴',
    pos: 'top-28 -left-1 sm:top-36 sm:left-0',
    eyes: 'sleepy',
    mouth: 'small',
    message: 'Take a little rest. You deserve it.',
    delay: 0.4,
  },
  {
    id: 'sad',
    label: 'Sad',
    emoji: '😢',
    pos: 'bottom-6 left-3 sm:bottom-8 sm:left-12',
    eyes: 'sad',
    mouth: 'frown',
    message: "It's okay to have difficult days.",
    delay: 0.8,
  },
  {
    id: 'irritated',
    label: 'Irritated',
    emoji: '😠',
    pos: 'top-2 right-3 sm:top-6 sm:right-12',
    eyes: 'intense',
    mouth: 'small',
    message: 'Take a breath. Give yourself some space.',
    delay: 0.2,
  },
  {
    id: 'emotional',
    label: 'Emotional',
    emoji: '🥹',
    pos: 'top-28 -right-1 sm:top-36 sm:right-0',
    eyes: 'happy',
    mouth: 'o',
    message: 'Your feelings are valid.',
    delay: 0.6,
  },
  {
    id: 'pain',
    label: 'In Pain',
    emoji: '💗',
    pos: 'bottom-6 right-3 sm:bottom-8 sm:right-12',
    eyes: 'wince',
    mouth: 'frown',
    message: 'Be gentle with yourself today.',
    delay: 1.0,
  },
];

const SYMPTOMS = [
  { label: 'Cramps', emoji: '😣' },
  { label: 'Bloating', emoji: '🫧' },
  { label: 'Headache', emoji: '🤕' },
  { label: 'Fatigue', emoji: '😴' },
  { label: 'Breast Tenderness', emoji: '💗' },
];

const FLOW_LEVELS = [
  { label: 'Light', emoji: '💧' },
  { label: 'Medium', emoji: '🌊' },
  { label: 'Heavy', emoji: '🌺' },
];

export default function MoodExperience({
  selectedId: controlledMood,
  onSelectMood,
  selectedSymptoms: controlledSymptoms,
  onChangeSymptoms,
  flowLevel: controlledFlow,
  onChangeFlow,
}) {
  const shouldReduceMotion = useReducedMotion();
  const [localMood, setLocalMood] = useState('happy');
  const [localSymptoms, setLocalSymptoms] = useState([]);
  const [localFlow, setLocalFlow] = useState(null);
  const [previewNotice, setPreviewNotice] = useState('');

  const selectedId = controlledMood ?? localMood;
  const setSelectedId = onSelectMood ?? setLocalMood;
  const selectedSymptoms = controlledSymptoms ?? localSymptoms;
  const setSelectedSymptoms = onChangeSymptoms ?? setLocalSymptoms;
  const flowLevel = controlledFlow !== undefined ? controlledFlow : localFlow;
  const setFlowLevel = onChangeFlow ?? setLocalFlow;

  const activeMood = MOODS.find((m) => m.id === selectedId) || MOODS[0];

  const toggleSymptom = (symptom) => {
    setPreviewNotice('');
    setSelectedSymptoms((prev) =>
      prev.includes(symptom) ? prev.filter((s) => s !== symptom) : [...prev, symptom]
    );
  };

  const handleSavePreview = () => {
    setPreviewNotice(
      'Temporary preview only: no backend is connected yet, so this mood & symptom check-in is not saved.'
    );
  };

  const handleReset = () => {
    setSelectedId('happy');
    setSelectedSymptoms([]);
    setFlowLevel(null);
    setPreviewNotice('');
  };

  return (
    <section
      id="mood"
      className="relative py-24 sm:py-28 px-4 sm:px-6 bg-gradient-to-b from-[#F8DCE8]/75 via-[#DCD5F3]/55 to-[#FFE8DF]/75 overflow-hidden"
    >
      {/* Soft Sunlight Glow */}
      <div className="pointer-events-none absolute top-12 left-1/2 -translate-x-1/2 h-80 w-[560px] rounded-full bg-[#FFD9CE]/45 blur-[110px]" />

      {/* Decorative Floating Butterflies & Sparkles */}
      <motion.span
        aria-hidden="true"
        animate={shouldReduceMotion ? {} : { y: [0, -10, 0], x: [0, 6, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none hidden sm:block absolute top-24 left-[14%] text-2xl opacity-80"
      >
        🦋
      </motion.span>
      <motion.span
        aria-hidden="true"
        animate={shouldReduceMotion ? {} : { y: [0, -12, 0], x: [0, -6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
        className="pointer-events-none hidden sm:block absolute top-32 right-[14%] text-2xl opacity-80"
      >
        🦋
      </motion.span>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCD5F3]/80 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#493748]">
          <Sparkles className="h-3.5 w-3.5" />
          Mood Garden
        </span>
        <h2 className="mt-4 font-display text-3xl sm:text-5xl font-semibold text-[#493748]">
          How Are You Feeling Today?
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[#493748]/80 max-w-xl mx-auto">
          Every emotion matters. Take a little moment for yourself.
        </p>

        {/* Interactive Mascot & Floating Bubbles Stage */}
        <div className="relative mt-10 mx-auto w-full max-w-2xl h-[360px] sm:h-[400px] flex items-center justify-center">
          {MOODS.map((mood) => {
            const isSelected = mood.id === selectedId;
            return (
              <motion.button
                key={mood.id}
                type="button"
                onClick={() => {
                  setSelectedId(mood.id);
                  setPreviewNotice('');
                }}
                animate={shouldReduceMotion ? {} : { y: [0, -8, 0] }}
                transition={{
                  duration: 3.6,
                  repeat: Infinity,
                  delay: mood.delay,
                  ease: 'easeInOut',
                }}
                whileHover={shouldReduceMotion ? {} : { scale: 1.08 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
                className={`absolute ${mood.pos} z-20 flex flex-col items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-white/95 via-[#FFF4F8] to-[#F8DCE8]/85 border border-white transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'ring-4 ring-[#F48FB1] scale-110 shadow-[0_0_36px_rgba(244,143,177,0.75)]'
                    : 'shadow-[0_14px_28px_rgba(73,55,72,0.12),inset_0_2px_6px_rgba(255,255,255,0.9)] hover:scale-105'
                }`}
              >
                <span className="text-2xl sm:text-3xl mb-0.5">{mood.emoji}</span>
                <span className="text-[11px] sm:text-xs font-semibold text-[#493748]">
                  {mood.label}
                </span>
              </motion.button>
            );
          })}

          {/* Continuously Floating 3D-Styled Plush Mascot */}
          <motion.div
            animate={shouldReduceMotion ? {} : { y: [0, -12, 0] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
            className="relative z-10 flex flex-col items-center"
          >
            {/* Blooming Garden Flowers under Mascot */}
            <motion.span
              aria-hidden="true"
              animate={shouldReduceMotion ? {} : { scale: [1, 1.08, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-1 -left-10 text-2xl sm:text-3xl select-none"
            >
              🌸
            </motion.span>
            <motion.span
              aria-hidden="true"
              animate={shouldReduceMotion ? {} : { scale: [1, 1.08, 1] }}
              transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              className="absolute -bottom-1 -right-10 text-2xl sm:text-3xl select-none"
            >
              🪻
            </motion.span>

            <div className="relative w-36 h-40 sm:w-44 sm:h-48 rounded-[50%_50%_45%_45%] bg-gradient-to-b from-[#FFF9F5] via-[#F8DCE8] to-[#DCD5F3] shadow-[0_24px_50px_rgba(73,55,72,0.16),inset_0_-10px_20px_rgba(255,255,255,0.85)] flex flex-col items-center justify-center">
              {/* Pink Bow */}
              <div className="absolute -top-3 left-6 -rotate-12 flex items-center">
                <div className="w-5 h-5 rounded-full bg-[#F48FB1]" />
                <div className="w-3 h-3 rounded-full bg-[#F06292] -mx-1 z-10" />
                <div className="w-5 h-5 rounded-full bg-[#F48FB1]" />
              </div>

              {/* Dynamic Eyes */}
              <div className="flex items-center gap-6 mt-2">
                {activeMood.eyes === 'happy' && (
                  <>
                    <span className="w-3.5 h-2 border-t-[3px] border-[#493748] rounded-t-full" />
                    <span className="w-3.5 h-2 border-t-[3px] border-[#493748] rounded-t-full" />
                  </>
                )}
                {activeMood.eyes === 'sleepy' && (
                  <>
                    <span className="w-3.5 h-2 border-b-[3px] border-[#493748] rounded-b-full" />
                    <span className="w-3.5 h-2 border-b-[3px] border-[#493748] rounded-b-full" />
                  </>
                )}
                {(activeMood.eyes === 'sad' ||
                  activeMood.eyes === 'wince' ||
                  activeMood.eyes === 'intense') && (
                  <>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#493748]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#493748]" />
                  </>
                )}
              </div>

              {/* Blushing Cheeks */}
              <div className="flex items-center gap-9 mt-1">
                <span className="w-3.5 h-2 rounded-full bg-[#F48FB1]/70 blur-[1px]" />
                <span className="w-3.5 h-2 rounded-full bg-[#F48FB1]/70 blur-[1px]" />
              </div>

              {/* Dynamic Mouth */}
              <div className="mt-1">
                {activeMood.mouth === 'smile' && (
                  <div className="w-4 h-2.5 bg-[#493748] rounded-b-full" />
                )}
                {activeMood.mouth === 'small' && (
                  <div className="w-3 h-1 bg-[#493748] rounded-full mt-1" />
                )}
                {activeMood.mouth === 'o' && (
                  <div className="w-2.5 h-2.5 bg-[#493748] rounded-full" />
                )}
                {activeMood.mouth === 'frown' && (
                  <div className="w-4 h-2 border-t-[2.5px] border-[#493748] rounded-t-full mt-1" />
                )}
              </div>

              <div className="mt-2 text-2xl sm:text-3xl">💖</div>
            </div>

            <div className="mt-3 w-44 h-6 rounded-full bg-gradient-to-r from-[#F8DCE8] via-[#FFD9CE] to-[#DCD5F3] shadow-[0_10px_28px_rgba(244,143,177,0.55)] border border-white/80" />
          </motion.div>
        </div>

        {/* Selected Mood & Supportive Message */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMood.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="mx-auto mt-4 max-w-lg glass-pill rounded-3xl px-6 py-4"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6B4E69]">
              Selected Mood: {activeMood.label} {activeMood.emoji}
            </p>
            <p className="mt-1 text-sm sm:text-base text-[#493748] font-medium">
              {activeMood.message}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Period Symptom Tracking Preview (3D Clay-Glass Card) */}
        <div className="mt-12 mx-auto max-w-2xl rounded-[2.25rem] bg-gradient-to-br from-white/95 via-[#FFF9F5] to-[#F8DCE8]/65 p-6 sm:p-8 text-left border border-white/90 shadow-[0_28px_60px_-15px_rgba(73,55,72,0.18),inset_0_2px_6px_rgba(255,255,255,0.95)]">
          <h3 className="font-display text-2xl font-semibold text-[#493748] text-center">
            How Is Your Body Feeling?
          </h3>

          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#493748]/70 mb-3">
              Symptoms
            </p>
            <div className="flex flex-wrap gap-2.5">
              {SYMPTOMS.map((s) => {
                const active = selectedSymptoms.includes(s.label);
                return (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => toggleSymptom(s.label)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer active:translate-y-0.5 ${
                      active
                        ? 'bg-gradient-to-b from-[#5B455A] to-[#493748] text-[#FFF9F5] shadow-[0_8px_18px_rgba(73,55,72,0.28),inset_0_1px_2px_rgba(255,255,255,0.35)]'
                        : 'bg-gradient-to-b from-white to-[#FFF3F7] text-[#493748] hover:to-[#F8DCE8]/80 border border-white shadow-[0_4px_12px_rgba(73,55,72,0.08),inset_0_1px_2px_rgba(255,255,255,0.9)]'
                    }`}
                  >
                    <span>{s.emoji}</span>
                    <span>{s.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#493748]/70 mb-3">
              Flow
            </p>
            <div className="flex flex-wrap gap-2.5">
              {FLOW_LEVELS.map((f) => {
                const active = flowLevel === f.label;
                return (
                  <button
                    key={f.label}
                    type="button"
                    onClick={() => {
                      setFlowLevel(f.label);
                      setPreviewNotice('');
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer active:translate-y-0.5 ${
                      active
                        ? 'bg-gradient-to-r from-[#F48FB1] to-[#CE93D8] text-white shadow-[0_8px_20px_rgba(244,143,177,0.45),inset_0_1px_2px_rgba(255,255,255,0.5)]'
                        : 'bg-gradient-to-b from-white to-[#F4F0FC] text-[#493748] hover:to-[#DCD5F3]/75 border border-white shadow-[0_4px_12px_rgba(73,55,72,0.08),inset_0_1px_2px_rgba(255,255,255,0.9)]'
                    }`}
                  >
                    <span>{f.emoji}</span>
                    <span>{f.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3D Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleSavePreview}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#5B455A] to-[#493748] px-6 py-3 text-sm font-semibold text-[#FFF9F5] shadow-[0_12px_24px_rgba(73,55,72,0.28),inset_0_1.5px_3px_rgba(255,255,255,0.3)] transition-all hover:scale-[1.03] active:translate-y-0.5 cursor-pointer"
            >
              <Heart className="h-4 w-4 text-[#F8DCE8]" />
              Save My Mood
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-white to-[#F8DCE8]/70 px-6 py-3 text-sm font-semibold text-[#493748] border border-white shadow-[0_8px_18px_rgba(73,55,72,0.1),inset_0_1.5px_3px_rgba(255,255,255,0.95)] transition-all hover:scale-[1.03] active:translate-y-0.5 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Reset Selection
            </button>
          </div>

          {previewNotice && (
            <p className="mt-4 text-center text-xs sm:text-sm text-[#6B4E69] bg-[#F8DCE8]/55 rounded-2xl px-4 py-2.5">
              {previewNotice}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
