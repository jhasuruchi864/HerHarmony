import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Sparkles,
  Droplets,
  Plus,
  RotateCcw,
  Check,
  ArrowRight,
  ChevronRight,
} from 'lucide-react';
import WellnessGuideModal from './WellnessGuideModal';

const CATEGORIES = [
  {
    id: 'cramps',
    title: 'Period Cramps Care',
    short: 'Warmth, gentle rest, and soothing comfort for tender days.',
    emoji: '🫖',
    bg: 'from-[#F8DCE8] via-[#FFF9F5] to-[#FFD9CE]/80',
    span: 'md:col-span-7',
    sections: [
      {
        icon: '🔥',
        heading: 'A Little Warmth',
        body: 'Cozy up with a warm water bag or heating pad on your lower abdomen for gentle comfort.',
        highlight: 'Warmth helps muscles relax',
      },
      {
        icon: '🛏️',
        heading: 'Find Your Comfort',
        body: 'Curl up on your side with your knees tucked—zero guilt, pure coziness!',
        highlight: 'Rest is productive',
      },
      {
        icon: '🌬️',
        heading: 'Breathe and Relax',
        body: 'Take 3 slow belly breaths in and out to help your body melt the tension.',
        highlight: 'Slow, steady breathing',
      },
      {
        icon: '🩺',
        heading: 'When to Get Extra Care',
        body: 'If cramps ever feel super intense or unusual, chatting with a healthcare professional is always smart.',
        highlight: 'Your comfort matters',
      },
    ],
  },
  {
    id: 'food',
    title: 'Healthy Food',
    short: 'Nourishing fruits, iron-rich meals, nuts, and seeds.',
    emoji: '🍓',
    bg: 'from-[#C8DDCB]/80 via-[#FFF9F5] to-[#F8DCE8]/50',
    span: 'md:col-span-5',
    sections: [
      {
        icon: '🍓',
        heading: 'Colorful & Fresh',
        body: 'Grab colorful berries, bananas, or leafy greens for a happy energy boost!',
        highlight: 'Natural fiber & vitamins',
      },
      {
        icon: '🥗',
        heading: 'Iron-Rich Goodness',
        body: 'Pair iron-rich goodies like lentils or spinach with a splash of vitamin C.',
        highlight: 'Supports steady energy',
      },
      {
        icon: '🌰',
        heading: 'Crunchy & Cozy',
        body: 'Munch on pumpkin seeds, walnuts, or almonds for a yummy, nourishing snack.',
        highlight: 'Warm, gentle meals',
      },
    ],
  },
  {
    id: 'hydration',
    title: 'Hydration',
    short: 'Set your own daily water goal and track each glass.',
    emoji: '💧',
    bg: 'from-[#DCD5F3]/80 via-[#FFF9F5] to-[#C8DDCB]/60',
    span: 'md:col-span-5',
    sections: [
      {
        icon: '💧',
        heading: 'Sip Steadily',
        body: 'Keep your favorite cute bottle nearby and take little sips all day.',
        highlight: 'At your own pace',
      },
      {
        icon: '🍵',
        heading: 'Warm Herbal Teas',
        body: 'Warm chamomile or peppermint tea totally counts toward your daily hydration!',
        highlight: 'Soothing & hydrating',
      },
    ],
  },
  {
    id: 'movement',
    title: 'Gentle Movement',
    short: 'Light stretching, slow walks, and restorative yoga.',
    emoji: '🪷',
    bg: 'from-[#FFD9CE]/75 via-[#FFF9F5] to-[#DCD5F3]/70',
    span: 'md:col-span-7',
    sections: [
      {
        icon: '🧘‍♀️',
        heading: 'Soft Stretching',
        body: 'Try 5–10 minutes of soft stretching or child’s pose on your mat.',
        highlight: 'Gentle & restorative',
      },
      {
        icon: '🚶‍♀️',
        heading: 'Fresh Air Walk',
        body: 'Take a slow, breezy walk outside if you feel up for fresh air—and resting is 100% okay too.',
        highlight: 'Listen to your energy',
      },
    ],
  },
  {
    id: 'sleep',
    title: 'Sleep and Relaxation',
    short: 'Calming breathwork, soft sounds, and cozy wind-downs.',
    emoji: '🌙',
    bg: 'from-[#DCD5F3]/85 via-[#F8DCE8]/60 to-[#FFF9F5]',
    span: 'md:col-span-6',
    sections: [
      {
        icon: '🌬️',
        heading: 'Breathe and Relax',
        body: 'Try 4-7-8 breathing: breathe in 4s, hold 7s, sigh it out for 8s.',
        highlight: 'Calms the nervous system',
      },
      {
        icon: '📵',
        heading: 'Cozy Wind-Down',
        body: 'Dim your screens 30 mins before bed, play soft rain sounds, and snuggle into your favorite blanket.',
        highlight: 'Peaceful rest',
      },
    ],
  },
  {
    id: 'emotional',
    title: 'Emotional Wellness',
    short: 'Positive affirmations, journaling, and self-kindness.',
    emoji: '💖',
    bg: 'from-[#F8DCE8]/85 via-[#FFD9CE]/50 to-[#FFF9F5]',
    span: 'md:col-span-6',
    sections: [
      {
        icon: '💖',
        heading: 'Kind Affirmations',
        body: 'Tell yourself: "I’m doing my best, and my feelings are totally valid."',
        highlight: 'Be gentle with yourself',
      },
      {
        icon: '📓',
        heading: 'Little Joy Notes',
        body: 'Doodle or jot down 3 little things that made you smile today.',
        highlight: 'Every phase matters',
      },
    ],
  },
];

