import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { COMPANY } from '../constants';
import { useLanguage } from '../context/LanguageContext';

export default function WhatsappButton() {
  const { t, isRtl } = useLanguage();
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className={`fixed bottom-6 z-50 transition-all duration-300 ${isRtl ? 'left-6' : 'right-6'}`}>
      <motion.div
        className={`absolute bottom-full mb-2 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-sm whitespace-nowrap pointer-events-none ${
          isRtl ? 'left-0' : 'right-0'
        }`}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: showTooltip ? 1 : 0, y: showTooltip ? 0 : 5 }}
      >
        {t('whatsapp_tooltip')}
      </motion.div>
      <motion.a
        href={COMPANY.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="pulse-ring relative flex items-center justify-center w-14 h-14 rounded-full bg-green-500 text-white shadow-lg hover:bg-green-600 transition-colors cursor-pointer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp className="text-2xl relative z-10" />
      </motion.a>
    </div>
  );
}
