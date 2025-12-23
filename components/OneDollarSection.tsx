import React from 'react';
import { ArrowLeft, ArrowRight, CalendarHeart } from 'lucide-react';
import { Button } from './Button';
import { useLanguage } from '../context/LanguageContext';

export const OneDollarSection: React.FC = () => {
  const { t, isRtl } = useLanguage();

  return (
    <section className="relative w-full py-24 md:py-32 overflow-hidden bg-slate-900">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1520423465871-086364696886?q=80&w=1920&auto=format&fit=crop"
          alt="Hope"
          className="w-full h-full object-cover object-[25%_center] md:object-[center_20%]"
        />
        <div className={`absolute inset-0 bg-gradient-to-l from-slate-900 via-slate-900/90 to-transparent ${!isRtl && 'rotate-180'}`}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <div className={`max-w-2xl ${isRtl ? 'text-right' : 'text-left'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-orange/20 text-brand-orange border border-brand-orange/30 mb-8 backdrop-blur-sm">
            <CalendarHeart size={18} />
            <span className="font-bold text-sm">{t('one_dollar_badge')}</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight drop-shadow-lg font-sans">
            {t('one_dollar_title')} <br />
            <span className="text-brand-green">{t('one_dollar_subtitle')}</span>
          </h2>

          <p className="text-lg text-slate-300 mb-10 leading-relaxed font-cairo max-w-xl">
            {t('one_dollar_desc')}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="primary" size="lg" className="shadow-brand-green/20 shadow-2xl text-lg px-8 py-4">
              {t('one_dollar_btn')}
              {isRtl ? <ArrowLeft className="mr-2 h-6 w-6" /> : <ArrowRight className="ml-2 h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};