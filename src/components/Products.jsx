import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const products = [
  {
    id: 'jar-1kg',
    name: '1 KG Jar',
    type: 'Jar',
    weight: '1 KG',
    description: 'Ideal for small families. Premium glass jar preserves freshness and aroma for longer.',
    color: 'from-forest-800 to-forest-900',
    features: ['Air-tight seal', 'Reusable jar', 'Perfect for 2-3 people'],
  },
  {
    id: 'jar-1.5kg',
    name: '1.5 KG Jar',
    type: 'Jar',
    weight: '1.5 KG',
    description: 'Perfect for medium families. The larger jar format ensures your rice stays fresh.',
    color: 'from-forest-800 to-forest-900',
    features: ['Air-tight seal', 'Reusable jar', 'Perfect for 3-4 people'],
  },
  {
    id: 'bag-1kg',
    name: '1 KG Bag',
    type: 'Bag',
    weight: '1 KG',
    description: 'Compact and convenient. Premium foil bag keeps rice at peak quality.',
    color: 'from-forest-700 to-forest-900',
    features: ['Food-grade foil', 'Compact size', 'Easy storage'],
  },
  {
    id: 'bag-3kg',
    name: '3 KG Bag',
    type: 'Bag',
    weight: '3 KG',
    description: 'The most popular size. Great value for regular families who love Khajoor Rice.',
    color: 'from-forest-700 to-forest-900',
    features: ['Food-grade foil', 'Most popular', 'Great value'],
    popular: true,
  },
  {
    id: 'bag-5kg',
    name: '5 KG Bag',
    type: 'Bag',
    weight: '5 KG',
    description: 'Bulk purchase for larger families, restaurants, and frequent rice lovers.',
    color: 'from-forest-700 to-forest-900',
    features: ['Food-grade foil', 'Best value', 'Restaurant grade'],
  },
];

const filters = ['All', 'Jar', 'Bag'];

