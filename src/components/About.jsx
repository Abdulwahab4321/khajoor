import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const stats = [
  { value: '100%', label: 'Pure Basmati' },
  { value: '5+', label: 'Pack Sizes' },
  { value: 'A+', label: 'Export Grade' },
  { value: '★★★★★', label: 'Premium Quality' },
];

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="about" className="relative py-32 bg-forest-950 overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: Text content */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.9 }}
            >
              <p className="text-xs tracking-[0.4em] uppercase text-gold-500 mb-4 font-medium">
                Our Story
              </p>
              <h2 className="font-display text-5xl lg:text-6xl font-bold text-cream leading-tight mb-6">
                Born From the{' '}
                <span className="gold-shimmer">Fertile Fields</span>{' '}
                of Pakistan
              </h2>
              <div className="h-px w-20 bg-gold-500/50 mb-8" />
              <p className="text-cream/60 text-lg leading-relaxed mb-6">
                Khajoor Premium Basmati Rice is cultivated from the finest rice-growing regions of Pakistan. Each grain embodies centuries of agricultural heritage and the rich, fertile soil that makes Pakistani basmati rice world-renowned.
              </p>
              <p className="text-cream/50 leading-relaxed mb-10">
                Manufactured and packed by <span className="text-gold-400 font-medium">ATR Mills</span> at Lahore, Punjab — and marketed exclusively by <span className="text-gold-400 font-medium">Zeeshan Enterprises</span> — Khajoor represents a commitment to purity, aroma, and excellence in every single grain.
              </p>
            </motion.div>

            {/* Badges */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-wrap gap-3"
            >
              {['BRC Certified', 'Halal Assured', 'Export Approved', 'Lab Tested'].map((b) => (
                <span
                  key={b}
                  className="px-4 py-2 text-xs tracking-wider uppercase border border-gold-600/30 text-gold-300/70 rounded-full"
                >
                  {b}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right: Stats + visual */}
          <div className="space-y-6">
            {/* Stats grid */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="grid grid-cols-2 gap-3 sm:gap-4"
            >
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                  className="glass-card rounded-2xl p-6 text-center"
                >
                  <div className="font-display text-3xl font-bold gold-shimmer mb-1">
                    {s.value}
                  </div>
                  <div className="text-xs tracking-widest uppercase text-cream/50">
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Info card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="glass-card rounded-2xl p-8"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gold-500/10 border border-gold-600/30 flex items-center justify-center flex-shrink-0">
                  <MapPinIcon />
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase text-gold-400 mb-2">Manufactured & Packed By</p>
                  <p className="text-cream font-semibold text-lg font-display">ATR Mills</p>
                  <p className="text-cream/50 text-sm mt-1">
                    50 Feet Road, Malik Sajjad Wali Havelia<br />
                    Lahore, Punjab, Pakistan
                  </p>
                  <div className="mt-3 pt-3 border-t border-gold-600/15">
                    <p className="text-xs tracking-widest uppercase text-gold-400 mb-1">Marketed By</p>
                    <p className="text-cream/80 font-medium">Zeeshan Enterprises</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MapPinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 text-gold-400" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
  );
}
