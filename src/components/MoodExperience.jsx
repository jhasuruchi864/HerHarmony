import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MOODS = [
  {
    id: 'happy',
    label: 'Happy',
    emoji: '🥰',
    pos: 'top-2 left-4 sm:top-6 sm:left-16',
    eyes: 'happy',
    mouth: 'smile',
    message: 'Your light is radiant today! Savor this joy and let it nourish your whole week.',
    delay: 0,
  },
  {
    id: 'tired',
    label: 'Tired',
    emoji: '😴',
    pos: 'top-28 -left-1 sm:top-36 sm:left-2',
    eyes: 'sleepy',
    mouth: 'small',
    message: 'Rest is productive too. Wrap yourself in something cozy and let your body recharge.',
    delay: 0.4,
  },
  {
    id: 'sad',
    label: 'Sad',
    emoji: '😢',
    pos: 'bottom-6 left-4 sm:bottom-8 sm:left-16',
    eyes: 'sad',
    mouth: 'frown',
    message: 'It’s okay to feel tender. Be gentle with yourself—every storm softens into spring.',
    delay: 0.8,
  },
  {
    id: 'irritated',
    label: 'Irritated',
    emoji: '😤',
    pos: 'top-2 right-4 sm:top-6 sm:right-16',
    eyes: 'intense',
    mouth: 'small',
    message: 'Take three slow, deep breaths. Your boundaries and feelings are completely valid.',
    delay: 0.2,
  },
  {
    id: 'emotional',
    label: 'Emotional',
    emoji: '🥹',
    pos: 'top-28 -right-1 sm:top-36 sm:right-2',
    eyes: 'happy',
    mouth: 'o',
    message: 'Feeling deeply is a superpower. Let your heart speak without judgment today.',
    delay: 0.6,
  },
  {
    id: 'pain',
    label: 'In Pain',
    emoji: '😣',
    pos: 'bottom-6 right-4 sm:bottom-8 sm:right-16',
    eyes: 'wince',
    mouth: 'frown',
    message: 'Sending you extra warmth. Grab a warm compress, sip herbal tea, and take it slow.',
    delay: 1.0,
  },
];

export default function MoodExperience() {
  const [selectedId, setSelectedId] = useState('happy');
  const activeMood = MOODS.find((m) => m.id === selectedId) || MOODS[0];

  return (
    <section
      id="mood"
      className="relative py-24 sm:py-28 px-6 bg-gradient-to-b from-[#FFF9F5] via-[#F8DCE8]/30 to-[#FFF9F5] overflow-hidden"
    >
      <div className="mx-auto max-w-4xl text-center">
        <span className="inline-block rounded-full bg-[#DCD5F3]/75 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#493748]">
          Emotional Check-In
        </span>
        <h2 className="mt-4 font-display text-3xl sm:text-5xl font-semibold text-[#493748]">
          How&apos;s Your Heart Today?
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[#493748]/75">
          Tap a floating bubble to check in with yourself.
        </p>

        {/* Interactive Mascot & Floating Bubbles Stage */}
        <div className="relative mt-10 mx-auto w-full max-w-2xl h-[360px] sm:h-[400px] flex items-center justify-center">
          {MOODS.map((mood) => {
            const isSelected = mood.id === selectedId;
            return (
              <motion.button
                key={mood.id}
                type="button"
                onClick={() => setSelectedId(mood.id)}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.6, repeat: Infinity, delay: mood.delay, ease: 'easeInOut' }}
                className={`absolute ${mood.pos} z-20 flex flex-col items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full glass-card transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'ring-4 ring-[#F48FB1]/70 scale-110 bg-white/90 shadow-[0_0_30px_rgba(244,143,177,0.55)]'
                    : 'hover:scale-105 opacity-90'
                }`}
              >
                <span className="text-2xl sm:text-3xl mb-0.5">{mood.emoji}</span>
                <span className="text-[11px] sm:text-xs font-semibold text-[#493748]">
                  {mood.label}
                </span>
              </motion.button>
            );
          })}

          {/* Continuously Floating 3D-Styled Mascot */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
            className="relative z-10 flex flex-col items-center"
          >
            <div className="relative w-36 h-40 sm:w-44 sm:h-48 rounded-[50%_50%_45%_45%] bg-gradient-to-b from-[#FFF9F5] via-[#F8DCE8] to-[#DCD5F3] shadow-[0_24px_50px_rgba(220,213,243,0.9),inset_0_-10px_20px_rgba(255,255,255,0.85)] flex flex-col items-center justify-center">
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
                {(activeMood.eyes === 'sad' || activeMood.eyes === 'wince' || activeMood.eyes === 'intense') && (
                  <>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#493748]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#493748]" />
                  </>
                )}
              </div>

              {/* Blushing Cheeks */}
              <div className="flex items-center gap-9 mt-1">
                <span className="w-3.5 h-2 rounded-full bg-[#F48FB1]/65 blur-[1px]" />
                <span className="w-3.5 h-2 rounded-full bg-[#F48FB1]/65 blur-[1px]" />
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

            <div className="mt-3 w-40 h-5 rounded-full bg-[#DCD5F3]/50 blur-sm" />
          </motion.div>
        </div>

        {/* Supportive Message Pill */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMood.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="mx-auto mt-4 max-w-lg glass-pill rounded-3xl px-6 py-4 text-sm sm:text-base text-[#493748] font-medium"
          >
            {activeMood.message}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
