import { lazy, Suspense, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheck } from 'react-icons/fi';
import Loader from './components/Loader';
import WhatsappButton from './components/WhatsappButton';
import { useLanguage } from './context/LanguageContext';

const Home = lazy(() => import('./pages/Home'));

export default function App() {
  const [loading, setLoading] = useState(true);
  const { language, toast } = useLanguage();

  return (
    <>
      {loading && <Loader onComplete={() => setLoading(false)} />}
      {!loading && (
        <Suspense fallback={null}>
          <motion.div
            key={language}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="min-h-screen"
          >
            <Routes>
              <Route path="/" element={<Home />} />
            </Routes>
            <WhatsappButton />
          </motion.div>

          <AnimatePresence>
            {toast && (
              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.9, x: '-50%' }}
                animate={{ opacity: 1, y: 0, scale: 1, x: '-50%' }}
                exit={{ opacity: 0, y: 20, scale: 0.9, x: '-50%' }}
                className="fixed bottom-10 left-1/2 z-[200] bg-slate-900/90 backdrop-blur-md text-white dark:bg-white dark:text-slate-900 px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 border border-slate-700/50 dark:border-slate-200"
              >
                <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                  <FiCheck className="text-xl" />
                </div>
                <div>
                  <p className="font-semibold text-sm">{toast.message}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Suspense>
      )}
    </>
  );
}
