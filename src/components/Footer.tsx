import React from 'react';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div>
            <span className="text-lg font-display font-bold tracking-tighter uppercase">
              Kimmo Näveri<span className="text-accent">.</span>
            </span>
            <p className="text-sm text-gray-500 mt-2">
              © {new Date().getFullYear()} Kaikki oikeudet pidätetään.
            </p>
          </div>
          
          <div className="flex space-x-6">
            <a href="https://www.linkedin.com/in/kimmonaveri" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="mailto:kimmo.naveri@gmail.com" className="text-gray-400 hover:text-accent transition-colors">
              <Mail size={20} />
            </a>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-200 flex justify-center items-center text-xs text-gray-400">
          <span>Tehty</span>
          <Heart size={12} className="mx-1 text-red-400 fill-current" />
          <span>käyttäen Reactia & Tailwindia</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