const CHECKLIST_ITEMS = [
  'Drank enough water.',
  'Ate a balanced meal.',
  'Took a little rest.',
  'Did gentle movement.',
  'Practised relaxation.',
  'Took time for myself.',
];

const REMINDERS = [
  'You do not have to do everything today. Resting is part of caring for yourself.',
  'Every body and every cycle is unique—listen to what feels supportive for you.',
  'Small acts of kindness toward yourself add up, one glass of water or deep breath at a time.',
  'These wellness ideas are for general comfort and self-care, not medical advice.',
];

export default function SelfCareWorld({
  selectedMood = 'happy',
  selectedSymptoms = [],
  flowLevel = null,
}) {
  const shouldReduceMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState(null);

  const recommendedIds = new Set();
  if (selectedSymptoms.includes('Cramps') || flowLevel === 'Heavy') {
    recommendedIds.add('cramps');
    recommendedIds.add('hydration');
  }
  if (selectedSymptoms.includes('Bloating')) {
    recommendedIds.add('food');
    recommendedIds.add('hydration');
  }
  if (
    selectedSymptoms.includes('Headache') ||
    selectedSymptoms.includes('Fatigue') ||
    selectedMood === 'tired'
  ) {
    recommendedIds.add('sleep');
    recommendedIds.add('movement');
  }
  if (['sad', 'irritated', 'emotional', 'pain'].includes(selectedMood)) {
    recommendedIds.add('emotional');
  }

  // Hydration Tracker state
  const [waterGoal, setWaterGoal] = useState(8);
  const [waterCount, setWaterCount] = useState(3);

  // Daily Checklist state
  const [checkedItems, setCheckedItems] = useState(['Drank enough water.']);

  // Rotating Reminders state
  const [reminderIdx, setReminderIdx] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = setInterval(() => {
      setReminderIdx((prev) => (prev + 1) % REMINDERS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [shouldReduceMotion]);

  const hydrationPct = Math.min(100, Math.round((waterCount / waterGoal) * 100));
  const checklistPct = Math.round((checkedItems.length / CHECKLIST_ITEMS.length) * 100);

  const toggleChecklist = (item) => {
    setCheckedItems((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  return (
    <>
      <section
        id="wellness"
        className="relative py-24 sm:py-32 px-4 sm:px-6 bg-gradient-to-b from-[#FFF9F5] via-[#F8DCE8]/35 to-[#DCD5F3]/35 overflow-hidden"
      >
        {/* Soft Sunlight & Clouds */}
        <div className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 h-80 w-[600px] rounded-full bg-[#FFD9CE]/40 blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-6xl">
          {/* Header + Floating 3D-Styled Mascot */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-14">
            <div className="max-w-2xl text-center md:text-left">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD9CE]/80 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#493748]">
                <Sparkles className="h-3.5 w-3.5" />
                Period Self-Care World
              </span>
              <h2 className="mt-4 font-display text-3xl sm:text-5xl font-semibold text-[#493748]">
                Take a Little Extra Care of Yourself.
              </h2>
              <p className="mt-3 text-base text-[#493748]/80 leading-relaxed">
                Your body deserves comfort, kindness and care in every phase.
              </p>
            </div>

            {/* Cute Floating 3D-Styled Wellness Mascot */}
            <motion.div
              animate={shouldReduceMotion ? {} : { y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="relative shrink-0 flex flex-col items-center"
            >
              <div className="w-28 h-32 rounded-[50%_50%_45%_45%] bg-gradient-to-b from-[#FFF9F5] via-[#F8DCE8] to-[#DCD5F3] shadow-[0_20px_40px_rgba(73,55,72,0.14),inset_0_-6px_14px_rgba(255,255,255,0.85)] flex flex-col items-center justify-center relative">
                <div className="absolute -top-2 left-4 -rotate-12 flex items-center">
                  <div className="w-4 h-4 rounded-full bg-[#F48FB1]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#F06292] -mx-1 z-10" />
                  <div className="w-4 h-4 rounded-full bg-[#F48FB1]" />
                </div>
                <div className="flex gap-4 mt-1">
                  <span className="w-2.5 h-1.5 border-t-2 border-[#493748] rounded-t-full" />
                  <span className="w-2.5 h-1.5 border-t-2 border-[#493748] rounded-t-full" />
                </div>
                <div className="mt-1.5 text-xl">🫖</div>
              </div>
              <div className="mt-2 w-24 h-3 rounded-full bg-[#493748]/10 blur-sm" />
            </motion.div>
          </div>

          {/* 6 Asymmetrical Interactive Self-Care Cards */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {CATEGORIES.map((cat, idx) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                whileHover={shouldReduceMotion ? {} : { y: -4 }}
                className={`${cat.span} rounded-[2rem] bg-gradient-to-br ${cat.bg} p-7 border border-white/90 shadow-[0_20px_45px_-15px_rgba(73,55,72,0.14),inset_0_2px_6px_rgba(255,255,255,0.9)] flex flex-col justify-between`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    {recommendedIds.has(cat.id) && (
                      <span className="inline-block mb-2 rounded-full bg-[#F48FB1]/25 px-3 py-0.5 text-[11px] font-semibold text-[#493748]">
                        Recommended for you 💕
                      </span>
                    )}
                    <h3 className="font-display text-2xl font-semibold text-[#493748]">
                      {cat.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#493748]/80 leading-relaxed max-w-md">
                      {cat.short}
                    </p>
                  </div>
                  <div className="w-16 h-16 shrink-0 rounded-2xl bg-white/80 shadow-inner border border-white flex items-center justify-center text-3xl">
                    {cat.emoji}
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#493748] px-5 py-2.5 text-xs font-semibold text-[#FFF9F5] shadow-md transition-transform hover:scale-[1.03] cursor-pointer"
                  >
                    <span>Explore</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Interactive Hydration Tracker + Daily Self-Care Checklist */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Hydration Tracker */}
            <div className="rounded-[2.25rem] bg-gradient-to-br from-white/95 via-[#FFF9F5] to-[#DCD5F3]/50 p-7 border border-white/90 shadow-[0_24px_50px_-15px_rgba(73,55,72,0.15),inset_0_2px_6px_rgba(255,255,255,0.95)]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Droplets className="h-5 w-5 text-[#6B4E69]" />
                  <h3 className="font-display text-2xl font-semibold text-[#493748]">
                    Hydration Tracker
                  </h3>
                </div>
                <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-[#DCD5F3]/70 text-[#493748]">
                  Temporary Preview
                </span>
              </div>

              <div className="mt-5 flex items-center gap-6">
                {/* Interactive Water Glass */}
                <div className="relative w-20 h-28 rounded-b-3xl rounded-t-lg border-2 border-[#493748]/20 bg-white/70 overflow-hidden shrink-0 shadow-inner">
                  <motion.div
                    animate={{ height: `${hydrationPct}%` }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                    className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#B39DDB]/70 to-[#F8DCE8]/80"
                  />
                  <span className="relative z-10 flex h-full items-center justify-center text-xs font-bold text-[#493748]">
                    {hydrationPct}%
                  </span>
                </div>

                <div className="flex-1">
                  <p className="text-sm font-semibold text-[#493748]">
                    Today&apos;s Intake: {waterCount} / {waterGoal} glasses
                  </p>
                  <label className="mt-2 block text-xs text-[#493748]/75">
                    Your Daily Goal (glasses):
                    <input
                      type="number"
                      min={1}
                      max={16}
                      value={waterGoal}
                      onChange={(e) =>
                        setWaterGoal(Math.min(16, Math.max(1, Number(e.target.value) || 8)))
                      }
                      className="ml-2 w-16 rounded-xl bg-white border border-[#493748]/15 px-2.5 py-1 text-xs text-[#493748]"
                    />
                  </label>

                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => setWaterCount((c) => Math.min(20, c + 1))}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#493748] px-4 py-2 text-xs font-semibold text-[#FFF9F5] shadow-md hover:scale-[1.03] transition-transform cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add Water
                    </button>
                    <button
                      type="button"
                      onClick={() => setWaterCount(0)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#493748] border border-[#493748]/15 hover:bg-[#F8DCE8]/50 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Reset
                    </button>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-[11px] text-[#493748]/65">
                Note: No backend is connected—water intake is stored temporarily in your browser session.
              </p>
            </div>

            {/* Daily Self-Care Checklist */}
            <div className="rounded-[2.25rem] bg-gradient-to-br from-white/95 via-[#FFF9F5] to-[#F8DCE8]/55 p-7 border border-white/90 shadow-[0_24px_50px_-15px_rgba(73,55,72,0.15),inset_0_2px_6px_rgba(255,255,255,0.95)]">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-2xl font-semibold text-[#493748]">
                  Daily Self-Care Checklist
                </h3>
                <span className="rounded-full bg-[#C8DDCB]/80 px-3.5 py-1 text-xs font-bold text-[#493748]">
                  {checklistPct}% Complete
                </span>
              </div>

              <div className="w-full h-2 rounded-full bg-[#493748]/10 overflow-hidden mb-5">
                <motion.div
                  animate={{ width: `${checklistPct}%` }}
                  transition={{ duration: 0.4 }}
                  className="h-full bg-gradient-to-r from-[#F48FB1] to-[#81C784]"
                />
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {CHECKLIST_ITEMS.map((item) => {
                  const checked = checkedItems.includes(item);
                  return (
                    <li key={item}>
                      <button
                        type="button"
                        onClick={() => toggleChecklist(item)}
                        className={`w-full flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-left text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                          checked
                            ? 'bg-[#C8DDCB]/55 text-[#493748]'
                            : 'bg-white/80 text-[#493748]/80 hover:bg-[#F8DCE8]/45'
                        }`}
                      >
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                            checked
                              ? 'bg-[#493748] border-[#493748] text-white'
                              : 'border-[#493748]/30 bg-white'
                          }`}
                        >
                          {checked && <Check className="h-3 w-3" />}
                        </span>
                        <span className={checked ? 'line-through opacity-80' : ''}>{item}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Rotating "Little Reminders for You" */}
          <div className="mt-10 mx-auto max-w-3xl glass-pill rounded-3xl px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#6B4E69]">
                Little Reminders for You
              </p>
              <AnimatePresence mode="wait">
                <motion.p
                  key={reminderIdx}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3 }}
                  className="mt-1 text-sm sm:text-base font-medium text-[#493748]"
                >
                  {REMINDERS[reminderIdx]}
                </motion.p>
              </AnimatePresence>
            </div>
            <button
              type="button"
              onClick={() => setReminderIdx((prev) => (prev + 1) % REMINDERS.length)}
              aria-label="Next reminder"
              className="shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-[#493748] shadow-sm hover:bg-[#F8DCE8] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Editorial Wellness Guide Modal */}
        <WellnessGuideModal
          guide={activeCategory}
          onClose={() => setActiveCategory(null)}
        />
      </section>

      <footer className="border-t border-[#493748]/10 bg-[#FFF9F5] py-10 px-6">
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#493748]/70">
          <div className="flex items-center gap-2">
            <span className="font-display text-lg font-semibold text-[#493748]">
              HerHarmony
            </span>
            <span>·</span>
            <span>Every Phase of You Matters.</span>
          </div>
          <p>© {new Date().getFullYear()} HerHarmony. Crafted with softness.</p>
        </div>
      </footer>
    </>
  );
}
