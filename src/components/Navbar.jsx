import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles, Settings } from 'lucide-react';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'wellness', label: 'Wellness' },
  { id: 'products', label: 'Products' },
  { id: 'partner', label: 'Partner' },
  { id: 'break-zone', label: 'Break Zone' },
];

export default function Navbar({
  activeView = 'home',
  onNavigate,
  onLogout,
  onOpenSettings,
  enabledFeatures = { wellness: true, products: true, partner: true, 'break-zone': true },
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className={`mx-auto max-w-6xl rounded-full transition-all duration-500 pointer-events-auto ${
          scrolled
            ? 'glass-pill py-2.5 px-4 sm:px-6 shadow-lg'
            : 'glass-pill py-3 px-5 sm:px-7'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Logo with cute flower/moon icon */}
          <a
            href="#home"
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#F8DCE8] via-[#DCD5F3] to-[#FFD9CE] shadow-inner transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
              <svg
                viewBox="0 0 32 32"
                className="h-5 w-5 text-[#493748]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Crescent Moon + Blossom */}
                <path
                  d="M21.5 18.8A7.5 7.5 0 0 1 12.2 9.5a7.5 7.5 0 1 0 9.3 9.3Z"
                  fill="#493748"
                  fillOpacity="0.85"
                />
                <circle cx="20.5" cy="10.5" r="2.2" fill="#F8DCE8" stroke="#493748" strokeWidth="1.2" />
                <circle cx="23.5" cy="13" r="1.3" fill="#FFD9CE" />
              </svg>
            </span>
            <span className="font-display text-xl font-semibold tracking-tight text-[#493748]">
              HerHarmony
            </span>
          </a>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-1 lg:gap-2">
            {NAV_LINKS.filter((l) => l.id === 'home' || enabledFeatures[l.id] !== false).map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate?.(link.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`relative px-3.5 py-2 text-sm font-medium rounded-full transition-all duration-300 cursor-pointer ${
                    activeView === link.id
                      ? 'bg-[#F8DCE8]/85 text-[#493748] font-semibold shadow-sm'
                      : 'text-[#493748]/85 hover:text-[#493748] hover:bg-[#F8DCE8]/55'
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Auth / Settings / Logout */}
          <div className="hidden md:flex items-center gap-2">
            {onOpenSettings && (
              <button
                type="button"
                onClick={onOpenSettings}
                aria-label="Open settings"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/80 hover:bg-[#DCD5F3]/60 text-[#493748] transition-colors cursor-pointer"
              >
                <Settings className="h-4 w-4" />
              </button>
            )}
            {onLogout ? (
              <button
                type="button"
                onClick={onLogout}
                className="px-5 py-2 text-sm font-semibold text-[#493748] rounded-full bg-[#F8DCE8]/70 hover:bg-[#F8DCE8] transition-all cursor-pointer"
              >
                Logout
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate?.('login');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-4 py-2 text-sm font-medium text-[#493748] rounded-full transition-all duration-300 hover:bg-[#DCD5F3]/50 cursor-pointer"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate?.('signup');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#493748] to-[#634B61] px-5 py-2 text-sm font-semibold text-[#FFF9F5] shadow-md shadow-[#493748]/15 transition-all duration-300 hover:scale-[1.03] hover:shadow-lg cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#F8DCE8]" />
                  Sign Up
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F8DCE8]/60 text-[#493748] transition-colors hover:bg-[#F8DCE8]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: 'easeInOut' }}
              className="md:hidden overflow-hidden"
            >
              <div className="pt-4 pb-2 flex flex-col gap-1.5 border-t border-[#493748]/10 mt-3">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => {
                      onNavigate?.(link.id);
                      setMobileOpen(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`px-4 py-2.5 rounded-2xl text-left text-sm font-medium transition-colors cursor-pointer ${
                      activeView === link.id
                        ? 'bg-[#F8DCE8]/75 text-[#493748] font-semibold'
                        : 'text-[#493748] hover:bg-[#F8DCE8]/50'
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
                <div className="flex items-center gap-2 pt-2">
                  <a
                    href="/login"
                    onClick={(e) => {
                      e.preventDefault();
                      setMobileOpen(false);
                    }}
                    className="flex-1 text-center py-2.5 rounded-full text-sm font-medium text-[#493748] bg-[#DCD5F3]/45"
                  >
                    Login
                  </a>
                  <a
                    href="/signup"
                    onClick={(e) => {
                      e.preventDefault();
                      setMobileOpen(false);
                    }}
                    className="flex-1 text-center py-2.5 rounded-full text-sm font-semibold text-[#FFF9F5] bg-[#493748]"
                  >
                    Sign Up
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
