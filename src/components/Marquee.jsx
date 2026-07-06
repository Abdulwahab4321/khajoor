import { motion } from 'framer-motion';

const items = [
  '100% Pure Basmati Rice',
  'Extra Long Grain',
  'Naturally Aromatic',
  'Premium Quality',
  'Hygienically Packed',
  'Export Quality',
  'Product of Pakistan',
  'Pure • Natural • Authentic',
];

export default function Marquee() {
  const doubled = [...items, ...items];

  return (
    <div className="relative overflow-hidden py-3 sm:py-4 bg-gold-500/10 border-y border-gold-600/20">
      <div className="flex whitespace-nowrap animate-marquee">
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-4 px-6">
            <span className="text-xs tracking-[0.3em] uppercase text-gold-400 font-medium">
              {item}
            </span>
            <span className="w-1 h-1 rounded-full bg-gold-500/60 flex-shrink-0" />
          </span>
        ))}
      </div>
    </div>
  );
}
