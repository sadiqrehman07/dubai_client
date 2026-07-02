import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTruck } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

export default function Loader({ onComplete }) {
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const loadingText = language === 'ar'
    ? 'جاري تحميل EasyShift Movers...'
    : 'Loading EasyShift Movers...';

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center ${
            isDark ? 'bg-slate-900' : 'bg-white'
          }`}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative w-full max-w-md overflow-hidden mb-8 h-16">
            <motion.div
              className="absolute top-1/2 -translate-y-1/2"
              animate={{ x: ['-80px', 'calc(100% + 80px)'] }}
              transition={{ duration: 1.5, ease: 'easeInOut', repeat: Infinity }}
            >
              <FaTruck className="text-5xl text-orange-500" />
            </motion.div>
          </div>
          <motion.p
            className={`text-lg font-medium tracking-wide ${
              isDark ? 'text-white' : 'text-slate-800'
            }`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {loadingText}
          </motion.p>
          <motion.div
            className="mt-4 h-1 w-48 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <motion.div
              className="h-full bg-orange-500 rounded-full"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 2, ease: 'easeInOut' }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
