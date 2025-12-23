import React, { useState, useEffect } from 'react';
import { Search, ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from './Button';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?q=80&w=1920&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1920&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1460500063983-994d4c27756c?q=80&w=1920&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1920&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=1920&auto=format&fit=crop"
];

export const Hero: React.FC = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { t, isRtl } = useLanguage();
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % HERO_IMAGES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
      {HERO_IMAGES.map((img, index) => (
        <div 
          key={index}
          className={`absolute inset-0 z-0 transition-opacity duration-1000 ease-in-out ${
            index === currentImageIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img src={img} alt="" className="w-full h-full object-cover" />
          <div className={`absolute inset-0 bg-gradient-to-r from-brand-dark/90 via-brand-dark/60 to-brand-dark/20 ${!isRtl && 'rotate-180'}`}></div>
        </div>
      ))}

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className={`max-w-2xl ${isRtl ? 'text-right' : 'text-left'}`}>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6 drop-shadow-lg">
            {t('hero_title_1')} <br/>
            <span className="text-brand-blue">{t('hero_title_2')}</span>{t('hero_title_3')}
          </h1>
          <p className="text-lg md:text-xl text-slate-200 mb-8 leading-relaxed max-w-xl font-cairo">
            {t('hero_subtitle')}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              variant="primary" 
              size="lg" 
              className="shadow-brand-green/30 shadow-xl"
              onClick={() => navigate('/projects')}
            >
              {t('hero_cta')}
              {isRtl ? <ArrowLeft className="mr-2 h-5 w-5" /> : <ArrowRight className="ml-2 h-5 w-5" />}
            </Button>
            
            <div className="relative flex-grow max-w-md">
              <input 
                type="text" 
                placeholder={t('hero_search')} 
                className={`w-full h-full py-3.5 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-blue font-cairo ${isRtl ? 'pl-4 pr-12' : 'pr-4 pl-12'}`}
              />
              <Search className={`absolute top-1/2 transform -translate-y-1/2 text-slate-300 h-5 w-5 ${isRtl ? 'right-4' : 'left-4'}`} />
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex gap-2">
        {HERO_IMAGES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentImageIndex(idx)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              idx === currentImageIndex ? 'bg-white w-6' : 'bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </section>
  );
};