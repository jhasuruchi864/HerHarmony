import { useState, useMemo } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Calendar as CalendarIcon, Sparkles, Info, RotateCcw } from 'lucide-react';

const PHASES = [
  {
    id: 'menstrual',
    name: 'Menstrual Phase',
    shortName: 'Menstrual',
    colorName: 'Blush Pink',
    bg: 'from-[#F8DCE8] to-[#F3C6D8]',
    ring: 'ring-[#F48FB1]/70',
    pos: 'top-0 left-1/2 -translate-x-1/2',
    angle: 0,
    emoji: '🌙',
    duration: 'Approx. Days 1–5',
    description: 'The period phase, when the uterine lining sheds.',
    tip: 'Prioritize warmth, iron-rich foods, and gentle rest.',
  },
  {
    id: 'follicular',
    name: 'Follicular Phase',
    shortName: 'Follicular',
    colorName: 'Lavender',
    bg: 'from-[#DCD5F3] to-[#C8BFE9]',
    ring: 'ring-[#B39DDB]/70',
    pos: 'top-1/2 right-0 -translate-y-1/2',
    angle: -90,
    emoji: '🌸',
    duration: 'Approx. Days 6–13',
    description: 'The body prepares for the release of an egg.',
    tip: 'Great time for creative projects and light, energizing movement.',
  },
  {
    id: 'ovulation',
    name: 'Ovulation Phase',
    shortName: 'Ovulation',
    colorName: 'Soft Peach',
    bg: 'from-[#FFD9CE] to-[#FFC1B0]',
    ring: 'ring-[#FFAB91]/70',
    pos: 'bottom-0 left-1/2 -translate-x-1/2',
    angle: -180,
    emoji: '✨',
    duration: 'Approx. Days 14–16',
    description: 'An egg is released from the ovary.',
    tip: 'Stay hydrated and enjoy social connection or joyful movement.',
  },
  {
    id: 'luteal',
    name: 'Luteal Phase',
    shortName: 'Luteal',
    colorName: 'Sage Green',
    bg: 'from-[#C8DDCB] to-[#B0CEB5]',
    ring: 'ring-[#81C784]/70',
    pos: 'top-1/2 left-0 -translate-y-1/2',
    angle: -270,
    emoji: '🍃',
    duration: 'Approx. Days 17–28',
    description: 'The body prepares for the next cycle.',
    tip: 'Support calm with magnesium-rich snacks and cozy evening routines.',
  },
];

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

