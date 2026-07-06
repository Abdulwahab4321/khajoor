import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';

const products = [
  {
    id: 'jar-1kg', name: '1 KG Jar', type: 'Jar', weight: '1 KG',
    tagline: 'Perfect for small families',
    description: 'Our premium 1 KG glass jar is ideal for small families or those trying Khajoor for the first time. The airtight seal preserves the natural aroma and freshness of the extra long grain basmati rice for months.',
    features: ['Air-tight seal', 'Reusable premium jar', 'Perfect for 2–3 people', 'Ideal for gifting', 'UV-protected glass'],
    specs: [['Grain Length', 'Extra Long (>7.5mm)'], ['Moisture', '<12%'], ['Broken %', '<1%'], ['Aroma', 'Premium'], ['Processing', 'Double Polished']],
    cookingTime: '20–25 min', servings: '6–8', bestFor: 'Daily Cooking, Biryani, Pulao',
  },
  {
    id: 'jar-1.5kg', name: '1.5 KG Jar', type: 'Jar', weight: '1.5 KG',
    tagline: 'Value size for regular use',
    description: 'The 1.5 KG jar is the perfect middle ground — more quantity with the same premium glass packaging. Great for medium families who love having Khajoor rice on the table regularly.',
    features: ['Air-tight seal', 'Reusable premium jar', 'Perfect for 3–4 people', 'More value per KG', 'Long shelf life'],
    specs: [['Grain Length', 'Extra Long (>7.5mm)'], ['Moisture', '<12%'], ['Broken %', '<1%'], ['Aroma', 'Premium'], ['Processing', 'Double Polished']],
    cookingTime: '20–25 min', servings: '10–12', bestFor: 'Daily Cooking, Special Occasions',
  },
  {
    id: 'bag-1kg', name: '1 KG Bag', type: 'Bag', weight: '1 KG',
    tagline: 'Convenient everyday pack',
    description: 'Compact and easy to store, the 1 KG foil bag delivers the same premium Khajoor quality in a practical format. Perfect for everyday cooking or when jar storage isn\'t available.',
    features: ['Food-grade foil bag', 'Resealable design', 'Compact storage', 'Lightweight & travel-friendly', 'Easy to pour'],
    specs: [['Grain Length', 'Extra Long (>7.5mm)'], ['Moisture', '<12%'], ['Broken %', '<1%'], ['Aroma', 'Premium'], ['Processing', 'Double Polished']],
    cookingTime: '20–25 min', servings: '6–8', bestFor: 'Daily Cooking, Travel, Gifting',
  },
  {
    id: 'bag-3kg', name: '3 KG Bag', type: 'Bag', weight: '3 KG',
    tagline: 'Most popular family pack',
    description: 'Our best-selling size. The 3 KG bag is perfect for medium to large families and offers excellent value without compromising on Khajoor\'s signature quality, aroma, and grain length.',
    features: ['Food-grade foil bag', 'Ergonomic handle', 'Best value for families', 'Double-layer protection', 'Premium seal lock'],
    specs: [['Grain Length', 'Extra Long (>7.5mm)'], ['Moisture', '<12%'], ['Broken %', '<1%'], ['Aroma', 'Premium'], ['Processing', 'Double Polished']],
    cookingTime: '20–25 min', servings: '18–22', bestFor: 'Family Cooking, Parties, Daily Use',
    popular: true,
  },
  {
    id: 'bag-5kg', name: '5 KG Bag', type: 'Bag', weight: '5 KG',
    tagline: 'Best value bulk pack',
    description: 'The 5 KG bag is ideal for large families, restaurants, caterers, and bulk buyers. Get the best price per kilogram while enjoying the same unmatched Khajoor quality from every single grain.',
    features: ['Heavy-duty foil bag', 'Reinforced handles', 'Best price per KG', 'Restaurant grade', 'Long shelf life'],
    specs: [['Grain Length', 'Extra Long (>7.5mm)'], ['Moisture', '<12%'], ['Broken %', '<1%'], ['Aroma', 'Premium'], ['Processing', 'Double Polished']],
    cookingTime: '20–25 min', servings: '30–36', bestFor: 'Restaurants, Catering, Large Families',
  },
];

const nutrition = [
  { label: 'Energy', value: '360', unit: 'kcal' },
  { label: 'Carbohydrates', value: '78.5', unit: 'g' },
  { label: 'Protein', value: '7.5', unit: 'g' },
  { label: 'Total Fat', value: '0.5', unit: 'g' },
  { label: 'Dietary Fiber', value: '1.0', unit: 'g' },
  { label: 'Sodium', value: '1', unit: 'mg' },
];

