import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import CV from './components/CV';
import Education from './components/Education';
import Portfolio from './components/Portfolio';

export default function App() {
  const [activeTab, setActiveTab] = React.useState('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Hero key="home" onExplore={() => setActiveTab('portfolio')} />;
      case 'cv':
        return <CV key="cv" />;
      case 'education':
        return <Education key="education" />;
      case 'portfolio':
        return <Portfolio key="portfolio" />;
      default:
        return <Hero key="home" onExplore={() => setActiveTab('portfolio')} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-accent/20 selection:text-accent">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-grow pt-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
