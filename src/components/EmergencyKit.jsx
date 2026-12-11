import { useState, useEffect } from 'react';
import { BriefcaseMedical, Plus, Check, Trash2 } from 'lucide-react';

const TEMPLATES = {
  'School / Work Bag': [
    { id: '1', name: 'Sanitary pads', qty: 3, packed: true },
    { id: '2', name: 'Extra underwear', qty: 1, packed: false },
    { id: '3', name: 'Wet wipes', qty: 1, packed: true },
    { id: '4', name: 'Heating patch', qty: 1, packed: false },
  ],
  'Travel Kit': [
    { id: '5', name: 'Menstrual cup', qty: 1, packed: true },
    { id: '6', name: 'Tampons', qty: 4, packed: false },
    { id: '7', name: 'Pain comfort essentials', qty: 1, packed: false },
  ],
};

export default function EmergencyKit() {
  const [kitName, setKitName] = useState('School / Work Bag');
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem('hh_emergency_kit');
      return saved ? JSON.parse(saved) : TEMPLATES['School / Work Bag'];
    } catch {
      return TEMPLATES['School / Work Bag'];
    }
  });
  const [customItem, setCustomItem] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('hh_emergency_kit', JSON.stringify(items));
    } catch {}
  }, [items]);

  const packedCount = items.filter((i) => i.packed).length;
  const pct = items.length ? Math.round((packedCount / items.length) * 100) : 0;

  const addCustom = (e) => {
    e.preventDefault();
    if (!customItem.trim()) return;
    setItems((prev) => [
      ...prev,
      { id: `${Date.now()}`, name: customItem.trim(), qty: 1, packed: false },
    ]);
    setCustomItem('');
  };

  return (
    <section id="emergency-kit" className="py-20 px-4 sm:px-6 bg-gradient-to-b from-[#FFF9F5] to-[#F8DCE8]/30">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD9CE]/80 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#493748]">
              <BriefcaseMedical className="h-3.5 w-3.5" />
              Period Emergency Kit
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#493748]">
              Pack Your Peace of Mind
            </h2>
          </div>

          <div className="flex gap-2">
            {Object.keys(TEMPLATES).map((tpl) => (
              <button
                key={tpl}
                type="button"
                onClick={() => {
                  setKitName(tpl);
                  setItems(TEMPLATES[tpl]);
                }}
                className={`rounded-full px-4 py-2 text-xs font-semibold cursor-pointer ${
                  kitName === tpl
                    ? 'bg-[#493748] text-[#FFF9F5]'
                    : 'bg-white/80 text-[#493748]'
                }`}
              >
                {tpl}
              </button>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-[2rem] p-6 sm:p-8">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-semibold text-[#493748]">{kitName}</span>
            <span className="rounded-full bg-[#C8DDCB]/80 px-3 py-1 text-xs font-bold text-[#493748]">
              {pct}% Packed
            </span>
          </div>

          <form onSubmit={addCustom} className="flex gap-2 mb-5">
            <input
              type="text"
              value={customItem}
              onChange={(e) => setCustomItem(e.target.value)}
              placeholder="Add custom item (e.g., lip balm)..."
              className="flex-1 rounded-full bg-white/90 border border-[#493748]/15 px-4 py-2 text-sm text-[#493748]"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-full bg-[#493748] px-5 py-2 text-xs font-semibold text-[#FFF9F5] cursor-pointer"
            >
              <Plus className="h-4 w-4" /> Add
            </button>
          </form>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {items.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between rounded-2xl bg-white/85 px-4 py-3 border border-white"
              >
                <button
                  type="button"
                  onClick={() =>
                    setItems((prev) =>
                      prev.map((i) => (i.id === item.id ? { ...i, packed: !i.packed } : i))
                    )
                  }
                  className="flex items-center gap-2.5 text-sm text-[#493748] cursor-pointer"
                >
                  <span
                    className={`h-5 w-5 rounded-full flex items-center justify-center border ${
                      item.packed ? 'bg-[#493748] border-[#493748] text-white' : 'border-[#493748]/30'
                    }`}
                  >
                    {item.packed && <Check className="h-3 w-3" />}
                  </span>
                  <span className={item.packed ? 'line-through opacity-65' : ''}>
                    {item.name} (×{item.qty})
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setItems((prev) => prev.filter((i) => i.id !== item.id))}
                  aria-label="Remove item"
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
