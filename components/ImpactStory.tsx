import React from 'react';
import { Quote, PlayCircle } from 'lucide-react';
import { IMPACT_STORY_DATA } from '../constants';
import { useLanguage } from '../context/LanguageContext';

export const ImpactStory: React.FC = () => {
  const { t, language, isRtl } = useLanguage();

  return (
    <section id="stories" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-dark rounded-3xl overflow-hidden shadow-2xl">
          <div className={`grid md:grid-cols-2 ${isRtl ? '' : 'flex-row-reverse'}`}>
            <div className="relative h-96 md:h-auto group cursor-pointer">
              <img src={IMPACT_STORY_DATA.image} alt="" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/20 backdrop-blur-sm p-4 rounded-full group-hover:scale-110 transition-transform duration-300"><PlayCircle size={48} className="text-white" /></div>
              </div>
            </div>

            <div className={`p-10 md:p-16 flex flex-col justify-center text-white relative ${isRtl ? 'text-right' : 'text-left'}`}>
              <Quote className={`absolute top-10 ${isRtl ? 'left-10' : 'right-10'} text-brand-blue/20 w-32 h-32 -z-0 transform ${isRtl ? '-scale-x-100' : ''}`} />
              <div className="relative z-10">
                <span className="inline-block px-4 py-1.5 rounded-full bg-brand-orange/20 text-brand-orange font-bold text-sm mb-6 font-cairo">{language === 'ar' ? 'قصة أثر' : 'Impact Story'}</span>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">{language === 'ar' ? IMPACT_STORY_DATA.title : 'When Donation Turns to Life'}</h2>
                <p className="text-slate-300 text-lg leading-relaxed mb-8 font-cairo">{language === 'ar' ? IMPACT_STORY_DATA.description : 'In northern Idlib, Layla dreamed of a school. Today, thanks to you, she studies in Al-Amal school.'}</p>
                <div className={`border-${isRtl ? 'r' : 'l'}-4 border-brand-green ${isRtl ? 'pr' : 'pl'}-6 py-2 bg-white/5 rounded-lg`}>
                  <p className="text-xl font-medium text-white italic font-cairo">"{language === 'ar' ? IMPACT_STORY_DATA.quote : 'I dreamed of a pen and a notebook, today I have a whole school.'}"</p>
                  <p className="mt-4 text-brand-blue font-bold text-sm font-cairo">— {language === 'ar' ? IMPACT_STORY_DATA.author : 'Layla - 9 Years Old'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};