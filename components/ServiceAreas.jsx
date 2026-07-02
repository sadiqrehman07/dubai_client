import { motion } from 'framer-motion';
import { FiMapPin } from 'react-icons/fi';
import { SERVICE_AREAS } from '../constants';
import { useLanguage } from '../context/LanguageContext';

const GRADIENTS = [
  'from-orange-500 to-red-500',
  'from-blue-500 to-cyan-500',
  'from-purple-500 to-pink-500',
  'from-emerald-500 to-teal-500',
  'from-amber-500 to-orange-500',
  'from-indigo-500 to-purple-500',
  'from-rose-500 to-orange-500',
  'from-rose-600 to-red-600',
];

export default function ServiceAreas() {
  const { t } = useLanguage();

  return (
    <section id="areas" className="py-20 lg:py-28 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-widest">
            {t('service_areas.tag')}
          </span>
          <h2 className="section-title mt-3 mb-4 text-slate-900 dark:text-white">
            {t('service_areas.title')}
          </h2>
          <p className="section-subtitle">
            {t('service_areas.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
          {SERVICE_AREAS.map((city, i) => (
            <motion.div
              key={city}
              className={`relative p-6 rounded-2xl bg-gradient-to-br ${GRADIENTS[i % GRADIENTS.length]} text-white cursor-default overflow-hidden shadow-lg border border-white/20 min-h-[140px] flex items-center justify-center`}
              whileHover={{
                scale: 1.03,
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 10px 10px -5px rgba(0, 0, 0, 0.1)',
              }}
              transition={{ duration: 0.3 }}
            >
              <div className="absolute inset-0 bg-black/10 backdrop-blur-sm" />
              <div className="absolute top-0 end-0 -mt-4 -me-4 w-24 h-24 bg-white/20 rounded-full blur-2xl" />
              <div className="relative flex flex-col items-center gap-3 text-center z-10">
                <div className="p-3 bg-white/20 rounded-full backdrop-blur-md border border-white/30 shadow-inner">
                  <FiMapPin className="text-2xl lg:text-3xl" />
                </div>
                <h3 className="text-sm md:text-base lg:text-lg font-bold tracking-wide leading-snug">
                  {t('service_areas.cities.' + city)}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