function addDays(date, days) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function isSameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export default function CycleFlower() {
  const shouldReduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState('menstrual');

  // Personalization inputs (empty = sample preview mode)
  const [lastPeriodStr, setLastPeriodStr] = useState('');
  const [cycleLength, setCycleLength] = useState(28);
  const [periodDuration, setPeriodDuration] = useState(5);

  const isPersonalized = Boolean(lastPeriodStr);
  const activePhase = PHASES.find((p) => p.id === activeId) || PHASES[0];

  // Compute cycle metrics & calendar highlights
  const {
    currentCycleDay,
    nextPeriodStr,
    calendarDays,
    monthLabel,
  } = useMemo(() => {
    const today = new Date();
    const baseStart = isPersonalized
      ? new Date(`${lastPeriodStr}T00:00:00`)
      : new Date(today.getFullYear(), today.getMonth(), 1);

    const diffMs = today.setHours(0, 0, 0, 0) - baseStart.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const dayInCycle =
      isPersonalized && diffDays >= 0 ? (diffDays % cycleLength) + 1 : 8; // Sample day 8

    const nextPeriodDate = addDays(baseStart, cycleLength);
    const nextStr = nextPeriodDate.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
    });

    const ovulationDay = Math.max(10, cycleLength - 14);
    const ovulationDate = addDays(baseStart, ovulationDay - 1);
    const fertileStart = addDays(ovulationDate, -4);
    const fertileEnd = addDays(ovulationDate, 1);

    const viewYear = baseStart.getFullYear();
    const viewMonth = baseStart.getMonth();
    const firstOfMonth = new Date(viewYear, viewMonth, 1);
    const startWeekday = firstOfMonth.getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

    const cells = [];
    for (let i = 0; i < startWeekday; i++) {
      cells.push(null);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const cellDate = new Date(viewYear, viewMonth, d);
      let type = 'normal';

      // Period days
      for (let p = 0; p < periodDuration; p++) {
        if (isSameDay(cellDate, addDays(baseStart, p))) {
          type = 'period';
        }
        if (isSameDay(cellDate, addDays(nextPeriodDate, p))) {
          type = 'predicted';
        }
      }
      if (type === 'normal' && isSameDay(cellDate, ovulationDate)) {
        type = 'ovulation';
      } else if (
        type === 'normal' &&
        cellDate >= fertileStart &&
        cellDate <= fertileEnd
      ) {
        type = 'fertile';
      }

      cells.push({ day: d, type });
    }

    return {
      currentCycleDay: dayInCycle,
      nextPeriodStr: nextStr,
      calendarDays: cells,
      monthLabel: firstOfMonth.toLocaleDateString(undefined, {
        month: 'long',
        year: 'numeric',
      }),
    };
  }, [lastPeriodStr, cycleLength, periodDuration, isPersonalized]);

  return (
    <section
      id="cycle"
      className="relative py-24 sm:py-32 px-4 sm:px-6 bg-[#FFF9F5] overflow-hidden"
    >
      {/* Subtle Floating Sparkles */}
      <motion.span
        aria-hidden="true"
        animate={shouldReduceMotion ? {} : { y: [0, -8, 0], opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none hidden sm:block absolute top-24 right-[12%] text-xl"
      >
        ✨
      </motion.span>

      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C8DDCB]/70 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#493748]">
            <Sparkles className="h-3.5 w-3.5" />
            Cycle Visualization
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-5xl font-semibold text-[#493748]">
            Understand Your Natural Rhythm.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#493748]/75">
            Explore each phase of the menstrual cycle around the blooming wheel.
          </p>
        </div>

        {/* Main 2-Column Interactive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: 3D Flower-Inspired Circular Wheel */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="relative w-[300px] h-[300px] sm:w-[370px] sm:h-[370px] flex items-center justify-center">
              {/* Soft Ambient Ring */}
              <div className="absolute inset-7 rounded-full border border-dashed border-[#493748]/15" />

              {/* Rotating Wheel Container */}
              <motion.div
                animate={shouldReduceMotion ? {} : { rotate: activePhase.angle }}
                transition={{ type: 'spring', stiffness: 70, damping: 16 }}
                className="relative w-full h-full"
              >
                {PHASES.map((phase) => {
                  const isSelected = phase.id === activeId;
                  return (
                    <motion.button
                      key={phase.id}
                      type="button"
                      onClick={() => setActiveId(phase.id)}
                      whileHover={shouldReduceMotion ? {} : { scale: 1.07 }}
                      whileTap={shouldReduceMotion ? {} : { scale: 0.96 }}
                      style={{
                        transform: shouldReduceMotion
                          ? undefined
                          : `rotate(${-activePhase.angle}deg)`,
                      }}
                      className={`absolute ${phase.pos} w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br ${phase.bg} flex flex-col items-center justify-center p-2.5 text-center shadow-[0_16px_34px_rgba(73,55,72,0.14),inset_0_3px_8px_rgba(255,255,255,0.85)] border border-white/85 transition-shadow cursor-pointer ${
                        isSelected
                          ? `ring-4 ${phase.ring} shadow-[0_0_32px_rgba(244,143,177,0.45)] z-20`
                          : 'opacity-90 z-10'
                      }`}
                    >
                      <span className="text-xl sm:text-2xl mb-0.5">{phase.emoji}</span>
                      <span className="font-display text-sm sm:text-base font-semibold text-[#493748] leading-tight">
                        {phase.shortName}
                      </span>
                      <span className="text-[10px] text-[#493748]/70">
                        {phase.colorName}
                      </span>
                    </motion.button>
                  );
                })}
              </motion.div>

              {/* Center Flower Core */}
              <div className="absolute z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-[#FFF9F5] to-[#FFD9CE] shadow-[0_10px_25px_rgba(73,55,72,0.12),inset_0_2px_6px_rgba(255,255,255,0.9)] border border-white flex flex-col items-center justify-center text-center pointer-events-none">
                <span className="text-2xl">{activePhase.emoji}</span>
                <span className="text-[11px] font-semibold text-[#493748] mt-0.5">
                  {activePhase.shortName}
                </span>
              </div>
            </div>

            {/* Active Phase Details */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activePhase.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="mt-6 w-full max-w-md glass-card rounded-3xl p-6 text-center"
              >
                <span className="inline-block rounded-full bg-[#F8DCE8]/75 px-3 py-1 text-xs font-semibold text-[#493748]">
                  {activePhase.duration}
                </span>
                <h3 className="mt-3 font-display text-2xl font-semibold text-[#493748]">
                  {activePhase.name}
                </h3>
                <p className="mt-2 text-sm text-[#493748]/80 leading-relaxed">
                  {activePhase.description}
                </p>
                <p className="mt-3 text-xs font-medium text-[#6B4E69] bg-white/70 rounded-2xl px-4 py-2">
                  Wellness Tip: {activePhase.tip}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Cycle Information Panel + Compact Calendar + Personalization */}
          <div className="lg:col-span-6 space-y-6">
            {/* Cycle Information Panel */}
            <div className="glass-card rounded-3xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-xl font-semibold text-[#493748]">
                  Cycle Overview
                </h3>
                <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-[#DCD5F3]/70 text-[#493748]">
                  {isPersonalized ? 'Personalized Estimate' : 'Sample Preview'}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-left">
                <div className="rounded-2xl bg-white/75 p-3">
                  <p className="text-[11px] text-[#493748]/65">Cycle Length</p>
                  <p className="font-semibold text-sm text-[#493748] mt-0.5">
                    {cycleLength} days {!isPersonalized && '(Sample)'}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/75 p-3">
                  <p className="text-[11px] text-[#493748]/65">Period Duration</p>
                  <p className="font-semibold text-sm text-[#493748] mt-0.5">
                    {periodDuration} days {!isPersonalized && '(Sample)'}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/75 p-3">
                  <p className="text-[11px] text-[#493748]/65">Current Cycle Day</p>
                  <p className="font-semibold text-sm text-[#493748] mt-0.5">
                    Day {currentCycleDay} {!isPersonalized && '(Sample)'}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/75 p-3">
                  <p className="text-[11px] text-[#493748]/65">Next Period Est.</p>
                  <p className="font-semibold text-sm text-[#493748] mt-0.5">
                    {nextPeriodStr} {!isPersonalized && '(Sample)'}
                  </p>
                </div>
                <div className="col-span-2 rounded-2xl bg-white/75 p-3">
                  <p className="text-[11px] text-[#493748]/65">Selected Phase</p>
                  <p className="font-semibold text-sm text-[#493748] mt-0.5">
                    {activePhase.name}
                  </p>
                </div>
              </div>
            </div>

            {/* Compact Interactive Monthly Calendar */}
            <div className="glass-card rounded-3xl p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <CalendarIcon className="h-4 w-4 text-[#493748]" />
                  <h4 className="font-display text-lg font-semibold text-[#493748]">
                    {monthLabel}
                  </h4>
                </div>
                <span className="text-[11px] text-[#493748]/65">
                  {isPersonalized ? 'Your Estimate' : 'Sample Calendar'}
                </span>
              </div>

              <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-[#493748]/60 mb-1.5">
                {WEEKDAYS.map((w) => (
                  <div key={w}>{w}</div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1 text-center text-xs">
                {calendarDays.map((cell, idx) => {
                  if (!cell) return <div key={`empty-${idx}`} />;
                  const styleMap = {
                    period: 'bg-[#F8DCE8] text-[#493748] font-semibold ring-1 ring-[#F48FB1]/50',
                    predicted: 'bg-[#F8DCE8]/55 text-[#493748] border border-dashed border-[#F48FB1]',
                    ovulation: 'bg-[#FFD9CE] text-[#493748] font-semibold ring-1 ring-[#FFAB91]/60',
                    fertile: 'bg-[#C8DDCB]/65 text-[#493748]',
                    normal: 'bg-white/50 text-[#493748]/80',
                  };
                  return (
                    <div
                      key={cell.day}
                      className={`h-8 flex items-center justify-center rounded-xl ${styleMap[cell.type]}`}
                    >
                      {cell.day}
                    </div>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="mt-4 flex flex-wrap gap-3 text-[11px] text-[#493748]/80">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F8DCE8] border border-[#F48FB1]" />
                  Period
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F8DCE8]/55 border border-dashed border-[#F48FB1]" />
                  Predicted Period
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFD9CE]" />
                  Ovulation Est.
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C8DDCB]" />
                  Fertile Window Est.
                </span>
              </div>
            </div>

            {/* Personalization Inputs */}
            <div className="glass-card rounded-3xl p-6">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-display text-lg font-semibold text-[#493748]">
                  Personalize Your Estimate
                </h4>
                {isPersonalized && (
                  <button
                    type="button"
                    onClick={() => {
                      setLastPeriodStr('');
                      setCycleLength(28);
                      setPeriodDuration(5);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#6B4E69] hover:underline cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset to Sample
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <label className="block text-xs text-[#493748]/80">
                  Last Period Start
                  <input
                    type="date"
                    value={lastPeriodStr}
                    onChange={(e) => setLastPeriodStr(e.target.value)}
                    className="mt-1 w-full rounded-xl bg-white/85 border border-[#493748]/15 px-3 py-2 text-xs text-[#493748]"
                  />
                </label>
                <label className="block text-xs text-[#493748]/80">
                  Cycle Length (days)
                  <input
                    type="number"
                    min={21}
                    max={40}
                    value={cycleLength}
                    onChange={(e) =>
                      setCycleLength(Math.min(40, Math.max(21, Number(e.target.value) || 28)))
                    }
                    className="mt-1 w-full rounded-xl bg-white/85 border border-[#493748]/15 px-3 py-2 text-xs text-[#493748]"
                  />
                </label>
                <label className="block text-xs text-[#493748]/80">
                  Period Duration (days)
                  <input
                    type="number"
                    min={2}
                    max={10}
                    value={periodDuration}
                    onChange={(e) =>
                      setPeriodDuration(Math.min(10, Math.max(2, Number(e.target.value) || 5)))
                    }
                    className="mt-1 w-full rounded-xl bg-white/85 border border-[#493748]/15 px-3 py-2 text-xs text-[#493748]"
                  />
                </label>
              </div>

              <p className="mt-3 flex items-start gap-1.5 text-[11px] text-[#493748]/65 leading-relaxed">
                <Info className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                <span>
                  Menstrual cycles can vary naturally, and these estimates are not guaranteed.
                  This tool is for general wellness awareness only and is not medical diagnosis
                  or fertility advice.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
