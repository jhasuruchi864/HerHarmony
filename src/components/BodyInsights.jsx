import { useState } from 'react';
import { BarChart3, Info } from 'lucide-react';

export default function BodyInsights({ selectedMood, selectedSymptoms = [] }) {
  const [range, setRange] = useState('month');

  return (
    <section id="insights" className="py-20 px-4 sm:px-6 bg-[#FFF9F5]">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCD5F3]/80 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#493748]">
              <BarChart3 className="h-3.5 w-3.5" />
              My Body Pattern Insights
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#493748]">
              Gentle Pattern Overview
            </h2>
          </div>

          <div className="flex gap-2">
            {['week', 'month', 'year'].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRange(r)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold capitalize cursor-pointer ${
                  range === r ? 'bg-[#493748] text-[#FFF9F5]' : 'bg-white/80 text-[#493748]'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-[2rem] p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div className="rounded-2xl bg-white/85 p-4">
              <p className="text-xs text-[#493748]/65">Current Session Mood</p>
              <p className="font-display text-xl font-semibold text-[#493748] capitalize mt-1">
                {selectedMood || 'Not logged yet'}
              </p>
            </div>
            <div className="rounded-2xl bg-white/85 p-4">
              <p className="text-xs text-[#493748]/65">Recorded Symptoms</p>
              <p className="font-display text-xl font-semibold text-[#493748] mt-1">
                {selectedSymptoms.length > 0 ? selectedSymptoms.join(', ') : 'None yet'}
              </p>
            </div>
            <div className="rounded-2xl bg-white/85 p-4">
              <p className="text-xs text-[#493748]/65">View Window</p>
              <p className="font-display text-xl font-semibold text-[#493748] capitalize mt-1">
                {range}ly Summary
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F8DCE8]/45 p-5 flex items-start gap-3 text-xs sm:text-sm text-[#493748]">
            <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#6B4E69]" />
            <p>
              <strong>Insufficient multi-month history:</strong> Connect a backend account and log
              at least 2–3 cycles to unlock long-term cycle length and symptom trend charts.
              Observed patterns are for awareness only and are not a medical diagnosis.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
