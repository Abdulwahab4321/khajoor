import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Products', href: '/products' },
  { label: 'Features', href: '/features' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-forest-900/95 backdrop-blur-xl border-b border-gold-600/20 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <motion.div whileHover={{ scale: 1.02 }}>
            <Link to="/" className="flex items-center gap-3 no-underline">
              <div className="w-10 h-10 flex items-center justify-center">
                <PalmIcon />
              </div>
              <div className="leading-none">
                <div className="font-display font-bold text-xl tracking-[0.15em] gold-shimmer whitespace-nowrap">
                  KHAJOOR
                </div>
                <div className="text-[9px] tracking-[0.2em] text-gold-300/70 uppercase whitespace-nowrap">
                  Premium Basmati Rice
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-8 list-none">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href;
              return (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className={`relative text-sm tracking-widest uppercase transition-colors duration-300 no-underline ${
                      isActive ? 'text-gold-400' : 'text-gold-100/60 hover:text-gold-300'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute -bottom-1 left-0 right-0 h-px bg-gold-500"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* CTA */}
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
            <Link
              to="/contact"
              className="hidden md:flex items-center gap-2 px-5 py-2.5 text-xs tracking-widest uppercase font-semibold text-forest-900 bg-gradient-to-r from-gold-400 to-gold-500 rounded-full no-underline"
            >
              <Phone size={13} />
              Contact Us
            </Link>
          </motion.div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-gold-300 p-1"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[60px] left-0 right-0 z-40 bg-forest-900/98 backdrop-blur-xl border-b border-gold-600/20 px-6 py-6"
          >
            <ul className="flex flex-col gap-5 list-none">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <Link
                    to={link.href}
                    className={`text-sm tracking-widest uppercase transition-colors no-underline ${
                      location.pathname === link.href
                        ? 'text-gold-400'
                        : 'text-gold-100/70 hover:text-gold-400'
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function PalmIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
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
