import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export default function WellnessGuideModal({ guide, onClose }) {
  const shouldReduceMotion = useReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    setStep(0);
  }, [guide?.id]);

  if (!guide) return null;

  const sections = guide.sections || [];
  const total = sections.length;
  const current = sections[step] || sections[0];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#493748]/35 backdrop-blur-md p-4"
        onClick={onClose}
      >
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={shouldReduceMotion ? {} : { opacity: 0, scale: 0.94, y: 16 }}
          transition={{ duration: 0.3 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-lg rounded-[2.5rem] bg-gradient-to-br from-[#FFF9F5] via-[#FFF3F7] to-[#F4F0FC] p-7 sm:p-9 shadow-[0_30px_70px_-15px_rgba(73,55,72,0.3)] border border-white max-h-[90vh] overflow-y-auto"
        >
          {/* Decorative Floating Petal */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-6 left-7 text-lg opacity-60"
          >
            🌸
          </span>

          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wellness guide"
            className="absolute top-6 right-6 h-9 w-9 rounded-full bg-[#F8DCE8]/80 hover:bg-[#F8DCE8] flex items-center justify-center text-[#493748] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Topic-Specific Header Illustration */}
          <div className="flex flex-col items-center text-center pt-2">
            <div
              className={`w-20 h-20 rounded-[1.75rem] bg-gradient-to-br ${guide.bg} shadow-inner border border-white flex items-center justify-center text-4xl mb-4`}
            >
              {guide.emoji}
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-widest text-[#6B4E69]">
              <Sparkles className="h-3 w-3" />
              Wellness Guide
            </span>
            <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#493748]">
              {guide.title}
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-[#493748]/75 max-w-sm">
              {guide.short}
            </p>
          </div>

          {/* Step Progress Indicator */}
          {total > 1 && (
            <div className="mt-6 flex items-center justify-center gap-2">
              {sections.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setStep(idx)}
                  aria-label={`Go to tip ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === step
                      ? 'w-7 bg-[#493748]'
                      : 'w-2 bg-[#493748]/20 hover:bg-[#493748]/40'
                  }`}
                />
              ))}
            </div>
          )}

          {/* Editorial Section Card */}
          {current && (
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={shouldReduceMotion ? {} : { opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={shouldReduceMotion ? {} : { opacity: 0, x: -12 }}
                transition={{ duration: 0.25 }}
                className="mt-6 rounded-[1.75rem] bg-gradient-to-br from-white/90 to-[#F8DCE8]/35 p-6 border border-white shadow-[0_12px_30px_rgba(73,55,72,0.08)]"
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="text-2xl">{current.icon}</span>
                  <h4 className="font-display text-xl font-semibold text-[#493748]">
                    {current.heading}
                  </h4>
                </div>
                <p className="text-sm text-[#493748]/85 leading-relaxed">
                  {current.body}
                </p>
                {current.highlight && (
                  <p className="mt-3 inline-block rounded-full bg-[#FFD9CE]/65 px-3.5 py-1 text-xs font-semibold text-[#493748]">
                    {current.highlight}
                  </p>
                )}
              </motion.div>
            </AnimatePresence>
          )}

          {/* Previous / Next Controls */}
          {total > 1 && (
            <div className="mt-6 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                disabled={step === 0}
                className="inline-flex items-center gap-1 rounded-full bg-white/85 px-4 py-2 text-xs font-semibold text-[#493748] border border-[#493748]/10 disabled:opacity-40 hover:bg-[#F8DCE8]/50 transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Previous
              </button>
              <span className="text-xs font-semibold text-[#493748]/60">
                {step + 1} of {total}
              </span>
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(total - 1, s + 1))}
                disabled={step === total - 1}
                className="inline-flex items-center gap-1 rounded-full bg-[#493748] px-4 py-2 text-xs font-semibold text-[#FFF9F5] disabled:opacity-40 hover:scale-[1.03] transition-transform cursor-pointer"
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
