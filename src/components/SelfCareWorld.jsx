import { motion } from 'framer-motion';

const EDITORIAL_STORIES = [
  {
    tag: 'Relief & Warmth',
    title: 'Soothing Period Cramps',
    description:
      'Gentle heat therapy, magnesium-rich dark chocolate, and slow diaphragmatic breathing help relax uterine muscles naturally.',
    emoji: '🫖',
    bubbleBg: 'from-[#F8DCE8] to-[#FFD9CE]',
  },
  {
    tag: 'Deep Rest',
    title: 'Guilt-Free Slowing Down',
    description:
      'Your body is doing quiet, powerful work. Give yourself permission to cancel non-essential plans and rest under soft blankets.',
    emoji: '🌙',
    bubbleBg: 'from-[#DCD5F3] to-[#F8DCE8]',
  },
  {
    tag: 'Gentle Movement',
    title: 'Soft Stretching & Flow',
    description:
      'A 10-minute child’s pose or slow walk in fresh air boosts endorphins and eases lower-back tension without exhausting you.',
    emoji: '🪷',
    bubbleBg: 'from-[#C8DDCB] to-[#FFF9F5]',
  },
];

export default function SelfCareWorld() {
  return (
    <>
      <section
        id="wellness"
        className="py-24 sm:py-32 px-6 bg-gradient-to-b from-[#FFF9F5] via-[#DCD5F3]/25 to-[#FFF9F5]"
      >
        <div className="mx-auto max-w-5xl">
          <div className="max-w-2xl mb-16">
            <span className="inline-block rounded-full bg-[#FFD9CE]/80 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#493748]">
              Period Self-Care World
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl font-semibold text-[#493748]">
              Soft Rituals for Tender Days
            </h2>
            <p className="mt-4 text-base text-[#493748]/75 leading-relaxed">
              Editorial notes on caring for your body with warmth, patience, and zero pressure.
            </p>
          </div>

          <div className="space-y-14">
            {EDITORIAL_STORIES.map((story, idx) => (
              <motion.article
                key={story.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col ${
                  idx % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'
                } items-center gap-8 md:gap-14`}
              >
                {/* Floating 3D-Styled Illustration Orb */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, delay: idx * 0.5, ease: 'easeInOut' }}
                  className={`w-44 h-44 sm:w-52 sm:h-52 shrink-0 rounded-full bg-gradient-to-br ${story.bubbleBg} shadow-[0_24px_50px_rgba(73,55,72,0.12),inset_0_4px_12px_rgba(255,255,255,0.9)] border border-white flex items-center justify-center text-6xl`}
                >
                  {story.emoji}
                </motion.div>

                {/* Editorial Copy */}
                <div className="max-w-lg text-center md:text-left">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#6B4E69]">
                    {story.tag}
                  </span>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#493748]">
                    {story.title}
                  </h3>
                  <p className="mt-3 text-base text-[#493748]/80 leading-relaxed">
                    {story.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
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
