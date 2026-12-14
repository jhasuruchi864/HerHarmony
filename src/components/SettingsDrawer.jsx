import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Sliders, Bell, Shield, RotateCcw } from 'lucide-react';

const FEATURE_LIST = [
  { id: 'wellness', label: 'Wellness & Studio' },
  { id: 'products', label: 'Period Products' },
  { id: 'partner', label: 'Partner Connect' },
  { id: 'break-zone', label: 'Happy Break Zone' },
];

export default function SettingsDrawer({
  open,
  onClose,
  userName,
  onRenameUser,
  enabledFeatures,
  onToggleFeature,
  remindersOn,
  onToggleReminders,
  onResetSettings,
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex justify-end bg-[#493748]/30 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm h-full bg-gradient-to-b from-[#FFF9F5] via-[#FFF4F8] to-[#F4F0FC] p-6 sm:p-7 shadow-2xl border-l border-white overflow-y-auto flex flex-col justify-between"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-[#493748]/10">
                <div className="flex items-center gap-2">
                  <Sliders className="h-4 w-4 text-[#6B4E69]" />
                  <h2 className="font-display text-xl font-semibold text-[#493748]">
                    Settings
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close settings"
                  className="h-8 w-8 rounded-full bg-[#F8DCE8]/70 hover:bg-[#F8DCE8] flex items-center justify-center text-[#493748] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Rename Profile */}
              <div className="mt-5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B4E69] mb-2">
                  <span className="inline-flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5" /> Rename Profile
                  </span>
                </label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => onRenameUser(e.target.value)}
                  placeholder="Your name..."
                  className="w-full rounded-2xl bg-white border border-[#493748]/15 px-4 py-2.5 text-sm text-[#493748]"
                />
              </div>

              {/* Feature Toggles */}
              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6B4E69] mb-2.5">
                  Show / Hide Features
                </p>
                <div className="space-y-2">
                  {FEATURE_LIST.map((f) => (
                    <label
                      key={f.id}
                      className="flex items-center justify-between rounded-2xl bg-white/85 px-4 py-2.5 text-sm font-medium text-[#493748] border border-white cursor-pointer"
                    >
                      <span>{f.label}</span>
                      <input
                        type="checkbox"
                        checked={enabledFeatures[f.id]}
                        onChange={() => onToggleFeature(f.id)}
                        className="h-4 w-4 accent-[#493748] cursor-pointer"
                      />
                    </label>
                  ))}
                </div>
              </div>

              {/* Preferences */}
              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6B4E69] mb-2.5">
                  Preferences
                </p>
                <label className="flex items-center justify-between rounded-2xl bg-white/85 px-4 py-2.5 text-sm font-medium text-[#493748] border border-white cursor-pointer">
                  <span className="inline-flex items-center gap-2">
                    <Bell className="h-4 w-4 text-[#6B4E69]" />
                    Gentle Reminders
                  </span>
                  <input
                    type="checkbox"
                    checked={remindersOn}
                    onChange={onToggleReminders}
                    className="h-4 w-4 accent-[#493748] cursor-pointer"
                  />
                </label>
                <p className="mt-3 flex items-center gap-1.5 text-[11px] text-[#493748]/65">
                  <Shield className="h-3.5 w-3.5" />
                  Settings are saved locally in your browser.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onResetSettings}
              className="mt-8 w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-white/90 border border-[#493748]/15 py-2.5 text-xs font-semibold text-[#493748] hover:bg-[#F8DCE8]/60 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset All Settings
            </button>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