export default function Products() {
  const [active, setActive] = useState('All');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const filtered = active === 'All' ? products : products.filter((p) => p.type === active);

  return (
    <section id="products" className="relative py-32 bg-forest-950 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="text-xs tracking-[0.4em] uppercase text-gold-500 mb-4">Our Range</p>
          <h2 className="font-display text-5xl lg:text-6xl font-bold text-cream">
            Choose Your{' '}
            <span className="gold-shimmer">Perfect Pack</span>
          </h2>
          <p className="mt-4 text-cream/50 max-w-xl mx-auto">
            Available in jars and bags — from 1 KG to 5 KG. Every size delivers the same exceptional Khajoor quality.
          </p>
          <div className="mt-6 h-px w-20 bg-gold-500/50 mx-auto" />
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center gap-2 mb-14"
        >
          {filters.map((f) => (
            <motion.button
              key={f}
              onClick={() => setActive(f)}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2 text-xs tracking-widest uppercase rounded-full border transition-all duration-300 ${
                active === f
                  ? 'bg-gold-500 text-forest-950 border-gold-500 font-semibold'
                  : 'border-gold-600/30 text-gold-300/60 hover:border-gold-500/60 hover:text-gold-300'
              }`}
            >
              {f}
            </motion.button>
          ))}
        </motion.div>

        {/* Products grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((product, i) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Nutrition note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 glass-card rounded-2xl p-8"
        >
          <div className="flex flex-wrap gap-8 items-center justify-between">
            <div>
              <p className="text-xs tracking-widest uppercase text-gold-400 mb-2">Nutrition per 100g</p>
              <h3 className="font-display text-2xl text-cream font-semibold">
                Khajoor Nutritional Profile
              </h3>
            </div>
            <div className="flex flex-wrap gap-8">
              {[
                { label: 'Energy', value: '360', unit: 'kcal' },
                { label: 'Carbohydrates', value: '78.5', unit: 'g' },
                { label: 'Protein', value: '7.5', unit: 'g' },
                { label: 'Fat', value: '0.5', unit: 'g' },
                { label: 'Fiber', value: '1.0', unit: 'g' },
              ].map((n) => (
                <div key={n.label} className="text-center">
                  <div className="font-display text-2xl font-bold text-gold-400">
                    {n.value}
                    <span className="text-sm text-gold-400/60 ml-1">{n.unit}</span>
                  </div>
                  <div className="text-xs tracking-wider uppercase text-cream/40 mt-1">
                    {n.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ProductCard({ product }) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
      className="relative glass-card rounded-2xl overflow-hidden group h-full flex flex-col"
    >
      {/* Popular badge */}
      {product.popular && (
        <div className="absolute top-4 right-4 z-10 px-3 py-1 bg-gold-500 text-forest-950 text-[10px] tracking-widest uppercase font-bold rounded-full">
          Most Popular
        </div>
      )}

      {/* Visual area */}
      <div className={`relative h-48 bg-gradient-to-br ${product.color} flex items-center justify-center overflow-hidden`}>
        {/* Decorative background circles */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-48 h-48 rounded-full border border-gold-500/10" />
          <div className="absolute w-32 h-32 rounded-full border border-gold-500/10" />
        </div>

        {/* Product visual */}
        <div className="relative z-10 flex flex-col items-center">
          <ProductVisual type={product.type} weight={product.weight} />
        </div>

        {/* Bottom gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-forest-900/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="font-display text-xl font-semibold text-cream">
              {product.name}
            </h3>
            <p className="text-xs text-gold-400/60 tracking-widest uppercase mt-0.5">
              {product.type} Packaging
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold gold-shimmer font-display">
              {product.weight}
            </div>
          </div>
        </div>

        <p className="text-cream/50 text-sm leading-relaxed mb-5 flex-1">
          {product.description}
        </p>

        {/* Features */}
        <ul className="space-y-2 mb-6">
          {product.features.map((f) => (
            <li key={f} className="flex items-center gap-2 text-xs text-cream/60">
              <span className="w-4 h-4 rounded-full bg-gold-500/15 border border-gold-500/30 flex items-center justify-center flex-shrink-0">
                <svg viewBox="0 0 12 12" className="w-2.5 h-2.5 text-gold-400" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2 6l2.5 2.5L10 3.5" />
                </svg>
              </span>
              {f}
            </li>
          ))}
        </ul>

        {/* Order button */}
        <motion.a
          href="#contact"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="block text-center py-3 text-xs tracking-widest uppercase font-semibold border border-gold-500/40 text-gold-400 rounded-full hover:bg-gold-500/10 transition-all duration-300 no-underline group-hover:border-gold-500/70"
        >
          Order Now
        </motion.a>
      </div>
    </motion.div>
  );
}

function ProductVisual({ type, weight }) {
  if (type === 'Jar') {
    return (
      <div className="relative">
        <svg viewBox="0 0 80 100" className="w-20 h-24 drop-shadow-2xl">
          {/* Jar body */}
          <rect x="15" y="30" width="50" height="60" rx="8" fill="#0A2015" stroke="#C8943A" strokeWidth="1.5" />
          {/* Jar lid */}
          <rect x="12" y="22" width="56" height="14" rx="5" fill="#1A3A28" stroke="#C8943A" strokeWidth="1.5" />
          {/* Rice grains inside */}
          <rect x="15" y="50" width="50" height="40" rx="0 0 8 8" fill="rgba(245,223,160,0.08)" />
          {/* Label area */}
          <rect x="20" y="38" width="40" height="42" rx="4" fill="#0D2B1A" stroke="rgba(200,148,58,0.3)" strokeWidth="0.5" />
          {/* Palm logo area */}
          <circle cx="40" cy="52" r="8" fill="rgba(200,148,58,0.15)" stroke="rgba(200,148,58,0.4)" strokeWidth="0.5" />
          {/* Weight text area */}
          <rect x="25" y="68" width="30" height="6" rx="2" fill="rgba(200,148,58,0.15)" />
        </svg>
        <div className="text-gold-400 font-bold text-sm text-center -mt-2">{weight}</div>
      </div>
    );
  }

  return (
    <div className="relative">
      <svg viewBox="0 0 70 110" className="w-16 h-28 drop-shadow-2xl">
        {/* Bag body */}
        <path d="M10 25 Q10 15 20 13 L50 13 Q60 15 60 25 L62 95 Q62 105 52 105 L18 105 Q8 105 8 95 Z" fill="#0A2015" stroke="#C8943A" strokeWidth="1.5" />
        {/* Handle hole */}
        <ellipse cx="35" cy="13" rx="8" ry="5" fill="none" stroke="#C8943A" strokeWidth="1.5" />
        {/* Label area */}
        <rect x="14" y="28" width="42" height="60" rx="3" fill="#0D2B1A" stroke="rgba(200,148,58,0.3)" strokeWidth="0.5" />
        {/* Branding area */}
        <circle cx="35" cy="47" r="10" fill="rgba(200,148,58,0.12)" stroke="rgba(200,148,58,0.4)" strokeWidth="0.5" />
        {/* Weight area */}
        <rect x="22" y="72" width="26" height="7" rx="2" fill="rgba(200,148,58,0.15)" />
        {/* Bottom gusset */}
        <path d="M8 85 Q8 105 18 105 L52 105 Q62 105 62 85" fill="rgba(200,148,58,0.08)" />
      </svg>
      <div className="text-gold-400 font-bold text-sm text-center -mt-2">{weight}</div>
    </div>
  );
}
