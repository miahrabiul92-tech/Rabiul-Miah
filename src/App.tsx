/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Pill, 
  Baby, 
  ShieldCheck, 
  Truck, 
  MessageCircle, 
  Menu, 
  X, 
  ChevronRight, 
  HeartPulse, 
  Sparkles,
  CheckCircle2,
  Clock,
  Phone,
  Instagram,
  Facebook,
  Twitter
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const NAV_LINKS = [
  { name: 'Home', href: '#' },
  { name: 'Services', href: '#services' },
  { name: 'Why CAREO', href: '#why-careo' },
  { name: 'How it Works', href: '#how-it-works' },
  { name: 'Contact', href: '#contact' },
];

const SERVICES = [
  {
    title: 'Medicines',
    description: 'Prescription & OTC drugs with up to 15% discount.',
    icon: Pill,
    tag: '15% OFF',
    color: 'blue'
  },
  {
    title: 'Baby Care',
    description: 'Premium diapers, food, and skincare for your little ones.',
    icon: Baby,
    color: 'green'
  },
  {
    title: 'Female Hygiene',
    description: 'Essential wellness and hygiene products for women.',
    icon: HeartPulse,
    color: 'pink'
  },
  {
    title: 'Supplements',
    description: 'Protein & health supplements for your fitness goals.',
    icon: Sparkles,
    color: 'orange'
  }
];

const WHY_CAREO = [
  {
    title: '12 Hours Delivery',
    description: 'Fast and reliable delivery right to your doorstep within 12 hours.',
    icon: Clock
  },
  {
    title: 'Genuine Medicines',
    description: 'All products are procured from 100% licensed and verified pharmacies.',
    icon: ShieldCheck
  },
  {
    title: 'Easy WhatsApp Ordering',
    description: 'No complex forms. Just send your prescription on WhatsApp.',
    icon: MessageCircle
  }
];

const STEPS = [
  {
    number: '01',
    title: 'Send Prescription',
    description: 'Upload your prescription or list via WhatsApp.'
  },
  {
    number: '02',
    title: 'Order Confirmation',
    description: 'Our team verifies and confirms your order details.'
  },
  {
    number: '03',
    title: 'Doorstep Delivery',
    description: 'Get your medicines delivered within 12 hours.'
  }
];

