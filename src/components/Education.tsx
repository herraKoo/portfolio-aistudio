import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GraduationCap, Award, X, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CertificateItem } from '../data/translations';

const Education: React.FC = () => {
  const { t } = useLanguage();
  const { title, eduSectionTitle, certSectionTitle, items, certificates, closeModal, viewOriginal } = t.education;
  const [selectedCert, setSelectedCert] = React.useState<null | CertificateItem>(null);

  const handleCertClick = (cert: CertificateItem) => {
    if (cert.badge || cert.url) {
      setSelectedCert(cert);
    }
  };

  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-900/40 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 text-gray-900 dark:text-white">
            {title}
          </h2>
          <div className="h-1.5 w-20 bg-accent rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Education */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-accent/10 dark:bg-accent/20 text-accent rounded-xl">
                <GraduationCap size={24} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{eduSectionTitle}</h3>
            </div>

            {items.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-900 p-8 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                  <div>
                    <span className="text-sm font-bold text-accent mb-1 block">{item.period}</span>
                    <h4 className="text-xl font-bold mb-1 text-gray-900 dark:text-white">{item.degree}</h4>
                    <p className="text-gray-500 dark:text-gray-400 font-medium">{item.school}</p>
                  </div>
                  {item.logo && (
                    <div className="w-28 h-28 sm:w-32 sm:h-32 bg-white rounded-2xl p-2.5 flex items-center justify-center shrink-0 border border-gray-200/90 dark:border-gray-700/80 shadow-xs ring-1 ring-black/5 overflow-hidden transition-transform duration-200 hover:scale-105">
                      <img 
                        src={item.logo} 
                        alt={item.school} 
                        className="w-full h-full max-w-full max-h-full object-contain"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                </div>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Certificates */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-accent/10 dark:bg-accent/20 text-accent rounded-xl">
                <Award size={24} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{certSectionTitle}</h3>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {certificates.map((cert, index) => (
                <motion.div
                  key={index}
                  onClick={() => handleCertClick(cert)}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="flex items-center gap-6 p-6 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm group hover:border-accent dark:hover:border-accent transition-colors cursor-pointer"
                >
                  <div className="w-16 h-16 shrink-0 rounded-xl bg-gray-50 dark:bg-gray-800 flex items-center justify-center text-gray-400 group-hover:bg-accent/5 dark:group-hover:bg-accent/10 transition-colors overflow-hidden relative">
                    {cert.badge ? (
                      <img 
                        src={cert.badge} 
                        alt={cert.title} 
                        className="w-full h-full object-contain p-1 z-10 relative"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                    ) : null}
                    <div className={`fallback-icon absolute inset-0 flex items-center justify-center ${cert.badge ? 'hidden' : 'flex'}`}>
                      <Award size={28} className="group-hover:text-accent transition-colors opacity-40" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-bold text-lg leading-tight text-gray-900 dark:text-white">{cert.title}</h4>
                      {cert.url && (
                        <ExternalLink size={14} className="text-gray-300 dark:text-gray-600 group-hover:text-accent dark:group-hover:text-accent transition-colors shrink-0 mt-1" />
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400 mt-1">
                      <span>{cert.issuer}</span>
                      <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-700"></span>
                      <span>{cert.date}</span>
                    </div>
                    <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-2 font-mono uppercase tracking-widest">ID: {cert.id}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-2xl w-full bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border border-gray-200 dark:border-gray-800"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 p-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-300 hover:text-gray-700 dark:hover:text-white rounded-full transition-colors z-10"
              >
                <X size={24} />
              </button>
              
              <div className="p-8">
                <div className="flex flex-col items-center">
                  <div className="w-full aspect-square max-w-[400px] mb-8 bg-gray-50 dark:bg-gray-800/80 rounded-2xl flex items-center justify-center overflow-hidden border border-gray-100 dark:border-gray-700">
                    <img
                      src={selectedCert.badge}
                      alt={selectedCert.title}
                      className="w-full h-full object-contain p-4"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-center mb-2 text-gray-900 dark:text-white">{selectedCert.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400 mb-6">{selectedCert.issuer} • {selectedCert.date}</p>
                  
                  <div className="flex gap-4">
                    <button
                      onClick={() => setSelectedCert(null)}
                      className="px-6 py-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 font-bold rounded-xl transition-colors"
                    >
                      {closeModal}
                    </button>
                    {selectedCert.url && (
                      <a
                        href={selectedCert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-2 bg-accent text-white font-bold rounded-xl hover:bg-accent/90 transition-colors flex items-center gap-2"
                      >
                        {viewOriginal} <ExternalLink size={18} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Education;
