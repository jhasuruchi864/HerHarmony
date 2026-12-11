import { useState, useMemo } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Search, Scale, X, Sparkles, Check } from 'lucide-react';

const CATEGORIES = [
  'All',
  'Sanitary Pads',
  'Menstrual Cups',
  'Period Underwear',
  'Heating Pads',
  'Panty Liners',
  'Self-Care Essentials',
];

const PRODUCTS = [
  {
    id: 'rael-pads',
    name: 'Organic Cotton Cover Pads',
    brand: 'Rael',
    category: 'Sanitary Pads',
    emoji: '🪷',
    bg: 'from-[#F8DCE8] to-[#FFF9F5]',
    description: 'Breathable organic cotton top sheet designed for everyday cycle comfort.',
    material: '100% certified organic cotton top sheet, chlorine-free core',
    usage: 'Change every 4–6 hours or as needed based on flow.',
    comfort: 'Soft, fragrance-free surface with wings for secure fit.',
    features: 'Dermatologist-tested, hypoallergenic, breathable',
    care: 'Single-use disposable; wrap and dispose in a bin (do not flush).',
    safety: 'Fragrance-free; discontinue use if skin irritation occurs.',
  },
  {
    id: 'saalt-cup',
    name: 'Soft Reusable Menstrual Cup',
    brand: 'Saalt',
    category: 'Menstrual Cups',
    emoji: '🌙',
    bg: 'from-[#DCD5F3] to-[#FFF9F5]',
    description: 'Flexible medical-grade silicone cup made for gentle, reusable protection.',
    material: '100% medical-grade silicone (BPA- and latex-free)',
    usage: 'Can be worn up to 12 hours depending on flow; empty, rinse, and reinsert.',
    comfort: 'Extra-soft silicone designed for sensitive bladders.',
    features: 'Reusable for years, leak-resistant seal',
    care: 'Wash with mild, unscented soap and boil for 4–5 minutes between cycles.',
    safety: 'Follow package instructions; remove within 12 hours.',
  },
  {
    id: 'thinx-underwear',
    name: 'Classic Hiphugger Period Underwear',
    brand: 'Thinx',
    category: 'Period Underwear',
    emoji: '🌸',
    bg: 'from-[#FFD9CE]/80 to-[#FFF9F5]',
    description: 'Washable, absorbent underwear designed to replace or back up disposables.',
    material: 'Organic cotton lining with moisture-wicking absorbent layers',
    usage: 'Wear alone on light-to-medium days or as backup on heavier days.',
    comfort: 'Soft, tag-free waistband with breathable gusset.',
    features: 'Reusable, odor-controlling, machine washable',
    care: 'Rinse in cold water after wear, machine wash cold, and hang dry.',
    safety: 'Avoid fabric softeners or bleach to preserve absorbency.',
  },
  {
    id: 'nua-heating',
    name: 'Self-Heating Cramp Comfort Patch',
    brand: 'Nua',
    category: 'Heating Pads',
    emoji: '🫖',
    bg: 'from-[#F8DCE8]/85 to-[#FFD9CE]/60',
    description: 'Air-activated warm patch for gentle lower-abdomen or back comfort.',
    material: 'Soft non-woven fabric with natural iron-powder heat core',
    usage: 'Peel and stick onto the outside of underwear (not directly on skin).',
    comfort: 'Thin, discreet warmth for up to 8 hours.',
    features: 'Portable, air-activated, fragrance-free',
    care: 'Single-use; allow to cool completely before disposing.',
    safety: 'Never apply directly to bare skin; remove if it feels too hot.',
  },
  {
    id: 'carefree-liners',
    name: 'Breathable Daily Panty Liners',
    brand: 'Carefree',
    category: 'Panty Liners',
    emoji: '✨',
    bg: 'from-[#C8DDCB]/70 to-[#FFF9F5]',
    description: 'Ultra-thin liners for light spotting, discharge, or tampon backup.',
    material: 'Soft cotton-feel cover with breathable backing',
    usage: 'Replace every 4–6 hours to stay fresh.',
    comfort: 'Flexible, barely-there feel for everyday movement.',
    features: 'Unscented, thin profile, stays in place',
    care: 'Single-use disposable; do not flush.',
    safety: 'Unscented to minimize irritation.',
  },
  {
    id: 'burts-balm',
    name: 'Soothing Botanical Body Balm',
    brand: "Burt's Bees",
    category: 'Self-Care Essentials',
    emoji: '🌿',
    bg: 'from-[#DCD5F3]/70 to-[#C8DDCB]/50',
    description: 'Nourishing plant-oil balm for dry skin and relaxing evening massage.',
    material: 'Beeswax, sweet almond oil, and vitamin E',
    usage: 'Warm a small amount between hands and massage onto dry areas.',
    comfort: 'Rich, non-greasy texture with a mild natural aroma.',
    features: '100% natural-origin ingredients, paraben-free',
    care: 'Store in a cool, dry place away from direct sunlight.',
    safety: 'For external use only; patch test if you have sensitive skin.',
  },
];

