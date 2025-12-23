import React from 'react';
import { MapPin, Smartphone, ShieldCheck } from 'lucide-react';
import { Reveal } from './Reveal';
import { useLanguage } from '../context/LanguageContext';

export const Features: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4">{t('features_title')}</h2>
            <p className="text-slate-600 max-w-2xl mx-auto font-cairo">
              {t('features_subtitle')}
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-10">
          <Reveal delay={0.1}>
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group cursor-default transform hover:-translate-y-2 h-full">
              <div className="w-14 h-14 bg-blue-100 text-brand-blue rounded-xl flex items-center justify-center mb-6 group-hover:rotate-6 group-hover:scale-110 transition-transform duration-300">
                <MapPin size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-brand-blue transition-colors">{t('feat1_title')}</h3>
              <p className="text-slate-500 leading-relaxed font-cairo">{t('feat1_desc')}</p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group cursor-default transform hover:-translate-y-2 h-full">
              <div className="w-14 h-14 bg-green-100 text-brand-green rounded-xl flex items-center justify-center mb-6 group-hover:rotate-6 group-hover:scale-110 transition-transform duration-300">
                <Smartphone size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-brand-green transition-colors">{t('feat2_title')}</h3>
              <p className="text-slate-500 leading-relaxed font-cairo">{t('feat2_desc')}</p>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group cursor-default transform hover:-translate-y-2 h-full">
              <div className="w-14 h-14 bg-orange-100 text-brand-orange rounded-xl flex items-center justify-center mb-6 group-hover:rotate-6 group-hover:scale-110 transition-transform duration-300">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-brand-orange transition-colors">{t('feat3_title')}</h3>
              <p className="text-slate-500 leading-relaxed font-cairo">{t('feat3_desc')}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};