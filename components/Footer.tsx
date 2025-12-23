import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, ShieldCheck, Lock, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export const Footer: React.FC = () => {
  const { t, language, isRtl } = useLanguage();
  
  return (
    <footer className="bg-[#0a0e14] text-white border-t border-slate-900 font-cairo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="space-y-6">
             <div className="flex items-center gap-2">
              <span className="text-2xl font-bold font-sans">
                {language === 'ar' ? 'وصل' : 'Wasl'}<span className="text-brand-green">.</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              {t('footer_desc')}
            </p>
          </div>

          <div>
            <h4 className={`text-lg font-bold mb-6 text-white relative inline-block after:content-[''] after:absolute after:-bottom-2 after:w-8 after:h-1 after:bg-brand-green after:rounded-full ${isRtl ? 'after:right-0' : 'after:left-0'}`}>
              {t('footer_quick_links')}
            </h4>
            <ul className="space-y-3">
              <li><Link to="/projects" className="text-slate-400 hover:text-brand-green transition-colors duration-300 block hover:translate-x-1 transform transition-transform">{t('nav_projects')}</Link></li>
              <li><Link to="/stories" className="text-slate-400 hover:text-brand-green transition-colors duration-300 block hover:translate-x-1 transform transition-transform">{t('nav_stories')}</Link></li>
              <li><Link to="/guide" className="text-slate-400 hover:text-brand-green transition-colors duration-300 block hover:translate-x-1 transform transition-transform">{t('nav_guide')}</Link></li>
              <li><Link to="/transparency" className="text-slate-400 hover:text-brand-green transition-colors duration-300 block hover:translate-x-1 transform transition-transform">{t('nav_transparency')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className={`text-lg font-bold mb-6 text-white relative inline-block after:content-[''] after:absolute after:-bottom-2 after:w-8 after:h-1 after:bg-brand-green after:rounded-full ${isRtl ? 'after:right-0' : 'after:left-0'}`}>
              {t('footer_contact')}
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-slate-400 group">
                <MapPin className="flex-shrink-0 mt-1 text-brand-green" size={18} />
                <span>{language === 'ar' ? 'سوريا، دمشق، منطقة عين الكرش' : 'Syria, Damascus, Ain Al-Kirsh'}</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400 group">
                <Phone className="flex-shrink-0 text-brand-green" size={18} />
                <span dir="ltr">+963 999 999 999</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400 group">
                <Mail className="flex-shrink-0 text-brand-green" size={18} />
                <span>support@wasl.org</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className={`text-lg font-bold mb-6 text-white relative inline-block after:content-[''] after:absolute after:-bottom-2 after:w-8 after:h-1 after:bg-brand-green after:rounded-full ${isRtl ? 'after:right-0' : 'after:left-0'}`}>
              {t('footer_newsletter')}
            </h4>
            <p className="text-slate-400 mb-4 text-sm leading-relaxed">
              {language === 'ar' ? 'انضم لمجتمعنا.. اشترك لتصلك تقارير دورية.' : 'Join our community.. subscribe for periodic reports.'}
            </p>
            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder={language === 'ar' ? 'بريدك الإلكتروني' : 'Your Email'} 
                className="w-full px-4 py-3 rounded-lg bg-[#151b23] border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green text-sm"
              />
              <button className="w-full py-3 rounded-lg bg-brand-green text-white font-bold hover:bg-emerald-600 transition-colors">
                {t('footer_subscribe')}
              </button>
            </form>
          </div>
        </div>

        <div className={`pt-8 border-t border-slate-900/50 flex flex-col md:flex-row justify-between items-center gap-6 ${!isRtl && 'md:flex-row-reverse'}`}>
          <p className="text-slate-500 text-sm">{t('footer_rights')}</p>
          <div className="flex items-center gap-6 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
             <div className="flex items-center gap-2 group cursor-default">
                <Lock size={16} className="text-brand-green" />
                <span className="text-xs font-bold text-slate-300">SSL Secure</span>
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
};