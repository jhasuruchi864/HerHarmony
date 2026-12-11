import { useState, useEffect } from 'react';
import { Bell, Plus, Trash2, Check } from 'lucide-react';

export default function ReminderStudio() {
  const [reminders, setReminders] = useState(() => {
    try {
      const saved = localStorage.getItem('hh_reminders');
      return saved
        ? JSON.parse(saved)
        : [
            { id: '1', title: 'Drink a glass of water', category: 'Hydration', time: '10:00', done: false },
          ];
    } catch {
      return [];
    }
  });
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Hydration');
  const [time, setTime] = useState('09:00');
  const [permStatus, setPermStatus] = useState(
    typeof Notification !== 'undefined' ? Notification.permission : 'unsupported'
  );

  useEffect(() => {
    try {
      localStorage.setItem('hh_reminders', JSON.stringify(reminders));
    } catch {}
  }, [reminders]);

  const requestPermission = async () => {
    if (typeof Notification === 'undefined') return;
    const res = await Notification.requestPermission();
    setPermStatus(res);
  };

  const addReminder = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setReminders((prev) => [
      ...prev,
      { id: `${Date.now()}`, title: title.trim(), category, time, done: false },
    ]);
    setTitle('');
  };

  return (
    <section id="reminders" className="py-20 px-4 sm:px-6 bg-[#FFF9F5]">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD9CE]/80 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#493748]">
              <Bell className="h-3.5 w-3.5" />
              Smart Reminder Studio
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#493748]">
              Gentle Daily Reminders
            </h2>
          </div>

          <button
            type="button"
            onClick={requestPermission}
            className="rounded-full bg-white/85 border border-[#493748]/15 px-4 py-2 text-xs font-semibold text-[#493748] cursor-pointer"
          >
            Browser Notifications: {permStatus}
          </button>
        </div>

        <div className="glass-card rounded-[2rem] p-6 sm:p-8">
          <form onSubmit={addReminder} className="flex flex-wrap gap-2.5 mb-6">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Reminder message..."
              className="flex-1 min-w-[180px] rounded-full bg-white/90 border border-[#493748]/15 px-4 py-2 text-sm text-[#493748]"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-full bg-white/90 border border-[#493748]/15 px-4 py-2 text-xs font-semibold text-[#493748]"
            >
              <option>Hydration</option>
              <option>Upcoming Period</option>
              <option>Self-Care</option>
              <option>Diary</option>
              <option>Custom</option>
            </select>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="rounded-full bg-white/90 border border-[#493748]/15 px-3 py-2 text-xs text-[#493748]"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-full bg-[#493748] px-5 py-2 text-xs font-semibold text-[#FFF9F5] cursor-pointer"
            >
              <Plus className="h-4 w-4" /> Add
            </button>
          </form>

          <ul className="space-y-2.5">
            {reminders.map((r) => (
              <li
                key={r.id}
                className="flex items-center justify-between rounded-2xl bg-white/85 px-4 py-3 border border-white"
              >
                <button
                  type="button"
                  onClick={() =>
                    setReminders((prev) =>
                      prev.map((x) => (x.id === r.id ? { ...x, done: !x.done } : x))
                    )
                  }
                  className="flex items-center gap-2.5 text-sm text-[#493748] cursor-pointer"
                >
                  <span
                    className={`h-5 w-5 rounded-full flex items-center justify-center border ${
                      r.done ? 'bg-[#493748] border-[#493748] text-white' : 'border-[#493748]/30'
                    }`}
                  >
                    {r.done && <Check className="h-3 w-3" />}
                  </span>
                  <span className={r.done ? 'line-through opacity-60' : ''}>
                    {r.title} · <strong className="text-xs text-[#6B4E69]">{r.category} ({r.time})</strong>
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setReminders((prev) => prev.filter((x) => x.id !== r.id))}
                  aria-label="Delete reminder"
                  className="text-[#493748]/45 hover:text-[#493748] cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