export default function ProductsDiscovery() {
  const shouldReduceMotion = useReducedMotion();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [brand, setBrand] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [compareIds, setCompareIds] = useState([]);

  const brands = useMemo(
    () => ['All', ...Array.from(new Set(PRODUCTS.map((p) => p.brand)))],
    []
  );

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesCat = category === 'All' || p.category === category;
      const matchesBrand = brand === 'All' || p.brand === brand;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchesCat && matchesBrand && matchesSearch;
    });
  }, [search, category, brand]);

  const compareProducts = PRODUCTS.filter((p) => compareIds.includes(p.id));

  const toggleCompare = (id) => {
    setCompareIds((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : prev.length < 3
        ? [...prev, id]
        : prev
    );
  };

  return (
    <section
      id="products"
      className="relative py-24 sm:py-32 px-4 sm:px-6 bg-gradient-to-b from-[#FFF9F5] via-[#F8DCE8]/30 to-[#FFF9F5]"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F8DCE8]/85 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#493748]">
            <Sparkles className="h-3.5 w-3.5" />
            Product Showroom
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-5xl font-semibold text-[#493748]">
            Discover Period Care Essentials
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#493748]/75">
            Explore, filter, and compare thoughtful period care products. Prices vary by
            retailer and are not invented here.
          </p>
        </div>

        {/* Search & Filters */}
        <div className="glass-card rounded-3xl p-5 mb-10 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="relative sm:col-span-2">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#493748]/50" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products or brands..."
                className="w-full rounded-2xl bg-white/85 border border-[#493748]/15 pl-10 pr-4 py-2.5 text-sm text-[#493748] focus:outline-none focus:ring-2 focus:ring-[#F48FB1]"
              />
            </div>

            <select
              aria-label="Filter by brand"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="rounded-2xl bg-white/85 border border-[#493748]/15 px-4 py-2.5 text-sm text-[#493748]"
            >
              {brands.map((b) => (
                <option key={b} value={b}>
                  {b === 'All' ? 'All Brands' : b}
                </option>
              ))}
            </select>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  category === cat
                    ? 'bg-[#493748] text-[#FFF9F5] shadow-sm'
                    : 'bg-white/80 text-[#493748] hover:bg-[#F8DCE8]/70'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((product, idx) => {
            const isCompared = compareIds.includes(product.id);
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={shouldReduceMotion ? {} : { y: -4 }}
                className="glass-card rounded-[2rem] p-6 flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`h-40 rounded-2xl bg-gradient-to-br ${product.bg} flex items-center justify-center text-5xl mb-5 shadow-inner border border-white`}
                  >
                    {product.emoji}
                  </div>
                  <div className="flex items-center justify-between text-xs text-[#6B4E69] font-semibold">
                    <span>{product.brand}</span>
                    <span>{product.category}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-[#493748]">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#493748]/75 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="flex-1 rounded-full bg-[#493748] py-2.5 text-xs font-semibold text-[#FFF9F5] shadow-md hover:scale-[1.02] transition-transform cursor-pointer"
                  >
                    View Details
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleCompare(product.id)}
                    className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2.5 text-xs font-semibold border transition-colors cursor-pointer ${
                      isCompared
                        ? 'bg-[#C8DDCB] border-[#81C784] text-[#493748]'
                        : 'bg-white/80 border-[#493748]/15 text-[#493748] hover:bg-[#DCD5F3]/50'
                    }`}
                  >
                    {isCompared ? <Check className="h-3.5 w-3.5" /> : <Scale className="h-3.5 w-3.5" />}
                    Compare
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Product Comparison Panel */}
        {compareProducts.length > 0 && (
          <div className="mt-12 glass-card rounded-[2rem] p-6 sm:p-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-2xl font-semibold text-[#493748]">
                Product Comparison ({compareProducts.length}/3)
              </h3>
              <button
                type="button"
                onClick={() => setCompareIds([])}
                className="text-xs font-semibold text-[#6B4E69] hover:underline cursor-pointer"
              >
                Clear Comparison
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-[#493748]/15">
                    <th className="py-2 pr-4 font-semibold text-[#493748]/70">Feature</th>
                    {compareProducts.map((p) => (
                      <th key={p.id} className="py-2 px-3 font-display text-base text-[#493748]">
                        {p.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#493748]/10">
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[#493748]/70">Material</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="py-3 px-3 text-[#493748]/85">{p.material}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[#493748]/70">Usage</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="py-3 px-3 text-[#493748]/85">{p.usage}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[#493748]/70">Comfort</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="py-3 px-3 text-[#493748]/85">{p.comfort}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[#493748]/70">Features</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="py-3 px-3 text-[#493748]/85">{p.features}</td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Product Details Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#493748]/30 backdrop-blur-sm p-4"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-[2rem] bg-[#FFF9F5] p-7 shadow-2xl border border-white max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#6B4E69]">
                  {selectedProduct.brand} · {selectedProduct.category}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  aria-label="Close"
                  className="h-9 w-9 rounded-full bg-[#F8DCE8]/70 flex items-center justify-center text-[#493748] hover:bg-[#F8DCE8] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 flex items-center gap-4">
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${selectedProduct.bg} flex items-center justify-center text-3xl shrink-0 border border-white`}
                >
                  {selectedProduct.emoji}
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#493748]">
                  {selectedProduct.name}
                </h3>
              </div>

              <p className="mt-4 text-sm text-[#493748]/80 leading-relaxed">
                {selectedProduct.description}
              </p>

              <div className="mt-5 space-y-3 text-xs sm:text-sm">
                <div className="rounded-2xl bg-white/85 p-3.5 border border-[#493748]/10">
                  <p className="font-semibold text-[#493748]">Usage Information</p>
                  <p className="text-[#493748]/80 mt-0.5">{selectedProduct.usage}</p>
                </div>
                <div className="rounded-2xl bg-white/85 p-3.5 border border-[#493748]/10">
                  <p className="font-semibold text-[#493748]">Care Instructions</p>
                  <p className="text-[#493748]/80 mt-0.5">{selectedProduct.care}</p>
                </div>
                <div className="rounded-2xl bg-white/85 p-3.5 border border-[#493748]/10">
                  <p className="font-semibold text-[#493748]">Safety Information</p>
                  <p className="text-[#493748]/80 mt-0.5">{selectedProduct.safety}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
