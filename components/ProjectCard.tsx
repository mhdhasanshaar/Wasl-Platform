import React, { useEffect, useState, useRef } from 'react';
import { Clock, Users, Flame } from 'lucide-react';
import { Project, ProjectCategory } from '../types';
import { Button } from './Button';
import { Reveal } from './Reveal';
import { useLanguage } from '../context/LanguageContext';

interface ProjectCardProps {
  project: Project & { titleEn?: string };
  onDonate?: (project: Project) => void;
  index?: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onDonate, index = 0 }) => {
  const { t, language, isRtl } = useLanguage();
  const percentage = Math.min(100, Math.round((project.raised / project.goal) * 100));
  const [width, setWidth] = useState(0);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setTimeout(() => setWidth(percentage), 300);
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    if (barRef.current) observer.observe(barRef.current);
    return () => observer.disconnect();
  }, [percentage]);

  const getTranslatedCategory = (cat: string) => {
    if (language === 'en') {
       switch(cat) {
         case 'تعليم': return 'Education';
         case 'صحة': return 'Health';
         case 'إيواء': return 'Shelter';
         case 'غذاء': return 'Food';
         case 'إغاثة عاجلة': return 'Urgent Relief';
         default: return cat;
       }
    }
    return cat;
  };

  const displayTitle = language === 'en' && project.titleEn ? project.titleEn : project.title;

  return (
    <Reveal delay={index * 0.1} className="h-full">
      <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-100 flex flex-col h-full group relative transform hover:-translate-y-2">
        {project.isUrgent && (
          <div className={`absolute top-0 z-20 ${isRtl ? 'right-0' : 'left-0'}`}>
              <span className={`bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-bl-lg flex items-center gap-1 shadow-md animate-pulse ${!isRtl && 'rounded-bl-none rounded-br-lg'}`}>
                  <Flame size={12} fill="currentColor" />
                  {t('urgent_tag')}
              </span>
          </div>
        )}
        
        <div className="relative h-48 overflow-hidden">
          <img src={project.image} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
          <div className={`absolute top-4 ${isRtl ? 'left-4' : 'right-4'}`}>
            <span className="px-3 py-1 rounded-full text-xs font-bold font-cairo shadow-sm bg-blue-100 text-blue-700">
              {getTranslatedCategory(project.category)}
            </span>
          </div>
        </div>
        
        <div className={`p-6 flex flex-col flex-grow ${isRtl ? 'text-right' : 'text-left'}`}>
          <h3 className="text-xl font-bold text-slate-800 mb-3 line-clamp-2 min-h-[3.5rem] leading-snug group-hover:text-brand-blue transition-colors">
            {displayTitle}
          </h3>
          
          <div className="mb-4" ref={barRef}>
            <div className="flex justify-between text-sm text-slate-500 mb-2 font-medium font-cairo">
              <span>{language === 'ar' ? 'تم جمع: ' : 'Raised: '}<span className="text-brand-green font-bold text-base">${project.raised.toLocaleString()}</span></span>
              <span>{language === 'ar' ? 'الهدف: ' : 'Goal: '}${project.goal.toLocaleString()}</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
              <div 
                className={`h-2.5 rounded-full transition-all duration-[1500ms] ease-out relative ${project.isUrgent ? 'bg-red-500' : 'bg-brand-green'}`}
                style={{ width: `${width}%` }}
              >
                  <div className="absolute inset-0 bg-white/30 w-full h-full animate-[pulse_2s_infinite]"></div>
              </div>
            </div>
            <div className={`mt-1 text-xs font-bold font-cairo ${project.isUrgent ? 'text-red-500' : 'text-brand-green'} ${isRtl ? 'text-left' : 'text-right'}`}>
                {percentage}%
            </div>
          </div>

          <div className="flex items-center justify-between text-slate-500 text-sm mb-6 pt-4 border-t border-slate-50 font-cairo">
            <div className="flex items-center gap-1.5">
              <Clock size={16} />
              <span>{t('days_left').replace('{n}', project.daysLeft.toString())}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Users size={16} />
              <span>{t('donors_count').replace('{n}', project.donorsCount.toString())}</span>
            </div>
          </div>

          <div className="mt-auto">
            <Button fullWidth variant={project.isUrgent ? 'primary' : 'outline'} onClick={() => onDonate?.(project)}>
              {t('donate_now')}
            </Button>
          </div>
        </div>
      </div>
    </Reveal>
  );
};