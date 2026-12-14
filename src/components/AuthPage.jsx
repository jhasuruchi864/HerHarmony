import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Mail, Lock, User, Eye, EyeOff, Sparkles, ArrowLeft, Info } from 'lucide-react';

export default function AuthPage({ initialMode = 'login', onBack, onAuthSuccess }) {
  const shouldReduceMotion = useReducedMotion();
  const [mode, setMode] = useState(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(true);
  const [notice, setNotice] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || password.length < 6) {
      setNotice('Please enter a valid email and a password of at least 6 characters.');
      return;
    }
    onAuthSuccess?.({ email: email.trim(), name: name.trim() || email.split('@')[0] });
  };

  return (
    <section
      style={{ colorScheme: 'light' }}
      className="min-h-screen py-10 px-4 bg-gradient-to-br from-[#DCD5F3] via-[#F8DCE8] to-[#FFE8DF] flex items-center justify-center"
    >
      <div className="mx-auto w-full max-w-md rounded-[2.25rem] bg-[#FFF9F5]/95 p-7 sm:p-8 shadow-[0_28px_60px_-15px_rgba(73,55,72,0.22),inset_0_2px_6px_rgba(255,255,255,0.95)] border border-white">
        {/* Top Mascot & Brand Header */}
        <div className="flex flex-col items-center text-center">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="self-start mb-2 inline-flex items-center gap-1 text-xs font-semibold text-[#493748]/75 hover:text-[#493748] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back
            </button>
          )}

          <motion.div
            animate={shouldReduceMotion ? {} : { y: [0, -6, 0] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-16 h-18 rounded-[50%_50%_45%_45%] bg-gradient-to-b from-[#FFF9F5] via-[#F8DCE8] to-[#DCD5F3] shadow-lg flex flex-col items-center justify-center border border-white mb-3"
          >
            <div className="flex gap-2.5">
              <span className="w-2 h-1 border-t-2 border-[#493748] rounded-t-full" />
              <span className="w-2 h-1 border-t-2 border-[#493748] rounded-t-full" />
            </div>
            <span className="mt-1 text-base">💖</span>
          </motion.div>

          <h1 className="font-display text-2xl font-semibold text-[#493748]">
            HerHarmony
          </h1>
          <p className="mt-1 text-xs text-[#6B4E69]">
            Every Phase of You Matters.
          </p>

          <div className="mt-4 inline-flex rounded-full bg-[#F8DCE8]/65 p-1">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setNotice('');
              }}
              className={`rounded-full px-5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                mode === 'login' ? 'bg-[#493748] text-[#FFF9F5] shadow-sm' : 'text-[#493748]'
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setNotice('');
              }}
              className={`rounded-full px-5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                mode === 'signup' ? 'bg-[#493748] text-[#FFF9F5] shadow-sm' : 'text-[#493748]'
              }`}
            >
              Sign Up
            </button>
          </div>
        </div>

        {/* Auth Form */}
        <div className="mt-5">

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode === 'signup' && (
              <label className="block text-xs font-semibold text-[#493748]/80">
                Full Name
                <div className="relative mt-1">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#493748]/45" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-2xl bg-[#FFF9F5] border border-[#493748]/15 pl-10 pr-4 py-2.5 text-sm text-[#493748]"
                  />
                </div>
              </label>
            )}

            <label className="block text-xs font-semibold text-[#493748]/80">
              Email Address
              <div className="relative mt-1">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#493748]/45" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-2xl bg-[#FFF9F5] border border-[#493748]/15 pl-10 pr-4 py-2.5 text-sm text-[#493748]"
                />
              </div>
            </label>

            <label className="block text-xs font-semibold text-[#493748]/80">
              Password
              <div className="relative mt-1">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#493748]/45" />
                <input
                  type={showPass ? 'text' : 'password'}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className="w-full rounded-2xl bg-[#FFF9F5] border border-[#493748]/15 pl-10 pr-10 py-2.5 text-sm text-[#493748]"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((s) => !s)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#493748]/50 cursor-pointer"
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </label>

            <div className="flex items-center justify-between text-xs text-[#493748]/75">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={() => setRemember((r) => !r)}
                  className="accent-[#493748]"
                />
                Remember me
              </label>
              {mode === 'login' && (
                <button
                  type="button"
                  onClick={() => setNotice('Password reset requires a connected backend email service.')}
                  className="text-[#6B4E69] hover:underline cursor-pointer"
                >
                  Forgot password?
                </button>
              )}
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#493748] to-[#634B61] py-3 text-sm font-semibold text-[#FFF9F5] shadow-lg hover:scale-[1.01] transition-transform cursor-pointer"
            >
              <Sparkles className="h-4 w-4 text-[#F8DCE8]" />
              {mode === 'login' ? 'Login' : 'Create Account'}
            </button>
          </form>

          {notice && (
            <div className="mt-4 flex items-start gap-2 rounded-2xl bg-[#F8DCE8]/55 px-4 py-3 text-xs text-[#493748]">
              <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#6B4E69]" />
              <span>{notice}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
