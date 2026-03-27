import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Mail, ExternalLink } from 'lucide-react';

const Hero: React.FC<{ onExplore: () => void }> = ({ onExplore }) => {
  return (
    <section className="min-h-[80vh] flex items-center pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold tracking-wider uppercase mb-6">
              IT-asiantuntija & Integraatio-osaaja
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6">
              Kimmo Näveri<span className="text-accent">.</span>
            </h1>
            <p className="text-lg text-gray-600 mb-10 max-w-xl leading-relaxed">
              Erikoistunut pilvi-integraatioihin, tietohallintoon ja kyberturvallisuuteen. 
              Rakennan vakaita ja turvallisia IT-ympäristöjä intohimolla tekniikkaan.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={onExplore}
                className="px-8 py-4 bg-primary text-white rounded-full font-medium hover:bg-primary/90 transition-all flex items-center gap-2 group"
              >
                Katso projektit
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <a 
                href="mailto:kimmo.naveri@gmail.com"
                className="px-8 py-4 border border-gray-200 rounded-full font-medium hover:bg-gray-50 transition-all flex items-center gap-2"
              >
                Ota yhteyttä
                <Mail size={18} />
              </a>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="aspect-square rounded-3xl bg-gray-100 overflow-hidden relative">
              <img 
                src="https://picsum.photos/seed/dev/800/800" 
                alt="Developer Profile" 
                className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 border-[20px] border-white/20 pointer-events-none"></div>
            </div>
            {/* Floating elements */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                  <ExternalLink size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold">5+ Vuotta</p>
                  <p className="text-xs text-gray-500">Kokemusta</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
