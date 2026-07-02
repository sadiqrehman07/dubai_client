import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPhone, FiMail, FiFacebook, FiSend, FiCheck, FiMapPin } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { COMPANY } from '../constants';
import { submitQuote } from '../utils/submitQuote';
import { useLanguage } from '../context/LanguageContext';

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  email: '',
  serviceType: '',
  movingFrom: '',
  movingTo: '',
  message: '',
};

export default function Contact() {
  const { t, isRtl, showToast } = useLanguage();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [ripple, setRipple] = useState(null);

  const validate = () => {
    const newErrors = {};
    if (!form.fullName.trim()) newErrors.fullName = t('validation.fullName');
    if (!form.phone.trim()) newErrors.phone = t('validation.phone');
    if (!form.email.trim()) {
      newErrors.email = t('validation.email');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = t('validation.email_invalid');
    }
    if (!form.serviceType) newErrors.serviceType = t('validation.serviceType');
    if (!form.movingFrom.trim()) newErrors.movingFrom = t('validation.movingFrom');
    if (!form.movingTo.trim()) newErrors.movingTo = t('validation.movingTo');
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleRipple = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setRipple({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    setTimeout(() => setRipple(null), 600);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    handleRipple(e);
    if (!validate()) return;

    setLoading(true);
    setErrors({});
    try {
      await submitQuote(form);
      setShowSuccess(true);
      showToast(t('contact.success_msg'));
      setForm(INITIAL_FORM);
    } catch {
      setErrors({ submit: t('validation.submit_error') });
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (field) =>
    `w-full px-4 py-3 rounded-xl border bg-white dark:bg-slate-800 text-slate-900 dark:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 ${
      errors[field] ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'
    }`;

  const getLocalizedServiceTypes = () => [
    { value: 'Moving', label: t('services.moving') },
    { value: 'Packing', label: t('services.packing') },
    { value: 'Shifting', label: t('services.shifting') },
    { value: 'Re Fixing', label: t('services.refixing') },
    { value: 'Residential', label: t('services.residential') },
    { value: 'Commercial', label: t('services.commercial') },
    { value: 'Apartment', label: t('services.apartment') }
  ];

  return (
    <section id="contact" className="py-20 lg:py-28 bg-slate-50 dark:bg-slate-800/40 transition-colors duration-300">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-widest block mb-2">
            {t('contact.tag')}
          </span>
          <h2 className="section-title text-slate-900 dark:text-white">{t('contact.title')}</h2>
          <p className="section-subtitle mt-4">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div className="space-y-6">
            <div className="flex items-center gap-4 p-6 rounded-2xl bg-white dark:bg-slate-900 shadow-lg border border-slate-100 dark:border-slate-800">
              <div className="w-14 h-14 rounded-xl bg-orange-500/10 flex items-center justify-center flex-shrink-0">
                <FiPhone className="text-2xl text-orange-500" />
              </div>
              <div className="text-start">
                <p className="text-slate-500 dark:text-slate-400 text-sm">{t('contact.phone')}</p>
                <a
                  href={`tel:${COMPANY.phone}`}
                  className="text-lg font-bold text-slate-900 dark:text-white hover:text-orange-500 transition-colors"
                >
                  {COMPANY.phone}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 p-6 rounded-2xl bg-white dark:bg-slate-900 shadow-lg border border-slate-100 dark:border-slate-800">
              <div className="w-14 h-14 rounded-xl bg-orange-500/10 flex items-center justify-center flex-shrink-0">
                <FiMail className="text-2xl text-orange-500" />
              </div>
              <div className="text-start">
                <p className="text-slate-500 dark:text-slate-400 text-sm">{t('contact.email')}</p>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="text-lg font-bold text-slate-900 dark:text-white hover:text-orange-500 transition-colors break-all"
                >
                  {COMPANY.email}
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <a
                href={COMPANY.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glow flex items-center justify-center gap-2 p-4 rounded-2xl bg-blue-600 text-white font-semibold hover:bg-blue-700 text-sm"
              >
                <FiFacebook className="text-lg" />
                {t('contact.facebook')}
              </a>
              <a
                href={COMPANY.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glow flex items-center justify-center gap-2 p-4 rounded-2xl bg-green-500 text-white font-semibold hover:bg-green-600 text-sm"
              >
                <FaWhatsapp className="text-lg" />
                {t('contact.whatsapp')}
              </a>
            </div>

            <div className="relative rounded-2xl overflow-hidden shadow-lg h-64 lg:h-72 group">
              <img
                src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80"
                alt="Abu Dhabi skyline"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-start">
                <div className="flex items-center gap-2 text-white mb-3">
                  <FiMapPin className="text-orange-400" />
                  <span className="font-semibold">{t('contact.serving_all_uae')}</span>
                </div>
                <a
                  href={COMPANY.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500 text-white text-sm font-semibold hover:bg-orange-600 transition-colors"
                >
                  {t('contact.view_on_maps')}
                </a>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="p-8 rounded-2xl bg-white dark:bg-slate-900 shadow-xl border border-slate-100 dark:border-slate-800 space-y-5"
            noValidate
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="text-start">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  {t('contact.full_name')}
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  className={inputClass('fullName')}
                  placeholder={t('contact.full_name_placeholder')}
                />
                {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
              </div>
              <div className="text-start">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  {t('contact.phone_number')}
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className={inputClass('phone')}
                  placeholder={t('contact.phone_placeholder')}
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </div>
            </div>

            <div className="text-start">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                {t('contact.email_address')}
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className={inputClass('email')}
                placeholder={t('contact.email_placeholder')}
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>

            <div className="text-start">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                {t('contact.service_type')}
              </label>
              <select
                name="serviceType"
                value={form.serviceType}
                onChange={handleChange}
                className={inputClass('serviceType')}
              >
                <option value="">{t('contact.select_service')}</option>
                {getLocalizedServiceTypes().map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
              {errors.serviceType && (
                <p className="text-red-500 text-xs mt-1">{errors.serviceType}</p>
              )}
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div className="text-start">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  {t('contact.moving_from')}
                </label>
                <input
                  type="text"
                  name="movingFrom"
                  value={form.movingFrom}
                  onChange={handleChange}
                  className={inputClass('movingFrom')}
                  placeholder={t('contact.moving_from_placeholder')}
                />
                {errors.movingFrom && (
                  <p className="text-red-500 text-xs mt-1">{errors.movingFrom}</p>
                )}
              </div>
              <div className="text-start">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  {t('contact.moving_to')}
                </label>
                <input
                  type="text"
                  name="movingTo"
                  value={form.movingTo}
                  onChange={handleChange}
                  className={inputClass('movingTo')}
                  placeholder={t('contact.moving_to_placeholder')}
                />
                {errors.movingTo && (
                  <p className="text-red-500 text-xs mt-1">{errors.movingTo}</p>
                )}
              </div>
            </div>

            <div className="text-start">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                {t('contact.message')}
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={4}
                className={inputClass('message')}
                placeholder={t('contact.message_placeholder')}
              />
            </div>

            {errors.submit && (
              <p className="text-red-500 text-sm text-center">{errors.submit}</p>
            )}

            <div className="relative overflow-hidden rounded-xl">
              {ripple && (
                <span
                  className="absolute rounded-full bg-white/30 pointer-events-none animate-ripple"
                  style={{ left: ripple.x, top: ripple.y, width: 0, height: 0 }}
                />
              )}
              <motion.button
                type="submit"
                disabled={loading}
                className="btn-glow w-full flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-orange-500 text-white font-bold text-lg hover:bg-orange-600 disabled:opacity-70 orange-glow cursor-pointer"
                whileHover={{ scale: loading ? 1 : 1.02 }}
                whileTap={{ scale: loading ? 1 : 0.98 }}
              >
                <FiSend />
                {loading ? t('contact.submitting') : t('contact.get_free_quote')}
              </motion.button>
            </div>

            <p className="text-center text-slate-500 dark:text-slate-400 text-sm">
              {t('contact.need_instant')}{' '}
              <a href={`tel:${COMPANY.phone}`} className="text-orange-500 font-semibold hover:underline">
                {t('contact.call')} {COMPANY.phone}
              </a>
            </p>
          </form>
        </div>
      </div>

      <AnimatePresence>
        {showSuccess && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowSuccess(false)}
          >
            <motion.div
              className="bg-white dark:bg-slate-900 rounded-2xl p-8 max-w-md w-full text-center shadow-2xl border border-slate-100 dark:border-slate-800"
              initial={{ scale: 0.85, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <motion.div
                className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-500/10 flex items-center justify-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.15 }}
              >
                <FiCheck className="text-3xl text-green-500" />
              </motion.div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{t('contact.thank_you')}</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                {t('contact.success_msg')}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
                <a
                  href={`tel:${COMPANY.phone}`}
                  className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-orange-500 text-white font-semibold hover:bg-orange-600 transition-colors text-sm"
                >
                  <FiPhone />
                  {t('contact.call_now')}
                </a>
                <a
                  href={COMPANY.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-green-500 text-white font-semibold hover:bg-green-600 transition-colors text-sm"
                >
                  <FaWhatsapp />
                  {t('contact.whatsapp')}
                </a>
              </div>
              <button
                onClick={() => setShowSuccess(false)}
                className="text-slate-500 dark:text-slate-400 text-sm hover:text-orange-500 transition-colors cursor-pointer"
              >
                {t('contact.close')}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
