import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  HeartHandshake,
  Lock,
  ShieldCheck,
  Sparkles,
  UserPlus,
  Link2,
  Info,
} from 'lucide-react';

const SHARING_OPTIONS = [
  { id: 'mood', label: 'Mood updates' },
  { id: 'phase', label: 'Cycle phase' },
  { id: 'dates', label: 'Period date information' },
  { id: 'notes', label: 'Wellness notes' },
];

export default function PartnerConnect() {
  const shouldReduceMotion = useReducedMotion();
  const [authNotice, setAuthNotice] = useState('');
  const [showLearnMore, setShowLearnMore] = useState(false);

  // Sharing is OFF by default
  const [sharing, setSharing] = useState({
    mood: false,
    phase: false,
    dates: false,
    notes: false,
  });

  const toggleShare = (id) => {
    setSharing((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const revokeAll = () => {
    setSharing({ mood: false, phase: false, dates: false, notes: false });
  };

  const handleAuthRequired = (actionName) => {
    setAuthNotice(
      `Sign in required: "${actionName}" needs an authenticated account and backend connection to send or validate secure invitations.`
    );
  };

  return (
    <section
      id="partner"
      className="relative py-24 sm:py-32 px-4 sm:px-6 bg-gradient-to-b from-[#DCD5F3]/35 via-[#F8DCE8]/40 to-[#FFF9F5] overflow-hidden"
    >
      {/* Floating Butterflies & Hearts */}
      <motion.span
        aria-hidden="true"
        animate={shouldReduceMotion ? {} : { y: [0, -10, 0], x: [0, 6, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none hidden sm:block absolute top-20 left-[12%] text-2xl opacity-80"
      >
        🦋
      </motion.span>
      <motion.span
        aria-hidden="true"
        animate={shouldReduceMotion ? {} : { y: [0, -12, 0] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="pointer-events-none hidden sm:block absolute top-28 right-[14%] text-2xl opacity-80"
      >
        💕
      </motion.span>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Main Hero Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Copy & Action Buttons */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F8DCE8]/85 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#493748]">
              <HeartHandshake className="h-3.5 w-3.5" />
              Partner Connect
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl font-semibold text-[#493748]">
              Care Feels Better Together.
            </h2>
            <p className="mt-3 text-base text-[#493748]/80 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Share your journey with someone who understands and supports you.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <button
                type="button"
                onClick={() => handleAuthRequired('Invite Your Partner')}
                className="inline-flex items-center gap-2 rounded-full bg-[#493748] px-6 py-3 text-sm font-semibold text-[#FFF9F5] shadow-lg transition-transform hover:scale-[1.03] cursor-pointer"
              >
                <UserPlus className="h-4 w-4 text-[#F8DCE8]" />
                Invite Your Partner
              </button>
              <button
                type="button"
                onClick={() => handleAuthRequired('Connect with Partner')}
                className="inline-flex items-center gap-2 rounded-full glass-pill px-6 py-3 text-sm font-semibold text-[#493748] hover:bg-[#DCD5F3]/60 transition-colors cursor-pointer"
              >
                <Link2 className="h-4 w-4" />
                Connect with Partner
              </button>
              <button
                type="button"
                onClick={() => setShowLearnMore((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-5 py-3 text-sm font-semibold text-[#493748] border border-[#493748]/15 hover:bg-[#F8DCE8]/50 transition-colors cursor-pointer"
              >
                <Info className="h-4 w-4" />
                Learn More
              </button>
            </div>

            {authNotice && (
              <div className="mt-4 flex items-start gap-2 rounded-2xl bg-white/85 border border-[#493748]/15 px-4 py-3 text-xs sm:text-sm text-[#493748] text-left">
                <Lock className="h-4 w-4 shrink-0 mt-0.5 text-[#6B4E69]" />
                <span>{authNotice}</span>
              </div>
            )}

            <AnimatePresence>
              {showLearnMore && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <p className="mt-4 rounded-2xl bg-[#FFF9F5]/90 border border-white px-4 py-3 text-xs sm:text-sm text-[#493748]/80 text-left">
                    Partner Connect uses explicit, revocable consent. Invitations support{' '}
                    <strong>Pending</strong>, <strong>Accepted</strong>, and{' '}
                    <strong>Expired</strong> states and can be cancelled anytime once you sign in.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right: Two Cute 3D-Styled Plush Bears Sitting Together */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center">
            <div className="relative w-full max-w-md h-64 sm:h-72 rounded-[2.5rem] bg-gradient-to-b from-[#FFF9F5]/80 to-[#C8DDCB]/45 border border-white/90 shadow-[0_24px_50px_-15px_rgba(73,55,72,0.14)] flex items-end justify-center pb-8 overflow-hidden">
              {/* Garden Flowers */}
              <span className="absolute bottom-4 left-6 text-2xl select-none">🌸</span>
              <span className="absolute bottom-5 right-7 text-2xl select-none">🪻</span>

              <div className="flex items-end gap-2 sm:gap-4">
                {/* Character 1: Brown Teddy Bear with Hoodie */}
                <motion.div
                  animate={shouldReduceMotion ? {} : { y: [0, -6, 0], rotate: [-1, 1, -1] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative flex flex-col items-center"
                >
                  {/* Bear Ears */}
                  <div className="flex justify-between w-20 -mb-3 px-1">
                    <div className="w-6 h-6 rounded-full bg-[#A67B5B] border-2 border-[#8D6447]" />
                    <div className="w-6 h-6 rounded-full bg-[#A67B5B] border-2 border-[#8D6447]" />
                  </div>
                  {/* Bear Head */}
                  <div className="w-24 h-22 rounded-full bg-gradient-to-b from-[#B88B68] to-[#9E7252] shadow-md flex flex-col items-center justify-center relative z-10">
                    <div className="flex gap-5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#3A2618]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#3A2618]" />
                    </div>
                    <div className="mt-1 w-6 h-4 rounded-full bg-[#E6CCB2] flex items-center justify-center">
                      <span className="w-2.5 h-1.5 rounded-full bg-[#493748]" />
                    </div>
                  </div>
                  {/* Pastel Hoodie Body */}
                  <div className="-mt-3 w-28 h-20 rounded-t-3xl rounded-b-2xl bg-gradient-to-b from-[#DCD5F3] to-[#B39DDB] shadow-md flex items-center justify-center">
                    <span className="text-xs font-semibold text-[#493748]/70">♡</span>
                  </div>
                </motion.div>

                {/* Floating Heart Between Them */}
                <motion.span
                  animate={shouldReduceMotion ? {} : { scale: [1, 1.2, 1], y: [0, -8, 0] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="text-2xl sm:text-3xl mb-20"
                >
                  💖
                </motion.span>

                {/* Character 2: White Fluffy Teddy Bear with Pink Bow */}
                <motion.div
                  animate={shouldReduceMotion ? {} : { y: [0, -8, 0], rotate: [1, -1, 1] }}
                  transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                  className="relative flex flex-col items-center"
                >
                  {/* Pink Bow */}
                  <div className="absolute -top-3 right-3 rotate-12 flex items-center z-20">
                    <div className="w-4 h-4 rounded-full bg-[#F48FB1]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#F06292] -mx-1 z-10" />
                    <div className="w-4 h-4 rounded-full bg-[#F48FB1]" />
                  </div>
                  {/* White Ears */}
                  <div className="flex justify-between w-20 -mb-3 px-1">
                    <div className="w-6 h-6 rounded-full bg-[#FFF9F5] border-2 border-[#F8DCE8]" />
                    <div className="w-6 h-6 rounded-full bg-[#FFF9F5] border-2 border-[#F8DCE8]" />
                  </div>
                  {/* White Fluffy Head */}
                  <div className="w-24 h-22 rounded-full bg-gradient-to-b from-white to-[#F8DCE8]/70 shadow-md flex flex-col items-center justify-center relative z-10">
                    <div className="flex gap-5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#493748]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#493748]" />
                    </div>
                    <div className="flex gap-8 -mt-0.5">
                      <span className="w-3 h-1.5 rounded-full bg-[#F48FB1]/60 blur-[1px]" />
                      <span className="w-3 h-1.5 rounded-full bg-[#F48FB1]/60 blur-[1px]" />
                    </div>
                  </div>
                  {/* Fluffy Body */}
                  <div className="-mt-3 w-26 h-20 rounded-t-3xl rounded-b-2xl bg-gradient-to-b from-[#FFF9F5] to-[#F8DCE8] shadow-md" />
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* Optional Sharing Controls + Partner Dashboard Preview */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Optional Sharing (OFF by default) */}
          <div className="glass-card rounded-[2rem] p-7">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-[#6B4E69]" />
                <h3 className="font-display text-2xl font-semibold text-[#493748]">
                  Optional Sharing
                </h3>
              </div>
              <button
                type="button"
                onClick={revokeAll}
                className="text-xs font-semibold text-[#6B4E69] hover:underline cursor-pointer"
              >
                Revoke All Access
              </button>
            </div>
            <p className="text-xs text-[#493748]/70 mb-5">
              Everything is OFF by default. Only what you explicitly enable is ever shared.
            </p>

            <div className="space-y-3">
              {SHARING_OPTIONS.map((opt) => {
                const enabled = sharing[opt.id];
                return (
                  <label
                    key={opt.id}
                    className="flex items-center justify-between rounded-2xl bg-white/80 px-4 py-3 cursor-pointer border border-[#493748]/10"
                  >
                    <span className="text-sm font-medium text-[#493748]">
                      {opt.label}
                    </span>
                    <input
                      type="checkbox"
                      checked={enabled}
                      onChange={() => toggleShare(opt.id)}
                      className="h-4 w-4 accent-[#493748] cursor-pointer"
                    />
                  </label>
                );
              })}
            </div>
          </div>

          {/* Partner Dashboard Preview */}
          <div className="glass-card rounded-[2rem] p-7">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-[#6B4E69]" />
                <h3 className="font-display text-2xl font-semibold text-[#493748]">
                  Partner Dashboard Preview
                </h3>
              </div>
              <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-[#DCD5F3]/75 text-[#493748]">
                Sample Preview
              </span>
            </div>

            <div className="space-y-3 text-sm">
              <div className="rounded-2xl bg-white/80 p-3.5">
                <p className="text-xs font-semibold text-[#6B4E69]">Shared Mood Update</p>
                <p className="text-[#493748] mt-0.5">
                  {sharing.mood
                    ? 'Feeling a little tired today — extra warmth appreciated 💕'
                    : 'Hidden (Mood sharing is currently OFF)'}
                </p>
              </div>
              <div className="rounded-2xl bg-white/80 p-3.5">
                <p className="text-xs font-semibold text-[#6B4E69]">Supportive Message</p>
                <p className="text-[#493748] mt-0.5">
                  “Take it easy today—I’ll bring your favorite warm tea tonight.”
                </p>
              </div>
              <div className="rounded-2xl bg-white/80 p-3.5">
                <p className="text-xs font-semibold text-[#6B4E69]">
                  Ways to Support Your Partner
                </p>
                <p className="text-[#493748] mt-0.5">
                  Offer a warm compress, check in gently, and give space for rest.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
