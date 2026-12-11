import { useState } from 'react';
import { BookOpen, Bookmark, Search } from 'lucide-react';

const ARTICLES = [
  {
    id: 'menstrual-basics',
    topic: 'Menstrual Health',
    title: 'Understanding Your 4 Cycle Phases',
    summary: 'Learn how Menstrual, Follicular, Ovulation, and Luteal phases work together.',
  },
  {
    id: 'hygiene',
    topic: 'Period Hygiene',
    title: 'Safe & Comfortable Period Hygiene',
    summary: 'Practical tips on changing pads, cups, and liners regularly to stay fresh.',
  },
  {
    id: 'pcos',
    topic: 'PCOS Awareness',
    title: 'What Is PCOS? General Overview',
    summary: 'An educational introduction to Polycystic Ovary Syndrome and when to see a doctor.',
  },
  {
    id: 'myths',
    topic: 'Myths vs Facts',
    title: 'Period Myths vs. Evidence-Aware Facts',
    summary: 'Clearing up common misconceptions about exercise, bathing, and nutrition.',
  },
];

export default function LearningLibrary() {
  const [search, setSearch] = useState('');
  const [saved, setSaved] = useState([]);

  const visible = ARTICLES.filter(
    (a) =>
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.topic.toLowerCase().includes(search.toLowerCase())
  );

  const toggleSave = (id) =>
    setSaved((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  return (
    <section id="library" className="py-20 px-4 sm:px-6 bg-gradient-to-b from-[#FFF9F5] to-[#DCD5F3]/25">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F8DCE8]/85 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#493748]">
              <BookOpen className="h-3.5 w-3.5" />
              HerHealth Learning Library
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#493748]">
              Trustworthy Wellness Guides
            </h2>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#493748]/45" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search topics..."
              className="w-full rounded-full bg-white/85 border border-[#493748]/15 pl-10 pr-4 py-2 text-xs text-[#493748]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visible.map((a) => {
            const isSaved = saved.includes(a.id);
            return (
              <div key={a.id} className="glass-card rounded-[2rem] p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-semibold text-[#6B4E69]">{a.topic}</span>
                    <button
                      type="button"
                      onClick={() => toggleSave(a.id)}
                      aria-label="Bookmark article"
                      className="cursor-pointer"
                    >
                      <Bookmark
                        className={`h-4 w-4 ${isSaved ? 'fill-[#493748] text-[#493748]' : 'text-[#493748]/40'}`}
                      />
                    </button>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#493748]">{a.title}</h3>
                  <p className="mt-2 text-xs text-[#493748]/75 leading-relaxed">{a.summary}</p>
                </div>
                <p className="mt-4 text-[10px] text-[#493748]/55">
                  General education only · Not medical advice
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
