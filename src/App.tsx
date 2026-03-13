/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mic2, 
  ChevronRight, 
  Play, 
  Layers, 
  Zap, 
  Globe,
  ArrowRight,
  CheckCircle2,
  X,
  Calendar,
  Mail,
  MessageSquare,
  ExternalLink
} from 'lucide-react';

// --- Components ---

const Modal = ({ isOpen, onClose, title, children }: { isOpen: boolean; onClose: () => void; title: string; children: React.ReactNode }) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative glass-card w-full max-w-2xl overflow-hidden shadow-2xl border-white/20"
        >
          <div className="p-6 border-b border-white/10 flex items-center justify-between bg-white/5">
            <h3 className="text-2xl font-bold gradient-text">{title}</h3>
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="p-8 max-h-[70vh] overflow-y-auto">
            {children}
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

const Lightbox = ({ isOpen, onClose, image }: { isOpen: boolean; onClose: () => void; image: string | null }) => (
  <AnimatePresence>
    {isOpen && image && (
      <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/95 backdrop-blur-md"
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="relative max-w-5xl w-full aspect-video rounded-3xl overflow-hidden shadow-2xl"
        >
          <img src={image} alt="Lightbox" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          <button 
            onClick={onClose} 
            className="absolute top-6 right-6 p-3 bg-black/50 hover:bg-black/70 backdrop-blur-md rounded-full text-white transition-all"
          >
            <X className="w-8 h-8" />
          </button>
          <div className="absolute bottom-10 left-10">
            <h4 className="text-3xl font-bold mb-2">Project Showcase</h4>
            <p className="text-white/60">Immersive visual experience by Studio Pley</p>
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

const Navbar = ({ onNavClick, onGetStarted }: { onNavClick: (id: string) => void; onGetStarted: () => void }) => (
  <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex items-center justify-between backdrop-blur-md bg-black/10">
    <div className="flex items-center gap-2">
      <div className="w-10 h-10 bg-linear-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
        <Zap className="text-white w-6 h-6" />
      </div>
      <span className="text-xl font-bold tracking-tighter">STUDIO PLEY</span>
    </div>
    
    <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
      {['Home', 'Services', 'Portfolio', 'About'].map((item) => (
        <button 
          key={item} 
          onClick={() => onNavClick(item.toLowerCase())}
          className="hover:text-white transition-colors cursor-pointer"
        >
          {item}
        </button>
      ))}
    </div>

    <button 
      onClick={onGetStarted}
      className="gradient-button px-6 py-2 rounded-full text-sm font-semibold cursor-pointer"
    >
      GET STARTED
    </button>
  </nav>
);

const Hero = ({ onExplore }: { onExplore: () => void }) => (
  <section id="home" className="relative pt-32 pb-20 px-6 max-w-7xl mx-auto overflow-hidden">
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-6xl md:text-8xl font-bold leading-tight mb-6">
          Studio Pley <br />
          <span className="gradient-text">Stuodic</span>
        </h1>
        <p className="text-lg text-white/60 max-w-md mb-8 leading-relaxed">
          Elevate your creative vision with our atmospheric studio environments. 
          Designed for the next generation of digital creators and storytellers.
        </p>
        <div className="flex flex-wrap gap-4">
          <button 
            onClick={onExplore}
            className="bg-pink-600 hover:bg-pink-500 px-8 py-3 rounded-full font-bold transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-pink-500/20"
          >
            EXPLORE NOW <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative"
      >
        <div className="relative z-10 glass-card p-4 aspect-square flex items-center justify-center overflow-hidden">
          <img 
            src="https://picsum.photos/seed/studio/800/800" 
            alt="Studio Interior" 
            className="rounded-xl object-cover w-full h-full opacity-80"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-linear-to-t from-brand-dark/80 to-transparent" />
          
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-10 right-10 p-4 glass-card"
          >
            <Mic2 className="text-pink-400 w-8 h-8" />
          </motion.div>
        </div>
        
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-purple-600/30 blur-[100px] rounded-full" />
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-pink-600/30 blur-[100px] rounded-full" />
      </motion.div>
    </div>
  </section>
);

const Features = ({ onLearnMore }: { onLearnMore: (title: string) => void }) => (
  <section id="services" className="py-20 px-6 max-w-7xl mx-auto">
    <div className="grid md:grid-cols-3 gap-8">
      {[
        { title: "Horere Cronus", desc: "Advanced temporal management for your creative workflows.", icon: <Layers className="w-6 h-6" />, color: "from-purple-500 to-indigo-500" },
        { title: "Nobe Fis", desc: "Neural-optimized feedback systems for precise audio control.", icon: <Zap className="w-6 h-6" />, color: "from-pink-500 to-rose-500" },
        { title: "Umramed Piliiee", desc: "Universal media rendering and atmospheric processing.", icon: <Globe className="w-6 h-6" />, color: "from-blue-500 to-cyan-500" },
      ].map((feature, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.2 }}
          className="glass-card p-8 group hover:bg-white/10 transition-all duration-500"
        >
          <div className={`w-12 h-12 rounded-xl bg-linear-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg`}>
            {feature.icon}
          </div>
          <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
          <p className="text-white/50 mb-6 leading-relaxed">
            {feature.desc}
          </p>
          <button 
            onClick={() => onLearnMore(feature.title)}
            className="text-sm font-bold flex items-center gap-2 text-pink-400 group-hover:text-pink-300 transition-colors cursor-pointer"
          >
            LEARN MORE <ChevronRight className="w-4 h-4" />
          </button>
        </motion.div>
      ))}
    </div>
  </section>
);

const Gallery = ({ onImageClick }: { onImageClick: (img: string) => void }) => (
  <section id="portfolio" className="py-20 px-6 max-w-7xl mx-auto">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[1, 2, 3].map((item) => (
        <motion.div 
          key={item}
          whileHover={{ y: -10 }}
          className="relative aspect-video rounded-2xl overflow-hidden glass-card group cursor-pointer"
          onClick={() => onImageClick(`https://picsum.photos/seed/gallery-${item}/1200/800`)}
        >
          <img 
            src={`https://picsum.photos/seed/gallery-${item}/600/400`} 
            alt={`Gallery ${item}`}
            className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4">
            <p className="text-xs font-bold tracking-widest text-pink-400 uppercase mb-1">Project 0{item}</p>
            <h4 className="text-lg font-bold">Atmospheric Space</h4>
          </div>
          <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
              <Play className="w-4 h-4 fill-white" />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

const StatsSection = () => (
  <section id="about" className="py-20 px-6 max-w-7xl mx-auto">
    <div className="grid lg:grid-cols-3 gap-8">
      <div className="glass-card p-8 flex flex-col items-center justify-center text-center">
        <h3 className="text-xl font-bold mb-8 uppercase tracking-widest text-white/50">Buns Conmeap</h3>
        <div className="relative w-48 h-48">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
            <circle cx="50" cy="50" r="45" fill="none" stroke="url(#gradient)" strokeWidth="8" strokeDasharray="210" strokeDashoffset="50" strokeLinecap="round" />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold">75%</span>
            <span className="text-xs text-white/40 uppercase">Efficiency</span>
          </div>
        </div>
      </div>

      <div className="glass-card p-8">
        <h3 className="text-xl font-bold mb-8 uppercase tracking-widest text-white/50">Saips tn Sore</h3>
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: "Neural", val: "98.2" },
            { label: "Sync", val: "12ms" },
            { label: "Flow", val: "High" },
            { label: "Core", val: "Active" },
          ].map((stat, i) => (
            <div key={i} className="p-4 bg-white/5 rounded-xl border border-white/5">
              <p className="text-xs text-white/40 uppercase mb-1">{stat.label}</p>
              <p className="text-xl font-bold">{stat.val}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card overflow-hidden relative">
        <img 
          src="https://picsum.photos/seed/interior/600/800" 
          alt="Modern Interior" 
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 p-8 flex flex-col justify-end bg-linear-to-t from-brand-dark to-transparent">
          <h3 className="text-2xl font-bold mb-2">Moabinioes</h3>
          <p className="text-sm text-white/60">Premium studio spaces designed for comfort and productivity.</p>
        </div>
      </div>
    </div>
  </section>
);

const Footer = ({ onBookTour }: { onBookTour: () => void }) => (
  <footer className="pt-20 pb-10 px-6 max-w-7xl mx-auto">
    <div className="grid md:grid-cols-3 gap-8 mb-20">
      <div className="glass-card p-8 bg-linear-to-br from-purple-900/40 to-transparent">
        <h4 className="text-3xl font-serif italic mb-4">Colmees</h4>
        <p className="text-white/50 text-sm mb-6">Join our community of digital pioneers.</p>
        <div className="w-16 h-16 rounded-full border-2 border-pink-500/30 flex items-center justify-center">
          <div className="w-10 h-10 rounded-full bg-pink-500/20" />
        </div>
      </div>

      <div className="glass-card p-8 bg-linear-to-br from-pink-900/40 to-transparent">
        <h4 className="text-xl font-bold mb-4">Studio Day</h4>
        <p className="text-white/50 text-sm mb-6">Experience the future of creation today.</p>
        <button 
          onClick={onBookTour}
          className="text-pink-400 font-bold flex items-center gap-2 cursor-pointer hover:text-pink-300 transition-colors"
        >
          BOOK A TOUR <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="glass-card p-8 flex items-center gap-6">
        <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white/10">
          <img 
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
            alt="User Avatar" 
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h4 className="font-bold">Felix Anderson</h4>
          <p className="text-xs text-white/40 uppercase tracking-widest">Creative Director</p>
        </div>
      </div>
    </div>

    <div className="flex flex-col md:flex-row items-center justify-between pt-10 border-t border-white/10 text-xs text-white/30 uppercase tracking-widest">
      <p>&copy; 2026 STUDIO PLEY. ALL RIGHTS RESERVED.</p>
      <div className="flex gap-8 mt-4 md:mt-0">
        <button className="hover:text-white transition-colors cursor-pointer">Privacy Policy</button>
        <button className="hover:text-white transition-colors cursor-pointer">Terms of Service</button>
      </div>
    </div>
  </footer>
);

// --- Main App ---

export default function App() {
  const [activeModal, setActiveModal] = useState<{ id: string; title: string } | null>(null);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderModalContent = () => {
    switch (activeModal?.id) {
      case 'get-started':
        return (
          <div className="space-y-6">
            <p className="text-white/70">Ready to transform your creative workflow? Choose a path to begin:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button className="p-6 glass-card hover:bg-white/10 text-left transition-all border-purple-500/30">
                <Layers className="text-purple-400 mb-4" />
                <h4 className="font-bold mb-2">Creator Suite</h4>
                <p className="text-xs text-white/50">Full access to all studio tools and rendering engines.</p>
              </button>
              <button className="p-6 glass-card hover:bg-white/10 text-left transition-all border-pink-500/30">
                <Zap className="text-pink-400 mb-4" />
                <h4 className="font-bold mb-2">Pro Studio</h4>
                <p className="text-xs text-white/50">Advanced neural feedback and real-time collaboration.</p>
              </button>
            </div>
            <div className="pt-6 border-t border-white/10">
              <button className="w-full gradient-button py-4 rounded-xl font-bold">CONTINUE TO SETUP</button>
            </div>
          </div>
        );
      case 'book-tour':
        return (
          <div className="space-y-6">
            <p className="text-white/70">Schedule a visit to our physical studio locations in the Metaverse or Reality.</p>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 glass-card">
                <Calendar className="text-pink-400" />
                <input type="date" className="bg-transparent border-none outline-none text-white w-full" />
              </div>
              <div className="flex items-center gap-4 p-4 glass-card">
                <Mail className="text-purple-400" />
                <input type="email" placeholder="Your Email" className="bg-transparent border-none outline-none text-white w-full" />
              </div>
              <div className="flex items-center gap-4 p-4 glass-card">
                <MessageSquare className="text-blue-400" />
                <textarea placeholder="Special Requests" className="bg-transparent border-none outline-none text-white w-full h-24 resize-none" />
              </div>
            </div>
            <button className="w-full gradient-button py-4 rounded-xl font-bold">CONFIRM BOOKING</button>
          </div>
        );
      case 'learn-more':
        return (
          <div className="space-y-6">
            <div className="aspect-video rounded-2xl overflow-hidden glass-card">
              <img src="https://picsum.photos/seed/tech/800/450" alt="Tech" className="w-full h-full object-cover opacity-80" referrerPolicy="no-referrer" />
            </div>
            <div className="space-y-4">
              <p className="text-white/70 leading-relaxed">
                Our proprietary technology stack allows for unprecedented control over digital environments. 
                By leveraging neural feedback loops and real-time atmospheric rendering, we bridge the gap 
                between imagination and digital reality.
              </p>
              <ul className="space-y-2">
                {['Real-time 8K Rendering', 'Neural Audio Processing', 'Global Collaboration Sync', 'Atmospheric Lighting Engine'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-white/80">
                    <CheckCircle2 className="text-green-400 w-4 h-4" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <button className="w-full py-4 glass-card hover:bg-white/10 font-bold flex items-center justify-center gap-2">
              VIEW TECHNICAL DOCS <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen relative">
      <Modal 
        isOpen={!!activeModal} 
        onClose={() => setActiveModal(null)} 
        title={activeModal?.title || ''}
      >
        {renderModalContent()}
      </Modal>

      <Lightbox 
        isOpen={!!lightboxImage} 
        onClose={() => setLightboxImage(null)} 
        image={lightboxImage} 
      />

      {/* Atmosphere blobs */}
      <div className="atmosphere-bg">
        <div className="atmosphere-blob w-[600px] h-[600px] bg-purple-600/20 -top-48 -left-48" />
        <div className="atmosphere-blob w-[500px] h-[500px] bg-pink-600/10 top-1/2 -right-24" />
        <div className="atmosphere-blob w-[400px] h-[400px] bg-blue-600/10 bottom-0 left-1/4" />
      </div>

      <Navbar 
        onNavClick={scrollToSection} 
        onGetStarted={() => setActiveModal({ id: 'get-started', title: 'Get Started' })} 
      />
      
      <main>
        <Hero onExplore={() => scrollToSection('services')} />
        <Features onLearnMore={(title) => setActiveModal({ id: 'learn-more', title: `About ${title}` })} />
        <Gallery onImageClick={(img) => setLightboxImage(img)} />
        <StatsSection />
      </main>

      <Footer onBookTour={() => setActiveModal({ id: 'book-tour', title: 'Book a Studio Tour' })} />
    </div>
  );
}
