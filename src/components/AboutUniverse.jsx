import { motion } from 'framer-motion';

export default function AboutUniverse() {
  return (
    <>
      <section id="about" className="py-24 px-6 bg-[#FFF9F5]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-5xl rounded-[2.5rem] bg-gradient-to-br from-[#F8DCE8]/70 via-[#DCD5F3]/55 to-[#FFD9CE]/65 p-8 sm:p-14 text-center shadow-xl border border-white/80"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-[#493748]/75">
            Our Promise
          </p>
          <h2 className="mt-4 font-display text-3xl sm:text-5xl font-semibold text-[#493748]">
            Every Phase of You Matters.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg text-[#493748]/80 leading-relaxed">
            HerHarmony was born from a simple belief: women’s wellness should
            feel warm, poetic, and empowering—never cold or clinical. Whether
            you are resting, blooming, or beginning again, you belong here.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="#home"
              className="rounded-full bg-[#493748] px-7 py-3.5 text-sm font-semibold text-[#FFF9F5] shadow-md transition-all hover:scale-[1.03]"
            >
              Back to the Garden
            </a>
          </div>
        </motion.div>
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
