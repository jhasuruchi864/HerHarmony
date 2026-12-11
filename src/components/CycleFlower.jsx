import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PHASES = [
  {
    id: 'menstrual',
    name: 'Menstrual',
    season: 'Inner Winter',
    days: 'Sample Days 1–5',
    color: 'from-[#DCD5F3] to-[#F8DCE8]',
    ring: 'ring-[#DCD5F3]',
    position: 'top-0 left-1/2 -translate-x-1/2',
    summary:
      'Your body sheds and renews. Energy naturally turns inward—ideal for warmth, rest, and gentle reflection.',
  },
  {
    id: 'follicular',
    name: 'Follicular',
    season: 'Inner Spring',
    days: 'Sample Days 6–13',
    color: 'from-[#C8DDCB] to-[#E6F2E8]',
    ring: 'ring-[#C8DDCB]',
    position: 'top-1/2 right-0 -translate-y-1/2',
    summary:
      'Fresh energy and curiosity bloom as estrogen rises. A wonderful time for new ideas and light movement.',
  },
  {
    id: 'ovulation',
    name: 'Ovulation',
    season: 'Inner Summer',
    days: 'Sample Days 14–17',
    color: 'from-[#FFD9CE] to-[#F8DCE8]',
    ring: 'ring-[#FFD9CE]',
    position: 'bottom-0 left-1/2 -translate-x-1/2',
    summary:
      'Your radiant peak—confidence, warmth, and social connection feel effortless and bright.',
  },
  {
    id: 'luteal',
    name: 'Luteal',
    season: 'Inner Autumn',
    days: 'Sample Days 18–28',
    color: 'from-[#F8DCE8] to-[#FFD9CE]',
    ring: 'ring-[#F8DCE8]',
    position: 'top-1/2 left-0 -translate-y-1/2',
    summary:
      'A grounding wind-down phase. Honor your boundaries, nourish deeply, and listen to your intuition.',
  },
];

export default function CycleFlower() {
  const [activeId, setActiveId] = useState('follicular');
  const active = PHASES.find((p) => p.id === activeId) || PHASES[1];

  return (
    <section id="cycle" className="py-24 sm:py-32 px-6 bg-[#FFF9F5]">
      <div className="mx-auto max-w-5xl">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block rounded-full bg-[#C8DDCB]/70 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#493748]">
            Cycle Harmony
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-5xl font-semibold text-[#493748]">
            A Blooming Cycle Experience
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-[#493748]/65">
            Sample Cycle Guide — For illustration only, not a medical prediction.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Circular 3D Flower-Inspired Cycle */}
          <div className="relative mx-auto w-[310px] h-[310px] sm:w-[370px] sm:h-[370px] flex items-center justify-center">
            {/* Soft Orbit Ring */}
            <div className="absolute inset-8 rounded-full border border-dashed border-[#493748]/15" />

            {/* 4 Flower Petals */}
            {PHASES.map((phase) => {
              const isSelected = phase.id === activeId;
              return (
                <motion.button
                  key={phase.id}
                  type="button"
                  onClick={() => setActiveId(phase.id)}
                  whileHover={{ scale: 1.07 }}
                  whileTap={{ scale: 0.96 }}
                  className={`absolute ${phase.position} w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br ${phase.color} flex flex-col items-center justify-center p-3 text-center shadow-[0_14px_30px_rgba(73,55,72,0.12),inset_0_2px_6px_rgba(255,255,255,0.85)] border border-white/80 transition-all cursor-pointer ${
                    isSelected ? `ring-4 ${phase.ring} scale-105 z-20` : 'opacity-90 z-10'
                  }`}
                >
                  <span className="font-display text-base sm:text-lg font-semibold text-[#493748]">
                    {phase.name}
                  </span>
                  <span className="text-[11px] text-[#493748]/70 mt-0.5">
                    {phase.season}
                  </span>
                </motion.button>
              );
            })}

            {/* Center Flower Core */}
            <div className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-[#FFF9F5] to-[#FFD9CE] shadow-inner border border-white flex flex-col items-center justify-center text-center">
              <span className="text-xl">🌸</span>
              <span className="text-[11px] font-semibold text-[#493748] mt-0.5">
                Your Rhythm
              </span>
            </div>
          </div>

          {/* Smoothly Transitioning Phase Details */}
          <div className="flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.35 }}
                className="glass-card rounded-[2rem] p-8 sm:p-10"
              >
                <span className="inline-block rounded-full bg-[#F8DCE8]/80 px-3.5 py-1 text-xs font-semibold text-[#493748]">
                  {active.days}
                </span>
                <h3 className="mt-4 font-display text-3xl sm:text-4xl font-semibold text-[#493748]">
                  {active.name} Phase
                </h3>
                <p className="text-sm font-medium text-[#6B4E69] mt-1">
                  {active.season}
                </p>
                <p className="mt-4 text-base text-[#493748]/80 leading-relaxed">
                  {active.summary}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
