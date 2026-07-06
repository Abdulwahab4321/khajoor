import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const steps = [
  {
    step: '01',
    title: 'Rinse & Soak',
    desc: 'Wash the rice 2-3 times until water runs clear, then soak for 20-30 minutes for extra fluffiness.',
    time: '20-30 min',
  },
  {
    step: '02',
    title: 'Perfect Ratio',
    desc: 'Use 1.5 cups of water for every 1 cup of rice. Add a pinch of salt and a drop of oil for aroma.',
    time: 'Prep',
  },
  {
    step: '03',
    title: 'Bring to Boil',
    desc: 'Bring to a rolling boil on high heat. Then reduce to the lowest flame and cover tightly.',
    time: '5 min',
  },
  {
    step: '04',
    title: 'Steam & Rest',
    desc: 'Cook on low heat for 15-18 minutes. Turn off heat and let it rest for 5 minutes before serving.',
    time: '15-20 min',
  },
];

export default function CookingMethod() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="relative py-32 bg-forest-900 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-xs tracking-[0.4em] uppercase text-gold-500 mb-4">Perfect Every Time</p>
          <h2 className="font-display text-5xl lg:text-6xl font-bold text-cream">
            How to{' '}
            <span className="gold-shimmer">Cook Khajoor</span>
          </h2>
          <div className="mt-4 h-px w-20 bg-gold-500/50 mx-auto" />
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute top-12 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-600/20 to-transparent hidden lg:block" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {steps.map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.15 }}
                className="relative text-center"
              >
                {/* Step number circle */}
                <div className="relative inline-flex items-center justify-center w-24 h-24 mb-6">
                  <div className="absolute inset-0 rounded-full border border-gold-500/30 animate-pulse-gold" />
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-forest-800 to-forest-950 border border-gold-600/30 flex items-center justify-center">
                    <span className="font-display text-2xl font-bold gold-shimmer">{s.step}</span>
                  </div>
                </div>

                <div className="inline-block mb-2 px-3 py-1 bg-gold-500/10 border border-gold-600/20 rounded-full">
                  <span className="text-[10px] tracking-widest uppercase text-gold-400">{s.time}</span>
                </div>

                <h3 className="font-display text-xl font-semibold text-cream mt-3 mb-3">
                  {s.title}
                </h3>
                <p className="text-cream/50 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Tips card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 glass-card rounded-2xl p-8 flex flex-wrap gap-6 items-center"
        >
          <div className="flex-shrink-0">
            <div className="w-14 h-14 rounded-xl bg-gold-500/10 border border-gold-600/20 flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-6 h-6 text-gold-400" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
              </svg>
            </div>
          </div>
          <div className="flex-1">
            <p className="text-xs tracking-widest uppercase text-gold-400 mb-1">Pro Tip</p>
            <p className="text-cream/70 text-sm leading-relaxed">
              For restaurant-style fluffy rice, drain the soaked rice completely before adding fresh water for cooking. The elongated grains of Khajoor Extra Long Grain will expand beautifully to almost double their length.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
