import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const features = [
  {
    icon: '🌾',
    svg: GrainIcon,
    title: 'Extra Long Grain',
    desc: 'Each grain measures over 7.5mm — the hallmark of true premium basmati rice, with a perfect slender shape.',
  },
  {
    svg: AromaIcon,
    title: 'Naturally Aromatic',
    desc: 'A distinctive, enchanting fragrance that fills your kitchen — the natural scent of authentic Pakistani basmati.',
  },
  {
    svg: StarIcon,
    title: 'Premium Quality',
    desc: 'Rigorously selected and processed to meet the highest quality standards for taste, texture and appearance.',
  },
  {
    svg: ShieldIcon,
    title: 'Hygienically Packed',
    desc: 'Packed in state-of-the-art facilities under strict hygiene controls to preserve freshness and purity.',
  },
  {
    svg: GlobeIcon,
    title: 'Export Quality',
    desc: 'Meets international export standards — the same quality shipped to premium markets around the world.',
  },
  {
    svg: LeafIcon,
    title: '100% Pure Basmati',
    desc: 'No blending, no shortcuts — just 100% pure basmati rice from the finest paddy farms of Pakistan.',
  },
];

export default function Features() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="features" className="relative py-32 bg-forest-900 overflow-hidden">
      {/* Top divider */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      {/* Background decoration */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
        <div className="font-display text-[20rem] font-bold text-gold-500 select-none leading-none">
          K
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
          ref={ref}
        >
          <p className="text-xs tracking-[0.4em] uppercase text-gold-500 mb-4">Why Khajoor</p>
          <h2 className="font-display text-5xl lg:text-6xl font-bold text-cream">
            What Sets Us{' '}
            <span className="gold-shimmer">Apart</span>
          </h2>
          <div className="mt-4 h-px w-20 bg-gold-500/50 mx-auto" />
        </motion.div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1 }}
            >
              <FeatureCard feature={f} index={i} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ feature, index }) {
  const Icon = feature.svg;
  return (
    <motion.div
      whileHover={{ y: -8, borderColor: 'rgba(200,148,58,0.4)' }}
      transition={{ duration: 0.3 }}
      className="glass-card rounded-2xl p-8 h-full group cursor-default"
    >
      <div className="w-14 h-14 rounded-xl bg-gold-500/10 border border-gold-600/20 flex items-center justify-center mb-6 group-hover:bg-gold-500/15 transition-colors duration-300">
        <Icon />
      </div>
      <h3 className="font-display text-xl font-semibold text-cream mb-3">
        {feature.title}
      </h3>
      <p className="text-cream/50 text-sm leading-relaxed">
        {feature.desc}
      </p>
      <div className="mt-6 h-px w-0 group-hover:w-full bg-gradient-to-r from-gold-500/50 to-transparent transition-all duration-500" />
    </motion.div>
  );
}

function GrainIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6 text-gold-400" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9-4.03-9-9-9zm0 0c0 4.97 4.03 9 9 9m-9-9c0 4.97-4.03 9-9 9" />
    </svg>
  );
}

function AromaIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6 text-gold-400" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6 text-gold-400" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6 text-gold-400" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6 text-gold-400" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
    </svg>
  );
}

function LeafIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6 text-gold-400" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 3.03v.568c0 .334.148.65.405.864l1.068.89c.442.369.535 1.01.216 1.49l-.51.766a2.25 2.25 0 01-1.161.886l-.143.048a1.107 1.107 0 00-.57 1.664c.369.555.169 1.307-.427 1.605L9 13.125l.423 1.059a.956.956 0 01-1.652.928l-.679-.906a1.125 1.125 0 00-1.906.172L4.5 15.75l-.612.153M12.75 3.031a9 9 0 00-8.862 12.872M12.75 3.031a9 9 0 016.69 14.036m0 0l-.177-.529A2.249 2.249 0 0017.5 15.28l-2.33-.583a2.25 2.25 0 01-.786-3.944l1.048-.71A2.25 2.25 0 0016.5 7.5h-.09m.09 0h.09a2.25 2.25 0 012.25 2.25v.09m-2.25-2.25a2.25 2.25 0 012.25 2.25" />
    </svg>
  );
}
