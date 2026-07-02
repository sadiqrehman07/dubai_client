import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { motion } from 'framer-motion';
import {
  FaTruck,
  FaBox,
  FaExchangeAlt,
  FaTools,
  FaHome,
  FaHouseUser,
  FaBuilding,
  FaCity,
} from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';
import { SERVICE_IMAGES } from '../constants/images';

const ICON_MAP = {
  truck: FaTruck,
  box: FaBox,
  shift: FaExchangeAlt,
  tools: FaTools,
  home: FaHome,
  house: FaHouseUser,
  building: FaBuilding,
  apartment: FaCity,
};

export default function Services() {
  const { t } = useLanguage();

  useEffect(() => {
    AOS.init({ duration: 800, once: true, offset: 80 });
  }, []);

  const getServices = () => [
    {
      title: t('services.moving'),
      description: t('services.moving_desc'),
      image: SERVICE_IMAGES.moving,
      icon: 'truck',
    },
    {
      title: t('services.packing'),
      description: t('services.packing_desc'),
      image: SERVICE_IMAGES.packing,
      icon: 'box',
    },
    {
      title: t('services.shifting'),
      description: t('services.shifting_desc'),
      image: SERVICE_IMAGES.shifting,
      icon: 'shift',
    },
    {
      title: t('services.refixing'),
      description: t('services.refixing_desc'),
      image: SERVICE_IMAGES.refixing,
      icon: 'tools',
    },
    {
      title: t('services.domestic'),
      description: t('services.domestic_desc'),
      image: SERVICE_IMAGES.domestic,
      icon: 'home',
    },
    {
      title: t('services.residential'),
      description: t('services.residential_desc'),
      image: SERVICE_IMAGES.residential,
      icon: 'house',
    },
    {
      title: t('services.commercial'),
      description: t('services.commercial_desc'),
      image: SERVICE_IMAGES.commercial,
      icon: 'building',
    },
    {
      title: t('services.apartment'),
      description: t('services.apartment_desc'),
      image: SERVICE_IMAGES.apartment,
      icon: 'apartment',
    },
  ];

  return (
    <section id="services" className="py-20 lg:py-28 bg-slate-50 dark:bg-slate-800/50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-widest">
            {t('services.tag')}
          </span>
          <h2 className="section-title mt-3 mb-4 text-slate-900 dark:text-white">
            {t('services.title')}
          </h2>
          <p className="section-subtitle">
            {t('services.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {getServices().map((service, i) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <motion.div
                key={service.title}
                data-aos="fade-up"
                data-aos-delay={i * 100}
                className="group bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-lg dark:shadow-slate-900/50 border border-slate-100 dark:border-slate-700"
                whileHover={{
                  y: -10,
                  boxShadow: '0 25px 50px -12px rgba(249, 115, 22, 0.25)',
                  borderColor: '#f97316',
                }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative h-48 overflow-hidden bg-slate-200 dark:bg-slate-800">
                  <motion.img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.4 }}
                  />
                  <div className="absolute top-4 end-4 w-12 h-12 rounded-xl bg-orange-500 flex items-center justify-center shadow-lg">
                    <Icon className="text-white text-xl" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
