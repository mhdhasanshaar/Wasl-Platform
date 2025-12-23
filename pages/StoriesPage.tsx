import React from 'react';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { IMPACT_STORIES } from '../constants';
import { PlayCircle, ArrowLeft, ArrowRight, TrendingUp } from 'lucide-react';
import { Button } from '../components/Button';
import { Reveal } from '../components/Reveal';
import { useLanguage } from '../context/LanguageContext';

export const StoriesPage: React.FC = () => {
  const { t, language, isRtl } = useLanguage();

  const getStoryTitle = (id: string, defaultTitle: string) => {
    if (language === 'ar') return defaultTitle;
    switch(id) {
      case '1': return 'Reviving Education';
      case '2': return 'From Tents to Dignity';
      case '3': return 'The Lifeline';
      default: return defaultTitle;
    }
  };

  const getStoryDesc = (id: string, defaultDesc: string) => {
    if (language === 'ar') return defaultDesc;
    switch(id) {
      case '1': return 'Classrooms transformed from rubble and darkness into modern, heated rooms equipped with everything a student needs.';
      case '2': return 'After years of suffering in tents, families were moved to a housing complex that provides privacy, warmth, and safety.';
      case '3': return 'A parched land where residents walked miles for water has turned into a green oasis pumping life to the entire village.';
      default: return defaultDesc;
    }
  };

  const getStoryStatLabel = (id: string, defaultLabel: string) => {
    if (language === 'ar') return defaultLabel;
    switch(id) {
      case '1': return 'Students returned to school';
      case '2': return 'Families received their keys';
      case '3': return 'Liters of water daily';
      default: return defaultLabel;
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero */}
      <div className="bg-brand-dark text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <Reveal>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">{t('stories_hero_title')}</h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto font-cairo leading-relaxed">
              {t('stories_hero_subtitle')}
            </p>
          </Reveal>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-32">
        {IMPACT_STORIES.map((story, index) => (
          <Reveal key={story.id}>
            <div className="flex flex-col gap-12 items-center">
              
              {/* Top: Description & Title */}
              <div className="text-center max-w-3xl">
                <span className="inline-block px-4 py-1.5 rounded-full bg-brand-blue/10 text-brand-blue font-bold text-sm mb-4">
                  {t('stories_success_story')} #{story.id}
                </span>
                <h2 className="text-3xl md:text-5xl font-bold text-brand-dark mb-6">
                  {getStoryTitle(story.id, story.title)}
                </h2>
                <p className="text-slate-600 text-lg leading-relaxed font-cairo">
                  {getStoryDesc(story.id, story.description)}
                </p>
              </div>

              {/* Middle: The Slider */}
              <div className="w-full shadow-2xl rounded-2xl overflow-hidden">
                 <BeforeAfterSlider beforeImage={story.imageBefore} afterImage={story.imageAfter} />
              </div>

              {/* Bottom: Stats & Action */}
              <div className="w-full flex flex-col md:flex-row justify-between items-center gap-6 bg-white p-6 md:p-8 rounded-2xl border border-slate-100 shadow-sm">
                 
                 <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-brand-green/10 rounded-full flex items-center justify-center text-brand-green">
                      <TrendingUp size={32} />
                    </div>
                    <div className={isRtl ? 'text-right' : 'text-left'}>
                      <div className="text-3xl font-bold text-brand-green">{story.stat}</div>
                      <div className="text-slate-500 font-medium font-cairo">{getStoryStatLabel(story.id, story.statLabel)}</div>
                    </div>
                 </div>

                 <div className="h-px md:h-12 w-full md:w-px bg-slate-200"></div>

                 <div className="flex gap-4">
                    <Button variant="ghost" className="gap-2 text-slate-600 hover:text-brand-blue">
                        <PlayCircle size={20} />
                        {t('stories_video_doc')}
                    </Button>
                    <Button variant="primary" className="gap-2">
                        {t('stories_contribute_new')}
                        {isRtl ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
                    </Button>
                 </div>

              </div>

            </div>
          </Reveal>
        ))}
      </div>
      
      {/* Bottom CTA */}
      <div className="bg-white py-20 border-t border-slate-100 text-center">
        <Reveal>
          <h2 className="text-3xl font-bold text-slate-800 mb-6">{t('stories_ready_title')}</h2>
          <Button size="lg" className="shadow-xl shadow-brand-green/30 px-10">
            {t('stories_cta_btn')}
          </Button>
        </Reveal>
      </div>

    </div>
  );
};