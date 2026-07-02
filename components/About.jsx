import { motion } from 'framer-motion';
import { FiTarget, FiEye, FiHeart } from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';
import { ABOUT_IMAGE } from '../constants/images';

export default function About() {
  const { t } = useLanguage();

  const getAboutDetails = () => [
    {
      icon: FiTarget,
      title: t('about.mission'),
      text: t('about.mission_text'),
    },
    {
      icon: FiEye,
      title: t('about.vision'),
      text: t('about.vision_text'),
    },
    {
      icon: FiHeart,
      title: t('about.values'),
      text: t('about.values_text'),
    },
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={ABOUT_IMAGE}
                alt={t('about.tag') + ' - EasyShift Movers'}
                loading="lazy"
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-orange-500 rounded-2xl -z-10 opacity-20" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-orange-500 rounded-full -z-10 opacity-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-orange-500 font-semibold text-sm uppercase tracking-widest">
              {t('about.tag')}
            </span>
            <h2 className="section-title mt-3 mb-6 text-slate-900 dark:text-white text-start">
              {t('about.title')}
            </h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4 text-start">
              {t('about.p1')}
            </p>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-8 text-start">
              {t('about.p2')}
            </p>

            <div className="space-y-6">
              {getAboutDetails().map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center">
                    <item.icon className="text-xl text-orange-500" />
                  </div>
                  <div className="text-start">
                    <h4 className="font-bold text-slate-900 dark:text-white mb-1">{item.title}</h4>
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
