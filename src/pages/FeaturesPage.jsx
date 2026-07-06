import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';

const features = [
  {
    id: 'grain',
    title: 'Extra Long Grain',
    subtitle: '>7.5mm per grain',
    icon: GrainSvg,
    color: 'from-amber-900/30 to-forest-900',
    desc: 'The defining characteristic of premium basmati rice is grain length. Khajoor\'s Extra Long Grain variety measures over 7.5mm per individual grain — a standard that separates world-class basmati from ordinary rice.',
    details: [
      'Grain length exceeds 7.5mm when cooked',
      'Slender and uniform grain shape',
      'Expands up to twice its length when cooked',
      'Non-sticky, each grain stays separate',
      'Perfect for biryani, pulao, and pilaf',
    ],
    stat: '>7.5mm', statLabel: 'Grain Length',
  },
  {
    id: 'aroma',
    title: 'Naturally Aromatic',
    subtitle: 'Authentic fragrance',
    icon: AromaSvg,
    color: 'from-forest-700/30 to-forest-900',
    desc: 'The enchanting fragrance of Khajoor Rice is 100% natural — no artificial flavoring, no additives. The distinctive basmati aroma comes from 2-acetyl-1-pyrroline, a compound naturally present in authentic basmati paddy grown in Pakistani soil.',
    details: [
      'Natural 2-acetyl-1-pyrroline compound',
      'Fragrance intensifies during cooking',
      'No artificial aroma enhancers',
      'Certified authentic basmati variety',
      'Rich, nutty, floral scent profile',
    ],
    stat: '100%', statLabel: 'Natural Aroma',
  },
  {
    id: 'quality',
    title: 'Premium Quality',
    subtitle: 'A+ Grade classification',
    icon: QualitySvg,
    color: 'from-gold-900/20 to-forest-900',
    desc: 'Khajoor achieves the highest A+ grade classification. Quality isn\'t just a label — it\'s the result of meticulous paddy selection, precision milling, optical sorting, and rigorous post-production testing before any batch is cleared for packaging.',
    details: [
      'A+ export grade classification',
      'Optical sorting for uniform grains',
      'Zero adulteration policy',
      'Controlled milling temperature',
      'Double-check QA before packing',
    ],
    stat: 'A+', statLabel: 'Quality Grade',
  },
  {
    id: 'hygiene',
    title: 'Hygienically Packed',
    subtitle: 'Food-grade facility',
    icon: HygieneSvg,
    color: 'from-teal-900/20 to-forest-900',
    desc: 'Every pack of Khajoor is sealed in a climate-controlled, food-grade facility. Our packaging line at ATR Mills follows HACCP principles, ensuring no cross-contamination, no moisture ingress, and complete protection of the rice\'s natural properties.',
    details: [
      'HACCP-compliant packaging line',
      'Climate-controlled facility',
      'Food-grade jar and foil materials',
      'Sealed immediately after processing',
      'No cross-contamination protocols',
    ],
    stat: 'HACCP', statLabel: 'Standard',
  },
  {
    id: 'export',
    title: 'Export Quality',
    subtitle: 'International standards',
    icon: ExportSvg,
    color: 'from-blue-900/20 to-forest-900',
    desc: 'Khajoor meets the stringent requirements of international rice export standards. The same quality that satisfies global buyers is what goes into every pack sold in Pakistan — no compromise for any market.',
    details: [
      'Meets international export specifications',
      'Lab-tested for international compliance',
      'Consistent quality batch to batch',
      'Documentation available for buyers',
      'Suitable for premium retail markets',
    ],
    stat: 'INTL', statLabel: 'Export Grade',
  },
  {
    id: 'pure',
    title: '100% Pure Basmati',
    subtitle: 'Zero blending policy',
    icon: PureSvg,
    color: 'from-emerald-900/20 to-forest-900',
    desc: 'Many brands blend cheaper rice varieties to cut costs. Not Khajoor. We have a strict zero-blending policy — every grain in every pack is 100% pure basmati rice from certified paddy sources. No shortcuts, no compromises.',
    details: [
      'Strict zero-blending policy',
      'Certified basmati paddy sources only',
      'DNA traceable to authentic basmati',
      'Lab-verified purity each batch',
      'Transparent sourcing process',
    ],
    stat: '0%', statLabel: 'Blending',
  },
];

