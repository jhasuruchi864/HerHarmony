import { useState } from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun, Flower2, CloudSun } from 'lucide-react';

const PHASES = [
  {
    id: 'menstrual',
    name: 'Inner Winter',
    phase: 'Menstrual Phase',
    days: 'Days 1–5',
    icon: Moon,
    bg: 'from-[#DCD5F3]/75 to-[#F8DCE8]/60',
    accent: '#DCD5F3',
    description:
      'A sacred time for rest, warm teas, and gentle reflection. Honor your body’s need to slow down and reset.',
    ritual: 'Warm ginger infusion & restorative journaling',
  },
  {
    id: 'follicular',
    name: 'Inner Spring',
    phase: 'Follicular Phase',
    days: 'Days 6–13',
    icon: Flower2,
    bg: 'from-[#C8DDCB]/70 to-[#FFF9F5]',
    accent: '#C8DDCB',
    description:
      'Fresh energy blooms as estrogen rises. Curiosity, creativity, and lightness naturally return.',
    ritual: 'Morning walks & playful creative planning',
  },
  {
    id: 'ovulatory',
    name: 'Inner Summer',
    phase: 'Ovulatory Phase',
    days: 'Days 14–17',
    icon: Sun,
    bg: 'from-[#FFD9CE]/75 to-[#F8DCE8]/65',
    accent: '#FFD9CE',
    description:
      'Your radiant peak—confidence, warmth, and connection shine effortlessly.',
    ritual: 'Joyful movement & heartfelt conversations',
  },
  {
    id: 'luteal',
    name: 'Inner Autumn',
    phase: 'Luteal Phase',
    days: 'Days 18–28',
    icon: CloudSun,
    bg: 'from-[#F8DCE8]/75 to-[#DCD5F3]/60',
    accent: '#F8DCE8',
    description:
      'A grounding wind-down. Protect your peace, nourish deeply, and listen closely to your intuition.',
    ritual: 'Magnesium-rich meals & cozy evening boundaries',
  },
];

export default function WellnessPhases() {
  const [activeId, setActiveId] = useState('follicular');

  return (
    <section id="explore" className="relative py-24 sm:py-32 px-6 bg-[#FFF9F5]">
      <div className="mx-auto max-w-6xl">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block rounded-full bg-[#F8DCE8]/70 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#493748]">
            Cycle Harmony
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-5xl font-semibold text-[#493748]">
            Move with Your Natural Seasons
          </h2>
          <p className="mt-4 text-[#493748]/75 text-base sm:text-lg">
            Every phase brings its own quiet wisdom. Tap a season to explore how
            HerHarmony supports your mind and body.
          </p>
        </div>

        <div id="wellness" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PHASES.map((item, idx) => {
            const Icon = item.icon;
            const isActive = activeId === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`text-left rounded-3xl p-6 transition-all duration-300 bg-gradient-to-br ${item.bg} border ${
                  isActive
                    ? 'border-[#493748]/35 shadow-xl scale-[1.02]'
                    : 'border-white/80 shadow-md hover:shadow-lg hover:-translate-y-1'
                }`}
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/80 text-[#493748] shadow-sm">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-semibold text-[#493748]/70 bg-white/60 px-3 py-1 rounded-full">
                    {item.days}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-semibold text-[#493748]">
                  {item.name}
                </h3>
                <p className="text-xs font-medium uppercase tracking-wider text-[#493748]/65 mt-0.5">
                  {item.phase}
                </p>
                <p className="mt-3 text-sm text-[#493748]/80 leading-relaxed">
                  {item.description}
                </p>

                <div className="mt-5 pt-4 border-t border-[#493748]/10">
                  <p className="text-xs font-semibold text-[#493748]/70">
                    Gentle Ritual
                  </p>
                  <p className="text-xs text-[#493748] mt-1">{item.ritual}</p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
