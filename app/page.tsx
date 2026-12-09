"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {  ArrowRight, Phone, MessageCircle, X, MapPin, Mail, Send } from 'lucide-react';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <main className="bg-[#0c0c0c] text-white min-h-screen selection:bg-amber-600">
      
      {/* --- LUXURY NAVBAR --- */}
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 md:px-16 py-6 bg-black/60 backdrop-blur-md border-b border-white/10">
        <a href="#" className="flex items-center gap-3 group">
          {/* Custom Architectural Home Logo */}
          <div className="w-9 h-9 border border-amber-500/80 rounded-lg flex items-center justify-center p-1.5 transition-transform group-hover:scale-105">
            <svg viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
              <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-[0.2em] uppercase">Home<span className="text-amber-500">Mantra</span></span>
            <span className="text-[9px] tracking-[0.3em] text-neutral-400 uppercase -mt-1">Interior Studio</span>
          </div>
        </a>

        {/* Working Navigation Links */}
        <div className="hidden md:flex items-center space-x-10 text-xs uppercase tracking-[0.25em] text-neutral-300">
          <a href="#services" className="hover:text-amber-500 transition-colors">Services</a>
          <a href="#portfolio" className="hover:text-amber-500 transition-colors">Projects</a>
          <a href="#about" className="hover:text-amber-500 transition-colors">Why Us</a>
          <a href="#contact" className="hover:text-amber-500 transition-colors">Contact</a>
        </div>

        <button 
          onClick={() => setIsModalOpen(true)}
          className="hidden sm:inline-flex text-xs uppercase tracking-widest px-6 py-2.5 rounded-full border border-amber-500 text-amber-400 hover:bg-amber-500 hover:text-black transition-all duration-300"
        >
          Book Consultation
        </button>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative h-screen flex items-center justify-center px-4 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c] via-black/50 to-black/70 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80" 
            alt="Luxury Interior Design" 
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-20 text-center max-w-4xl pt-16">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="uppercase tracking-[0.35em] text-xs text-amber-400 mb-6 font-semibold"
          >
            Luxury Residential & Commercial Interiors
          </motion.p>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-6xl md:text-8xl font-light tracking-tight leading-[1.1] mb-8"
          >
            SPACES CRAFTED FOR <br />
            <span className="font-serif italic font-normal text-amber-100">MODERN LIVING.</span>
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button 
              onClick={() => setIsModalOpen(true)}
              className="px-8 py-4 bg-amber-500 hover:bg-amber-400 text-black text-xs uppercase tracking-widest font-semibold rounded-full flex items-center gap-3 transition-transform hover:scale-105"
            >
              Get Free Estimate <ArrowRight size={16} />
            </button>
            <a 
              href="#portfolio"
              className="px-8 py-4 border border-white/20 hover:border-white text-xs uppercase tracking-widest rounded-full transition-colors"
            >
              Explore Portfolio
            </a>
          </motion.div>
        </div>
      </section>

      {/* --- STATS STRIP --- */}
      <section className="border-y border-white/10 bg-neutral-950 py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-4xl md:text-5xl font-light text-amber-400">500+</p>
            <p className="text-xs uppercase tracking-widest text-neutral-400 mt-2">Homes Transformed</p>
          </div>
          <div>
            <p className="text-4xl md:text-5xl font-light text-amber-400">10+</p>
            <p className="text-xs uppercase tracking-widest text-neutral-400 mt-2">Years of Excellence</p>
          </div>
          <div>
            <p className="text-4xl md:text-5xl font-light text-amber-400">45 Days</p>
            <p className="text-xs uppercase tracking-widest text-neutral-400 mt-2">Move-in Guarantee</p>
          </div>
          <div>
            <p className="text-4xl md:text-5xl font-light text-amber-400">10 Years</p>
            <p className="text-xs uppercase tracking-widest text-neutral-400 mt-2">Material Warranty</p>
          </div>
        </div>
      </section>

      {/* --- SERVICES SECTION --- */}
      <section id="services" className="py-28 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-amber-500">What We Do</span>
            <h2 className="text-3xl md:text-5xl font-light mt-2">Specialized Interior Solutions</h2>
          </div>
          <p className="text-neutral-400 text-sm max-w-md mt-4 md:mt-0">
            Tailor-made designs engineered with German precision hardware and premium BWP Marine Ply.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Modular Kitchens",
              desc: "Ergonomic designs with soft-close mechanisms, acrylic finishes, and smart pantry units.",
              img: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80"
            },
            {
              title: "Luxury Wardrobes",
              desc: "Walk-ins, floor-to-ceiling sliding systems with integrated warm LED profiles and leather linings.",
              img: "https://i.pinimg.com/736x/65/6e/3a/656e3a55b4d32dad9f52cca4f9b53fea.jpg"
            },
            {
              title: "Turnkey Residences",
              desc: "Complete end-to-end handover including false ceiling, lighting, furnishings, and decor.",
              img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80"
            }
          ].map((service, idx) => (
            <div key={idx} className="group cursor-pointer rounded-2xl overflow-hidden bg-neutral-900 border border-white/5 hover:border-amber-500/40 transition-all duration-500">
              <div className="h-72 overflow-hidden">
                <img 
                  src={service.img} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-8">
                <h3 className="text-xl font-medium mb-3 group-hover:text-amber-400 transition-colors">{service.title}</h3>
                <p className="text-sm text-neutral-400 leading-relaxed mb-6">{service.desc}</p>
                <span className="text-xs uppercase tracking-widest text-amber-500 flex items-center gap-2 group-hover:gap-3 transition-all">
                  Inquire Now <ArrowRight size={14} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- PROJECTS PORTFOLIO --- */}
      <section id="portfolio" className="py-24 bg-neutral-950 px-6 md:px-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-amber-500">Recent Work</span>
            <h2 className="text-3xl md:text-5xl font-light mt-2">Curated Project Gallery</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            <div className="group rounded-2xl overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80" 
                alt="Penthouse Living Room"
                className="w-full h-[450px] object-cover group-hover:scale-105 transition-transform duration-700" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8">
                <span className="text-xs uppercase tracking-widest text-amber-400">DLF Phase 5, Gurgaon</span>
                <h4 className="text-2xl font-light mt-1">Minimalist Duplex Residence</h4>
              </div>
            </div>

            <div className="group rounded-2xl overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1616137466211-f939a420be84?auto=format&fit=crop&q=80" 
                alt="Scandinavian Bedroom"
                className="w-full h-[450px] object-cover group-hover:scale-105 transition-transform duration-700" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8">
                <span className="text-xs uppercase tracking-widest text-amber-400">Greater Kailash, Delhi</span>
                <h4 className="text-2xl font-light mt-1">Nordic Warm Master Suite</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER & CONTACT --- */}
{/* --- FOOTER (Exact Home Mantra Details) --- */}
      <footer id="contact" className="border-t border-white/10 bg-black text-neutral-300 pt-20 pb-12 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          
          {/* Main 4-Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-white/10">
            
            {/* Column 1: Store Address */}
            <div className="space-y-4">
              <h5 className="text-xs uppercase tracking-[0.25em] text-amber-500 font-semibold mb-4">Store Address</h5>
              
              <div className="flex items-start gap-3 text-sm text-neutral-400">
                <MapPin size={18} className="text-amber-500 shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  Shop No 237, Pocket 8, Sector 23, Rohini, New Delhi, Delhi, 110085
                </p>
              </div>

              <div className="flex items-center gap-3 text-sm text-neutral-400">
                <Phone size={16} className="text-amber-500 shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:+919311594528" className="hover:text-white transition-colors">+91 9311594528</a>
                  <a href="tel:+918595368431" className="hover:text-white transition-colors">+91 8595368431</a>
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm text-neutral-400">
                <Mail size={16} className="text-amber-500 shrink-0" />
                <a href="mailto:Homemantra0786@gmail.com" className="hover:text-white transition-colors">
                  Homemantra0786@gmail.com
                </a>
              </div>
            </div>

            {/* Column 2: Connect With Us */}
            <div>
              <h5 className="text-xs uppercase tracking-[0.25em] text-amber-500 font-semibold mb-6">Connect With Us</h5>
              <ul className="space-y-3.5 text-sm">
                <li>
                  <a href="https://www.youtube.com/@homemantrawholesalebazaar5537" target="_blank" rel="noreferrer" className="flex items-center gap-2.5 text-neutral-400 hover:text-amber-400 transition-colors">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                    Youtube
                  </a>
                </li>
                <li>
                  <a href="https://www.instagram.com/home_mantra_?igsh=MTZ1OTNsc2ZqaHd0Yg%3D%3D" target="_blank" rel="noreferrer" className="flex items-center gap-2.5 text-neutral-400 hover:text-amber-400 transition-colors">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="https://www.facebook.com/share/JUr9LdyGccoKCKRK/?mibextid=sCpJLy" target="_blank" rel="noreferrer" className="flex items-center gap-2.5 text-neutral-400 hover:text-amber-400 transition-colors">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.592 0 9 1.583 9 4.615V8z"/></svg>
                    Facebook
                  </a>
                </li>
                <li>
                  <a href="https://t.me/homemantrawholesale" target="_blank" rel="noreferrer" className="flex items-center gap-2.5 text-neutral-400 hover:text-amber-400 transition-colors">
                    <Send size={15} /> Telegram
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Reference Links */}
            <div>
              <h5 className="text-xs uppercase tracking-[0.25em] text-amber-500 font-semibold mb-6">Reference Links</h5>
              <ul className="space-y-3 text-sm text-neutral-400">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Return & Refunds</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms & Conditions</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Shipping Policy</a></li>
              </ul>
            </div>

            {/* Column 4: About Home Mantra */}
            <div>
              <h5 className="text-xs uppercase tracking-[0.25em] text-amber-500 font-semibold mb-4">Home Mantra</h5>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Home Mantra, a trusted name in the industry for over a decade, specializes in delivering quality solutions designed for households, spaces, and gifting purposes.
              </p>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="mt-6 px-5 py-2.5 bg-amber-500/10 hover:bg-amber-500 text-amber-400 hover:text-black border border-amber-500/30 text-xs uppercase tracking-widest rounded-full transition-all"
              >
                Inquire With Us
              </button>
            </div>

          </div>

          {/* Bottom Copyright Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 gap-4">
            <p>© Copyright | Home Mantra</p>
            <div className="flex items-center gap-6 text-neutral-400">
              <a href="https://www.facebook.com/share/JUr9LdyGccoKCKRK/?mibextid=sCpJLy" target="_blank" rel="noreferrer" className="hover:text-amber-400 transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.592 0 9 1.583 9 4.615V8z"/></svg>
              </a>
              <a href="https://t.me/homemantrawholesale" target="_blank" rel="noreferrer" className="hover:text-amber-400 transition-colors"><Send size={16} /></a>
              <a href="https://www.instagram.com/home_mantra_?igsh=MTZ1OTNsc2ZqaHd0Yg%3D%3D" target="_blank" rel="noreferrer" className="hover:text-amber-400 transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="https://www.youtube.com/@homemantrawholesalebazaar5537" target="_blank" rel="noreferrer" className="hover:text-amber-400 transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
            </div>
          </div>

        </div>
      </footer>

      {/* --- FLOATING WHATSAPP BUTTON --- */}
      <a 
        href="https://wa.me/919876543210" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 bg-[#25D366] p-4 rounded-full shadow-2xl hover:scale-110 transition-transform z-50 flex items-center justify-center"
      >
        <MessageCircle size={28} color="white" />
      </a>

      {/* --- CONSULTATION POPUP MODAL --- */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/80 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-neutral-900 border border-white/10 rounded-2xl p-8 max-w-md w-full relative"
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-5 right-5 text-neutral-400 hover:text-white"
              >
                <X size={20} />
              </button>

              <h3 className="text-2xl font-light mb-2">Book Your Free Design Session</h3>
              <p className="text-xs text-neutral-400 mb-6">Our senior designer will contact you within 24 hours.</p>

              <form onSubmit={(e) => { e.preventDefault(); alert('Inquiry sent! We will reach out shortly.'); setIsModalOpen(false); }} className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  required
                  className="w-full bg-neutral-800 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-amber-500"
                />
                <input 
                  type="tel" 
                  placeholder="Phone Number (+91)" 
                  required
                  className="w-full bg-neutral-800 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-amber-500"
                />
                <select className="w-full bg-neutral-800 border border-white/10 rounded-lg px-4 py-3 text-sm text-neutral-300 focus:outline-none focus:border-amber-500">
                  <option>Full Home Interiors</option>
                  <option>Modular Kitchen Only</option>
                  <option>Renovation / Turnkey</option>
                </select>
                <button 
                  type="submit" 
                  className="w-full py-4 bg-amber-500 hover:bg-amber-400 text-black text-xs uppercase tracking-widest font-bold rounded-lg transition-colors mt-2"
                >
                  Confirm Request
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </main>
  );
}