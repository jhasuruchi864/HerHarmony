import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  HeartHandshake,
  ShieldCheck,
  Lock,
  Send,
  Gift,
  Calendar,
  Sparkles,
  Check,
  Plus,
} from 'lucide-react';

const MODULES = [
  { id: 'letters', label: 'Love Notes' },
  { id: 'carebox', label: 'Care Box' },
  { id: 'quiz', label: 'Know Me Quiz' },
  { id: 'games', label: 'Tic-Tac-Toe' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'challenges', label: 'Challenges' },
  { id: 'dates', label: 'Date Corner' },
  { id: 'memories', label: 'Memory Book' },
  { id: 'calendar', label: 'Cycle Calendar' },
  { id: 'mood', label: 'Mood Support' },
];

export default function PartnerConnect() {
  const shouldReduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState('letters');
  const [bearAction, setBearAction] = useState('wave');

  // Consent controls (ALL OFF by default)
  const [sharing, setSharing] = useState({
    mood: false,
    phase: false,
    dates: false,
    notes: false,
  });

  // Love Notes
  const [letters, setLetters] = useState([
    { id: '1', text: 'You are doing amazing today. Sending a big warm hug!', read: true },
  ]);
  const [newLetter, setNewLetter] = useState('');

  // Surprise Care Box
  const [surprises, setSurprises] = useState(['Pastel Bouquet 🌸', 'Warm Chamomile Tea 🫖']);

  // Quiz
  const [quizScore, setQuizScore] = useState(0);
  const [quizAnswered, setQuizAnswered] = useState(false);

  // Tic-Tac-Toe
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xTurn, setXTurn] = useState(true);

  // Timeline
  const [milestones, setMilestones] = useState([
    { id: '1', title: 'First Coffee Date', date: '2025-02-14' },
  ]);
  const [milestoneTitle, setMilestoneTitle] = useState('');

  // Challenges
  const [challenges, setChallenges] = useState([
    { id: '1', text: 'Drink 8 glasses of water together', done: false },
    { id: '2', text: '10-minute evening stretch', done: false },
  ]);

  // Date Corner
  const [dates, setDates] = useState(['Cozy Movie Night: Studio Ghibli 🎬']);
  const [newDate, setNewDate] = useState('');

  // Memory Book
  const [memories, setMemories] = useState([
    { id: '1', caption: 'Sunset walk in the park', date: '2025-05-10' },
  ]);
  const [newMemory, setNewMemory] = useState('');

  const handleCell = (i) => {
    if (board[i]) return;
    const next = [...board];
    next[i] = xTurn ? '💖' : '🌸';
    setBoard(next);
    setXTurn(!xTurn);
  };

  return (
    <section
      id="partner"
      className="relative py-24 px-4 sm:px-6 bg-gradient-to-b from-[#DCD5F3]/35 via-[#F8DCE8]/40 to-[#FFF9F5] overflow-hidden"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header + Dudu-Budu Interactive Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
          <div className="lg:col-span-6 text-center lg:text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F8DCE8]/85 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#493748]">
              <HeartHandshake className="h-3.5 w-3.5" />
              Advanced Partner Zone · Preview
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#493748]">
              Care Feels Better Together.
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#493748]/80">
              A private couple wellness space with Dudu &amp; Budu. Authentication &amp; backend
              sync are required for live partner connections.
            </p>

            {/* Dudu-Budu Interaction Controls */}
            <div className="mt-5 flex flex-wrap justify-center lg:justify-start gap-2">
              {[
                { id: 'hug', label: 'Hug 🤗' },
                { id: 'wave', label: 'Wave 👋' },
                { id: 'dance', label: 'Dance 💃' },
                { id: 'hands', label: 'Hold Hands 🤝' },
              ].map((act) => (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => setBearAction(act.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer transition-all ${
                    bearAction === act.id
                      ? 'bg-[#493748] text-[#FFF9F5] shadow-md'
                      : 'bg-white/85 text-[#493748] hover:bg-[#F8DCE8]/70'
                  }`}
                >
                  {act.label}
                </button>
              ))}
            </div>
          </div>

          {/* Dudu & Budu Animated Bears */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-md h-60 rounded-[2.5rem] bg-gradient-to-b from-[#FFF9F5]/90 to-[#C8DDCB]/45 border border-white shadow-xl flex items-end justify-center pb-6 overflow-hidden">
              <div
                className={`flex items-end transition-all duration-500 ${
                  bearAction === 'hug' || bearAction === 'hands' ? 'gap-0' : 'gap-4'
                }`}
              >
                {/* Dudu: Brown Bear with Hoodie */}
                <motion.div
                  animate={
                    shouldReduceMotion
                      ? {}
                      : bearAction === 'dance'
                      ? { y: [0, -12, 0], rotate: [-5, 5, -5] }
                      : { y: [0, -6, 0] }
                  }
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex flex-col items-center"
                >
                  <div className="flex justify-between w-16 -mb-2 px-1">
                    <div className="w-5 h-5 rounded-full bg-[#A67B5B]" />
                    <div className="w-5 h-5 rounded-full bg-[#A67B5B]" />
                  </div>
                  <div className="w-20 h-18 rounded-full bg-gradient-to-b from-[#B88B68] to-[#9E7252] flex flex-col items-center justify-center z-10">
                    <div className="flex gap-4">
                      <span className="w-2 h-2 rounded-full bg-[#3A2618]" />
                      <span className="w-2 h-2 rounded-full bg-[#3A2618]" />
                    </div>
                  </div>
                  <div className="-mt-2 w-24 h-16 rounded-t-3xl rounded-b-2xl bg-gradient-to-b from-[#DCD5F3] to-[#B39DDB]" />
                </motion.div>

                {/* Budu: White Fluffy Bear with Pink Bow */}
                <motion.div
                  animate={
                    shouldReduceMotion
                      ? {}
                      : bearAction === 'dance'
                      ? { y: [0, -12, 0], rotate: [5, -5, 5] }
                      : { y: [0, -8, 0] }
                  }
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative flex flex-col items-center"
                >
                  <div className="absolute -top-2 right-2 rotate-12 flex items-center z-20">
                    <div className="w-3.5 h-3.5 rounded-full bg-[#F48FB1]" />
                    <div className="w-2 h-2 rounded-full bg-[#F06292] -mx-0.5 z-10" />
                    <div className="w-3.5 h-3.5 rounded-full bg-[#F48FB1]" />
                  </div>
                  <div className="flex justify-between w-16 -mb-2 px-1">
                    <div className="w-5 h-5 rounded-full bg-[#FFF9F5] border border-[#F8DCE8]" />
                    <div className="w-5 h-5 rounded-full bg-[#FFF9F5] border border-[#F8DCE8]" />
                  </div>
                  <div className="w-20 h-18 rounded-full bg-gradient-to-b from-white to-[#F8DCE8]/70 flex flex-col items-center justify-center z-10">
                    <div className="flex gap-4">
                      <span className="w-2 h-2 rounded-full bg-[#493748]" />
                      <span className="w-2 h-2 rounded-full bg-[#493748]" />
                    </div>
                  </div>
                  <div className="-mt-2 w-22 h-16 rounded-t-3xl rounded-b-2xl bg-gradient-to-b from-[#FFF9F5] to-[#F8DCE8]" />
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* Module Navigation Pills */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {MODULES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setActiveTab(m.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold cursor-pointer transition-all ${
                activeTab === m.id
                  ? 'bg-[#493748] text-[#FFF9F5] shadow-md'
                  : 'bg-white/80 text-[#493748] hover:bg-[#F8DCE8]/65'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* Active Module Stage */}
        <div className="glass-card rounded-[2.25rem] p-6 sm:p-8 mb-8">
          {activeTab === 'letters' && (
            <div className="max-w-xl mx-auto">
              <h3 className="font-display text-2xl font-semibold text-[#493748] mb-3">
                Love Notes &amp; Secret Letters 💌
              </h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newLetter.trim()) return;
                  setLetters((p) => [{ id: `${Date.now()}`, text: newLetter.trim(), read: false }, ...p]);
                  setNewLetter('');
                }}
                className="flex gap-2 mb-4"
              >
                <input
                  type="text"
                  value={newLetter}
                  onChange={(e) => setNewLetter(e.target.value)}
                  placeholder="Write a sweet note..."
                  className="flex-1 rounded-full bg-white/90 border border-[#493748]/15 px-4 py-2 text-sm"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1 rounded-full bg-[#493748] px-5 py-2 text-xs font-semibold text-white cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" /> Send
                </button>
              </form>
              <div className="space-y-2.5">
                {letters.map((l) => (
                  <div key={l.id} className="rounded-2xl bg-white/85 p-4 text-sm text-[#493748] italic">
                    “{l.text}”
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'carebox' && (
            <div className="text-center max-w-lg mx-auto">
              <h3 className="font-display text-2xl font-semibold text-[#493748] mb-3">
                Surprise Care Box 🎁
              </h3>
              <div className="flex flex-wrap justify-center gap-2 mb-4">
                {['Virtual Roses 🌹', 'Warm Heating Pad 🔥', 'Chocolate Box 🍫'].map((gift) => (
                  <button
                    key={gift}
                    type="button"
                    onClick={() => setSurprises((p) => [gift, ...p])}
                    className="inline-flex items-center gap-1 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#493748] hover:bg-[#F8DCE8] cursor-pointer"
                  >
                    <Gift className="h-3.5 w-3.5" /> Send {gift}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {surprises.map((s, i) => (
                  <span key={i} className="rounded-full bg-[#F8DCE8]/70 px-3.5 py-1.5 text-xs font-medium text-[#493748]">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'quiz' && (
            <div className="text-center max-w-md mx-auto">
              <h3 className="font-display text-2xl font-semibold text-[#493748] mb-2">
                How Well Do You Know Me? 💕
              </h3>
              <p className="text-sm text-[#493748]/80 mb-4">
                What’s the best comfort on a tired evening?
              </p>
              <div className="space-y-2">
                {['Warm tea & cozy blanket', 'Loud party', 'Skipping dinner'].map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      if (!quizAnswered && idx === 0) setQuizScore(1);
                      setQuizAnswered(true);
                    }}
                    className="w-full rounded-2xl bg-white/85 px-4 py-2.5 text-sm font-medium text-[#493748] hover:bg-[#F8DCE8]/60 cursor-pointer"
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {quizAnswered && (
                <p className="mt-4 text-sm font-semibold text-[#6B4E69]">
                  Score: {quizScore}/1 💖
                </p>
              )}
            </div>
          )}

          {activeTab === 'games' && (
            <div className="text-center max-w-xs mx-auto">
              <h3 className="font-display text-2xl font-semibold text-[#493748] mb-3">
                Couple Tic-Tac-Toe
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {board.map((cell, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleCell(i)}
                    className="h-16 rounded-2xl bg-white/90 text-2xl flex items-center justify-center shadow-sm cursor-pointer"
                  >
                    {cell}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setBoard(Array(9).fill(null))}
                className="mt-4 rounded-full bg-[#493748] px-5 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                Reset Board
              </button>
            </div>
          )}

          {activeTab === 'timeline' && (
            <div className="max-w-md mx-auto">
              <h3 className="font-display text-2xl font-semibold text-[#493748] mb-3">
                Our Little Timeline ✨
              </h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!milestoneTitle.trim()) return;
                  setMilestones((p) => [
                    ...p,
                    { id: `${Date.now()}`, title: milestoneTitle.trim(), date: 'Today' },
                  ]);
                  setMilestoneTitle('');
                }}
                className="flex gap-2 mb-4"
              >
                <input
                  type="text"
                  value={milestoneTitle}
                  onChange={(e) => setMilestoneTitle(e.target.value)}
                  placeholder="Add milestone..."
                  className="flex-1 rounded-full bg-white/90 px-4 py-2 text-sm border border-[#493748]/15"
                />
                <button type="submit" className="rounded-full bg-[#493748] px-4 py-2 text-xs font-semibold text-white cursor-pointer">
                  <Plus className="h-4 w-4" />
                </button>
              </form>
              <ul className="space-y-2">
                {milestones.map((m) => (
                  <li key={m.id} className="rounded-2xl bg-white/85 px-4 py-2.5 text-sm text-[#493748]">
                    <strong>{m.date}:</strong> {m.title}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'challenges' && (
            <div className="max-w-md mx-auto">
              <h3 className="font-display text-2xl font-semibold text-[#493748] mb-3">
                Together Care Challenges 🌿
              </h3>
              <ul className="space-y-2.5">
                {challenges.map((c) => (
                  <li key={c.id}>
                    <button
                      type="button"
                      onClick={() =>
                        setChallenges((p) =>
                          p.map((x) => (x.id === c.id ? { ...x, done: !x.done } : x))
                        )
                      }
                      className="w-full flex items-center gap-2.5 rounded-2xl bg-white/85 px-4 py-3 text-sm text-[#493748] cursor-pointer"
                    >
                      <span
                        className={`h-5 w-5 rounded-full flex items-center justify-center border ${
                          c.done ? 'bg-[#493748] border-[#493748] text-white' : 'border-[#493748]/30'
                        }`}
                      >
                        {c.done && <Check className="h-3 w-3" />}
                      </span>
                      <span className={c.done ? 'line-through opacity-60' : ''}>{c.text}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'dates' && (
            <div className="max-w-md mx-auto">
              <h3 className="font-display text-2xl font-semibold text-[#493748] mb-3">
                Virtual Date Corner 🎬
              </h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newDate.trim()) return;
                  setDates((p) => [newDate.trim(), ...p]);
                  setNewDate('');
                }}
                className="flex gap-2 mb-4"
              >
                <input
                  type="text"
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  placeholder="Add date idea..."
                  className="flex-1 rounded-full bg-white/90 px-4 py-2 text-sm border border-[#493748]/15"
                />
                <button type="submit" className="rounded-full bg-[#493748] px-4 py-2 text-xs font-semibold text-white cursor-pointer">
                  Add
                </button>
              </form>
              <ul className="space-y-2">
                {dates.map((d, i) => (
                  <li key={i} className="rounded-2xl bg-white/85 px-4 py-2.5 text-sm text-[#493748]">
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'memories' && (
            <div className="max-w-md mx-auto">
              <h3 className="font-display text-2xl font-semibold text-[#493748] mb-3">
                Our Memory Book 📸
              </h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newMemory.trim()) return;
                  setMemories((p) => [
                    { id: `${Date.now()}`, caption: newMemory.trim(), date: 'Today' },
                    ...p,
                  ]);
                  setNewMemory('');
                }}
                className="flex gap-2 mb-4"
              >
                <input
                  type="text"
                  value={newMemory}
                  onChange={(e) => setNewMemory(e.target.value)}
                  placeholder="Add a memory caption..."
                  className="flex-1 rounded-full bg-white/90 px-4 py-2 text-sm border border-[#493748]/15"
                />
                <button type="submit" className="rounded-full bg-[#493748] px-4 py-2 text-xs font-semibold text-white cursor-pointer">
                  Save
                </button>
              </form>
              <div className="space-y-2">
                {memories.map((m) => (
                  <div key={m.id} className="rounded-2xl bg-white/85 p-3.5 text-sm text-[#493748]">
                    <span className="text-xs font-semibold text-[#6B4E69]">{m.date}</span>
                    <p>{m.caption}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'calendar' && (
            <div className="text-center max-w-md mx-auto">
              <Calendar className="h-8 w-8 mx-auto text-[#6B4E69] mb-2" />
              <h3 className="font-display text-2xl font-semibold text-[#493748]">
                Couple Cycle Calendar
              </h3>
              <p className="mt-2 text-sm text-[#493748]/80">
                {sharing.dates
                  ? 'Cycle date sharing is enabled in this preview.'
                  : 'Cycle date sharing is OFF by default. Enable it below only if you wish to share.'}
              </p>
            </div>
          )}

          {activeTab === 'mood' && (
            <div className="text-center max-w-md mx-auto">
              <Sparkles className="h-8 w-8 mx-auto text-[#6B4E69] mb-2" />
              <h3 className="font-display text-2xl font-semibold text-[#493748]">
                Mood Support Connection
              </h3>
              <p className="mt-2 text-sm text-[#493748]/80">
                {sharing.mood
                  ? 'Mood sharing is ON: "Feeling cozy today — warm tea appreciated 💕"'
                  : 'Mood sharing is OFF by default. Your moods remain private.'}
              </p>
            </div>
          )}
        </div>

        {/* Consent & Privacy Controls */}
        <div className="glass-card rounded-[2rem] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-[#6B4E69]" />
              <h3 className="font-display text-xl font-semibold text-[#493748]">
                Partner Privacy &amp; Consent (OFF by Default)
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setSharing({ mood: false, phase: false, dates: false, notes: false })}
              className="text-xs font-semibold text-[#6B4E69] hover:underline cursor-pointer"
            >
              Revoke All Access
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { id: 'mood', label: 'Mood updates' },
              { id: 'phase', label: 'Cycle phase' },
              { id: 'dates', label: 'Period dates' },
              { id: 'notes', label: 'Wellness notes' },
            ].map((opt) => (
              <label
                key={opt.id}
                className="flex items-center justify-between rounded-2xl bg-white/85 px-4 py-3 text-xs sm:text-sm font-medium text-[#493748] cursor-pointer"
              >
                <span>{opt.label}</span>
                <input
                  type="checkbox"
                  checked={sharing[opt.id]}
                  onChange={() => setSharing((p) => ({ ...p, [opt.id]: !p[opt.id] }))}
                  className="h-4 w-4 accent-[#493748] cursor-pointer"
                />
              </label>
            ))}
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-[11px] text-[#493748]/65">
            <Lock className="h-3.5 w-3.5" />
            Private diary entries are never shared automatically. Backend authentication is required for live partner connections.
          </p>
        </div>
      </div>
    </section>
  );
}
