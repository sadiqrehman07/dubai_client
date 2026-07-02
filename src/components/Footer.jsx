import { FiMail, FiPhone, FiFacebook } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { COMPANY, NAV_LINKS } from '../constants';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t, isRtl } = useLanguage();
  const quickLinks = NAV_LINKS.filter((l) => l.label !== 'Home');

  const getLinkKey = (label) => {
    switch (label.toLowerCase()) {
      case 'home': return 'navbar.home';
      case 'services': return 'navbar.services';
      case 'areas': return 'navbar.areas';
      case 'about': return 'navbar.about';
      case 'gallery': return 'navbar.gallery';
      case 'testimonials': return 'navbar.testimonials';
      case 'contact': return 'navbar.contact';
      default: return 'navbar.' + label.toLowerCase();
    }
  };

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-slate-300 pt-16 pb-8 transition-colors duration-300">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12 text-start">
          <div>
            <div className="mb-4">
              <span className="text-orange-400 font-bold text-sm tracking-wider block">
                {t('hero.title_part1')}
              </span>
              <span className="text-white font-semibold text-xs tracking-wide">
                {t('hero.title_part2')}
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              {t('hero.tagline')}. {t('footer.tagline_extra')}
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">{t('footer.quick_links')}</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-orange-400 transition-colors text-sm"
                  >
                    {t(getLinkKey(link.label))}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">{t('navbar.services')}</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>{t('services.moving')}</li>
              <li>{t('services.packing')}</li>
              <li>{t('services.shifting')}</li>
              <li>{t('services.commercial')}</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">{t('footer.connect')}</h4>
            <div className="flex flex-col gap-3">
              <a
                href={COMPANY.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-400 hover:text-orange-400 transition-colors text-sm"
              >
                <FiFacebook className={`${isRtl ? 'ml-0.5' : ''}`} />
                {t('contact.facebook')}
              </a>
              <a
                href={COMPANY.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-400 hover:text-orange-400 transition-colors text-sm"
              >
                <FaWhatsapp className={`${isRtl ? 'ml-0.5' : ''}`} />
                {t('contact.whatsapp')}
              </a>
              <a
                href={`mailto:${COMPANY.email}`}
                className="flex items-center gap-2 text-slate-400 hover:text-orange-400 transition-colors text-sm break-all"
              >
                <FiMail className={`${isRtl ? 'ml-0.5' : ''}`} />
                {t('contact.email')}
              </a>
              <a
                href={`tel:${COMPANY.phone}`}
                className="flex items-center gap-2 text-slate-400 hover:text-orange-400 transition-colors text-sm"
              >
                <FiPhone className={`${isRtl ? 'ml-0.5' : ''}`} />
                {COMPANY.phone}
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} {t('footer.copyright')}
          </p>
        </div>
      </div>
    </footer>
  );
}
