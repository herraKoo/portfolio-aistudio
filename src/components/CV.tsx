import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, MapPin, Heart, Printer, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const CV: React.FC = () => {
  const { t } = useLanguage();
  const { 
    experiences, 
    skills, 
    hobbies, 
    title, 
    skillsTitle, 
    hobbiesTitle,
    printCV,
    printSubtitle,
    contactEmail,
    contactLocation,
    contactLinkedIn,
  } = t.cv;

  const handlePrint = () => {
    window.print();
  };

  return (
    <section className="py-24 bg-white dark:bg-gray-950 transition-colors duration-200 print:py-2 print:bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 print:max-w-none print:px-0 print:mx-0">
        
        {/* Print-only Header: Self-contained executive résumé banner */}
        <div className="hidden print:block mb-6 pb-4 border-b border-gray-300">
          <div className="flex justify-between items-end gap-6">
            <div>
              <h1 className="text-2xl font-bold font-display text-gray-900 tracking-tight leading-tight">
                Kimmo Näveri
              </h1>
              <p className="text-sm font-semibold font-display text-accent mt-1">
                {printSubtitle}
              </p>
            </div>
            <div className="text-right text-xs font-sans space-y-1 text-gray-700 leading-snug">
              <div className="flex items-center justify-end gap-1.5 font-medium">
                <Mail size={12} className="text-gray-500 shrink-0" />
                <span>{contactEmail}</span>
              </div>
              <div className="flex items-center justify-end gap-1.5">
                <MapPin size={12} className="text-gray-500 shrink-0" />
                <span>{contactLocation}</span>
              </div>
              <div className="text-gray-600">
                {contactLinkedIn}
              </div>
            </div>
          </div>
        </div>

        {/* Screen Header with Print Button */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-16 print:hidden">
          <div>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 text-gray-900 dark:text-white">
              {title}
            </h2>
            <div className="h-1.5 w-20 bg-accent rounded-full"></div>
          </div>

          <button
            type="button"
            onClick={handlePrint}
            className="self-start sm:self-auto inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-100 text-sm font-semibold border border-gray-200 dark:border-gray-700 shadow-xs hover:shadow-md transition-all group focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer"
            title={printCV}
            aria-label={printCV}
          >
            <Printer size={18} className="text-accent group-hover:scale-110 transition-transform" />
            <span>{printCV}</span>
          </button>
        </div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 print:block">
          
          {/* Work Experience Timeline */}
          <div className="lg:col-span-2">
            <h3 className="hidden print:block text-sm font-bold font-display uppercase tracking-wider text-gray-900 mb-4 pb-1.5 border-b border-gray-200">
              {title}
            </h3>

            <div className="pl-2.5 print:pl-3">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.24) }}
                  className="print-timeline-item relative pl-8 print:pl-6 pb-12 last:pb-0 print:pb-5 print:last:pb-1 border-l-2 border-gray-200 dark:border-gray-800 print:border-gray-300 hover:border-accent dark:hover:border-accent transition-colors group print-avoid-break"
                >
                  <div className="absolute -left-[9px] print:-left-[8px] top-0.5 w-4 h-4 print:w-3.5 print:h-3.5 rounded-full bg-white dark:bg-gray-900 print:bg-white border-2 border-gray-300 dark:border-gray-700 print:border-gray-400 group-hover:border-accent dark:group-hover:border-accent transition-colors"></div>
                  
                  <div className="flex flex-wrap items-center gap-4 print:gap-2 mb-2 print:mb-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm print:text-xs font-bold text-accent">{exp.period}</span>
                    {exp.duration && (
                      <span className="text-xs print:text-[10px] font-medium text-gray-500 dark:text-gray-400 print:text-gray-700 bg-gray-50 dark:bg-gray-800 print:bg-gray-100 px-2 py-0.5 rounded-full border border-gray-100 dark:border-gray-700 print:border-gray-200">
                        {exp.duration}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-xs print:text-[10px] text-gray-400 dark:text-gray-500 print:text-gray-600">
                    <MapPin size={14} className="print:w-3 print:h-3" />
                    {exp.location}
                  </div>
                </div>
                
                <div className="flex flex-col md:flex-row md:items-center print:flex-row print:items-center justify-between gap-4 print:gap-3 mb-4 print:mb-1.5">
                  <div>
                    <h4 className="text-xl print:text-sm font-bold mb-1 print:mb-0.5 text-gray-900 dark:text-white print:text-gray-900">
                      {exp.title}
                    </h4>
                    <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 print:text-gray-700">
                      <Briefcase size={16} className="print:w-3.5 print:h-3.5" />
                      <span className="font-medium print:text-xs">{exp.company}</span>
                    </div>
                  </div>
                  {exp.logo && (
                    <div className="w-28 h-28 sm:w-32 sm:h-32 print:w-16 print:h-16 bg-white rounded-2xl print:rounded-xl border border-gray-200/90 dark:border-gray-700/80 p-2.5 print:p-1 flex items-center justify-center shrink-0 shadow-xs ring-1 ring-black/5 print:shadow-none overflow-hidden transition-transform duration-200 hover:scale-105">
                      <img 
                        src={exp.logo} 
                        alt={exp.company} 
                        className="w-full h-full max-w-full max-h-full object-contain"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                </div>
                
                <p className="text-gray-600 dark:text-gray-300 print:text-gray-800 mb-6 print:mb-2 leading-relaxed print:text-xs">
                  {exp.description}
                </p>
                
                <div className="flex flex-wrap gap-2 print:gap-1.5">
                  {exp.skills.map(skill => (
                    <span 
                      key={skill} 
                      className="px-3 py-1 print:px-2 print:py-0.5 bg-gray-50 dark:bg-gray-800/80 print:bg-gray-100 text-gray-600 dark:text-gray-300 print:text-gray-800 text-xs print:text-[10px] rounded-full border border-gray-100 dark:border-gray-700/80 print:border-gray-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
              ))}
            </div>
          </div>

          {/* Skills & Hobbies Sidebar */}
          <div className="space-y-8 print:space-y-0 print:mt-6">
            <h3 className="text-xl print:text-base font-bold mb-6 print:mb-3 text-gray-900 dark:text-white print:text-gray-900 pb-1 border-b print:border-gray-200 print:uppercase print:tracking-wider">
              {skillsTitle}
            </h3>

            <div className="space-y-8 print:space-y-0 print:grid print:grid-cols-2 print:gap-3">
              {skills.map((skillGroup, index) => (
                <div 
                  key={index} 
                  className="p-6 print:p-3 bg-gray-50 dark:bg-gray-900/60 print:bg-gray-50 rounded-2xl print:rounded-xl border border-gray-100 dark:border-gray-800 print:border-gray-200 print-avoid-break"
                >
                  <h4 className="text-sm print:text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 print:text-gray-700 mb-3 print:mb-2">
                    {skillGroup.category}
                  </h4>
                  <div className="flex flex-wrap gap-2 print:gap-1.5">
                    {skillGroup.items.map(item => (
                      <span 
                        key={item} 
                        className="px-3 py-1.5 print:px-2 print:py-0.5 bg-white dark:bg-gray-800 print:bg-white text-gray-900 dark:text-gray-100 print:text-gray-900 text-sm print:text-[10px] font-medium rounded-lg shadow-sm print:shadow-none border border-gray-100 dark:border-gray-700 print:border-gray-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}

              <div className="p-6 print:p-3 bg-accent/5 dark:bg-accent/10 print:bg-gray-50 rounded-2xl print:rounded-xl border border-accent/10 dark:border-accent/20 print:border-gray-200 print-avoid-break print:col-span-2">
                <div className="flex items-center gap-2 mb-4 print:mb-2">
                  <Heart size={18} className="text-accent print:w-3.5 print:h-3.5" />
                  <h4 className="text-lg print:text-[11px] font-bold text-gray-900 dark:text-white print:text-gray-900 uppercase tracking-wider">
                    {hobbiesTitle}
                  </h4>
                </div>
                <div className="flex flex-wrap gap-2 print:gap-1.5">
                  {hobbies.map(hobby => (
                    <span 
                      key={hobby} 
                      className="px-3 py-1.5 print:px-2 print:py-0.5 bg-white dark:bg-gray-800 print:bg-white text-gray-700 dark:text-gray-200 print:text-gray-800 text-sm print:text-[10px] font-medium rounded-lg shadow-sm print:shadow-none border border-gray-100 dark:border-gray-700 print:border-gray-200"
                    >
                      {hobby}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CV;