const qualityProcess = [
  { step: '01', title: 'Paddy Sourcing', desc: 'Hand-selected extra long grain paddy from certified farms in Punjab\'s fertile rice belt.' },
  { step: '02', title: 'Cleaning', desc: 'Multi-stage cleaning removes husk, dust, stones, and any foreign particles completely.' },
  { step: '03', title: 'Milling', desc: 'Precision milling at controlled temperature preserves the grain\'s natural aroma and integrity.' },
  { step: '04', title: 'Optical Sorting', desc: 'High-speed optical sorters reject any discolored or broken grains for perfect uniformity.' },
  { step: '05', title: 'Lab Testing', desc: 'Every batch is tested for moisture, broken percentage, aroma, and grain length before approval.' },
  { step: '06', title: 'Packaging', desc: 'Sealed in food-grade jars and foil bags in a climate-controlled HACCP-compliant facility.' },
];

function PageHero() {
  return (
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
            <span className="text-xs tracking-[0.35em] uppercase text-gold-400">Features</span>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-gold-500" />
          </div>
          <h1 className="font-display text-7xl lg:text-9xl font-bold text-cream leading-none mb-5">
            Why <span className="gold-shimmer">Khajoor</span>
          </h1>
          <p className="text-cream/50 text-lg max-w-lg">Six reasons why discerning rice lovers choose Khajoor Premium Basmati — every time.</p>
        </motion.div>
      </div>
    </section>
  );
}

