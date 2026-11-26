import React from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { FinlandFlag, UKFlag } from './Flags';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const { isDark, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'cv', label: t.nav.cv },
    { id: 'education', label: t.nav.education },
    { id: 'portfolio', label: t.nav.portfolio },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 transition-colors duration-200 print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div 
            className="flex-shrink-0 cursor-pointer group"
            onClick={() => setActiveTab('home')}
          >
            <span className="text-xl font-display font-bold tracking-tighter text-gray-900 dark:text-white group-hover:text-accent dark:group-hover:text-accent transition-colors uppercase">
              Kimmo Näveri<span className="text-accent">.</span>
            </span>
          </div>

          {/* Desktop Navigation & Actions */}
          <div className="hidden md:flex items-center space-x-6">
            <nav className="flex space-x-7">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-accent dark:hover:text-accent",
                    activeTab === item.id 
                      ? "text-accent font-semibold" 
                      : "text-gray-500 dark:text-gray-400"
                  )}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="h-5 w-[1px] bg-gray-200 dark:bg-gray-800" />

            {/* Language Selector: Finland and UK flags with text for accessibility and clarity */}
            <div 
              role="group" 
              aria-label={t.lang.selectLanguage}
              className="flex items-center p-1 rounded-xl bg-gray-100 dark:bg-gray-800/90 border border-gray-200/60 dark:border-gray-700/60"
            >
              <button
                type="button"
                onClick={() => setLanguage('fi')}
                aria-pressed={language === 'fi'}
                aria-label="Suomi (Finnish)"
                title="Suomi (FI)"
                className={cn(
                  "flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all",
                  language === 'fi'
                    ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-xs"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                )}
              >
                <FinlandFlag className="w-4 h-2.5 rounded-[1.5px]" />
                <span>FI</span>
              </button>

              <button
                type="button"
                onClick={() => setLanguage('en')}
                aria-pressed={language === 'en'}
                aria-label="English"
                title="English (EN)"
                className={cn(
                  "flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all",
                  language === 'en'
                    ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-xs"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                )}
              >
                <UKFlag className="w-4 h-2.5 rounded-[1.5px]" />
                <span>EN</span>
              </button>
            </div>

            {/* Dark mode toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl text-gray-600 dark:text-gray-300 hover:text-accent dark:hover:text-accent hover:bg-gray-100 dark:hover:bg-gray-800 transition-all focus:outline-none focus:ring-2 focus:ring-accent/50"
              title={isDark ? t.theme.switchToLight : t.theme.switchToDark}
              aria-label={isDark ? t.theme.switchToLight : t.theme.switchToDark}
            >
              {isDark ? (
                <Sun size={20} className="transition-transform duration-300 rotate-0 hover:rotate-45 text-amber-400" />
              ) : (
                <Moon size={20} className="transition-transform duration-300 rotate-0 hover:-rotate-12 text-slate-700" />
              )}
            </button>
          </div>

          {/* Mobile Actions: Language + Dark Mode + Menu */}
          <div className="md:hidden flex items-center space-x-2">
            {/* Mobile Language Switcher */}
            <div 
              role="group" 
              aria-label={t.lang.selectLanguage}
              className="flex items-center p-0.5 rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-200/60 dark:border-gray-700/60"
            >
              <button
                type="button"
                onClick={() => setLanguage('fi')}
                aria-pressed={language === 'fi'}
                aria-label="Suomi"
                className={cn(
                  "flex items-center gap-1 px-1.5 py-1 rounded-md text-[11px] font-bold transition-all",
                  language === 'fi'
                    ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-xs"
                    : "text-gray-500 dark:text-gray-400"
                )}
              >
                <FinlandFlag className="w-3.5 h-2.5 rounded-[1px]" />
                <span>FI</span>
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                aria-pressed={language === 'en'}
                aria-label="English"
                className={cn(
                  "flex items-center gap-1 px-1.5 py-1 rounded-md text-[11px] font-bold transition-all",
                  language === 'en'
                    ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-xs"
                    : "text-gray-500 dark:text-gray-400"
                )}
              >
                <UKFlag className="w-3.5 h-2.5 rounded-[1px]" />
                <span>EN</span>
              </button>
            </div>

            {/* Dark mode button */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              title={isDark ? t.theme.switchToLight : t.theme.switchToDark}
              aria-label={isDark ? t.theme.switchToLight : t.theme.switchToDark}
            >
              {isDark ? (
                <Sun size={20} className="text-amber-400" />
              ) : (
                <Moon size={20} className="text-slate-700" />
              )}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 dark:text-gray-300 hover:text-accent p-2 rounded-lg"
              aria-label={t.nav.menuLabel}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 overflow-hidden shadow-lg"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsOpen(false);
                  }}
                  className={cn(
                    "block w-full text-left px-3 py-3 text-base font-medium rounded-xl transition-colors",
                    activeTab === item.id 
                      ? "bg-accent/10 text-accent font-semibold" 
                      : "text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-accent dark:hover:text-accent"
                  )}
                >
                  {item.label}
                </button>
              ))}

              {/* Language selection in mobile drawer */}
              <div className="pt-3 mt-2 border-t border-gray-100 dark:border-gray-800 space-y-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 px-3 block">
                  {t.lang.selectLanguage}
                </span>
                <div className="grid grid-cols-2 gap-2 px-1">
                  <button
                    type="button"
                    onClick={() => {
                      setLanguage('fi');
                    }}
                    className={cn(
                      "flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-sm font-medium transition-all",
                      language === 'fi'
                        ? "bg-accent/10 border-accent text-accent font-semibold"
                        : "border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                    )}
                  >
                    <FinlandFlag className="w-5 h-3.5 rounded-[2px]" />
                    <span>Suomi (FI)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setLanguage('en');
                    }}
                    className={cn(
                      "flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-sm font-medium transition-all",
                      language === 'en'
                        ? "bg-accent/10 border-accent text-accent font-semibold"
                        : "border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                    )}
                  >
                    <UKFlag className="w-5 h-3.5 rounded-[2px]" />
                    <span>English (EN)</span>
                  </button>
                </div>
              </div>

              {/* Theme toggle row in mobile drawer */}
              <div className="pt-2 mt-2 border-t border-gray-100 dark:border-gray-800">
                <button
                  onClick={toggleTheme}
                  className="flex items-center justify-between w-full px-3 py-3 text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl transition-colors"
                >
                  <span className="flex items-center gap-2">
                    {isDark ? (
                      <>
                        <Sun size={18} className="text-amber-400" />
                        {t.theme.lightMode}
                      </>
                    ) : (
                      <>
                        <Moon size={18} className="text-slate-700" />
                        {t.theme.darkMode}
                      </>
                    )}
                  </span>
                  <span className="text-xs px-2 py-1 rounded bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 font-medium">
                    {isDark ? t.theme.on : t.theme.off}
                  </span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;

