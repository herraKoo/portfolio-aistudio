import React from 'react';
import { Linkedin, Mail, Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-50 dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800/80 py-12 transition-colors duration-200 print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div>
            <span className="text-lg font-display font-bold tracking-tighter uppercase text-gray-900 dark:text-white">
              Kimmo Näveri<span className="text-accent">.</span>
            </span>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              © {new Date().getFullYear()} {t.footer.rights}
            </p>
          </div>
          
          <div className="flex space-x-6">
            <a href="https://www.linkedin.com/in/kimmonaveri" target="_blank" rel="noopener noreferrer" className="text-gray-400 dark:text-gray-500 hover:text-accent dark:hover:text-accent transition-colors" aria-label="LinkedIn">
              <Linkedin size={20} />
            </a>
            <a href="mailto:kimmo.naveri@gmail.com" className="text-gray-400 dark:text-gray-500 hover:text-accent dark:hover:text-accent transition-colors" aria-label="Email">
              <Mail size={20} />
            </a>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800 flex justify-center items-center text-xs text-gray-400 dark:text-gray-500">
          <span>{t.footer.madeWith}</span>
          <Heart size={12} className="mx-1 text-red-400 fill-current" />
          <span>{t.footer.using}</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