function FeaturesGrid() {
  const [active, setActive] = useState(null);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section className="py-20 bg-forest-950 relative">
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/25 to-transparent" />
      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => {
            const Icon = f.icon;
            const isActive = active === f.id;
            return (
              <motion.div
                key={f.id}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                onClick={() => setActive(isActive ? null : f.id)}
                className="glass-card rounded-2xl overflow-hidden cursor-pointer group"
                whileHover={{ y: -5 }}
              >
                {/* Card top */}
                <div className={`bg-gradient-to-br ${f.color} p-8 pb-6`}>
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-14 h-14 rounded-xl bg-gold-500/10 border border-gold-600/25 flex items-center justify-center">
                      <Icon />
                    </div>
                    <div className="text-right">
                      <div className="font-display text-3xl font-bold gold-shimmer">{f.stat}</div>
                      <div className="text-[10px] tracking-widest uppercase text-gold-400/50">{f.statLabel}</div>
                    </div>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-cream mb-1">{f.title}</h3>
                  <p className="text-gold-400/60 text-xs tracking-wider">{f.subtitle}</p>
                </div>

                {/* Card body */}
                <div className="p-6">
                  <p className="text-cream/50 text-sm leading-relaxed mb-4">{f.desc}</p>

                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 border-t border-gold-600/15 space-y-2">
                          {f.details.map(d => (
                            <div key={d} className="flex items-center gap-2 text-xs text-cream/60">
                              <span className="w-4 h-4 rounded-full bg-gold-500/15 border border-gold-500/30 flex items-center justify-center flex-shrink-0">
                                <svg viewBox="0 0 10 10" className="w-2 h-2 text-gold-400" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" d="M2 5l2 2 4-4"/></svg>
                              </span>
                              {d}
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button className="mt-4 text-xs tracking-widest uppercase text-gold-400/60 hover:text-gold-400 transition-colors flex items-center gap-2">
                    {isActive ? 'Show less' : 'Learn more'}
                    <motion.span animate={{ rotate: isActive ? 180 : 0 }} transition={{ duration: 0.3 }}>↓</motion.span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function QualityProcess() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <section className="py-28 bg-forest-900 relative">
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/25 to-transparent" />
      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }} className="text-center mb-20">
          <p className="text-xs tracking-[0.4em] uppercase text-gold-500 mb-4">How We Do It</p>
          <h2 className="font-display text-5xl font-bold text-cream">Our Quality <span className="gold-shimmer">Process</span></h2>
          <div className="mt-4 h-px w-16 bg-gold-500/40 mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {qualityProcess.map((p, i) => (
            <motion.div
              key={p.step}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -6, borderColor: 'rgba(200,148,58,0.4)' }}
              className="glass-card rounded-2xl p-7 relative overflow-hidden"
            >
              <div className="absolute top-4 right-5 font-display text-6xl font-bold text-gold-500/5 select-none leading-none">{p.step}</div>
              <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-600/25 flex items-center justify-center mb-5">
                <span className="font-display text-lg font-bold text-gold-400">{p.step}</span>
              </div>
              <h3 className="font-display text-xl font-semibold text-cream mb-3">{p.title}</h3>
              <p className="text-cream/50 text-sm leading-relaxed">{p.desc}</p>
              <div className="mt-5 h-px w-0 group-hover:w-full bg-gold-500/30 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CompareTable() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const rows = [
    { label: 'Grain Length', khajoor: '>7.5mm Extra Long', ordinary: '5–6mm Standard' },
    { label: 'Aroma', khajoor: 'Natural Premium', ordinary: 'Mild or Artificial' },
    { label: 'Purity', khajoor: '100% Pure Basmati', ordinary: 'Often Blended' },
    { label: 'Broken %', khajoor: '<1%', ordinary: '3–8%' },
    { label: 'Packaging', khajoor: 'Food-grade Jar & Foil', ordinary: 'Basic Poly Bags' },
    { label: 'Quality Check', khajoor: 'Lab Tested Every Batch', ordinary: 'Visual Inspection Only' },
  ];
  return (
    <section className="py-28 bg-forest-950 relative">
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/25 to-transparent" />
      <div className="max-w-4xl mx-auto px-6" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }} className="text-center mb-14">
          <p className="text-xs tracking-[0.4em] uppercase text-gold-500 mb-4">The Difference</p>
          <h2 className="font-display text-5xl font-bold text-cream">Khajoor vs <span className="gold-shimmer">Ordinary Rice</span></h2>
          <div className="mt-4 h-px w-16 bg-gold-500/40 mx-auto" />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }} className="glass-card rounded-2xl overflow-hidden">
          {/* Header */}
          <div className="grid grid-cols-3 bg-forest-800/60 p-4 border-b border-gold-600/15">
            <div className="text-xs tracking-widest uppercase text-cream/40">Feature</div>
            <div className="text-xs tracking-widest uppercase text-gold-400 text-center">Khajoor ★</div>
            <div className="text-xs tracking-widest uppercase text-cream/30 text-center">Ordinary Rice</div>
          </div>
          {rows.map((row, i) => (
            <motion.div
              key={row.label}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.07 }}
              className="grid grid-cols-3 p-4 border-b border-gold-600/10 last:border-0 hover:bg-gold-500/5 transition-colors"
            >
              <div className="text-sm text-cream/50">{row.label}</div>
              <div className="text-sm text-gold-400 font-medium text-center">{row.khajoor}</div>
              <div className="text-sm text-cream/30 text-center">{row.ordinary}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default function FeaturesPage() {
  return (
    <div>
      <PageHero />
      <FeaturesGrid />
      <QualityProcess />
      <CompareTable />
    </div>
  );
}

function GrainSvg() {
  return <svg viewBox="0 0 24 24" className="w-6 h-6 text-gold-400" fill="none" stroke="currentColor" strokeWidth="1.5"><ellipse cx="12" cy="12" rx="9" ry="4" /><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(120 12 12)" /></svg>;
}
function AromaSvg() {
  return <svg viewBox="0 0 24 24" className="w-6 h-6 text-gold-400" fill="none" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" /></svg>;
}
function QualitySvg() {
  return <svg viewBox="0 0 24 24" className="w-6 h-6 text-gold-400" fill="none" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" /></svg>;
}
function HygieneSvg() {
  return <svg viewBox="0 0 24 24" className="w-6 h-6 text-gold-400" fill="none" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg>;
}
function ExportSvg() {
  return <svg viewBox="0 0 24 24" className="w-6 h-6 text-gold-400" fill="none" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" /></svg>;
}
function PureSvg() {
  return <svg viewBox="0 0 24 24" className="w-6 h-6 text-gold-400" fill="none" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12.75 3.03v.568c0 .334.148.65.405.864l1.068.89c.442.369.535 1.01.216 1.49l-.51.766a2.25 2.25 0 01-1.161.886l-.143.048a1.107 1.107 0 00-.57 1.664c.369.555.169 1.307-.427 1.605L9 13.125l.423 1.059a.956.956 0 01-1.652.928l-.679-.906a1.125 1.125 0 00-1.906.172L4.5 15.75l-.612.153M12.75 3.031a9 9 0 00-8.862 12.872M12.75 3.031a9 9 0 016.69 14.036m0 0l-.177-.529A2.249 2.249 0 0017.5 15.28l-2.33-.583a2.25 2.25 0 01-.786-3.944l1.048-.71A2.25 2.25 0 0016.5 7.5h-.09" /></svg>;
}
