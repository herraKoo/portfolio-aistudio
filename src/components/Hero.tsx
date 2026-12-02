import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Mail, Briefcase, GraduationCap, FolderKanban } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import profileImage from '../assets/images/portrait_approachable_pro_1795692499180.jpg';

export type NavTab = 'home' | 'cv' | 'education' | 'portfolio';

interface HeroProps {
  onNavigate: (tab: NavTab) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const { language, t } = useLanguage();
  const [imgError, setImgError] = React.useState(false);

  const latestExperience = t.cv.experiences[0];
  const ongoingEducation = t.education.items.find((item) => item.status === 'ongoing');
  const progress = ongoingEducation?.progress;
  const progressPct = progress
    ? Math.min(100, Math.round((progress.completed / progress.total) * 1000) / 10)
    : 0;
  const formattedPct =
    language === 'fi' ? progressPct.toFixed(1).replace('.', ',') : progressPct.toFixed(1);

  return (
    <section className="pt-6 pb-14 sm:pt-10 sm:pb-20 lg:pt-14 lg:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            {/* Mobile & Tablet portrait + identity lockup (always visible below lg) */}
            <div className="flex items-center gap-4 sm:gap-5 mb-5 lg:block lg:mb-0">
              <div className="lg:hidden w-20 h-20 sm:w-28 sm:h-28 rounded-2xl overflow-hidden shrink-0 border border-gray-200 dark:border-gray-800 bg-gray-100 dark:bg-gray-800 shadow-sm">
                {!imgError ? (
                  <img
                    src={profileImage}
                    alt={t.hero.name}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-accent/10 text-accent font-display font-bold text-2xl">
                    KN
                  </div>
                )}
              </div>

              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-accent mb-1 sm:mb-2">
                  {t.hero.badge}
                </p>
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold leading-tight text-gray-900 dark:text-white lg:mb-5 text-balance">
                  {t.hero.name}<span className="text-accent">.</span>
                </h1>
              </div>
            </div>

            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 mb-7 sm:mb-8 max-w-2xl leading-relaxed">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="min-h-[44px] px-6 py-3 bg-gray-900 dark:bg-accent text-white rounded-xl text-sm font-semibold hover:bg-gray-800 dark:hover:bg-accent/90 transition-colors flex items-center gap-2 group shadow-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950"
              >
                <span>{t.hero.explore}</span>
                <ArrowRight size={17} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
              <a
                href="mailto:kimmo.naveri@gmail.com"
                className="min-h-[44px] px-6 py-3 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 rounded-xl text-sm font-semibold hover:bg-gray-50 dark:hover:bg-gray-800/80 transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950"
              >
                <span>{t.hero.contact}</span>
                <Mail size={17} />
              </a>
            </div>
          </motion.div>

          {/* Desktop Portrait Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="hidden lg:block lg:col-span-5"
          >
            <div className="aspect-square max-w-[380px] ml-auto rounded-2xl bg-gray-100 dark:bg-gray-800 overflow-hidden border border-gray-200 dark:border-gray-800 shadow-sm">
              {!imgError ? (
                <img
                  src={profileImage}
                  alt={t.hero.name}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="object-cover object-top w-full h-full"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-accent/10 text-accent font-display font-bold text-6xl">
                  KN
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Immediate Quick-Access Overview Strip: CV, Education & Portfolio */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          aria-label={t.hero.highlightsAriaLabel}
          className="mt-8 sm:mt-12 lg:mt-14 pt-8 border-t border-gray-200/80 dark:border-gray-800"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {/* CV Card */}
            <button
              type="button"
              onClick={() => onNavigate('cv')}
              className="group text-left bg-gray-50/70 dark:bg-gray-900/70 hover:bg-white dark:hover:bg-gray-900 p-5 sm:p-6 rounded-2xl border border-gray-200/80 dark:border-gray-800 hover:border-accent/50 dark:hover:border-accent/50 transition-all shadow-xs hover:shadow-md flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2.5 text-gray-900 dark:text-white font-semibold text-sm">
                    <span className="p-2 rounded-lg bg-accent/10 text-accent">
                      <Briefcase size={16} />
                    </span>
                    <span>{t.nav.cv}</span>
                  </div>
                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400 tabular-nums whitespace-nowrap">
                    {t.hero.experienceYears} · {t.hero.experienceLabel}
                  </span>
                </div>

                {latestExperience && (
                  <>
                    <h2 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-1">
                      {latestExperience.title}
                    </h2>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {latestExperience.company} · {latestExperience.location}
                    </p>
                  </>
                )}
              </div>

              <div className="mt-4 pt-3 border-t border-gray-200/60 dark:border-gray-800 flex items-center justify-between text-sm font-semibold text-accent">
                <span>{t.hero.viewCv}</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            {/* Education Card */}
            <button
              type="button"
              onClick={() => onNavigate('education')}
              className="group text-left bg-gray-50/70 dark:bg-gray-900/70 hover:bg-white dark:hover:bg-gray-900 p-5 sm:p-6 rounded-2xl border border-gray-200/80 dark:border-gray-800 hover:border-accent/50 dark:hover:border-accent/50 transition-all shadow-xs hover:shadow-md flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2.5 text-gray-900 dark:text-white font-semibold text-sm">
                    <span className="p-2 rounded-lg bg-accent/10 text-accent">
                      <GraduationCap size={16} />
                    </span>
                    <span>{t.nav.education}</span>
                  </div>
                  <span className="text-xs font-semibold text-accent whitespace-nowrap">
                    {t.hero.ongoingLabel}
                  </span>
                </div>

                {ongoingEducation && (
                  <>
                    <h2 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-1">
                      {ongoingEducation.degree}
                    </h2>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                      {ongoingEducation.school} · {t.education.certificates.length} {t.hero.certsCountLabel}
                    </p>
                  </>
                )}

                {progress && (
                  <div>
                    <div className="flex items-center justify-between text-xs tabular-nums mb-1.5">
                      <span className="font-semibold text-gray-700 dark:text-gray-200">
                        {progress.completed} / {progress.total} {progress.unit}
                      </span>
                      <span className="font-bold text-accent">{formattedPct} %</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-gray-200 dark:bg-gray-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-accent"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-4 pt-3 border-t border-gray-200/60 dark:border-gray-800 flex items-center justify-between text-sm font-semibold text-accent">
                <span>{t.hero.viewEducation}</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            {/* Portfolio Card */}
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="group text-left bg-gray-50/70 dark:bg-gray-900/70 hover:bg-white dark:hover:bg-gray-900 p-5 sm:p-6 rounded-2xl border border-gray-200/80 dark:border-gray-800 hover:border-accent/50 dark:hover:border-accent/50 transition-all shadow-xs hover:shadow-md flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2.5 text-gray-900 dark:text-white font-semibold text-sm">
                    <span className="p-2 rounded-lg bg-accent/10 text-accent">
                      <FolderKanban size={16} />
                    </span>
                    <span>{t.nav.portfolio}</span>
                  </div>
                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400 tabular-nums whitespace-nowrap">
                    {t.portfolio.projects.length} {t.hero.projectsCountLabel}
                  </span>
                </div>

                <h2 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-1">
                  {t.portfolio.focusValue}
                </h2>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {t.portfolio.projects.slice(0, 3).map((p) => p.title).join(' · ')}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-gray-200/60 dark:border-gray-800 flex items-center justify-between text-sm font-semibold text-accent">
                <span>{t.hero.viewPortfolio}</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
