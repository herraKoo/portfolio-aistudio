import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GraduationCap, Award, CheckCircle, X, ExternalLink } from 'lucide-react';

const Education: React.FC = () => {
  const [selectedCert, setSelectedCert] = React.useState<null | typeof certificates[0]>(null);

  const education = [
    {
      degree: "Cyber Master",
      school: "Management Institute Finland",
      logo: "https://mif.fi/wp-content/uploads/sites/4/2026/02/mif-logo.png",
      period: "2024 - 2026",
      description: "Kyberturvallisuuden asiantuntijakoulutus."
    },
    {
      degree: "Tradenomi (Tietojenkäsittely)",
      school: "Kaakkois-Suomen Ammattikorkeakoulu",
      logo: "https://www.xamk.fi/app/uploads/sites/2/2024/02/xamklogo_tiivis-320x126.png",
      period: "2025 - 2028",
      description: "Meneillään olevat opinnot tietojenkäsittelyn parissa."
    },
    {
      degree: "Datanomi (Järjestelmäasiantuntija)",
      school: "Amiedu",
      logo: "data:image/png;base64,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",
      period: "2018 - 2019",
      description: "Ammatillinen perustutkinto järjestelmäasiantuntijaksi."
    }
  ];

  const certificates = [
    {
      title: "Microsoft 365 Certified: Fundamentals (MS-900)",
      issuer: "Microsoft",
      date: "2020",
      id: "MS-900",
      badge: "https://images.credly.com/size/340x340/images/9909f903-8980-482d-9610-85f0995a946e/microsoft-365-certified-fundamentals.png",
      url: "https://www.credly.com/badges/4a5a96d9-5d5a-49b5-8cc3-87f3130a34b3"
    },
    {
      title: "Microsoft Power Platform Fundamentals",
      issuer: "Microsoft Skills for Jobs",
      date: "2024",
      id: "Micro-credential",
      badge: "https://ek-msc-citizen-develop1.web.app/graphics/icons/pp-fundamentals-badge.png",
      url: "https://ek-msc-citizen-develop1.web.app/graphics/icons/pp-fundamentals-badge.png"
    },
    {
      title: "Practical AI",
      issuer: "Microsoft Skills for Jobs",
      date: "2024",
      id: "Micro-credential",
      badge: "https://ek-msc-practical-ai.web.app/graphics/icons/practical-ai-badge.png",
      url: "https://ek-msc-practical-ai.web.app/graphics/icons/practical-ai-badge.png"
    },
    {
      title: "Cybersecurity Architect",
      issuer: "Microsoft Skills for Jobs",
      date: "2024",
      id: "Micro-credential",
      badge: "https://ek-msc-cybersecurity-architect.web.app/graphics/icons/kamk-cybersecurity-architect-badge.png",
      url: "https://ek-msc-cybersecurity-architect.web.app/graphics/icons/kamk-cybersecurity-architect-badge.png"
    },
    {
      title: "Azure Security Technologies",
      issuer: "Microsoft Skills for Jobs",
      date: "2024",
      id: "Micro-credential",
      badge: "https://ek-msc-azure-security.web.app/graphics/icons/kamk-azure-security-technologies-badge.png",
      url: "https://ek-msc-azure-security.web.app/graphics/icons/kamk-azure-security-technologies-badge.png"
    },
    {
      title: "Azure Administrator",
      issuer: "Microsoft Skills for Jobs",
      date: "2024",
      id: "Micro-credential",
      badge: "https://ek-msc-azure-administrator.web.app/graphics/icons/kamk-azure-administrator-badge.png",
      url: "https://ek-msc-azure-administrator.web.app/graphics/icons/kamk-azure-administrator-badge.png"
    },
    {
      title: "Cybersecurity Fundamentals",
      issuer: "Microsoft Skills for Jobs",
      date: "2024",
      id: "Micro-credential",
      badge: "https://ek-msc-cybersecurity-fundamentals.web.app/graphics/icons/kamk-cybersecurity-fundamentals-badge.png",
      url: "https://ek-msc-cybersecurity-fundamentals.web.app/graphics/icons/kamk-cybersecurity-fundamentals-badge.png"
    },
    {
      title: "Azure Fundamentals",
      issuer: "Microsoft Skills for Jobs",
      date: "2024",
      id: "Micro-credential",
      badge: "https://ek-msc-azure-fundamentals.web.app/graphics/icons/kamk-azure-fundamentals-badge.png",
      url: "https://ek-msc-azure-fundamentals.web.app/graphics/icons/kamk-azure-fundamentals-badge.png"
    },
    {
      title: "Elements of Cloud & Cybersecurity",
      issuer: "Microsoft Skills for Jobs",
      date: "2024",
      id: "Micro-credential",
      badge: "https://ek-msc-cloud-and-cybersecurity.web.app/graphics/icons/kamk-elements-of-cloud-and-cybersecurity-badge.png",
      url: "https://ek-msc-cloud-and-cybersecurity.web.app/graphics/icons/kamk-elements-of-cloud-and-cybersecurity-badge.png"
    },
    {
      title: "Integration Academy",
      issuer: "Saranen Oy / Paulig Group Oy",
      date: "2023",
      id: "Software Integration"
    }
  ];

  const handleCertClick = (cert: typeof certificates[0]) => {
    if (cert.id === "MS-900") {
      window.open(cert.url, '_blank', 'noopener,noreferrer');
    } else if (cert.url) {
      setSelectedCert(cert);
    }
  };

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Koulutus & Sertifikaatit</h2>
          <div className="h-1.5 w-20 bg-accent rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Education */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-accent/10 text-accent rounded-xl">
                <GraduationCap size={24} />
              </div>
              <h3 className="text-2xl font-bold">Koulutus</h3>
            </div>

            {education.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                  <div>
                    <span className="text-sm font-bold text-accent mb-1 block">{item.period}</span>
                    <h4 className="text-xl font-bold mb-1">{item.degree}</h4>
                    <p className="text-gray-500 font-medium">{item.school}</p>
                  </div>
                  {item.logo && (
                    <div className="w-16 h-16 bg-gray-50 rounded-xl p-2 flex items-center justify-center shrink-0 border border-gray-100 overflow-hidden">
                      <img 
                        src={item.logo} 
                        alt={item.school} 
                        className="max-w-full max-h-full object-contain"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                </div>
                <p className="text-gray-600 leading-relaxed text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Certificates */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-accent/10 text-accent rounded-xl">
                <Award size={24} />
              </div>
              <h3 className="text-2xl font-bold">Sertifikaatit</h3>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {certificates.map((cert, index) => (
                <motion.div
                  key={index}
                  onClick={() => handleCertClick(cert)}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-6 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm group hover:border-accent transition-colors cursor-pointer"
                >
                  <div className="w-16 h-16 shrink-0 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-accent/5 transition-colors overflow-hidden relative">
                    {cert.badge ? (
                      <img 
                        src={cert.badge} 
                        alt={cert.title} 
                        className="w-full h-full object-contain p-1 z-10 relative"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                          const fallback = e.currentTarget.parentElement?.querySelector('.fallback-icon');
                          if (fallback) (fallback as HTMLElement).style.display = 'flex';
                        }}
                      />
                    ) : null}
                    <div className={`fallback-icon absolute inset-0 flex items-center justify-center ${cert.badge ? 'hidden' : 'flex'}`}>
                      <Award size={28} className="group-hover:text-accent transition-colors opacity-40" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-bold text-lg leading-tight">{cert.title}</h4>
                      {cert.url && (
                        <ExternalLink size={14} className="text-gray-300 group-hover:text-accent transition-colors shrink-0 mt-1" />
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-500 mt-1">
                      <span>{cert.issuer}</span>
                      <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                      <span>{cert.date}</span>
                    </div>
                    <p className="text-[10px] text-gray-400 mt-2 font-mono uppercase tracking-widest">ID: {cert.id}</p>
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
              className="relative max-w-2xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 p-2 bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-700 rounded-full transition-colors z-10"
              >
                <X size={24} />
              </button>
              
              <div className="p-8">
                <div className="flex flex-col items-center">
                  <div className="w-full aspect-square max-w-[400px] mb-8 bg-gray-50 rounded-2xl flex items-center justify-center overflow-hidden border border-gray-100">
                    <img
                      src={selectedCert.badge}
                      alt={selectedCert.title}
                      className="w-full h-full object-contain p-4"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-center mb-2">{selectedCert.title}</h3>
                  <p className="text-gray-500 mb-6">{selectedCert.issuer} • {selectedCert.date}</p>
                  
                  <div className="flex gap-4">
                    <button
                      onClick={() => setSelectedCert(null)}
                      className="px-6 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl transition-colors"
                    >
                      Sulje
                    </button>
                    <a
                      href={selectedCert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-2 bg-accent text-white font-bold rounded-xl hover:bg-accent/90 transition-colors flex items-center gap-2"
                    >
                      Avaa alkuperäinen <ExternalLink size={18} />
                    </a>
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