const Logo = ({ className = "", showTagline = false, light = false }: { className?: string, showTagline?: boolean, light?: boolean }) => (
  <div className={`flex flex-col ${className}`}>
    <div className="flex items-center gap-1.5">
      <span className="text-3xl font-black tracking-tighter bg-gradient-to-r from-[#ff8a00] to-[#ff4d00] bg-clip-text text-transparent">
        CARE
      </span>
      <div className="relative w-8 h-8 flex-shrink-0">
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
          <path 
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" 
            fill="url(#heartGradient)"
          />
          <defs>
            <linearGradient id="heartGradient" x1="2" y1="3" x2="22" y2="21.35" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0084ff" />
              <stop offset="50%" stopColor="#0084ff" />
              <stop offset="50%" stopColor="#7ac143" />
              <stop offset="100%" stopColor="#7ac143" />
            </linearGradient>
          </defs>
          <path 
            d="M12 7v10M7 12h10" 
            stroke="white" 
            strokeWidth="2.5" 
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
    {showTagline && (
      <span className={`text-[10px] font-bold mt-[-4px] whitespace-nowrap ${light ? 'text-white' : 'text-black'}`}>
        Your health, Our care
      </span>
    )}
  </div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappUrl = "https://wa.me/yournumberhere"; // Placeholder

  return (
    <div className="min-h-screen bg-white font-sans text-[#002147] selection:bg-[#22c55e]/30">
      {/* Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a href="#" className="hover:opacity-90 transition-opacity">
            <Logo showTagline={true} />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium hover:text-[#22c55e] transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a 
              href={whatsappUrl}
              className="bg-[#002147] text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-[#003366] transition-all flex items-center gap-2"
            >
              <MessageCircle size={18} />
              Order Now
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-[#002147]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {NAV_LINKS.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-2xl font-semibold text-[#002147]"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href={whatsappUrl}
                className="bg-[#22c55e] text-white p-4 rounded-2xl text-center font-bold flex items-center justify-center gap-2"
              >
                <MessageCircle size={20} />
                Order on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-[#f0fdf4] rounded-l-[100px] hidden lg:block" />
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f0fdf4] text-[#22c55e] text-xs font-bold uppercase tracking-wider mb-6">
              <CheckCircle2 size={14} />
              Trusted Healthcare Partner
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-6">
              Your Health, <br />
              <span className="text-[#22c55e]">Our Care.</span>
            </h1>
            <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
              CAREO is your premium online pharmacy assistant. Get genuine medicines and healthcare essentials delivered to your doorstep with just a message.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href={whatsappUrl}
                className="bg-[#22c55e] text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-[#16a34a] transition-all flex items-center justify-center gap-3 shadow-lg shadow-green-200"
              >
                <MessageCircle size={24} />
                Order on WhatsApp
              </a>
              <a 
                href="#services"
                className="bg-white border-2 border-slate-200 text-[#002147] px-8 py-4 rounded-2xl font-bold text-lg hover:border-[#002147] transition-all flex items-center justify-center"
              >
                Explore Services
              </a>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1587854692152-cbe660dbbb88?auto=format&fit=crop&q=80&w=1000" 
                alt="Pharmacy Professional" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 z-20 bg-white p-6 rounded-3xl shadow-xl border border-slate-100 hidden sm:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#f0fdf4] rounded-full flex items-center justify-center">
                  <Truck className="text-[#22c55e]" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Fast Delivery</p>
                  <p className="text-sm font-bold">Under 12 Hours</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Services</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              We provide a wide range of healthcare products curated for your family's needs.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service, idx) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-[32px] border border-slate-100 hover:shadow-xl transition-all group"
              >
                <div className={`w-14 h-14 rounded-2xl mb-6 flex items-center justify-center transition-colors ${
                  service.color === 'blue' ? 'bg-blue-50 text-blue-600' :
                  service.color === 'green' ? 'bg-green-50 text-green-600' :
                  service.color === 'pink' ? 'bg-pink-50 text-pink-600' :
                  'bg-orange-50 text-orange-600'
                }`}>
                  <service.icon size={28} />
                </div>
                {service.tag && (
                  <span className="inline-block px-2 py-1 rounded-md bg-red-50 text-red-600 text-[10px] font-bold mb-3">
                    {service.tag}
                  </span>
                )}
                <h3 className="text-xl font-bold mb-3 group-hover:text-[#22c55e] transition-colors">{service.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <a href={whatsappUrl} className="text-sm font-bold flex items-center gap-1 text-[#002147] hover:gap-2 transition-all">
                  Order Now <ChevronRight size={16} />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why CAREO Section */}
      <section id="why-careo" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl md:text-5xl font-bold mb-8">Why Choose CAREO?</h2>
              <div className="space-y-8">
                {WHY_CAREO.map((item) => (
                  <div key={item.title} className="flex gap-6">
                    <div className="flex-shrink-0 w-12 h-12 bg-[#002147] rounded-xl flex items-center justify-center text-[#4ade80]">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-slate-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="relative rounded-[40px] overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&q=80&w=1000" 
                  alt="Medicine Delivery" 
                  className="w-full h-auto"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#002147]/60 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <p className="text-2xl font-bold italic">"Your health is our priority, every single day."</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="py-24 bg-[#002147] text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#22c55e]/10 rounded-full blur-3xl -mr-32 -mt-32" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">How it Works</h2>
            <p className="text-slate-300 max-w-2xl mx-auto">
              Simple 3-step process to get your healthcare needs delivered.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {STEPS.map((step, idx) => (
              <div key={step.title} className="relative group">
                <div className="text-8xl font-black text-white/5 absolute -top-10 -left-4 group-hover:text-[#22c55e]/10 transition-colors">
                  {step.number}
                </div>
                <div className="relative z-10">
                  <h4 className="text-2xl font-bold mb-4">{step.title}</h4>
                  <p className="text-slate-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
                {idx < 2 && (
                  <div className="hidden lg:block absolute top-1/2 -right-6 w-12 h-[2px] bg-white/10" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-[#f0fdf4] rounded-[48px] p-8 md:p-16 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-[#002147]">Ready to Order?</h2>
              <p className="text-lg text-slate-600 mb-8">
                Have a prescription or need a health supplement? Our team is ready to assist you on WhatsApp.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <Phone size={18} className="text-[#22c55e]" />
                  </div>
                  <span className="font-bold">+1 (234) 567-890</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <MessageCircle size={18} className="text-[#22c55e]" />
                  </div>
                  <span className="font-bold">WhatsApp Support</span>
                </div>
              </div>
              <a 
                href={whatsappUrl}
                className="inline-flex bg-[#22c55e] text-white px-10 py-5 rounded-2xl font-bold text-xl hover:bg-[#16a34a] transition-all items-center gap-3 shadow-xl shadow-green-200"
              >
                <MessageCircle size={24} />
                Chat with CAREO
              </a>
            </div>
            <div className="w-full lg:w-1/3">
              <div className="bg-white p-8 rounded-3xl shadow-xl border border-green-100">
                <h4 className="text-xl font-bold mb-6">Quick Contact</h4>
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Your Name</label>
                    <input type="text" className="w-full bg-slate-50 border-none rounded-xl p-3 focus:ring-2 focus:ring-[#22c55e] outline-none" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Message</label>
                    <textarea className="w-full bg-slate-50 border-none rounded-xl p-3 focus:ring-2 focus:ring-[#22c55e] outline-none h-24" placeholder="I need..." />
                  </div>
                  <button className="w-full bg-[#002147] text-white py-4 rounded-xl font-bold hover:bg-[#003366] transition-all">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#002147] text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 lg:col-span-2">
              <Logo showTagline={true} light={true} className="mb-6" />
              <p className="text-slate-400 max-w-sm mb-8">
                Your Health, Our Care. Providing premium healthcare assistance and delivery services to ensure you get genuine medicines when you need them.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#22c55e] transition-all">
                  <Facebook size={18} />
                </a>
                <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#22c55e] transition-all">
                  <Instagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#22c55e] transition-all">
                  <Twitter size={18} />
                </a>
              </div>
            </div>
            <div>
              <h5 className="font-bold mb-6 uppercase tracking-widest text-xs text-slate-500">Quick Links</h5>
              <ul className="space-y-4 text-slate-400">
                {NAV_LINKS.map(link => (
                  <li key={link.name}>
                    <a href={link.href} className="hover:text-[#22c55e] transition-colors">{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-6 uppercase tracking-widest text-xs text-slate-500">Legal Disclaimer</h5>
              <p className="text-xs text-slate-400 leading-relaxed italic">
                CAREO acts as a healthcare assistance & delivery platform. Medicines are procured from licensed pharmacies. CAREO is not a licensed pharmacy yet.
              </p>
            </div>
          </div>
          <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-500 text-sm">
              © {new Date().getFullYear()} CAREO Online Pharmacy. All rights reserved.
            </p>
            <div className="flex gap-8 text-slate-500 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