function ProductCard({ product, index }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
      className="relative glass-card rounded-3xl overflow-hidden"
    >
      {product.popular && (
        <div className="absolute top-5 right-5 z-20 px-4 py-1.5 bg-gold-500 text-forest-950 text-[10px] tracking-widest uppercase font-bold rounded-full">
          ★ Most Popular
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* Visual panel */}
        <div className="relative bg-gradient-to-br from-forest-800 to-forest-950 flex flex-col items-center justify-center p-8 sm:p-12 min-h-[260px] sm:min-h-[300px]">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-52 h-52 rounded-full border border-gold-500/8" />
            <div className="absolute w-36 h-36 rounded-full border border-gold-500/8" />
          </div>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
            className="relative z-10"
          >
            <ProductVisual type={product.type} weight={product.weight} />
          </motion.div>
          <div className="mt-4 px-5 py-2 bg-forest-950/70 backdrop-blur border border-gold-500/20 rounded-full">
            <span className="gold-shimmer font-display font-bold text-2xl">{product.weight}</span>
          </div>
          <p className="mt-2 text-xs tracking-widest uppercase text-gold-400/50">{product.type} Packaging</p>
        </div>

        {/* Content panel */}
        <div className="p-8 flex flex-col">
          <div className="mb-4">
            <h2 className="font-display text-3xl font-bold text-cream mb-1">{product.name}</h2>
            <p className="text-gold-400/60 text-sm italic">{product.tagline}</p>
          </div>
          <p className="text-cream/55 text-sm leading-relaxed mb-6">{product.description}</p>

          {/* Features */}
          <div className="mb-5">
            <p className="text-xs tracking-widest uppercase text-gold-400/70 mb-3">Features</p>
            <ul className="space-y-2">
              {product.features.map(f => (
                <li key={f} className="flex items-center gap-2 text-sm text-cream/60">
                  <span className="w-4 h-4 rounded-full bg-gold-500/15 border border-gold-500/30 flex items-center justify-center flex-shrink-0">
                    <svg viewBox="0 0 10 10" className="w-2 h-2 text-gold-400" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" d="M2 5l2 2 4-4"/></svg>
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Specs */}
          <div className="mb-5 p-4 bg-forest-950/50 rounded-xl border border-gold-600/10">
            <p className="text-xs tracking-widest uppercase text-gold-400/70 mb-3">Specifications</p>
            <div className="space-y-1.5">
              {product.specs.map(([k, v]) => (
                <div key={k} className="flex justify-between text-sm">
                  <span className="text-cream/40">{k}</span>
                  <span className="text-cream/70 font-medium">{v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Cooking info */}
          <div className="flex gap-4 mb-6">
            {[['Cook Time', product.cookingTime], ['Servings', product.servings]].map(([l, v]) => (
              <div key={l} className="flex-1 p-3 glass-card rounded-xl text-center">
                <p className="text-[10px] tracking-widest uppercase text-gold-400/50 mb-0.5">{l}</p>
                <p className="text-cream/80 text-sm font-semibold">{v}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-cream/35 mb-6"><span className="text-gold-400/50">Best for:</span> {product.bestFor}</p>

          <div className="mt-auto">
            <Link to="/contact">
              <motion.span
                whileHover={{ scale: 1.03, boxShadow: '0 0 25px rgba(200,148,58,0.2)' }}
                whileTap={{ scale: 0.97 }}
                className="inline-block w-full text-center py-3.5 bg-gradient-to-r from-gold-500 to-gold-400 text-forest-950 font-semibold text-xs tracking-widest uppercase rounded-full cursor-pointer"
              >
                Order This Pack
              </motion.span>
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProductsPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[55vh] flex items-end pb-16 overflow-hidden bg-forest-950">
        <div className="absolute inset-0 bg-gradient-to-b from-forest-950 via-forest-900/70 to-forest-950" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full bg-gold-500/5 blur-[120px]" />
        <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: 'linear-gradient(rgba(200,148,58,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(200,148,58,0.5) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-32">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold-500" />
              <Link to="/" className="text-xs tracking-[0.35em] uppercase text-gold-400/50 no-underline hover:text-gold-400 transition-colors">Home</Link>
              <span className="text-gold-600/30 text-xs">/</span>
              <span className="text-xs tracking-[0.35em] uppercase text-gold-400">Products</span>
              <span className="h-px w-8 bg-gradient-to-l from-transparent to-gold-500" />
            </div>
            <h1 className="font-display text-7xl lg:text-9xl font-bold text-cream leading-none mb-5">
              Our <span className="gold-shimmer">Products</span>
            </h1>
            <p className="text-cream/50 text-lg max-w-lg">Five premium pack sizes — same exceptional Khajoor quality in every grain.</p>
          </motion.div>
        </div>
      </section>

      {/* Product cards */}
      <section className="py-20 bg-forest-950 relative">
        <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/25 to-transparent" />
        <div className="max-w-6xl mx-auto px-6 space-y-8">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>

      {/* Nutrition */}
      <section className="py-20 bg-forest-900 relative">
        <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/25 to-transparent" />
        <div className="max-w-5xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} viewport={{ once: true }} className="text-center mb-12">
            <p className="text-xs tracking-[0.4em] uppercase text-gold-500 mb-4">Nutritional Information</p>
            <h2 className="font-display text-5xl font-bold text-cream">Per <span className="gold-shimmer">100g</span> Serving</h2>
            <div className="mt-4 h-px w-16 bg-gold-500/40 mx-auto" />
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {nutrition.map((n, i) => (
              <motion.div key={n.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, borderColor: 'rgba(200,148,58,0.4)' }}
                className="glass-card rounded-2xl p-5 text-center"
              >
                <div className="font-display text-3xl font-bold gold-shimmer mb-1">{n.value}</div>
                <div className="text-gold-400/50 text-xs mb-1">{n.unit}</div>
                <div className="text-cream/40 text-xs tracking-wider uppercase">{n.label}</div>
              </motion.div>
            ))}
          </div>
          <p className="text-center text-cream/25 text-xs mt-6">* Approximate values per 100g uncooked rice.</p>
        </div>
      </section>
    </div>
  );
}

function ProductVisual({ type, weight }) {
  if (type === 'Jar') {
    return (
      <svg viewBox="0 0 90 120" className="w-28 h-36 drop-shadow-2xl">
        <rect x="15" y="35" width="60" height="75" rx="10" fill="#0A2015" stroke="#C8943A" strokeWidth="1.5" />
        <rect x="12" y="25" width="66" height="16" rx="6" fill="#1A3A28" stroke="#C8943A" strokeWidth="1.5" />
        <rect x="15" y="62" width="60" height="48" rx="0 0 10 10" fill="rgba(245,223,160,0.06)" />
        <rect x="22" y="43" width="46" height="55" rx="5" fill="#0D2B1A" stroke="rgba(200,148,58,0.25)" strokeWidth="0.8" />
        <circle cx="45" cy="62" r="10" fill="rgba(200,148,58,0.12)" stroke="rgba(200,148,58,0.4)" strokeWidth="0.8" />
        <rect x="27" y="80" width="36" height="8" rx="3" fill="rgba(200,148,58,0.12)" />
        <rect x="30" y="91" width="30" height="4" rx="2" fill="rgba(200,148,58,0.08)" />
        <rect x="17" y="37" width="6" height="60" rx="3" fill="rgba(255,255,255,0.03)" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 80 130" className="w-20 h-36 drop-shadow-2xl">
      <path d="M12 30 Q12 18 22 16 L58 16 Q68 18 68 30 L72 108 Q72 120 60 120 L20 120 Q8 120 8 108 Z" fill="#0A2015" stroke="#C8943A" strokeWidth="1.5" />
      <ellipse cx="40" cy="16" rx="10" ry="6" fill="none" stroke="#C8943A" strokeWidth="1.5" />
      <rect x="16" y="34" width="48" height="70" rx="4" fill="#0D2B1A" stroke="rgba(200,148,58,0.25)" strokeWidth="0.8" />
      <circle cx="40" cy="57" r="12" fill="rgba(200,148,58,0.1)" stroke="rgba(200,148,58,0.4)" strokeWidth="0.8" />
      <rect x="25" y="80" width="30" height="8" rx="3" fill="rgba(200,148,58,0.12)" />
      <rect x="28" y="91" width="24" height="4" rx="2" fill="rgba(200,148,58,0.08)" />
      <path d="M8 96 Q8 120 20 120 L60 120 Q72 120 72 96" fill="rgba(200,148,58,0.06)" />
    </svg>
  );
}
