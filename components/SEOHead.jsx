import { Helmet } from 'react-helmet-async';
import { COMPANY, SEO } from '../constants';
import { useLanguage } from '../context/LanguageContext';

export default function SEOHead() {
  const { language } = useLanguage();

  const seoTitle = language === 'ar'
    ? 'EasyShift Movers | أفضل شركة نقل أثاث في أبوظبي ودبي وجميرا'
    : SEO.title;

  const seoDescription = language === 'ar'
    ? 'خدمات نقل وتعبئة وشحن وتغيير مسكن احترافية في جميع أنحاء الإمارات. موفرز موثوقون في أبوظبي ودبي.'
    : SEO.description;

  const seoKeywords = language === 'ar'
    ? 'نقل أثاث أبوظبي, نقل أثاث دبي, شركات التعبئة الإمارات, خدمات ترحيل الأثاث, نقل عفش'
    : 'movers Abu Dhabi, movers Dubai, packing services UAE, relocation services, furniture moving';

  const schemaMarkup = {
    '@context': 'https://schema.org',
    '@type': 'MovingCompany',
    name: COMPANY.name,
    description: seoDescription,
    url: SEO.url,
    telephone: COMPANY.phone,
    email: COMPANY.email,
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'AE',
      addressRegion: 'Abu Dhabi',
    },
    areaServed: ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Al Ain', 'Fujairah', 'Ras Al Khaimah', 'Jumeirah'],
    priceRange: '$$',
    openingHours: 'Mo-Su 00:00-24:00',
    sameAs: [COMPANY.facebook],
  };

  return (
    <Helmet>
      <title>{seoTitle}</title>
      <meta name="description" content={seoDescription} />
      <meta name="keywords" content={seoKeywords} />
      <link rel="canonical" href={SEO.url} />

      <meta property="og:type" content="website" />
      <meta property="og:title" content={seoTitle} />
      <meta property="og:description" content={seoDescription} />
      <meta property="og:url" content={SEO.url} />
      <meta property="og:image" content={SEO.image} />
      <meta property="og:site_name" content={COMPANY.name} />
      <meta property="og:locale" content={language === 'ar' ? 'ar_AE' : 'en_AE'} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={seoTitle} />
      <meta name="twitter:description" content={seoDescription} />
      <meta name="twitter:image" content={SEO.image} />

      <script type="application/ld+json">{JSON.stringify(schemaMarkup)}</script>
    </Helmet>
  );
}
