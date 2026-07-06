import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';

const stats = [
  { value: 7.5, suffix: 'mm+', label: 'Grain Length', desc: 'Extra Long Grain' },
  { value: 100, suffix: '%', label: 'Pure Basmati', desc: 'Zero Blending' },
  { value: 1, suffix: '%<', label: 'Broken Grains', desc: 'Premium Grade' },
  { value: 5, suffix: '+', label: 'Pack Sizes', desc: 'For Every Family' },
];

const qualities = [
  'Naturally Aromatic',
  'Export Quality',
  'Hygienically Packed',
  'Lab Tested',
  'Halal Assured',
  'Premium Grade',
];

function Counter({ target, suffix, duration = 2 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(parseFloat(start.toFixed(1)));
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return (
    <span ref={ref}>
      {suffix.startsWith('<') ? `${count}${suffix}` : `${count}${suffix}`}
    </span>
  );
}

export default function BrandStatement() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });

  return (
    <section className="relative overflow-hidden bg-forest-950">
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      {/* ── STATS STRIP ── */}
      <div className="relative py-20 border-b border-gold-600/10" ref={sectionRef}>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[800px] h-[300px] bg-gold-500/4 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center text-xs tracking-[0.5em] uppercase text-gold-500 mb-14"
          >
            The Numbers Behind Khajoor
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-gold-600/10">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.12 }}
                className="bg-forest-950 px-8 py-10 text-center group hover:bg-forest-900/60 transition-colors duration-300"
              >
                <div className="font-display text-5xl lg:text-6xl font-bold gold-shimmer mb-2 tabular-nums">
                  <Counter target={s.value} suffix={s.suffix} />
                </div>
                <div className="text-cream font-semibold mb-1">{s.label}</div>
                <div className="text-xs tracking-widest uppercase text-cream/35">{s.desc}</div>
                <div className="mt-5 h-px w-0 group-hover:w-full bg-gradient-to-r from-gold-500/50 to-transparent transition-all duration-500 mx-auto" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ── ORIGIN STATEMENT ── */}
      <div className="relative py-28">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left — big bold text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <p className="text-xs tracking-[0.4em] uppercase text-gold-500 mb-6">Our Origin</p>
            <h2 className="font-display font-bold leading-[1.05] mb-8">
              <span className="block text-4xl sm:text-5xl lg:text-7xl text-cream">From the</span>
              <span className="block text-4xl sm:text-5xl lg:text-7xl gold-shimmer">Fertile Fields</span>
              <span className="block text-4xl sm:text-5xl lg:text-7xl text-cream">of Pakistan</span>
            </h2>
            <div className="h-px w-20 bg-gold-500/50 mb-8" />
            <p className="text-cream/55 text-lg leading-relaxed mb-6">
              Pakistan's Punjab region is home to the world's finest basmati rice — blessed with alluvial soil, clean glacial water, and a climate perfected over millennia for growing extra long grain rice.
            </p>
            <p className="text-cream/40 leading-relaxed mb-10">
              Every grain of Khajoor carries this heritage. Grown, milled, and packed in Pakistan — for the world.
            </p>
            <div className="flex items-center gap-3">
              <span className="text-3xl">🇵🇰</span>
              <div>
                <p className="text-cream/60 font-semibold">Product of Pakistan</p>
                <p className="text-xs tracking-widest uppercase text-gold-400/50">Pure · Natural · Authentic</p>
              </div>
            </div>
          </motion.div>

          {/* Right — quality grid + CTA */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.35 }}
            className="space-y-6"
          >
            {/* Quality badges grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {qualities.map((q, i) => (
                <motion.div
                  key={q}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }}
                  whileHover={{ borderColor: 'rgba(200,148,58,0.5)', backgroundColor: 'rgba(200,148,58,0.06)' }}
                  className="glass-card rounded-xl px-5 py-4 flex items-center gap-3"
                >
                  <div className="w-5 h-5 rounded-full bg-gold-500/15 border border-gold-500/30 flex items-center justify-center flex-shrink-0">
                    <svg viewBox="0 0 10 10" className="w-2.5 h-2.5 text-gold-400" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" d="M2 5l2 2 4-4" />
                    </svg>
                  </div>
                  <span className="text-sm text-cream/70 font-medium">{q}</span>
                </motion.div>
              ))}
            </div>

            {/* Big CTA card */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-gold-600/20 to-gold-500/5 border border-gold-500/25 p-8"
            >
              {/* Decorative glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/10 rounded-full blur-2xl pointer-events-none" />

              <p className="text-xs tracking-[0.4em] uppercase text-gold-400 mb-3">Ready to Order?</p>
              <h3 className="font-display text-2xl font-bold text-cream mb-3">
                Taste the Difference
              </h3>
              <p className="text-cream/50 text-sm leading-relaxed mb-7">
                Order Khajoor Premium Basmati Rice directly through our contact page — available in jars and bags from 1 KG to 5 KG.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/contact">
                  <motion.span
                    whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(200,148,58,0.25)' }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-block px-7 py-3 bg-gradient-to-r from-gold-500 to-gold-400 text-forest-950 font-semibold text-xs tracking-widest uppercase rounded-full cursor-pointer"
                  >
                    Place an Order
                  </motion.span>
                </Link>
                <a
                  href="https://wa.me/923000115728"
                  target="_blank"
                  rel="noreferrer"
                >
                  <motion.span
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 px-7 py-3 bg-green-900/40 border border-green-500/30 text-green-400 font-semibold text-xs tracking-widest uppercase rounded-full cursor-pointer"
                  >
                    <WhatsAppMini /> WhatsApp
                  </motion.span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* ── FULL WIDTH STATEMENT BANNER ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 0.5 }}
        className="relative border-t border-gold-600/10 py-16 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-forest-900/50 via-transparent to-forest-900/50" />
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <p className="font-display text-2xl lg:text-4xl font-bold text-cream/80 leading-relaxed">
            "Every grain of{' '}
            <span className="gold-shimmer">Khajoor</span>{' '}
            is grown with heritage, milled with precision, and packed with pride — for your table."
          </p>
          <div className="mt-6 flex items-center justify-center gap-4">
            <span className="h-px w-16 bg-gold-500/30" />
            <p className="text-xs tracking-[0.4em] uppercase text-gold-400/50">ATR Mills · Zeeshan Enterprises</p>
            <span className="h-px w-16 bg-gold-500/30" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function WhatsAppMini() {
  return (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-green-400">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}
