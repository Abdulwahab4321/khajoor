import { motion } from 'framer-motion';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Features', href: '#features' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="relative bg-forest-950 border-t border-gold-600/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10 md:gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <PalmLogo />
              <div>
                <div className="font-display font-bold text-2xl tracking-[0.15em] gold-shimmer">KHAJOOR</div>
                <div className="text-[9px] tracking-[0.3em] text-gold-300/50 uppercase">Premium Basmati Rice</div>
              </div>
            </div>
            <p className="text-cream/40 text-sm leading-relaxed">
              From the fertile fields of Pakistan — pure, natural, and authentic premium basmati rice, extra long grain.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <div className="text-lg">🇵🇰</div>
              <span className="text-xs text-cream/30 tracking-widest uppercase">Product of Pakistan</span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-gold-400/60 mb-5">Quick Links</p>
            <ul className="space-y-3 list-none">
              {navLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm text-cream/40 hover:text-gold-400 transition-colors no-underline"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company info */}
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-gold-400/60 mb-5">Company</p>
            <div className="space-y-4 text-sm text-cream/40">
              <div>
                <p className="text-gold-400/70 text-xs uppercase tracking-wider mb-1">Manufactured & Packed By</p>
                <p className="text-cream/60 font-medium">ATR Mills</p>
                <p>50 Feet Road, Malik Sajjad Wali Havelia</p>
                <p>Lahore, Punjab, Pakistan</p>
              </div>
              <div>
                <p className="text-gold-400/70 text-xs uppercase tracking-wider mb-1">Marketed By</p>
                <p className="text-cream/60 font-medium">Zeeshan Enterprises</p>
              </div>
              <div>
                <p className="text-gold-400/70 text-xs uppercase tracking-wider mb-1">Helpline</p>
                <a href="tel:+923000115728" className="text-cream/60 hover:text-gold-400 transition-colors no-underline">
                  +92 300 0115728
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-6 border-t border-gold-600/10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-cream/20 tracking-wider">
            © {new Date().getFullYear()} Khajoor Premium Basmati Rice — ATR Mills · Zeeshan Enterprises
          </p>
          <p className="text-xs text-cream/20 tracking-widest uppercase">
            Pure · Natural · Authentic
          </p>
        </div>
      </div>
    </footer>
  );
}

function PalmLogo() {
  return (
    <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
      <circle cx="20" cy="20" r="19" stroke="#C8943A" strokeWidth="1" opacity="0.4" />
      <path
        d="M20 32 L20 18 M20 18 C20 18 14 14 12 8 C16 10 19 15 20 18 M20 18 C20 18 26 14 28 8 C24 10 21 15 20 18 M20 18 C20 18 13 17 10 12 C14 13 18 17 20 18 M20 18 C20 18 27 17 30 12 C26 13 22 17 20 18"
        stroke="#C8943A"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
