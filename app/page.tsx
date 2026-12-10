"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  Phone, 
  MessageCircle, 
  X, 
  MapPin,       // <--- MAKE SURE THIS IS HERE
  Mail, 
  ShieldCheck, 
  Clock, 
  Award, 
  CheckCircle2,
  Compass,
  Layers,
  Sparkles,
  Send
} from 'lucide-react';

interface Project {
  id: number;
  title: string;
  category: 'living' | 'kitchen' | 'bedroom' | 'turnkey';
  location: string;
  sqft: string;
  image: string;
  description: string;
}

const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Minimalist Penthouse Duplex",
    category: "living",
    location: "DLF Phase 5, Gurgaon",
    sqft: "4,200 Sq. Ft.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80",
    description: "Floor-to-ceiling panoramic glass, natural oak paneling, and integrated ambient cove lighting."
  },
  {
    id: 2,
    title: "German Acrylic Parallel Kitchen",
    category: "kitchen",
    location: "Greater Kailash, New Delhi",
    sqft: "450 Sq. Ft.",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80",
    description: "BWP Marine grade carcasses with Hafele electronic soft-touch lift systems and quartz counters."
  },
  {
    id: 3,
    title: "Nordic Muted Master Suite",
    category: "bedroom",
    location: "Sector 14, Rohini, Delhi",
    sqft: "850 Sq. Ft.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-36NVQEyA91dXvOXxv9VHOijB1G8Q1j30SKn_-EXumA&s=10",
    description: "Fluted acoustic headboard wall, tinted bronze glass walk-in wardrobe, and textured limewash."
  },
  {
    id: 4,
    title: "The Glass House Villa",
    category: "turnkey",
    location: "Chattarpur Farms, Delhi",
    sqft: "6,800 Sq. Ft.",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80",
    description: "Full turnkey architectural execution including automation, HVAC integration, and custom furnishings."
  }
];

