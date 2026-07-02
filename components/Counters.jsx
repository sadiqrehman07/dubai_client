import { useEffect, useRef, useState } from 'react';
import CountUp from 'react-countup';
import { useLanguage } from '../context/LanguageContext';

export default function Counters() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const getCounters = () => [
    { end: 500, suffix: '+', label: t('counters.completed_moves') },
    { end: 100, suffix: '%', label: t('counters.satisfied_clients') },
    { end: 10, suffix: '+', label: t('counters.years_experience') },
    { end: 24, suffix: '/7', label: t('counters.support') },
  ];

  return (
    <section
      ref={ref}
      className="py-16 lg:py-20 bg-gradient-to-r from-orange-500 to-orange-600 dark:from-orange-600 dark:to-orange-700 transition-colors duration-300"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {getCounters().map((counter) => (
            <div key={counter.label} className="text-center text-white">
              <div className="text-4xl md:text-5xl lg:text-6xl font-black mb-2">
                {inView ? (
                  <CountUp end={counter.end} duration={2.5} suffix={counter.suffix} />
                ) : (
                  `0${counter.suffix}`
                )}
              </div>
              <p className="text-orange-100 font-medium text-sm md:text-base">{counter.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
