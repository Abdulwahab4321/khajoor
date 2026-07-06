import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { Phone, MapPin, MessageCircle, Clock, Package } from 'lucide-react';

const contactCards = [
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '+92 300 0115728',
    sub: 'Chat with us instantly',
    href: 'https://wa.me/923000115728?text=Assalamu%20Alaikum!%20I%20am%20interested%20in%20ordering%20Khajoor%20Premium%20Basmati%20Rice.',
    color: 'bg-green-900/30 border-green-500/25',
    iconColor: 'text-green-400',
    external: true,
  },
  {
    icon: Phone,
    label: 'Helpline',
    value: '+92 300 0115728',
    sub: 'Mon–Sat, 9am–6pm PST',
    href: 'tel:+923000115728',
    color: 'bg-gold-500/10 border-gold-600/25',
    iconColor: 'text-gold-400',
  },
  {
    icon: Clock,
    label: 'Response Time',
    value: 'Within 24 hrs',
    sub: 'For all inquiries & orders',
    href: null,
    color: 'bg-forest-800/60 border-gold-600/15',
    iconColor: 'text-gold-400/70',
  },
  {
    icon: Package,
    label: 'Bulk Orders',
    value: 'Available',
    sub: 'Restaurants & distributors welcome',
    href: null,
    color: 'bg-forest-800/60 border-gold-600/15',
    iconColor: 'text-gold-400/70',
  },
];

const products = ['1 KG Jar', '1.5 KG Jar', '1 KG Bag', '3 KG Bag', '5 KG Bag', 'Bulk Order (10kg+)', 'Mixed Pack'];
const orderTypes = ['Personal Use', 'Restaurant / Catering', 'Retail / Wholesale', 'Export Inquiry', 'Other'];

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
            <span className="text-xs tracking-[0.35em] uppercase text-gold-400">Contact</span>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-gold-500" />
          </div>
          <h1 className="font-display text-7xl lg:text-9xl font-bold text-cream leading-none mb-5">
            Get In <span className="gold-shimmer">Touch</span>
          </h1>
          <p className="text-cream/50 text-lg max-w-lg">Order Khajoor Premium Basmati Rice, ask us anything, or inquire about bulk purchases.</p>
        </motion.div>
      </div>
    </section>
  );
}

