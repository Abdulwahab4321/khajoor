import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Phone, MapPin, MessageCircle, Mail } from 'lucide-react';

export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="contact" className="relative py-32 bg-forest-950 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-gold-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-xs tracking-[0.4em] uppercase text-gold-500 mb-4">Get In Touch</p>
          <h2 className="font-display text-5xl lg:text-6xl font-bold text-cream">
            Order <span className="gold-shimmer">Khajoor</span> Today
          </h2>
          <p className="mt-4 text-cream/50 max-w-lg mx-auto">
            Contact us directly to place orders, inquire about availability, or learn more about our premium rice.
          </p>
          <div className="mt-6 h-px w-20 bg-gold-500/50 mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact cards — left 2 cols */}
          <div className="lg:col-span-2 space-y-5">
            {/* WhatsApp CTA */}
            <motion.a
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              href="https://wa.me/923000115728"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.02, borderColor: 'rgba(200,148,58,0.5)' }}
              className="flex items-center gap-4 glass-card rounded-2xl p-6 no-underline group"
            >
              <div className="w-14 h-14 rounded-xl bg-green-900/40 border border-green-500/30 flex items-center justify-center flex-shrink-0 group-hover:bg-green-900/60 transition-colors">
                <MessageCircle className="text-green-400" size={22} />
              </div>
              <div>
                <p className="text-xs tracking-widest uppercase text-gold-400/70 mb-1">WhatsApp</p>
                <p className="text-cream font-semibold">+92 300 0115728</p>
                <p className="text-cream/40 text-xs mt-0.5">Tap to chat instantly</p>
              </div>
            </motion.a>

            {/* Phone */}
            <motion.a
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              href="tel:+923000115728"
              whileHover={{ scale: 1.02, borderColor: 'rgba(200,148,58,0.5)' }}
              className="flex items-center gap-4 glass-card rounded-2xl p-6 no-underline group"
            >
              <div className="w-14 h-14 rounded-xl bg-gold-500/10 border border-gold-600/20 flex items-center justify-center flex-shrink-0 group-hover:bg-gold-500/15 transition-colors">
                <Phone className="text-gold-400" size={22} />
              </div>
              <div>
                <p className="text-xs tracking-widest uppercase text-gold-400/70 mb-1">Helpline</p>
                <p className="text-cream font-semibold">+92 300 0115728</p>
                <p className="text-cream/40 text-xs mt-0.5">Mon-Sat, 9am - 6pm</p>
              </div>
            </motion.a>

            {/* Address — ATR Mills */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="glass-card rounded-2xl p-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-gold-500/10 border border-gold-600/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-gold-400" size={22} />
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase text-gold-400/70 mb-1">Factory</p>
                  <p className="text-cream font-semibold mb-1">ATR Mills</p>
                  <p className="text-cream/50 text-sm leading-relaxed">
                    50 Feet Road, Malik Sajjad<br />
                    Wali Havelia, Lahore<br />
                    Punjab, Pakistan
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Pakistan flag + badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex items-center gap-3 px-5 py-3 glass-card rounded-xl"
            >
              <div className="text-2xl">🇵🇰</div>
              <div>
                <p className="text-xs text-cream/40 tracking-widest uppercase">Product of</p>
                <p className="text-cream/80 font-medium text-sm">Pakistan</p>
              </div>
              <div className="ml-auto h-px flex-1 bg-gold-500/20" />
              <span className="text-xs tracking-widest uppercase text-gold-400/60">Pure · Natural · Authentic</span>
            </motion.div>
          </div>

          {/* Inquiry form — right 3 cols */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-3 glass-card rounded-2xl p-8"
          >
            <h3 className="font-display text-2xl font-semibold text-cream mb-2">
              Send an Inquiry
            </h3>
            <p className="text-cream/40 text-sm mb-8">
              We'll get back to you within 24 hours.
            </p>

            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs tracking-widest uppercase text-gold-400/70 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    placeholder="Ali Ahmed"
                    className="w-full bg-forest-950/60 border border-gold-600/20 rounded-xl px-4 py-3 text-sm text-cream placeholder-cream/20 outline-none focus:border-gold-500/50 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs tracking-widest uppercase text-gold-400/70 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="+92 300 xxxxxxx"
                    className="w-full bg-forest-950/60 border border-gold-600/20 rounded-xl px-4 py-3 text-sm text-cream placeholder-cream/20 outline-none focus:border-gold-500/50 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs tracking-widest uppercase text-gold-400/70 mb-2">
                  Product Interest
                </label>
                <select className="w-full bg-forest-950/60 border border-gold-600/20 rounded-xl px-4 py-3 text-sm text-cream/80 outline-none focus:border-gold-500/50 transition-colors">
                  <option value="">Select a product</option>
                  <option>1 KG Jar</option>
                  <option>1.5 KG Jar</option>
                  <option>1 KG Bag</option>
                  <option>3 KG Bag</option>
                  <option>5 KG Bag</option>
                  <option>Bulk Order</option>
                </select>
              </div>

              <div>
                <label className="block text-xs tracking-widest uppercase text-gold-400/70 mb-2">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your requirements..."
                  className="w-full bg-forest-950/60 border border-gold-600/20 rounded-xl px-4 py-3 text-sm text-cream placeholder-cream/20 outline-none focus:border-gold-500/50 transition-colors resize-none"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(200,148,58,0.25)' }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-gradient-to-r from-gold-500 to-gold-400 text-forest-950 font-semibold text-sm tracking-widest uppercase rounded-xl transition-all duration-300"
              >
                Send Inquiry
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
