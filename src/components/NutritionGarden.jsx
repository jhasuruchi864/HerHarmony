import { useState } from 'react';
import { Utensils, Heart, Clock } from 'lucide-react';

const RECIPES = [
  {
    id: 'oat-bowl',
    title: 'Warm Berry & Chia Oat Bowl',
    category: 'Breakfast',
    diet: 'Vegetarian',
    time: '10 mins',
    emoji: '🍓',
    ingredients: 'Rolled oats, almond milk, chia seeds, mixed berries, honey.',
  },
  {
    id: 'lentil-soup',
    title: 'Cozy Spinach & Lentil Soup',
    category: 'Lunch',
    diet: 'Vegetarian',
    time: '25 mins',
    emoji: '🍲',
    ingredients: 'Red lentils, fresh spinach, garlic, cumin, lemon juice.',
  },
  {
    id: 'salmon-bowl',
    title: 'Herbed Salmon & Quinoa Bowl',
    category: 'Dinner',
    diet: 'Non-Vegetarian',
    time: '20 mins',
    emoji: '🥗',
    ingredients: 'Baked salmon, cooked quinoa, avocado, cucumber, olive oil.',
  },
  {
    id: 'trail-mix',
    title: 'Dark Chocolate & Pumpkin Seed Mix',
    category: 'Snack',
    diet: 'Vegetarian',
    time: '2 mins',
    emoji: '🌰',
    ingredients: 'Pumpkin seeds, walnuts, dark chocolate chips, dried cranberries.',
  },
];

export default function NutritionGarden() {
  const [diet, setDiet] = useState('All');
  const [favorites, setFavorites] = useState([]);

  const visible = RECIPES.filter((r) => diet === 'All' || r.diet === diet);

  const toggleFav = (id) =>
    setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  return (
    <section id="nutrition" className="py-20 px-4 sm:px-6 bg-gradient-to-b from-[#FFF9F5] to-[#C8DDCB]/25">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C8DDCB]/80 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#493748]">
              <Utensils className="h-3.5 w-3.5" />
              Food &amp; Nutrition Garden
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#493748]">
              Nourish Your Body Gently
            </h2>
          </div>

          <div className="flex gap-2">
            {['All', 'Vegetarian', 'Non-Vegetarian'].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDiet(d)}
                className={`rounded-full px-4 py-2 text-xs font-semibold cursor-pointer ${
                  diet === d ? 'bg-[#493748] text-[#FFF9F5]' : 'bg-white/80 text-[#493748]'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visible.map((r) => {
            const isFav = favorites.includes(r.id);
            return (
              <div key={r.id} className="glass-card rounded-[2rem] p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-3xl">{r.emoji}</span>
                    <button
                      type="button"
                      onClick={() => toggleFav(r.id)}
                      aria-label="Favorite recipe"
                      className="cursor-pointer"
                    >
                      <Heart
                        className={`h-4 w-4 ${isFav ? 'fill-[#F48FB1] text-[#F48FB1]' : 'text-[#493748]/40'}`}
                      />
                    </button>
                  </div>
                  <span className="text-[11px] font-semibold text-[#6B4E69]">
                    {r.category} · {r.diet}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-semibold text-[#493748]">{r.title}</h3>
                  <p className="mt-2 text-xs text-[#493748]/75 leading-relaxed">{r.ingredients}</p>
                </div>
                <div className="mt-4 flex items-center gap-1 text-[11px] font-semibold text-[#493748]/65">
                  <Clock className="h-3.5 w-3.5" /> {r.time}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