function ContactCardsRow() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <section className="py-16 bg-forest-950 relative">
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/25 to-transparent" />
      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {contactCards.map((c, i) => {
            const Icon = c.icon;
            const Wrapper = c.href ? motion.a : motion.div;
            return (
              <Wrapper
                key={c.label}
                {...(c.href ? { href: c.href, target: c.external ? '_blank' : undefined, rel: c.external ? 'noreferrer' : undefined } : {})}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -6, borderColor: 'rgba(200,148,58,0.4)' }}
                className={`glass-card rounded-2xl p-6 border ${c.color} no-underline block`}
              >
                <div className={`w-12 h-12 rounded-xl border ${c.color} flex items-center justify-center mb-5`}>
                  <Icon className={c.iconColor} size={20} />
                </div>
                <p className="text-xs tracking-widest uppercase text-gold-400/60 mb-1">{c.label}</p>
                <p className="text-cream font-semibold text-lg font-display mb-1">{c.value}</p>
                <p className="text-cream/40 text-xs">{c.sub}</p>
              </Wrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function InquiryFormSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', product: '', orderType: '', quantity: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-24 bg-forest-900 relative">
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/25 to-transparent" />
      <div className="max-w-7xl mx-auto px-6" ref={ref}>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Left info panel */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 space-y-5"
          >
            <div>
              <p className="text-xs tracking-[0.4em] uppercase text-gold-500 mb-4">Order Inquiry</p>
              <h2 className="font-display text-4xl font-bold text-cream mb-4">
                Place Your <span className="gold-shimmer">Order</span>
              </h2>
              <p className="text-cream/50 leading-relaxed">
                Fill in the form and we'll contact you within 24 hours to confirm your order and arrange delivery.
              </p>
            </div>

            {/* Address block */}
            <div className="glass-card rounded-2xl p-6 space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-600/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-gold-400" size={16} />
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase text-gold-400/60 mb-1">Factory</p>
                  <p className="text-cream font-semibold">ATR Mills</p>
                  <p className="text-cream/50 text-sm mt-1">50 Feet Road, Malik Sajjad Wali Havelia<br />Lahore, Punjab, Pakistan</p>
                </div>
              </div>
              <div className="h-px bg-gold-600/10" />
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-600/20 flex items-center justify-center flex-shrink-0">
                  <Phone className="text-gold-400" size={16} />
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase text-gold-400/60 mb-1">Marketed By</p>
                  <p className="text-cream font-semibold">Zeeshan Enterprises</p>
                  <a href="tel:+923000115728" className="text-gold-400 text-sm no-underline hover:text-gold-300 transition-colors">+92 300 0115728</a>
                </div>
              </div>
            </div>

            {/* WhatsApp quick order */}
            <motion.a
              href="https://wa.me/923000115728?text=Assalamu%20Alaikum!%20I%20want%20to%20order%20Khajoor%20Premium%20Basmati%20Rice."
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-4 p-5 bg-green-900/30 border border-green-500/25 rounded-2xl no-underline group"
            >
              <div className="w-12 h-12 rounded-xl bg-green-500/20 border border-green-500/30 flex items-center justify-center flex-shrink-0">
                <WhatsAppIcon />
              </div>
              <div className="flex-1">
                <p className="text-cream font-semibold">Quick Order on WhatsApp</p>
                <p className="text-cream/40 text-xs">Fastest response guaranteed</p>
              </div>
              <span className="text-green-400 text-lg">→</span>
            </motion.a>

            {/* Pakistan badge */}
            <div className="flex items-center gap-3 px-5 py-3 glass-card rounded-xl">
              <div className="text-2xl">🇵🇰</div>
              <div>
                <p className="text-xs text-cream/30 tracking-widest uppercase">Product of Pakistan</p>
                <p className="text-cream/60 text-sm font-medium">Pure · Natural · Authentic</p>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-3 glass-card rounded-2xl p-8"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-16"
              >
                <div className="w-20 h-20 rounded-full bg-gold-500/15 border border-gold-500/40 flex items-center justify-center mx-auto mb-6">
                  <svg viewBox="0 0 24 24" className="w-10 h-10 text-gold-400" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h3 className="font-display text-3xl font-bold text-cream mb-3">Inquiry Sent!</h3>
                <p className="text-cream/50 max-w-sm mb-8">Thank you for reaching out. Our team from Zeeshan Enterprises will contact you within 24 hours.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-8 py-3 border border-gold-600/40 text-gold-300 text-sm tracking-widest uppercase rounded-full hover:bg-gold-600/10 transition-all"
                >
                  Send Another
                </button>
              </motion.div>
            ) : (
              <>
                <h3 className="font-display text-2xl font-semibold text-cream mb-1">Order Inquiry Form</h3>
                <p className="text-cream/40 text-sm mb-8">All fields marked * are required.</p>

                <form className="space-y-5" onSubmit={handleSubmit}>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs tracking-widest uppercase text-gold-400/70 mb-2">Full Name *</label>
                      <input required type="text" placeholder="Muhammad Ali" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                        className="w-full bg-forest-950/60 border border-gold-600/20 rounded-xl px-4 py-3 text-sm text-cream placeholder-cream/20 outline-none focus:border-gold-500/50 transition-colors" />
                    </div>
                    <div>
                      <label className="block text-xs tracking-widest uppercase text-gold-400/70 mb-2">Phone Number *</label>
                      <input required type="tel" placeholder="+92 300 xxxxxxx" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                        className="w-full bg-forest-950/60 border border-gold-600/20 rounded-xl px-4 py-3 text-sm text-cream placeholder-cream/20 outline-none focus:border-gold-500/50 transition-colors" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs tracking-widest uppercase text-gold-400/70 mb-2">Email Address</label>
                    <input type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-forest-950/60 border border-gold-600/20 rounded-xl px-4 py-3 text-sm text-cream placeholder-cream/20 outline-none focus:border-gold-500/50 transition-colors" />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs tracking-widest uppercase text-gold-400/70 mb-2">Product *</label>
                      <select required value={form.product} onChange={e => setForm({ ...form, product: e.target.value })}
                        className="w-full bg-forest-950/60 border border-gold-600/20 rounded-xl px-4 py-3 text-sm text-cream/80 outline-none focus:border-gold-500/50 transition-colors">
                        <option value="">Select product</option>
                        {products.map(p => <option key={p}>{p}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs tracking-widest uppercase text-gold-400/70 mb-2">Order Type *</label>
                      <select required value={form.orderType} onChange={e => setForm({ ...form, orderType: e.target.value })}
                        className="w-full bg-forest-950/60 border border-gold-600/20 rounded-xl px-4 py-3 text-sm text-cream/80 outline-none focus:border-gold-500/50 transition-colors">
                        <option value="">Select type</option>
                        {orderTypes.map(t => <option key={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs tracking-widest uppercase text-gold-400/70 mb-2">Quantity / Packs</label>
                    <input type="text" placeholder="e.g. 10 bags of 5 KG" value={form.quantity} onChange={e => setForm({ ...form, quantity: e.target.value })}
                      className="w-full bg-forest-950/60 border border-gold-600/20 rounded-xl px-4 py-3 text-sm text-cream placeholder-cream/20 outline-none focus:border-gold-500/50 transition-colors" />
                  </div>

                  <div>
                    <label className="block text-xs tracking-widest uppercase text-gold-400/70 mb-2">Message</label>
                    <textarea rows={4} placeholder="Any special requirements, delivery location, or questions..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                      className="w-full bg-forest-950/60 border border-gold-600/20 rounded-xl px-4 py-3 text-sm text-cream placeholder-cream/20 outline-none focus:border-gold-500/50 transition-colors resize-none" />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(200,148,58,0.25)' }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 bg-gradient-to-r from-gold-500 to-gold-400 text-forest-950 font-semibold text-sm tracking-widest uppercase rounded-xl transition-all duration-300"
                  >
                    Submit Order Inquiry
                  </motion.button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function MapSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <section className="py-20 bg-forest-950 relative">
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/25 to-transparent" />
      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="glass-card rounded-3xl overflow-hidden">
          <div className="grid lg:grid-cols-3">
            {/* Info */}
            <div className="p-10 border-r border-gold-600/10">
              <p className="text-xs tracking-[0.4em] uppercase text-gold-500 mb-4">Location</p>
              <h3 className="font-display text-3xl font-bold text-cream mb-6">Find Us</h3>

              <div className="space-y-6">
                <div>
                  <p className="text-xs tracking-widest uppercase text-gold-400/60 mb-2">Factory Address</p>
                  <p className="text-cream/70 leading-relaxed">
                    ATR Mills<br />
                    50 Feet Road<br />
                    Malik Sajjad Wali Havelia<br />
                    Lahore, Punjab<br />
                    Pakistan
                  </p>
                </div>
                <div className="h-px bg-gold-600/10" />
                <div>
                  <p className="text-xs tracking-widest uppercase text-gold-400/60 mb-2">Contact</p>
                  <div className="space-y-2">
                    <a href="tel:+923000115728" className="flex items-center gap-2 text-cream/60 hover:text-gold-400 transition-colors no-underline text-sm">
                      <Phone size={14} className="text-gold-400/60" /> +92 300 0115728
                    </a>
                    <a href="https://wa.me/923000115728" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-cream/60 hover:text-green-400 transition-colors no-underline text-sm">
                      <MessageCircle size={14} className="text-green-400/60" /> WhatsApp
                    </a>
                  </div>
                </div>
                <div className="h-px bg-gold-600/10" />
                <div>
                  <p className="text-xs tracking-widest uppercase text-gold-400/60 mb-2">Business Hours</p>
                  <p className="text-cream/60 text-sm">Monday – Saturday<br />9:00 AM – 6:00 PM PST</p>
                </div>
              </div>
            </div>

            {/* Map visual */}
            <div className="lg:col-span-2 relative min-h-[380px] bg-forest-900 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(rgba(200,148,58,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(200,148,58,0.5) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
              <div className="relative z-10 text-center p-10">
                <div className="w-20 h-20 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center mx-auto mb-6 animate-pulse-gold">
                  <MapPin className="text-gold-400" size={32} />
                </div>
                <p className="font-display text-2xl font-bold text-cream mb-2">ATR Mills, Lahore</p>
                <p className="text-cream/40 text-sm mb-6">50 Feet Road, Malik Sajjad Wali Havelia<br />Lahore, Punjab, Pakistan</p>
                <motion.a
                  href="https://maps.google.com/?q=Haveli+Lahore+Pakistan"
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-gold-500 to-gold-400 text-forest-950 font-semibold text-xs tracking-widest uppercase rounded-full no-underline"
                >
                  <MapPin size={14} /> Open in Maps
                </motion.a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function ContactPage() {
  return (
    <div>
      <PageHero />
      <ContactCardsRow />
      <InquiryFormSection />
      <MapSection />
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-green-400">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}
