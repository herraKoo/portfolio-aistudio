import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  Maximize2, 
  X, 
  Layers,
  FolderKanban,
  Tag
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ProjectItem } from '../data/translations';

const Portfolio: React.FC = () => {
  const { t } = useLanguage();
  const { 
    title, 
    gallerySubtitle,
    allCategory, 
    projects, 
    projectDescription, 
    keyTasksTitle,
    backToGallery,
    prevProject,
    nextProject,
    overviewTitle,
    technologiesTitle,
    viewFullImage,
    viewProject,
    categoryLabel,
    focusLabel,
    focusValue
  } = t.portfolio;

  const [selectedKey, setSelectedKey] = React.useState<string>('ALL');
  const [selectedProjectId, setSelectedProjectId] = React.useState<string | null>(null);
  const [fullScreenImage, setFullScreenImage] = React.useState<string | null>(null);

  // Sync with URL hash for browser back/forward navigation and deep-linking
  React.useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (hash.startsWith('portfolio/')) {
        const id = hash.replace('portfolio/', '');
        if (projects.some(p => p.id === id)) {
          setSelectedProjectId(id);
          return;
        }
      }
      if (hash === 'portfolio' || hash === '') {
        setSelectedProjectId(null);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [projects]);

  const activeProject: ProjectItem | undefined = selectedProjectId 
    ? projects.find(p => p.id === selectedProjectId) || projects[0]
    : undefined;

  const activeIndex = activeProject 
    ? projects.findIndex(p => p.id === activeProject.id) 
    : -1;

  const prevProj = activeIndex > 0 
    ? projects[activeIndex - 1] 
    : projects[projects.length - 1];

  const nextProj = activeIndex >= 0 && activeIndex < projects.length - 1 
    ? projects[activeIndex + 1] 
    : projects[0];

  const navigateToProject = (id: string) => {
    setSelectedProjectId(id);
    window.location.hash = `portfolio/${id}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const returnToGallery = () => {
    setSelectedProjectId(null);
    window.location.hash = 'portfolio';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const categories = [
    { key: 'ALL', label: allCategory },
    ...Array.from(new Set(projects.map(p => p.categoryKey))).map(key => {
      const matchingProj = projects.find(p => p.categoryKey === key);
      return { key, label: matchingProj ? matchingProj.category : key };
    })
  ];

  const filteredProjects = selectedKey === 'ALL'
    ? projects
    : projects.filter(p => p.categoryKey === selectedKey);

  // If a project is selected, render the dedicated Case Study Sub-Page view
  if (activeProject) {
    return (
      <section className="py-12 md:py-16 bg-white dark:bg-gray-950 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Top Bar: Back to Gallery, Breadcrumb & Quick Switcher */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 mb-8 border-b border-gray-100 dark:border-gray-800">
            <button
              onClick={returnToGallery}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-gray-100 dark:bg-gray-800/80 text-gray-700 dark:text-gray-200 hover:bg-accent hover:text-white dark:hover:bg-accent dark:hover:text-white transition-all shadow-xs cursor-pointer w-fit"
            >
              <ArrowLeft size={16} />
              <span>{backToGallery}</span>
            </button>

            {/* Quick Prev / Next Navigator */}
            <div className="flex items-center gap-2 self-end sm:self-auto">
              <button
                onClick={() => navigateToProject(prevProj.id)}
                title={`${prevProject}: ${prevProj.title}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors cursor-pointer"
              >
                <ChevronLeft size={16} />
                <span className="hidden sm:inline">{prevProject}</span>
              </button>
              <span className="text-xs text-gray-400 dark:text-gray-500 font-mono px-1">
                {activeIndex + 1} / {projects.length}
              </span>
              <button
                onClick={() => navigateToProject(nextProj.id)}
                title={`${nextProject}: ${nextProj.title}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors cursor-pointer"
              >
                <span className="hidden sm:inline">{nextProject}</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Project Header */}
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-accent/10 text-accent mb-4">
              <FolderKanban size={14} />
              <span>{activeProject.category}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-gray-900 dark:text-white tracking-tight leading-tight mb-6">
              {activeProject.title}
            </h1>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-4xl leading-relaxed">
              {activeProject.description}
            </p>
          </div>

          {/* Main Content Layout (Desktop: 2 columns, natural page scroll) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left / Main Column: Detailed Description and Tasks */}
            <div className="lg:col-span-7 xl:col-span-8 space-y-10">
              
              {/* Detailed Description */}
              <div className="bg-gray-50/70 dark:bg-gray-900/60 rounded-3xl p-6 sm:p-8 md:p-10 border border-gray-100 dark:border-gray-800/80 shadow-xs">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center font-bold">
                    <Layers size={20} />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-display font-bold text-gray-900 dark:text-white">
                    {projectDescription}
                  </h2>
                </div>
                <div className="text-gray-700 dark:text-gray-300 text-base md:text-lg leading-relaxed space-y-4">
                  <p>{activeProject.details}</p>
                </div>
              </div>

              {/* Key Tasks and Deliverables */}
              <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-8 md:p-10 border border-gray-100 dark:border-gray-800 shadow-xs">
                <h3 className="text-xl sm:text-2xl font-display font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-accent"></span>
                  {keyTasksTitle}
                </h3>
                
                <div className="grid grid-cols-1 gap-4">
                  {activeProject.tasks.map((task, idx) => (
                    <div 
                      key={idx} 
                      className="flex items-start gap-4 p-4 sm:p-5 bg-gray-50/80 dark:bg-gray-800/50 rounded-2xl border border-gray-100 dark:border-gray-700/60 hover:border-accent/40 dark:hover:border-accent/40 transition-colors"
                    >
                      <div className="w-7 h-7 rounded-lg bg-accent/10 text-accent flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 size={18} />
                      </div>
                      <span className="text-base font-medium text-gray-800 dark:text-gray-200 leading-snug">
                        {task}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right / Sidebar Column: Proportional Image Card and Metadata */}
            <div className="lg:col-span-5 xl:col-span-4 space-y-8">
              
              {/* Image Preview Card (Properly proportioned, max-h-80 or aspect-ratio, not screen-dominating) */}
              <div className="group bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="relative aspect-[16/10] overflow-hidden bg-gray-100 dark:bg-gray-800">
                  <img 
                    src={activeProject.image} 
                    alt={activeProject.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <button
                    onClick={() => setFullScreenImage(activeProject.image)}
                    title={viewFullImage}
                    className="absolute bottom-3 right-3 p-2.5 rounded-xl bg-black/60 hover:bg-accent text-white backdrop-blur-md transition-colors cursor-pointer shadow-lg"
                  >
                    <Maximize2 size={16} />
                  </button>
                </div>
                <div className="p-4 bg-gray-50/50 dark:bg-gray-900/50 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                  <span>{activeProject.category}</span>
                  <button 
                    onClick={() => setFullScreenImage(activeProject.image)}
                    className="text-accent hover:underline font-medium inline-flex items-center gap-1 cursor-pointer"
                  >
                    {viewFullImage}
                  </button>
                </div>
              </div>

              {/* Project Metadata Card */}
              <div className="bg-gray-50 dark:bg-gray-900/80 rounded-3xl p-6 sm:p-8 border border-gray-100 dark:border-gray-800 shadow-xs space-y-6">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-2">
                    {overviewTitle}
                  </h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between py-2 border-b border-gray-200/60 dark:border-gray-800">
                      <span className="text-gray-500 dark:text-gray-400">{categoryLabel}</span>
                      <span className="font-semibold text-gray-900 dark:text-white">{activeProject.category}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-200/60 dark:border-gray-800">
                      <span className="text-gray-500 dark:text-gray-400">{focusLabel}</span>
                      <span className="font-semibold text-gray-900 dark:text-white">{focusValue}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-3 flex items-center gap-1.5">
                    <Tag size={13} />
                    {technologiesTitle}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.tags.map(tag => (
                      <span 
                        key={tag} 
                        className="px-3 py-1.5 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs font-bold rounded-xl border border-gray-200 dark:border-gray-700 shadow-2xs"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* Bottom Project Switcher Bar */}
          <div className="mt-16 pt-8 border-t border-gray-100 dark:border-gray-800 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <button
              onClick={() => navigateToProject(prevProj.id)}
              className="group p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:border-accent text-left transition-all cursor-pointer"
            >
              <div className="text-xs font-semibold text-gray-400 dark:text-gray-500 flex items-center gap-1 mb-1">
                <ChevronLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                {prevProject}
              </div>
              <div className="font-bold text-gray-900 dark:text-white truncate">
                {prevProj.title}
              </div>
            </button>

            <div className="text-center">
              <button
                onClick={returnToGallery}
                className="px-6 py-3 rounded-2xl text-sm font-semibold bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:bg-accent hover:text-white dark:hover:bg-accent dark:hover:text-white transition-all shadow-xs cursor-pointer w-full md:w-auto"
              >
                {backToGallery}
              </button>
            </div>

            <button
              onClick={() => navigateToProject(nextProj.id)}
              className="group p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:border-accent text-right transition-all cursor-pointer"
            >
              <div className="text-xs font-semibold text-gray-400 dark:text-gray-500 flex items-center justify-end gap-1 mb-1">
                {nextProject}
                <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
              <div className="font-bold text-gray-900 dark:text-white truncate">
                {nextProj.title}
              </div>
            </button>
          </div>

        </div>

        {/* Clean Image Zoom Modal (Only for viewing image full size, zero text scrolling) */}
        <AnimatePresence>
          {fullScreenImage && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setFullScreenImage(null)}
                className="fixed inset-0 bg-black/85 backdrop-blur-md z-[80] cursor-pointer"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-4 md:inset-12 z-[90] flex items-center justify-center pointer-events-none"
              >
                <div className="relative max-w-5xl max-h-full pointer-events-auto bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                  <button
                    onClick={() => setFullScreenImage(null)}
                    className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-accent transition-colors shadow-lg cursor-pointer"
                  >
                    <X size={20} />
                  </button>
                  <img 
                    src={fullScreenImage} 
                    alt="Preview" 
                    className="max-h-[85vh] w-auto object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

      </section>
    );
  }

  // Gallery Grid View
  return (
    <section className="py-20 md:py-24 bg-white dark:bg-gray-950 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-8">
          <div>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-3 text-gray-900 dark:text-white tracking-tight">
              {title}
            </h2>
            <div className="h-1.5 w-20 bg-accent rounded-full mb-3"></div>
            <p className="text-gray-500 dark:text-gray-400 text-sm md:text-base max-w-xl">
              {gallerySubtitle}
            </p>
          </div>
          
          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat.key}
                onClick={() => setSelectedKey(cat.key)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                  selectedKey === cat.key 
                    ? "bg-accent text-white shadow-lg shadow-accent/20 font-semibold" 
                    : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.2) }}
              onClick={() => navigateToProject(project.id)}
              className="group bg-white dark:bg-gray-900 rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden relative bg-gray-100 dark:bg-gray-800">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="px-4 py-2 rounded-full bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-xs font-bold shadow-lg flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                    <span>{viewProject}</span>
                    <ChevronRight size={14} />
                  </div>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm text-gray-900 dark:text-gray-100 text-[10px] font-bold uppercase tracking-widest rounded-full shadow-xs">
                    {project.category}
                  </span>
                </div>
              </div>
              
              <div className="p-7 sm:p-8 flex flex-col flex-grow">
                <h3 className="text-xl font-bold mb-2.5 text-gray-900 dark:text-white group-hover:text-accent dark:group-hover:text-accent transition-colors leading-snug">
                  {project.title}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 line-clamp-3 leading-relaxed flex-grow">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-100 dark:border-gray-800/80">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
