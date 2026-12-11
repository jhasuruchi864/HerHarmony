import { motion } from 'framer-motion';
import { Heart, Sparkles, Leaf } from 'lucide-react';

const ESSENTIALS = [
  {
    title: 'Moonlight Rosehip Elixir',
    tag: 'Skin & Calm',
    description:
      'Cold-pressed botanical oils infused with chamomile and rosehip to soothe evening tension.',
    color: 'bg-[#F8DCE8]/55',
    icon: Sparkles,
  },
  {
    title: 'Sage & Lavender Cloud Balm',
    tag: 'Cycle Comfort',
    description:
      'A velvety, warming balm crafted for tender days when your body asks for extra softness.',
    color: 'bg-[#DCD5F3]/55',
    icon: Heart,
  },
  {
    title: 'Botanical Rhythm Journal',
    tag: 'Mindful Tracking',
    description:
      'Track moods, energy, and dreams in a gentle keepsake designed without clinical pressure.',
    color: 'bg-[#C8DDCB]/55',
    icon: Leaf,
  },
];

export default function CuratedProducts() {
  return (
    <section
      id="products"
      className="relative py-24 px-6 bg-gradient-to-b from-[#FFF9F5] via-[#F8DCE8]/25 to-[#FFF9F5]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="inline-block rounded-full bg-[#DCD5F3]/75 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#493748]">
              Soft Rituals
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl font-semibold text-[#493748]">
              Thoughtful Essentials
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#493748]/75">
            Crafted with clean botanicals and pastel serenity to turn everyday
            self-care into a quiet celebration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {ESSENTIALS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card rounded-3xl p-7 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1.5"
              >
                <div>
                  <div
                    className={`h-40 rounded-2xl ${item.color} flex items-center justify-center mb-6 relative overflow-hidden`}
                  >
                    <div className="h-20 w-20 rounded-full bg-white/70 flex items-center justify-center shadow-sm animate-float-slow">
                      <Icon className="h-8 w-8 text-[#493748]" />
                    </div>
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#493748]/60">
                    {item.tag}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#493748]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#493748]/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <a
                  href="#about"
                  className="mt-6 inline-flex items-center text-sm font-semibold text-[#493748] hover:underline underline-offset-4"
                >
                  Discover ritual →
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
