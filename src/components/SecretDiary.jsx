import { useState, useEffect } from 'react';
import { BookHeart, Lock, Plus, Trash2, Search } from 'lucide-react';

export default function SecretDiary() {
  const [entries, setEntries] = useState(() => {
    try {
      const saved = localStorage.getItem('hh_secret_diary');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [note, setNote] = useState('');
  const [mood, setMood] = useState('Calm');
  const [search, setSearch] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('hh_secret_diary', JSON.stringify(entries));
    } catch {}
  }, [entries]);

  const addEntry = (e) => {
    e.preventDefault();
    if (!note.trim()) return;
    setEntries((prev) => [
      {
        id: `${Date.now()}`,
        date: new Date().toLocaleDateString(),
        mood,
        note: note.trim(),
      },
      ...prev,
    ]);
    setNote('');
  };

  const filtered = entries.filter(
    (e) =>
      e.note.toLowerCase().includes(search.toLowerCase()) ||
      e.mood.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section id="diary" className="py-20 px-4 sm:px-6 bg-[#FFF9F5]">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F8DCE8]/85 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#493748]">
              <BookHeart className="h-3.5 w-3.5" />
              Secret Wellness Diary
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#493748]">
              Your Private Journal
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B4E69] bg-[#DCD5F3]/50 px-3.5 py-1.5 rounded-full">
            <Lock className="h-3.5 w-3.5" /> Private · Stored Locally Only
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form onSubmit={addEntry} className="lg:col-span-5 glass-card rounded-[2rem] p-6 space-y-4">
            <label className="block text-xs font-semibold text-[#493748]/75">
              Mood
              <select
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                className="mt-1 w-full rounded-2xl bg-white/90 border border-[#493748]/15 px-3.5 py-2 text-sm text-[#493748]"
              >
                <option>Calm</option>
                <option>Happy</option>
                <option>Tired</option>
                <option>Emotional</option>
                <option>Tender</option>
              </select>
            </label>
            <label className="block text-xs font-semibold text-[#493748]/75">
              Personal Note
              <textarea
                rows={4}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Write freely—your diary is never shared with partners..."
                className="mt-1 w-full rounded-2xl bg-white/90 border border-[#493748]/15 p-3.5 text-sm text-[#493748]"
              />
            </label>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-[#493748] py-2.5 text-xs font-semibold text-[#FFF9F5] cursor-pointer"
            >
              <Plus className="h-4 w-4" /> Save Entry Locally
            </button>
          </form>

          <div className="lg:col-span-7 glass-card rounded-[2rem] p-6">
            <div className="relative mb-4">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#493748]/45" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search diary entries..."
                className="w-full rounded-full bg-white/85 border border-[#493748]/15 pl-10 pr-4 py-2 text-xs sm:text-sm text-[#493748]"
              />
            </div>

            {filtered.length === 0 ? (
              <p className="text-sm text-[#493748]/65 py-8 text-center">
                No diary entries yet. Write your first private reflection!
              </p>
            ) : (
              <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                {filtered.map((entry) => (
                  <div
                    key={entry.id}
                    className="rounded-2xl bg-white/85 p-4 border border-white flex items-start justify-between gap-3"
                  >
                    <div>
                      <span className="text-[11px] font-semibold text-[#6B4E69]">
                        {entry.date} · {entry.mood}
                      </span>
                      <p className="mt-1 text-sm text-[#493748]">{entry.note}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setEntries((prev) => prev.filter((x) => x.id !== entry.id))}
                      aria-label="Delete entry"
                      className="text-[#493748]/40 hover:text-[#493748] cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
