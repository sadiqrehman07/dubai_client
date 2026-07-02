import { motion } from 'framer-motion';
import {
  FiUsers,
  FiDollarSign,
  FiShield,
  FiPackage,
  FiHeadphones,
  FiZap,
} from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';

const ICON_MAP = {
  team: FiUsers,
  rates: FiDollarSign,
  damage: FiShield,
  packing: FiPackage,
  support: FiHeadphones,
  delivery: FiZap,
};

export default function WhyChooseUs() {
  const { t } = useLanguage();

  const getWhyChooseUs = () => [
    { icon: 'team', title: t('why_choose_us.team'), description: t('why_choose_us.team_desc') },
    { icon: 'rates', title: t('why_choose_us.rates'), description: t('why_choose_us.rates_desc') },
    { icon: 'damage', title: t('why_choose_us.damage'), description: t('why_choose_us.damage_desc') },
    { icon: 'packing', title: t('why_choose_us.packing'), description: t('why_choose_us.packing_desc') },
    { icon: 'support', title: t('why_choose_us.support'), description: t('why_choose_us.support_desc') },
    { icon: 'delivery', title: t('why_choose_us.delivery'), description: t('why_choose_us.delivery_desc') },
  ];

  return (
    <section className="py-20 lg:py-28 bg-slate-50 dark:bg-slate-800/50 transition-colors duration-300">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-widest block mb-2">
            {t('why_choose_us.tag')}
          </span>
          <h2 className="section-title text-slate-900 dark:text-white">
            {t('why_choose_us.title')}
          </h2>
          <p className="section-subtitle mt-4">
            {t('why_choose_us.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {getWhyChooseUs().map((item) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <motion.div
                key={item.title}
                className="group p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-700 text-center"
                whileHover={{
                  boxShadow: '0 0 30px rgba(249, 115, 22, 0.2)',
                  borderColor: '#f97316',
                }}
                transition={{ duration: 0.3 }}
              >
                <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-orange-500/10 flex items-center justify-center group-hover:bg-orange-500/20 transition-colors">
                  <Icon className="text-3xl text-orange-500" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
