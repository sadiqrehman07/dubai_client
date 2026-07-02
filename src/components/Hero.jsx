import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiPhone, FiShield, FiDollarSign, FiClock, FiHeadphones } from 'react-icons/fi';
import { FaTruck } from 'react-icons/fa';
import { COMPANY, HERO_FEATURES } from '../constants';
import { HERO_BG } from '../constants/images';
import { useLanguage } from '../context/LanguageContext';

const ICON_MAP = {
  shield: FiShield,
  price: FiDollarSign,
  clock: FiClock,
  support: FiHeadphones,
};

const HERO_BG_URL = HERO_BG;

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);
  const { t } = useLanguage();

  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const x = ((e.clientX - centerX) / rect.width) * 10;
    const y = ((e.clientY - centerY) / rect.height) * 10;
    setMousePos({ x, y });
  };

  const getFeatureKey = (icon) => {
    switch (icon) {
      case 'shield': return 'hero.licensed_movers';
      case 'price': return 'hero.affordable_pricing';
      case 'clock': return 'hero.same_day_service';
      case 'support': return 'hero.support_24_7';
      default: return '';
    }
  };

  return (
    <section
      id="home"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${HERO_BG_URL})` }}
        animate={{ scale: [1, 1.08] }}
        transition={{ duration: 15, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
      />
      <div className="absolute inset-0 bg-black/60 dark:bg-black/70" />

      {/* Floating shapes */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="floating-shape absolute w-16 h-16 border border-orange-500/20 rounded-lg"
          style={{
            left: `${10 + i * 15}%`,
            animationDelay: `${i * 3}s`,
            animationDuration: `${18 + i * 2}s`,
          }}
        />
      ))}

      {/* Moving truck */}
      <div className="absolute bottom-20 left-0 truck-cross pointer-events-none">
        <FaTruck className="text-4xl text-orange-500/20" />
      </div>

      <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center pt-24 pb-16">
        <div
          style={{
            transform: `translate(${mousePos.x}px, ${mousePos.y}px)`,
            transition: 'transform 0.3s ease-out',
          }}
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 mb-2">
            <motion.h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight"
              initial={{ x: -350, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1.8, ease: 'easeInOut' }}
            >
              {t('hero.title_part1')}
            </motion.h1>
            <motion.h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-orange-400 tracking-tight"
              initial={{ x: 350, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1.8, ease: 'easeInOut' }}
            >
              {t('hero.title_part2')}
            </motion.h1>
          </div>

          <motion.div
            className="h-1 bg-orange-500 mx-auto mb-6 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: 200 }}
            transition={{ duration: 1, delay: 1.8, ease: 'easeInOut' }}
          />

          <motion.p
            className="text-lg md:text-xl text-slate-200 max-w-2xl mx-auto mb-2"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 2.3 }}
          >
            {t('hero.tagline')}
          </motion.p>
          <motion.p
            className="text-sm md:text-base text-slate-400 mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 2.5 }}
          >
            {t('hero.subtagline')}
          </motion.p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <motion.a
              href="#contact"
              className="btn-glow px-8 py-4 rounded-full bg-orange-500 text-white font-bold text-lg hover:bg-orange-600 orange-glow cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.8, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
            >
              {t('hero.get_quote')}
            </motion.a>
            <motion.a
              href={`tel:${COMPANY.phone}`}
              className="btn-glow flex items-center gap-2 px-8 py-4 rounded-full border-2 border-white text-white font-bold text-lg hover:bg-white/10 cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3.1, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
            >
              <FiPhone />
              {t('hero.call_now')}
            </motion.a>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {HERO_FEATURES.map((feature, i) => {
            const Icon = ICON_MAP[feature.icon];
            return (
              <motion.div
                key={feature.label}
                className="glass rounded-2xl px-4 py-5 flex flex-col items-center gap-2"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 3.4 + i * 0.15 }}
              >
                <Icon className="text-2xl text-orange-400" />
                <span className="text-white text-sm font-medium text-center">{t(getFeatureKey(feature.icon))}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
