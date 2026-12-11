import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { User, Shield, Bell, Sparkles, Activity } from 'lucide-react';

export default function WellnessSanctuary() {
  const shouldReduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [displayName, setDisplayName] = useState('Guest');
  const [remindersOn, setRemindersOn] = useState(true);
  const [privateMode, setPrivateMode] = useState(true);

  return (
    <section
      id="sanctuary"
      className="relative py-24 sm:py-28 px-4 sm:px-6 bg-gradient-to-b from-[#FFF9F5] via-[#F8DCE8]/35 to-[#DCD5F3]/35 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C8DDCB]/75 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#493748]">
              <Sparkles className="h-3.5 w-3.5" />
              Personal Sanctuary · Preview
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl font-semibold text-[#493748]">
              Your Space, Your Privacy.
            </h2>
          </div>

          <div className="inline-flex rounded-full bg-white/80 p-1.5 border border-white shadow-sm self-start">
            <button
              type="button"
              onClick={() => setActiveTab('dashboard')}
              className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'dashboard'
                  ? 'bg-[#493748] text-[#FFF9F5] shadow-sm'
                  : 'text-[#493748]/80 hover:text-[#493748]'
              }`}
            >
              Wellness Summary
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('settings')}
              className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'settings'
                  ? 'bg-[#493748] text-[#FFF9F5] shadow-sm'
                  : 'text-[#493748]/80 hover:text-[#493748]'
              }`}
            >
              Profile &amp; Privacy
            </button>
          </div>
        </div>

        {activeTab === 'dashboard' ? (
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-6"
          >
            {/* Organic Curved Summary */}
            <div className="md:col-span-7 rounded-[2.5rem] bg-gradient-to-br from-[#F8DCE8]/70 via-[#FFF9F5] to-[#DCD5F3]/65 p-8 border border-white shadow-[0_24px_50px_-15px_rgba(73,55,72,0.14)]">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#6B4E69]">
                <Activity className="h-4 w-4" />
                Sample Wellness Snapshot
              </div>
              <h3 className="mt-3 font-display text-2xl sm:text-3xl font-semibold text-[#493748]">
                Welcome back, {displayName} 🌸
              </h3>
              <p className="mt-2 text-sm text-[#493748]/75">
                Sign in when backend authentication is connected to sync your personal cycle,
                mood history, and partner status across devices.
              </p>

              <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="rounded-3xl bg-white/80 p-4">
                  <p className="text-[11px] text-[#493748]/65">Cycle Preview</p>
                  <p className="font-semibold text-sm text-[#493748] mt-0.5">Day 8 (Sample)</p>
                </div>
                <div className="rounded-3xl bg-white/80 p-4">
                  <p className="text-[11px] text-[#493748]/65">Recent Mood</p>
                  <p className="font-semibold text-sm text-[#493748] mt-0.5">Calm &amp; Cozy</p>
                </div>
                <div className="col-span-2 sm:col-span-1 rounded-3xl bg-white/80 p-4">
                  <p className="text-[11px] text-[#493748]/65">Partner Status</p>
                  <p className="font-semibold text-sm text-[#493748] mt-0.5">Not Connected</p>
                </div>
              </div>
            </div>

            {/* Gentle Progress Ring */}
            <div className="md:col-span-5 rounded-[2.5rem] bg-gradient-to-br from-[#C8DDCB]/65 via-[#FFF9F5] to-[#FFD9CE]/60 p-8 border border-white shadow-[0_24px_50px_-15px_rgba(73,55,72,0.14)] flex flex-col items-center justify-center text-center">
              <div className="w-28 h-28 rounded-full border-8 border-[#F8DCE8] bg-white/85 flex flex-col items-center justify-center shadow-inner">
                <span className="font-display text-2xl font-semibold text-[#493748]">100%</span>
                <span className="text-[10px] font-semibold text-[#6B4E69]">Private</span>
              </div>
              <p className="mt-4 text-sm font-medium text-[#493748]">
                Your data stays in your browser session in this preview.
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[2.5rem] bg-gradient-to-br from-white/95 via-[#FFF9F5] to-[#F8DCE8]/55 p-8 border border-white shadow-[0_24px_50px_-15px_rgba(73,55,72,0.14)] max-w-3xl"
          >
            <div className="space-y-5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#493748]/70">
                <span className="inline-flex items-center gap-1.5 mb-2">
                  <User className="h-3.5 w-3.5" /> Display Name (Local Preview)
                </span>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full rounded-2xl bg-white border border-[#493748]/15 px-4 py-2.5 text-sm text-[#493748]"
                />
              </label>

              <label className="flex items-center justify-between rounded-2xl bg-white/80 px-4 py-3.5 cursor-pointer border border-[#493748]/10">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#493748]">
                  <Bell className="h-4 w-4 text-[#6B4E69]" />
                  Gentle Wellness Reminders
                </span>
                <input
                  type="checkbox"
                  checked={remindersOn}
                  onChange={() => setRemindersOn((v) => !v)}
                  className="h-4 w-4 accent-[#493748] cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between rounded-2xl bg-white/80 px-4 py-3.5 cursor-pointer border border-[#493748]/10">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#493748]">
                  <Shield className="h-4 w-4 text-[#6B4E69]" />
                  Strict Privacy Mode (No External Sharing)
                </span>
                <input
                  type="checkbox"
                  checked={privateMode}
                  onChange={() => setPrivateMode((v) => !v)}
                  className="h-4 w-4 accent-[#493748] cursor-pointer"
                />
              </label>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
