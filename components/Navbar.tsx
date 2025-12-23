import React, { useState } from 'react';
import { Menu, X, Globe, Heart, User } from 'lucide-react';
import { Button } from './Button';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  
  const isLoggedIn = location.pathname.includes('dashboard');

  const toggleLanguage = () => {
    setLanguage(language === 'ar' ? 'en' : 'ar');
  };

  const isActive = (path: string) => location.pathname === path ? "text-brand-blue" : "text-slate-600 hover:text-brand-blue";

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm border-b border-slate-100 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center cursor-pointer group">
            <img 
              src="/logo.png" 
              alt="Wasl Platform" 
              className={`h-10 w-auto object-contain group-hover:scale-105 transition-transform duration-300 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
            <span className="text-2xl font-bold text-slate-800 group-hover:text-brand-blue transition-colors duration-300">
              {language === 'ar' ? 'وصل' : 'Wasl'}<span className="text-brand-green">.</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className={`hidden md:flex items-center space-x-8 ${language === 'ar' ? 'space-x-reverse' : 'space-x-8'}`}>
            <Link to="/projects" className={`font-medium transition-colors duration-200 ${isActive('/projects')}`}>{t('nav_projects')}</Link>
            <Link to="/stories" className={`font-medium transition-colors duration-200 ${isActive('/stories')}`}>{t('nav_stories')}</Link>
            <Link to="/transparency" className={`font-medium transition-colors duration-200 ${isActive('/transparency')}`}>{t('nav_transparency')}</Link>
            <Link to="/guide" className={`font-medium transition-colors duration-200 ${isActive('/guide')}`}>{t('nav_guide')}</Link>
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={toggleLanguage}
              className="flex items-center gap-1 text-slate-500 hover:text-brand-dark transition-colors px-2 py-1 rounded-lg hover:bg-slate-100"
            >
              <Globe size={18} />
              <span className="text-sm font-bold uppercase">{language === 'ar' ? 'EN' : 'عربي'}</span>
            </button>
            
            {isLoggedIn ? (
               <Button variant="outline" onClick={() => navigate('/dashboard')} className="gap-2 hover:-translate-y-0.5 transition-transform">
                 <User size={18} />
                 {t('nav_my_account')}
               </Button>
            ) : (
               <Button variant="ghost" onClick={() => navigate('/dashboard')} className="hover:-translate-y-0.5 transition-transform">
                 {t('nav_login')}
               </Button>
            )}

            <Button variant="primary" className="gap-2 animate-pulse-slow hover:animate-none hover:scale-105 transition-all shadow-lg shadow-brand-green/30" onClick={() => navigate('/projects')}>
              <Heart size={18} fill="currentColor" />
              {t('nav_fast_donate')}
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-500 hover:text-brand-dark p-2 transition-colors">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden bg-white border-t border-slate-100 overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-4 pt-2 pb-6 space-y-2">
          <Link to="/projects" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-md">{t('nav_projects')}</Link>
          <Link to="/stories" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-md">{t('nav_stories')}</Link>
          <Link to="/transparency" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-md">{t('nav_transparency')}</Link>
          <Link to="/guide" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-md">{t('nav_guide')}</Link>
          
          <div className="pt-4 border-t border-slate-100">
            <button onClick={toggleLanguage} className="flex items-center gap-2 w-full px-3 py-2 text-slate-700 font-bold">
              <Globe size={18} />
              {language === 'ar' ? 'English Language' : 'اللغة العربية'}
            </button>
          </div>

          <div className="pt-4 flex flex-col gap-3">
            <Button variant="outline" fullWidth onClick={() => { navigate('/dashboard'); setIsOpen(false); }}>{t('nav_my_account')}</Button>
            <Button variant="primary" fullWidth onClick={() => { navigate('/projects'); setIsOpen(false); }}>{t('nav_fast_donate')}</Button>
          </div>
        </div>
      </div>
    </nav>
  );
};