export default function HomeMantraStudio() {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'living' | 'kitchen' | 'bedroom' | 'turnkey'>('all');
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = selectedFilter === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === selectedFilter);

  return (
    <main className="bg-[#080808] text-[#f4f4f5] min-h-screen selection:bg-amber-500 selection:text-black">
      
      {/* --- TOP TICKER BAR --- */}
      <div className="bg-neutral-950 border-b border-white/[0.06] text-neutral-400 py-2 px-6 text-center text-[11px] tracking-[0.25em] uppercase flex justify-between items-center max-w-7xl mx-auto">
        <span className="hidden sm:inline">North India's Leading Architectural & Interior Studio</span>
        <span className="text-amber-400 font-semibold mx-auto sm:mx-0">★ Guaranteed 45-Day Handover | 10-Year Warranty</span>
        <a href="tel:+919311594528" className="hidden md:inline hover:text-white transition-colors">Call Studio: +91 9311594528</a>
      </div>

      {/* --- BLISS-STYLE GLASS NAVBAR --- */}
      <nav className="sticky top-0 w-full z-40 bg-[#080808]/85 backdrop-blur-xl border-b border-white/[0.08] px-6 md:px-14 py-4 flex justify-between items-center">
        
        {/* Architectural Emblem Logo + Brand Name */}
        <a href="#" className="flex items-center gap-3.5 group">
          <div className="w-10 h-10 border border-amber-500/70 rounded-xl flex items-center justify-center p-2 bg-gradient-to-br from-amber-500/20 to-transparent group-hover:border-amber-400 transition-all duration-300">
            <svg viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
              <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>
              <line x1="12" y1="9" x2="12" y2="15"/>
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-[0.22em] uppercase leading-none">
              HOME<span className="text-amber-500">MANTRA</span>
            </span>
            <span className="text-[9px] tracking-[0.35em] text-neutral-400 uppercase mt-0.5">Interior Architecture</span>
          </div>
        </a>

        {/* Navigation Anchors */}
        <div className="hidden lg:flex items-center space-x-10 text-xs uppercase tracking-[0.22em] text-neutral-400">
          <a href="#services" className="hover:text-amber-400 transition-colors">Expertise</a>
          <a href="#portfolio" className="hover:text-amber-400 transition-colors">Portfolio</a>
          <a href="#process" className="hover:text-amber-400 transition-colors">How We Work</a>
          <a href="#about" className="hover:text-amber-400 transition-colors">Philosophy</a>
          <a href="#news" className="hover:text-amber-400 transition-colors">News</a>
          <a href="#contact" className="hover:text-amber-400 transition-colors">Studio Location</a>
        </div>

        {/* CTA Button */}
        <button 
          onClick={() => setIsConsultationOpen(true)}
          className="text-xs uppercase tracking-widest px-6 py-2.5 rounded-full border border-amber-500/80 text-amber-400 hover:bg-amber-500 hover:text-black transition-all duration-300 font-semibold"
        >
          Book Consultation
        </button>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative h-[92vh] flex items-center justify-center px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-black/45 to-black/75 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80" 
            alt="HomeMantra Interior Studio" 
            className="w-full h-full object-cover scale-105 animate-fade-in"
          />
        </div>

        <div className="relative z-20 text-center max-w-5xl pt-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 text-xs tracking-[0.3em] uppercase mb-6"
          >
            <Sparkles size={13} /> High-End Residential & Commercial Turnkey Studio
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-6xl md:text-8xl font-light tracking-tight leading-[1.08] mb-8"
          >
            ARCHITECTURE OF <br />
            <span className="font-serif italic font-normal text-amber-100">TIMELESS ELEGANCE.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-neutral-300 text-sm md:text-base max-w-2xl mx-auto font-light leading-relaxed mb-10"
          >
            We transform bare concrete into living works of art. Tailored modular kitchens, bespoke joinery, and full turnkey interior execution backed by a 10-year warranty.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button 
              onClick={() => setIsConsultationOpen(true)}
              className="px-8 py-4 bg-amber-500 hover:bg-amber-400 text-black text-xs uppercase tracking-widest font-bold rounded-full flex items-center gap-2.5 transition-transform hover:scale-105"
            >
              Request Free Site Estimation <ArrowRight size={16} />
            </button>
            <a 
              href="#portfolio" 
              className="px-8 py-4 border border-white/20 hover:border-white text-xs uppercase tracking-widest rounded-full transition-colors text-neutral-300"
            >
              Explore Completed Works
            </a>
          </motion.div>
        </div>
      </section>

      {/* --- STATS STRIP --- */}
      <section className="border-y border-white/[0.08] bg-neutral-950 py-14 px-6 md:px-14">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-4xl md:text-5xl font-light text-amber-400">500+</p>
            <p className="text-xs uppercase tracking-[0.25em] text-neutral-400 mt-2">Projects Delivered</p>
          </div>
          <div>
            <p className="text-4xl md:text-5xl font-light text-amber-400">10+ Years</p>
            <p className="text-xs uppercase tracking-[0.25em] text-neutral-400 mt-2">Studio Heritage</p>
          </div>
          <div>
            <p className="text-4xl md:text-5xl font-light text-amber-400">45 Days</p>
            <p className="text-xs uppercase tracking-[0.25em] text-neutral-400 mt-2">Move-In Guarantee</p>
          </div>
          <div>
            <p className="text-4xl md:text-5xl font-light text-amber-400">10 Years</p>
            <p className="text-xs uppercase tracking-[0.25em] text-neutral-400 mt-2">Material Warranty</p>
          </div>
        </div>
      </section>

      {/* --- SERVICES / EXPERTISE --- */}
      <section id="services" className="py-28 px-6 md:px-14 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-amber-500 font-semibold">Specialized Disciplines</span>
            <h2 className="text-3xl md:text-5xl font-light mt-2 tracking-tight">Craftsmanship Without Compromise</h2>
          </div>
          <p className="text-neutral-400 text-sm max-w-md font-light leading-relaxed">
            Every millimeter is cut with German precision hardware, calibrated using marine-grade plywood, and finished with Italian acrylics.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Modular Kitchen Studios",
              desc: "Island counters, servo-drive push systems, Blum/Hafele hardware, and anti-scratch quartz countertops.",
              tag: "German Hardware",
              img: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80"
            },
            {
              title: "Bespoke Wardrobe Systems",
              desc: "Floor-to-ceiling sliding profiles, tinted fluted glass, leather-wrapped vanity drawers, and integrated warm sensor LEDs.",
              tag: "Italian Profiling",
              img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFm2q7dkqp0TDTxk6jq-iEcONcyb3Ex4X562-3xOc2MQ&s=10"
            },
            {
              title: "Full Turnkey Residences",
              desc: "Complete architectural handover: false ceilings, electrical rewiring, acoustics, designer flooring, and custom furniture.",
              tag: "End-to-End",
              img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80"
            }
          ].map((service, idx) => (
            <div 
              key={idx}
              className="group bg-neutral-900/60 border border-white/[0.08] hover:border-amber-500/40 rounded-3xl overflow-hidden transition-all duration-500 flex flex-col justify-between"
            >
              <div className="h-72 overflow-hidden relative">
                <img 
                  src={service.img} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-4 left-4 bg-black/75 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-[10px] uppercase tracking-widest text-amber-400">
                  {service.tag}
                </span>
              </div>
              <div className="p-8">
                <h3 className="text-xl font-medium mb-3 group-hover:text-amber-400 transition-colors">{service.title}</h3>
                <p className="text-sm text-neutral-400 leading-relaxed font-light mb-6">{service.desc}</p>
                <button 
                  onClick={() => setIsConsultationOpen(true)}
                  className="text-xs uppercase tracking-widest text-amber-500 font-semibold flex items-center gap-2 group-hover:gap-3 transition-all"
                >
                  Book Site Visit <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- PORTFOLIO GALLERY (Filterable) --- */}
      <section id="portfolio" className="py-24 bg-neutral-950 px-6 md:px-14 border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-amber-500 font-semibold">Selected Works</span>
              <h2 className="text-3xl md:text-5xl font-light mt-2 tracking-tight">Our Curated Project Archive</h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {[
                { label: 'All Projects', value: 'all' },
                { label: 'Living Spaces', value: 'living' },
                { label: 'Kitchens', value: 'kitchen' },
                { label: 'Bedrooms', value: 'bedroom' },
                { label: 'Turnkey Villas', value: 'turnkey' }
              ].map(tab => (
                <button
                  key={tab.value}
                  onClick={() => setSelectedFilter(tab.value as any)}
                  className={`px-4 py-2 rounded-full text-xs uppercase tracking-widest transition-all ${
                    selectedFilter === tab.value
                      ? 'bg-amber-500 text-black font-bold'
                      : 'bg-white/5 border border-white/10 text-neutral-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {filteredProjects.map(project => (
              <div 
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group relative rounded-3xl overflow-hidden cursor-pointer border border-white/[0.08] bg-neutral-900"
              >
                <div className="h-[460px] overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                </div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8">
                  <div className="flex items-center justify-between text-xs text-amber-400 tracking-widest uppercase mb-1">
                    <span>{project.location}</span>
                    <span>{project.sqft}</span>
                  </div>
                  <h4 className="text-2xl font-light text-white group-hover:text-amber-200 transition-colors">{project.title}</h4>
                  <p className="text-xs text-neutral-300 font-light mt-2 line-clamp-1">{project.description}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* --- THE 4-STEP PROCESS --- */}
      <section id="process" className="py-28 px-6 md:px-14 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-[0.3em] text-amber-500 font-semibold">The Standard of Delivery</span>
          <h2 className="text-3xl md:text-5xl font-light mt-2 tracking-tight">From Blueprints to Handover</h2>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {[
            {
              step: "01",
              title: "Free Consultation",
              desc: "Our senior design lead visits your site, analyzes light paths, and drafts preliminary spacial plans."
            },
            {
              step: "02",
              title: "3D VR Visualization",
              desc: "Experience photorealistic 3D renders with exact material swatches, laminates, and lighting before cutting a single board."
            },
            {
              step: "03",
              title: "Factory Modular Build",
              desc: "Precision CNC cutting and edge-banding in our automated facility to eliminate on-site dust and delays."
            },
            {
              step: "04",
              title: "45-Day Handover",
              desc: "Deep cleaning, final inspection against 140+ quality checkpoints, and key handover with full warranty certificates."
            }
          ].map((item, i) => (
            <div key={i} className="p-8 rounded-3xl bg-neutral-900/40 border border-white/[0.06] relative">
              <span className="text-4xl font-light text-amber-500/40 font-mono">{item.step}</span>
              <h3 className="text-lg font-medium text-white mt-4 mb-2">{item.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- ABOUT HOMEMANTRA PHILOSOPHY --- */}
      <section id="about" className="py-20 bg-neutral-950 px-6 md:px-14 border-t border-white/[0.08]">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="w-12 h-12 border border-amber-500/80 rounded-2xl flex items-center justify-center p-2.5 mx-auto bg-amber-500/10">
            <svg viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
              <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>
            </svg>
          </div>
          <h2 className="text-3xl md:text-4xl font-light text-white tracking-tight">
            Over a Decade of Trust in Every Square Foot
          </h2>
          <p className="text-sm md:text-base text-neutral-400 font-light leading-relaxed">
            Home Mantra, a trusted name in the industry for over a decade, specializes in offering custom architectural interior solutions designed for households, boutique commercial spaces, and luxury residences. Based out of Rohini, New Delhi, our team merges European minimalism with the functionality needed for modern Indian living.
          </p>
        </div>
      </section>

{/* --- LATEST NEWS SECTION --- */}
      <section id="news" className="py-24 bg-neutral-950 px-6 md:px-14 border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-[#f97316] font-semibold">Our News</span>
            <h2 className="text-4xl md:text-5xl font-serif text-white mt-2 tracking-tight">Latest News</h2>
          </div>

          {/* 3-Card Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                id: 1,
                title: "10 Trends Shaping Pune’s Real Estate Market in 2026",
                desc: "Pune continues to be one of India's fastest-growing real estate markets in 2026. With expanding IT parks, better infrastructure, and metro connectivity...",
                img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80",
                date: "March 2026",
                // 🔗 UNIQUE LINK FOR ARTICLE 1
                link: "https://homemantra.in/10-trends-shaping-punes-real-estate-market-in-2026/"
              },
              {
                id: 2,
                title: "Why HomeMantra is Pune’s Go-To Real Estate Consultancy for Homebuyers and Investors",
                desc: "For first-time homebuyers, stepping into the real estate market can be both exciting and intimidating. Pune's thriving economy, smart homes, and gated communities...",
                img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80",
                date: "February 2026",
                // 🔗 UNIQUE LINK FOR ARTICLE 2
                link: "https://homemantra.in/how-property-prospect-for-10-years-later/"
              },
              {
                id: 3,
                title: "7 Smart Tips for Buying Property in Pune with HomeMantra’s Guidance",
                desc: "Buying real estate in Pune — whether for personal residence or investment — can be a thrilling yet complex decision. Here is our expert guide on locations and ROI...",
                img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80",
                date: "January 2026",
                // 🔗 UNIQUE LINK FOR ARTICLE 3
                link: "https://homemantra.in/how-to-find-the-best-property-for-your-family/"
              }
            ].map((article) => (
              <article 
                key={article.id} 
                className="group bg-neutral-900/40 border border-white/[0.08] rounded-2xl overflow-hidden hover:border-[#f97316]/40 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Image */}
                <div className="h-60 overflow-hidden relative bg-neutral-950">
                  <img 
                    src={article.img} 
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                  <span className="absolute top-4 right-4 bg-black/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] tracking-widest uppercase text-neutral-300 border border-white/10">
                    {article.date}
                  </span>
                </div>

                {/* Content */}
                <div className="p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-serif font-semibold text-white leading-snug group-hover:text-[#f97316] transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-xs text-neutral-400 mt-3 leading-relaxed font-light line-clamp-3">
                      {article.desc}
                    </p>
                  </div>

                  {/* Individual Read More Link */}
                  <div className="pt-6 mt-6 border-t border-white/[0.06]">
                    <a 
                      href={article.link}
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#f97316] hover:text-[#ea580c] transition-colors"
                    >
                      <span>READ MORE</span>
                      <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>
{/* --- FOOTER (Exact Pune Home Mantra Details) --- */}
      <footer id="contact" className="bg-black text-neutral-300 pt-20 pb-16 px-6 md:px-14 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
            
            {/* Column 1: Brand Logo & Bio (4 Cols) */}
            <div className="lg:col-span-4 space-y-5">
              {/* Gold Emblem Logo */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 border border-amber-500/80 rounded-xl flex items-center justify-center p-2.5 bg-amber-500/10">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                    <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>
                    <circle cx="12" cy="12" r="1.5" />
                    <line x1="12" y1="13.5" x2="12" y2="17" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xl font-bold tracking-[0.2em] uppercase text-white leading-tight">
                    HOME <span className="text-amber-500">MANTRA</span>
                  </h4>
                  <p className="text-[9px] tracking-[0.3em] text-neutral-400 uppercase -mt-0.5">Your Vision Our Priority</p>
                </div>
              </div>

              <p className="text-sm font-medium text-neutral-200">
                Find Your Luxury. Live Your Mantra.
              </p>

              <p className="text-xs text-neutral-400 font-light leading-relaxed max-w-sm">
                Discover curated premium homes across Pune’s finest neighborhoods—guided by experts with 15+ years of sales mastery.
              </p>

              {/* Circular White Social Buttons */}
              <div className="flex items-center gap-3 pt-2">
                {/* LinkedIn */}
                <a href="#" className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center hover:bg-amber-500 transition-colors">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0-.02-3.28 1.64 1.64 0 0 0 .02 3.28M5.07 18.5h2.78v-8.37H5.07v8.37z"/></svg>
                </a>
                {/* Instagram */}
                <a href="#" className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center hover:bg-amber-500 transition-colors">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
                {/* Facebook */}
                <a href="#" className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center hover:bg-amber-500 transition-colors">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.592 0 9 1.583 9 4.615V8z"/></svg>
                </a>
                {/* YouTube */}
                <a href="#" className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center hover:bg-amber-500 transition-colors">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links (2 Cols) */}
            <div className="lg:col-span-2">
              <h5 className="text-base font-serif font-semibold text-white mb-5">Quick Links</h5>
              <ul className="space-y-3 text-xs text-neutral-400">
                <li><a href="#about" className="hover:text-amber-400 transition-colors">About Us</a></li>
                <li><a href="#services" className="hover:text-amber-400 transition-colors">Services</a></li>
                <li><a href="#portfolio" className="hover:text-amber-400 transition-colors">Property</a></li>
                <li><a href="#about" className="hover:text-amber-400 transition-colors">Agent</a></li>
                <li><a href="#contact" className="hover:text-amber-400 transition-colors">Contact</a></li>
              </ul>
            </div>

            {/* Column 3: Contact Info (3 Cols) */}
            <div className="lg:col-span-3 space-y-4">
              <h5 className="text-base font-serif font-semibold text-white mb-5">Contact Info</h5>
              
              {/* Address */}
              <div className="flex items-start gap-3 text-xs text-neutral-400">
                <MapPin size={16} className="text-[#f97316] shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  Office 412 Mihir Wakad buisness bay, wbb |, behind tip top hotel, Wakad, Pune, Maharashtra 411047
                </p>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3 text-xs text-neutral-400 pt-1">
                <Phone size={15} className="text-[#f97316] shrink-0" />
                <a href="tel:08083505050" className="hover:text-white transition-colors font-medium">
                  080835 05050
                </a>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3 text-xs text-neutral-400 pt-1">
                <Mail size={15} className="text-[#f97316] shrink-0" />
                <a href="mailto:info@homemantra.in" className="hover:text-white transition-colors">
                  info@homemantra.in
                </a>
              </div>
            </div>

            {/* Column 4: Newsletter (3 Cols) */}
            <div className="lg:col-span-3">
              <h5 className="text-base font-serif font-semibold text-white mb-4">Newsletter</h5>
              <p className="text-xs text-neutral-400 leading-relaxed font-light mb-5">
                Experience a new standard of real estate buying—built on trust, transparency & expertise.
              </p>

              {/* Newsletter Subscription Box */}
              <form onSubmit={(e) => { e.preventDefault(); alert("Subscribed successfully!"); }} className="flex">
                <input 
                  type="email" 
                  placeholder="Your Email Address" 
                  required
                  className="bg-white text-black placeholder-neutral-500 text-xs px-4 py-3 w-full rounded-l-md outline-none"
                />
                <button 
                  type="submit" 
                  className="bg-[#f97316] hover:bg-[#ea580c] px-4 rounded-r-md flex items-center justify-center transition-colors"
                >
                  <Mail size={16} className="text-white" />
                </button>
              </form>
            </div>

          </div>

          {/* Bottom Copyright */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 gap-4">
            <p>© Home Mantra. All Rights Reserved.</p>
          </div>

        </div>
      </footer>
      {/* --- FLOATING WHATSAPP BUTTON --- */}
      <a 
        href="https://wa.me/918083505050?text=Hello%20Home%20Mantra!%20I%20would%20like%20to%20inquire%20about%20properties%20and%20interiors." 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-[#25D366] hover:bg-[#20ba59] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform z-40 flex items-center justify-center"
        title="Direct WhatsApp Support"
      >
        <MessageCircle size={26} />
      </a>

      {/* --- CONSULTATION BOOKING MODAL --- */}
      <AnimatePresence>
        {isConsultationOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-neutral-900 border border-white/10 rounded-3xl p-8 max-w-lg w-full relative shadow-2xl"
            >
              <button 
                onClick={() => setIsConsultationOpen(false)}
                className="absolute top-5 right-5 text-neutral-400 hover:text-white p-2"
              >
                <X size={20} />
              </button>

              <span className="text-[10px] uppercase tracking-[0.25em] text-amber-400 font-semibold">Priority Booking</span>
              <h3 className="text-2xl font-light text-white mt-1 mb-2">Book Your Studio Design Session</h3>
              <p className="text-xs text-neutral-400 mb-6 font-light">
                Meet our senior architects at our Rohini Studio or schedule an on-site evaluation across Delhi NCR.
              </p>

              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Thank you! A Home Mantra design consultant will reach out via call/WhatsApp within 24 hours.");
                  setIsConsultationOpen(false);
                }} 
                className="space-y-4 text-sm"
              >
                <input 
                  type="text" 
                  placeholder="Full Name" 
                  required
                  className="w-full bg-neutral-800/80 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500"
                />
                
                <input 
                  type="tel" 
                  placeholder="Phone Number (+91 93115...)" 
                  required
                  className="w-full bg-neutral-800/80 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500"
                />

                <select className="w-full bg-neutral-800/80 border border-white/10 rounded-xl px-4 py-3 text-neutral-300 focus:outline-none focus:border-amber-500">
                  <option>Full Home Turnkey Interior</option>
                  <option>Modular Kitchen & Dining</option>
                  <option>Luxury Wardrobes & Storage</option>
                  <option>Commercial / Retail Studio</option>
                </select>

                <textarea 
                  rows={3} 
                  placeholder="Project Location / Flat Type (e.g., 3 BHK in Rohini / Gurgaon)" 
                  className="w-full bg-neutral-800/80 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 text-sm"
                />

                <button 
                  type="submit" 
                  className="w-full py-4 bg-amber-500 hover:bg-amber-400 text-black text-xs uppercase tracking-widest font-bold rounded-xl transition-all shadow-lg"
                >
                  Confirm Free Consultation
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- FLOATING WHATSAPP BUTTON --- */}
      <a 
        href="https://wa.me/919311594528?text=Hello%20Home%20Mantra!%20I%20would%20like%20to%20consult%20regarding%20interiors." 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-[#25D366] hover:bg-[#20ba59] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform z-40 flex items-center justify-center"
        title="Direct WhatsApp Support"
      >
        <MessageCircle size={26} />
      </a>

    </main>
  );
}