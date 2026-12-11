import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Plus, Trash2, Check, Sparkles, Sun, Sunset, Moon } from 'lucide-react';

const ROUTINE_PERIODS = [
  { id: 'morning', label: 'Morning', icon: Sun },
  { id: 'afternoon', label: 'Afternoon', icon: Sunset },
  { id: 'evening', label: 'Evening', icon: Moon },
];

const OPTIONAL_IDEAS = [
  'Light 15-min stretch or walk',
  'Focused study / deep work block',
  'Warm herbal tea & screen break',
  'Early wind-down & reading',
];

export default function CycleSyncPlanner() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem('hh_planner_tasks');
      return saved
        ? JSON.parse(saved)
        : [
            { id: '1', text: 'Morning hydration & gentle stretch', period: 'morning', done: true },
            { id: '2', text: '25-min focused work session', period: 'afternoon', done: false },
          ];
    } catch {
      return [];
    }
  });
  const [newTask, setNewTask] = useState('');
  const [period, setPeriod] = useState('morning');

  useEffect(() => {
    try {
      localStorage.setItem('hh_planner_tasks', JSON.stringify(tasks));
    } catch {}
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks((prev) => [
      ...prev,
      { id: `${Date.now()}`, text: newTask.trim(), period, done: false },
    ]);
    setNewTask('');
  };

  const toggleTask = (id) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const deleteTask = (id) =>
    setTasks((prev) => prev.filter((t) => t.id !== id));

  const doneCount = tasks.filter((t) => t.done).length;
  const pct = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0;

  return (
    <section id="planner" className="py-20 px-4 sm:px-6 bg-[#FFF9F5]">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCD5F3]/80 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#493748]">
              <Calendar className="h-3.5 w-3.5" />
              Cycle Sync Life Planner
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#493748]">
              Plan Your Day Gently
            </h2>
            <p className="mt-1 text-sm text-[#493748]/75">
              Customize morning, afternoon, and evening routines at your own pace.
            </p>
          </div>
          <div className="rounded-full bg-[#C8DDCB]/70 px-4 py-2 text-xs font-semibold text-[#493748]">
            Daily Progress: {pct}% ({doneCount}/{tasks.length})
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 glass-card rounded-[2rem] p-6 sm:p-8">
            <form onSubmit={addTask} className="flex flex-wrap gap-2.5 mb-6">
              <input
                type="text"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                placeholder="Add a routine or task..."
                className="flex-1 min-w-[180px] rounded-full bg-white/90 border border-[#493748]/15 px-4 py-2.5 text-sm text-[#493748]"
              />
              <select
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                className="rounded-full bg-white/90 border border-[#493748]/15 px-4 py-2.5 text-xs font-semibold text-[#493748]"
              >
                {ROUTINE_PERIODS.map((p) => (
                  <option key={p.id} value={p.id}>{p.label}</option>
                ))}
              </select>
              <button
                type="submit"
                className="inline-flex items-center gap-1 rounded-full bg-[#493748] px-5 py-2.5 text-xs font-semibold text-[#FFF9F5] cursor-pointer"
              >
                <Plus className="h-4 w-4" /> Add
              </button>
            </form>

            <div className="space-y-5">
              {ROUTINE_PERIODS.map((rp) => {
                const Icon = rp.icon;
                const list = tasks.filter((t) => t.period === rp.id);
                return (
                  <div key={rp.id}>
                    <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#6B4E69] mb-2">
                      <Icon className="h-3.5 w-3.5" /> {rp.label}
                    </h3>
                    {list.length === 0 ? (
                      <p className="text-xs text-[#493748]/50 italic">No tasks yet.</p>
                    ) : (
                      <ul className="space-y-2">
                        {list.map((t) => (
                          <li
                            key={t.id}
                            className="flex items-center justify-between rounded-2xl bg-white/85 px-4 py-2.5 border border-white"
                          >
                            <button
                              type="button"
                              onClick={() => toggleTask(t.id)}
                              className="flex items-center gap-2.5 text-left text-sm text-[#493748] cursor-pointer"
                            >
                              <span
                                className={`h-5 w-5 rounded-full flex items-center justify-center border ${
                                  t.done ? 'bg-[#493748] border-[#493748] text-white' : 'border-[#493748]/30'
                                }`}
                              >
                                {t.done && <Check className="h-3 w-3" />}
                              </span>
                              <span className={t.done ? 'line-through opacity-60' : ''}>{t.text}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteTask(t.id)}
                              aria-label="Delete task"
                              className="text-[#493748]/45 hover:text-[#493748] cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-4 glass-card rounded-[2rem] p-6">
            <h3 className="font-display text-xl font-semibold text-[#493748] flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#6B4E69]" /> Optional Ideas
            </h3>
            <p className="mt-1 text-xs text-[#493748]/70">
              Everyone’s energy differs—pick only what feels right today.
            </p>
            <div className="mt-4 space-y-2">
              {OPTIONAL_IDEAS.map((idea) => (
                <button
                  key={idea}
                  type="button"
                  onClick={() =>
                    setTasks((prev) => [
                      ...prev,
                      { id: `${Date.now()}`, text: idea, period, done: false },
                    ])
                  }
                  className="w-full text-left rounded-2xl bg-white/80 hover:bg-[#F8DCE8]/60 px-4 py-2.5 text-xs font-medium text-[#493748] transition-colors cursor-pointer"
                >
                  + {idea}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
