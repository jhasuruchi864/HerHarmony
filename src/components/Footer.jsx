import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, Globe, Share2, Mail, Heart } from 'lucide-react';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Mood Garden', href: '#mood' },
  { label: 'Cycle Rhythm', href: '#cycle' },
  { label: 'Partner Connect', href: '#partner' },
  { label: 'Products', href: '#products' },
  { label: 'Break Zone', href: '#break-zone' },
  { label: 'Self-Care', href: '#wellness' },
];

const INFO_DOCS = {
  about: {
    title: 'About Us',
    body: 'HerHarmony is a gentle, dreamy women’s wellness space created to help you honor your natural rhythm, emotions, and self-care in every phase of life.',
  },
  privacy: {
    title: 'Privacy Policy',
    body: 'Your privacy matters. In this frontend preview, no personal data is transmitted to or stored on external servers.',
  },
  terms: {
    title: 'Terms and Conditions',
    body: 'HerHarmony provides general educational wellness content only and is not a substitute for professional medical advice, diagnosis, or treatment.',
  },
  faqs: {
    title: 'FAQs',
    body: 'All cycle estimates, mood check-ins, and hydration trackers in this preview run locally in your browser session.',
  },
  contact: {
    title: 'Contact Us',
    body: 'Have feedback or ideas for HerHarmony? Reach out to our team at hello@herharmony.example.',
  },
};

export default function Footer() {
  const shouldReduceMotion = useReducedMotion();
  const [activeDoc, setActiveDoc] = useState(null);

  return (
    <footer
      id="footer"
      className="relative overflow-hidden bg-gradient-to-b from-[#493748] via-[#5A4258] to-[#3A2A39] text-[#FFF9F5] pt-16 pb-10 px-6"
    >
      {/* Sunset-inspired top glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-48 w-[640px] rounded-full bg-gradient-to-r from-[#F8DCE8]/25 via-[#FFD9CE]/20 to-[#DCD5F3]/25 blur-[90px]" />

      {/* Subtle Floating Petals */}
      <motion.span
        aria-hidden="true"
        animate={shouldReduceMotion ? {} : { y: [0, -10, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none hidden sm:block absolute top-12 right-[12%] text-xl opacity-60"
      >
        🌸
      </motion.span>
      <motion.span
        aria-hidden="true"
        animate={shouldReduceMotion ? {} : { y: [0, -8, 0], rotate: [0, -8, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        className="pointer-events-none hidden sm:block absolute bottom-16 left-[8%] text-lg opacity-50"
      >
        🪷
      </motion.span>

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#home" className="inline-flex items-center gap-2.5 group">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#F8DCE8] via-[#DCD5F3] to-[#FFD9CE] text-[#493748]">
                <Heart className="h-4 w-4 fill-[#493748]" />
              </span>
              <span className="font-display text-2xl font-semibold tracking-tight text-[#FFF9F5]">
                HerHarmony
              </span>
            </a>
            <p className="mt-3 text-sm font-semibold text-[#F8DCE8]">
              Every Phase of You Matters.
            </p>
            <p className="mt-2 text-xs sm:text-sm text-[#FFF9F5]/75 leading-relaxed max-w-sm">
              A dreamy, supportive wellness universe designed to help you understand
              your rhythm, care for your body, and bloom softly.
            </p>

            {/* Social Links */}
            <div className="mt-5 flex items-center gap-3">
              <a
                href="#footer"
                aria-label="Instagram"
                onClick={(e) => {
                  e.preventDefault();
                  setActiveDoc(INFO_DOCS.contact);
                }}
                className="h-9 w-9 rounded-full bg-white/10 hover:bg-[#F8DCE8]/25 flex items-center justify-center transition-colors"
              >
                <Globe className="h-4 w-4 text-[#F8DCE8]" />
              </a>
              <a
                href="#footer"
                aria-label="YouTube"
                onClick={(e) => {
                  e.preventDefault();
                  setActiveDoc(INFO_DOCS.contact);
                }}
                className="h-9 w-9 rounded-full bg-white/10 hover:bg-[#F8DCE8]/25 flex items-center justify-center transition-colors"
              >
                <Share2 className="h-4 w-4 text-[#F8DCE8]" />
              </a>
              <a
                href="#footer"
                aria-label="Email"
                onClick={(e) => {
                  e.preventDefault();
                  setActiveDoc(INFO_DOCS.contact);
                }}
                className="h-9 w-9 rounded-full bg-white/10 hover:bg-[#F8DCE8]/25 flex items-center justify-center transition-colors"
              >
                <Mail className="h-4 w-4 text-[#F8DCE8]" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#DCD5F3] mb-4">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 gap-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#FFF9F5]/80 hover:text-[#F8DCE8] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & Legal Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#DCD5F3] mb-4">
              Information
            </h3>
            <ul className="space-y-2.5 text-sm">
              {Object.entries(INFO_DOCS).map(([key, doc]) => (
                <li key={key}>
                  <button
                    type="button"
                    onClick={() => setActiveDoc(doc)}
                    className="text-[#FFF9F5]/80 hover:text-[#F8DCE8] transition-colors cursor-pointer text-left"
                  >
                    {doc.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFF9F5]/65">
          <p>© {new Date().getFullYear()} HerHarmony. All rights reserved.</p>
          <p>Crafted with softness &amp; care.</p>
        </div>
      </div>

      {/* Info Modal */}
      <AnimatePresence>
        {activeDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#3A2A39]/60 backdrop-blur-sm p-4"
            onClick={() => setActiveDoc(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl bg-[#FFF9F5] text-[#493748] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-display text-xl font-semibold">{activeDoc.title}</h4>
                <button
                  type="button"
                  onClick={() => setActiveDoc(null)}
                  aria-label="Close"
                  className="h-8 w-8 rounded-full bg-[#F8DCE8]/70 flex items-center justify-center cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="text-sm text-[#493748]/80 leading-relaxed">{activeDoc.body}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
