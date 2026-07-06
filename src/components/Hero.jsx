import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const PARTICLES = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  size: Math.random() * 4 + 1,
  left: Math.random() * 100,
  delay: Math.random() * 8,
  duration: Math.random() * 10 + 12,
  opacity: Math.random() * 0.4 + 0.1,
}));

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-x-hidden bg-forest-950"
    >
      {/* Animated background layers */}
      <div className="absolute inset-0">
        {/* Deep gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-forest-950 via-forest-900 to-forest-950" />

        {/* Radial glow */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[700px] h-[700px] rounded-full bg-gold-600/5 blur-[120px]" />
        </div>
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-gold-500/4 blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-gold-500/4 blur-[80px]" />

        {/* Floating rice grain particles */}
        {PARTICLES.map((p) => (
          <div
            key={p.id}
            className="absolute bottom-0 rounded-full bg-gold-300"
            style={{
              width: `${p.size}px`,
              height: `${p.size * 2.5}px`,
              left: `${p.left}%`,
              opacity: p.opacity,
              animation: `floatParticle ${p.duration}s ${p.delay}s linear infinite`,
            }}
          />
        ))}

        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(200,148,58,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(200,148,58,0.5) 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
        {/* Tagline badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 sm:gap-3 mb-6 sm:mb-8"
        >
          <span className="h-px w-6 sm:w-12 bg-gradient-to-r from-transparent to-gold-500" />
          <span className="text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.4em] uppercase text-gold-400 font-medium">
            From The Fertile Fields of Pakistan
          </span>
          <span className="h-px w-6 sm:w-12 bg-gradient-to-l from-transparent to-gold-500" />
        </motion.div>

        {/* Brand name */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="font-display font-bold text-[clamp(3rem,14vw,9rem)] leading-none tracking-[0.08em] sm:tracking-[0.12em] gold-shimmer mb-2 w-full">
            KHAJOOR
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="space-y-1 mb-8 sm:mb-10"
        >
          <p className="text-base sm:text-[clamp(1rem,3vw,1.5rem)] tracking-[0.2em] sm:tracking-[0.4em] uppercase text-cream/80 font-light">
            Premium Basmati Rice
          </p>
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 sm:w-16 bg-gold-600/50" />
            <p className="text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.4em] uppercase text-gold-400/70">
              Extra Long Grain
            </p>
            <span className="h-px w-8 sm:w-16 bg-gold-600/50" />
          </div>
        </motion.div>

        {/* Feature pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-12"
        >
          {['Pure', 'Natural', 'Authentic', 'Export Quality'].map((tag) => (
            <span
              key={tag}
              className="px-3 sm:px-5 py-1.5 text-[10px] sm:text-xs tracking-[0.15em] sm:tracking-[0.25em] uppercase border border-gold-600/30 text-gold-300/70 rounded-full"
            >
              {tag}
            </span>
          ))}
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 px-4 sm:px-0"
        >
          <motion.a
            href="#products"
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(200,148,58,0.3)' }}
            whileTap={{ scale: 0.97 }}
            className="w-full sm:w-auto text-center px-8 sm:px-10 py-3.5 sm:py-4 bg-gradient-to-r from-gold-500 to-gold-400 text-forest-950 font-semibold text-sm tracking-widest uppercase rounded-full no-underline transition-all duration-300"
          >
            Explore Products
          </motion.a>
          <motion.a
            href="#about"
            whileHover={{ scale: 1.05, borderColor: 'rgba(200,148,58,0.8)' }}
            whileTap={{ scale: 0.97 }}
            className="w-full sm:w-auto text-center px-8 sm:px-10 py-3.5 sm:py-4 border border-gold-600/40 text-gold-300 font-medium text-sm tracking-widest uppercase rounded-full no-underline hover:bg-gold-600/10 transition-all duration-300"
          >
            Our Story
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.4em] uppercase text-gold-500/50">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
        >
          <ChevronDown className="text-gold-500/50" size={20} />
        </motion.div>
      </motion.div>

      {/* Large decorative palm */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-5 pointer-events-none hidden lg:block">
        <svg viewBox="0 0 200 300" className="w-64 h-96 text-gold-500 fill-current">
          <path d="M100 280 L100 140 M100 140 C100 140 60 110 50 70 C70 90 95 130 100 140 M100 140 C100 140 140 110 150 70 C130 90 105 130 100 140 M100 140 C100 140 55 135 40 100 C60 115 95 138 100 140 M100 140 C100 140 145 135 160 100 C140 115 105 138 100 140 M100 140 C100 140 60 160 45 135 C65 140 98 142 100 140" strokeWidth="4" stroke="currentColor" fill="none" strokeLinecap="round" />
        </svg>
      </div>
    </section>
  );
}
