import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';

const timeline = [
  { year: 'SEED', title: 'Premium Paddy Selection', desc: 'Only the finest extra long grain paddy varieties are hand-selected from the fertile rice-growing fields of Punjab, Pakistan.' },
  { year: 'MILL', title: 'ATR Mills Processing', desc: 'State-of-the-art milling at ATR Mills, Lahore ensures each grain is cleaned, sorted, and processed to perfection.' },
  { year: 'TEST', title: 'Quality Lab Testing', desc: 'Every batch undergoes rigorous laboratory testing for purity, aroma, moisture content, and grain length before packaging.' },
  { year: 'PACK', title: 'Hygienic Packaging', desc: 'Packed in food-grade jars and foil bags in a climate-controlled facility to lock in freshness and fragrance.' },
  { year: 'SHIP', title: 'Zeeshan Enterprises', desc: 'Marketed and distributed across Pakistan by Zeeshan Enterprises with utmost care for product integrity.' },
];

const certBadges = [
  { icon: '✓', label: 'Export Quality', sub: 'International Standards' },
  { icon: '✓', label: 'Hygienically Packed', sub: 'Food Grade Facility' },
  { icon: '✓', label: 'Lab Tested', sub: 'Every Batch' },
  { icon: '✓', label: 'Halal Assured', sub: 'Certified Halal' },
  { icon: '✓', label: '100% Pure', sub: 'No Blending' },
  { icon: '✓', label: 'Premium Grade', sub: 'A+ Classification' },
];

export default function AboutPage() {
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
              <span className="text-xs tracking-[0.35em] uppercase text-gold-400">About</span>
              <span className="h-px w-8 bg-gradient-to-l from-transparent to-gold-500" />
            </div>
            <h1 className="font-display text-7xl lg:text-9xl font-bold text-cream leading-none mb-5">
              Our <span className="gold-shimmer">Story</span>
            </h1>
            <p className="text-cream/50 text-lg max-w-lg">
              Born from the fertile fields of Pakistan — a legacy of purity, aroma, and premium quality.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission, Vision, Promise */}
      <section className="py-24 bg-forest-900 relative">
        <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/25 to-transparent" />
        <MissionSection />
      </section>

      {/* Timeline */}
      <section className="py-24 bg-forest-950 relative">
        <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/25 to-transparent" />
        <TimelineSection />
      </section>

      {/* Certifications */}
      <section className="py-24 bg-forest-900 relative">
        <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/25 to-transparent" />
        <CertSection />
      </section>

      {/* CTA */}
      <CtaBanner />
    </div>
  );
}

function MissionSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start" ref={ref}>
      <motion.div initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.9 }}>
        <p className="text-xs tracking-[0.4em] uppercase text-gold-500 mb-4">Who We Are</p>
        <h2 className="font-display text-5xl font-bold text-cream mb-6 leading-tight">
          Pakistan's Finest <br /><span className="gold-shimmer">Basmati Rice</span>
        </h2>
        <div className="h-px w-16 bg-gold-500/40 mb-8" />
        <p className="text-cream/60 leading-relaxed mb-5">
          Khajoor Premium Basmati Rice is the product of a deep commitment to agricultural excellence. We source only the finest extra long grain paddy from Pakistan's most fertile rice-growing regions — where rich soil, clean water, and the perfect climate come together.
        </p>
        <p className="text-cream/50 leading-relaxed mb-8">
          Every grain is a testament to our uncompromising standards. From the paddy field to your dining table, we maintain complete oversight of quality at every stage.
        </p>
        <div className="flex flex-wrap gap-3">
          {['Pure', 'Natural', 'Authentic', 'Export Grade'].map(b => (
            <span key={b} className="px-4 py-2 border border-gold-600/30 text-gold-300/70 text-xs tracking-widest uppercase rounded-full">{b}</span>
          ))}
        </div>
      </motion.div>

      <div className="space-y-5">
        {[
          { label: 'Our Mission', text: 'To deliver the most aromatic, pure, and premium quality basmati rice to every Pakistani household and beyond — at every pack size, for every family.' },
          { label: 'Our Vision', text: 'To become Pakistan\'s most trusted premium rice brand, recognized for unmatched quality, hygiene, and authentic taste on both domestic and international markets.' },
          { label: 'Our Promise', text: '100% pure basmati rice — never blended, never compromised. Each grain of Khajoor is tested, packed, and delivered with pride.' },
        ].map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 25 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 + i * 0.12 }}
            className="glass-card rounded-2xl p-7"
          >
            <p className="text-xs tracking-widest uppercase text-gold-400 mb-3">{item.label}</p>
            <p className="text-cream/60 text-sm leading-relaxed">{item.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function TimelineSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <div className="max-w-4xl mx-auto px-6" ref={ref}>
      <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }} className="text-center mb-16">
        <p className="text-xs tracking-[0.4em] uppercase text-gold-500 mb-4">The Journey</p>
        <h2 className="font-display text-5xl font-bold text-cream">From Field to <span className="gold-shimmer">Table</span></h2>
        <div className="mt-4 h-px w-16 bg-gold-500/40 mx-auto" />
      </motion.div>
      <div className="relative">
        <div className="absolute left-7 top-0 bottom-0 w-px bg-gradient-to-b from-gold-500/50 via-gold-500/20 to-transparent" />
        <div className="space-y-8">
          {timeline.map((item, i) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              className="flex gap-8 items-start"
            >
              <div className="flex-shrink-0 w-14 h-14 rounded-full bg-gradient-to-br from-forest-800 to-forest-950 border border-gold-500/40 flex items-center justify-center z-10">
                <span className="text-[9px] font-bold tracking-wider text-gold-400">{item.year}</span>
              </div>
              <motion.div whileHover={{ borderColor: 'rgba(200,148,58,0.4)' }} className="glass-card rounded-2xl p-6 flex-1">
                <h3 className="font-display text-xl font-semibold text-cream mb-2">{item.title}</h3>
                <p className="text-cream/50 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CertSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <div className="max-w-7xl mx-auto px-6" ref={ref}>
      <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }} className="text-center mb-14">
        <p className="text-xs tracking-[0.4em] uppercase text-gold-500 mb-4">Quality Assurance</p>
        <h2 className="font-display text-5xl font-bold text-cream">Our <span className="gold-shimmer">Standards</span></h2>
        <div className="mt-4 h-px w-16 bg-gold-500/40 mx-auto" />
      </motion.div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5 mb-10">
        {certBadges.map((b, i) => (
          <motion.div key={b.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            whileHover={{ y: -6, borderColor: 'rgba(200,148,58,0.5)' }}
            className="glass-card rounded-2xl p-6 text-center"
          >
            <div className="w-10 h-10 rounded-full bg-gold-500/15 border border-gold-500/30 flex items-center justify-center mx-auto mb-4">
              <span className="text-gold-400 font-bold">{b.icon}</span>
            </div>
            <p className="text-cream font-semibold font-display text-lg mb-1">{b.label}</p>
            <p className="text-cream/40 text-xs tracking-wider">{b.sub}</p>
          </motion.div>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {[
          { title: 'ATR Mills', role: 'Manufacturer & Packer', desc: 'Located at 50 Feet Road, Malik Sajjad Wali Havelia, Lahore, Punjab — ATR Mills is equipped with modern milling and packaging machinery to deliver consistent premium quality.', detail: 'Lahore, Punjab, Pakistan' },
          { title: 'Zeeshan Enterprises', role: 'Marketing & Distribution', desc: 'The exclusive marketing partner for Khajoor Premium Basmati Rice, Zeeshan Enterprises handles distribution and customer relations across Pakistan.', detail: '+92 300 0115728' },
        ].map((t, i) => (
          <motion.div key={t.title}
            initial={{ opacity: 0, y: 25 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 + i * 0.15 }}
            className="glass-card rounded-2xl p-8"
          >
            <p className="text-xs tracking-widest uppercase text-gold-400/70 mb-1">{t.role}</p>
            <h3 className="font-display text-2xl font-bold text-cream mb-3">{t.title}</h3>
            <p className="text-cream/50 text-sm leading-relaxed mb-4">{t.desc}</p>
            <div className="pt-4 border-t border-gold-600/15">
              <span className="text-gold-400 text-sm font-medium">{t.detail}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function CtaBanner() {
  return (
    <section className="py-24 bg-forest-950 relative overflow-hidden">
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/25 to-transparent" />
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[500px] h-[300px] bg-gold-500/5 rounded-full blur-[100px]" />
      </div>
      <div className="relative z-10 text-center max-w-2xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
          <p className="text-xs tracking-[0.4em] uppercase text-gold-400 mb-4">Product of Pakistan</p>
          <h2 className="font-display text-5xl font-bold text-cream mb-6">Pure · Natural · <span className="gold-shimmer">Authentic</span></h2>
          <p className="text-cream/50 mb-10">Experience the finest extra long grain basmati rice from the fertile fields of Pakistan.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/products"><motion.span whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} className="inline-block px-10 py-4 bg-gradient-to-r from-gold-500 to-gold-400 text-forest-950 font-semibold text-sm tracking-widest uppercase rounded-full cursor-pointer">View Products</motion.span></Link>
            <Link to="/contact"><motion.span whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} className="inline-block px-10 py-4 border border-gold-600/40 text-gold-300 font-medium text-sm tracking-widest uppercase rounded-full hover:bg-gold-600/10 transition-all cursor-pointer">Order Now</motion.span></Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
