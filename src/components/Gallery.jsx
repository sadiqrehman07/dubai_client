import { PhotoProvider, PhotoView } from 'react-photo-view';
import { motion } from 'framer-motion';
import 'react-photo-view/dist/react-photo-view.css';
import { useLanguage } from '../context/LanguageContext';
import { GALLERY_IMAGES } from '../constants/images';

export default function Gallery() {
  const { t } = useLanguage();

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-widest block mb-2">
            {t('gallery.tag')}
          </span>
          <h2 className="section-title text-slate-900 dark:text-white">
            {t('gallery.title')}
          </h2>
          <p className="section-subtitle mt-4">
            {t('gallery.subtitle')}
          </p>
        </div>

        <PhotoProvider>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
            {GALLERY_IMAGES.map((image, i) => (
              <motion.div
                key={image.alt + i}
                className="relative aspect-square rounded-2xl overflow-hidden cursor-pointer group shadow-lg border border-slate-100 dark:border-slate-800 bg-slate-100 dark:bg-slate-800"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 4) * 0.08, duration: 0.4 }}
              >
                <PhotoView src={image.src}>
                  <div className="w-full h-full relative overflow-hidden">
                    <img
                      src={image.src}
                      alt={t('gallery.alts.' + image.alt) || image.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                      <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity font-bold text-sm bg-orange-500/80 px-4 py-2 rounded-full backdrop-blur-sm">
                        {t('gallery.view')}
                      </span>
                    </div>
                  </div>
                </PhotoView>
              </motion.div>
            ))}
          </div>
        </PhotoProvider>
      </div>
    </section>
  );
}
