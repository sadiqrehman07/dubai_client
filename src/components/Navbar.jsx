import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiPhone } from 'react-icons/fi';
import { COMPANY, NAV_LINKS } from '../constants';
import ThemeToggle from './ThemeToggle';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar() {
  const { language, setLanguage, t, isRtl } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navClass = scrolled
    ? 'bg-white/95 dark:bg-slate-900/95 shadow-lg backdrop-blur-md py-3'
    : 'bg-transparent py-5';

  const linkClass = scrolled
    ? 'text-slate-700 dark:text-slate-200 hover:text-orange-500'
    : 'text-white hover:text-orange-300';

  const getLinkKey = (label) => {
    switch (label.toLowerCase()) {
      case 'home': return 'navbar.home';
      case 'services': return 'navbar.services';
      case 'areas': return 'navbar.areas';
      case 'about': return 'navbar.about';
      case 'gallery': return 'navbar.gallery';
      case 'testimonials': return 'navbar.testimonials';
      case 'contact': return 'navbar.contact';
      default: return 'navbar.' + label.toLowerCase();
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navClass} pointer-events-none`}>
      <div className="pointer-events-auto container mx-auto px-4 lg:px-8 flex items-center justify-between">
        <a href="#home" className="flex flex-col leading-tight">
          <span
            className={`text-xs sm:text-sm font-bold tracking-wider ${
              scrolled ? 'text-orange-500' : 'text-orange-400'
            }`}
          >
            {t('hero.title_part1')}
          </span>
          <span
            className={`text-[10px] sm:text-xs font-semibold tracking-wide ${
              scrolled ? 'text-slate-800 dark:text-white' : 'text-white'
            }`}
          >
            {t('hero.title_part2')}
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors duration-200 ${linkClass}`}
            >
              {t(getLinkKey(link.label))}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <ThemeToggle />

          {/* Language Selector Dropdown */}
          <div className="relative">
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-bold transition-all duration-300 cursor-pointer ${
                scrolled
                  ? 'border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white hover:border-orange-500'
                  : 'border-white/30 text-white hover:border-white hover:bg-white/5'
              }`}
            >
              <span>{language === 'en' ? '🇺🇸 EN' : '🇦🇪 AR'}</span>
              <span className="text-[9px] opacity-75">▼</span>
            </button>
            <AnimatePresence>
              {langDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setLangDropdownOpen(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className={`absolute mt-2 w-32 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 py-1.5 z-50 overflow-hidden ${
                      isRtl ? 'left-0' : 'right-0'
                    }`}
                  >
                    <button
                      onClick={() => {
                        setLanguage('en');
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer text-start ${
                        language === 'en' ? 'text-orange-500 dark:text-orange-400 bg-orange-50/50 dark:bg-orange-950/20' : ''
                      }`}
                    >
                      <span>🇺🇸</span> English
                    </button>
                    <button
                      onClick={() => {
                        setLanguage('ar');
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer text-start ${
                        language === 'ar' ? 'text-orange-500 dark:text-orange-400 bg-orange-50/50 dark:bg-orange-950/20' : ''
                      }`}
                    >
                      <span>🇦🇪</span> العربية
                    </button>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          <motion.a
            href={`tel:${COMPANY.phone}`}
            className="btn-glow flex items-center gap-2 px-4 py-2 rounded-full border-2 border-orange-500 text-orange-500 dark:text-orange-400 font-semibold text-sm cursor-pointer"
            whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(249,115,22,0.4)' }}
          >
            <FiPhone />
            {t('navbar.call_now')}
          </motion.a>
          <motion.a
            href="#contact"
            className="btn-glow px-5 py-2.5 rounded-full bg-orange-500 text-white font-semibold text-sm hover:bg-orange-600 cursor-pointer"
            whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(249,115,22,0.5)' }}
          >
            {t('navbar.get_quote')}
          </motion.a>
        </div>

        <div className="flex lg:hidden items-center gap-3 pointer-events-auto">
          <ThemeToggle />
          <button
            onClick={() => {
              console.log('Menu toggled. Current state:', mobileOpen, '-> New state:', !mobileOpen);
              setMobileOpen(!mobileOpen);
            }}
            className={`p-2.5 rounded-lg transition-colors duration-200 ${
              scrolled ? 'text-slate-800 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800' : 'text-white hover:bg-white/10'
            }`}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            style={{ pointerEvents: 'auto', touchAction: 'auto' }}
          >
            {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 overflow-visible pointer-events-auto w-full"
          >
            <nav className="container mx-auto px-4 py-6 flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    console.log('Navigating to:', link.href);
                    setMobileOpen(false);
                  }}
                  className="text-slate-700 dark:text-slate-200 font-medium py-2.5 px-2 hover:text-orange-500 transition-colors text-start rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 pointer-events-auto"
                >
                  {t(getLinkKey(link.label))}
                </a>
              ))}
              
              {/* Language Switcher in Mobile menu */}
              <div className="flex items-center gap-3 py-4 border-t border-slate-100 dark:border-slate-800 pointer-events-auto">
                <button
                  onClick={() => {
                    console.log('Language changed to: en');
                    setLanguage('en');
                    setMobileOpen(false);
                  }}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border text-sm font-semibold transition-all cursor-pointer pointer-events-auto ${
                    language === 'en'
                      ? 'bg-orange-500 text-white border-orange-500 shadow-md'
                      : 'bg-transparent text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <span>🇺🇸</span> English
                </button>
                <button
                  onClick={() => {
                    console.log('Language changed to: ar');
                    setLanguage('ar');
                    setMobileOpen(false);
                  }}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border text-sm font-semibold transition-all cursor-pointer pointer-events-auto ${
                    language === 'ar'
                      ? 'bg-orange-500 text-white border-orange-500 shadow-md'
                      : 'bg-transparent text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <span>🇦🇪</span> العربية
                </button>
              </div>

              <div className="flex flex-col gap-3 pt-3 border-t border-slate-200 dark:border-slate-700 pointer-events-auto">
                <a
                  href={`tel:${COMPANY.phone}`}
                  onClick={() => setMobileOpen(false)}
                  className="btn-glow flex items-center justify-center gap-2 px-4 py-3 rounded-full border-2 border-orange-500 text-orange-500 font-semibold pointer-events-auto"
                >
                  <FiPhone />
                  {t('navbar.call_now')}
                </a>
                <a
                  href="#contact"
                  onClick={() => {
                    console.log('Contact clicked');
                    setMobileOpen(false);
                  }}
                  className="btn-glow text-center px-4 py-3 rounded-full bg-orange-500 text-white font-semibold pointer-events-auto"
                >
                  {t('navbar.get_quote')}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
