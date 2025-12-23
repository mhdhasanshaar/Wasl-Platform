import React from 'react';
import { Users, MapPin, Bell, DollarSign, ArrowLeft, ArrowRight } from 'lucide-react';
import { NOTIFICATIONS } from '../constants';
import { Button } from '../components/Button';
import { useLanguage } from '../context/LanguageContext';

export const DashboardPage: React.FC = () => {
  const { t, language, isRtl } = useLanguage();

  return (
    <div className="bg-gray-50 min-h-screen pb-12">
      <div className="bg-brand-dark text-white pt-12 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-16 h-16 bg-brand-green rounded-full flex items-center justify-center text-2xl font-bold">
              A
            </div>
            <div className={isRtl ? 'text-right' : 'text-left'}>
              <h1 className="text-2xl font-bold">{t('dash_welcome').replace('{name}', language === 'ar' ? 'أحمد' : 'Ahmed')}</h1>
              <p className="text-slate-300 text-sm">{t('dash_member_since')}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16">
        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm flex items-center gap-4">
             <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
               <DollarSign size={24} />
             </div>
             <div className={isRtl ? 'text-right' : 'text-left'}>
               <p className="text-slate-500 text-sm font-bold">{t('dash_total_donations')}</p>
               <h3 className="text-2xl font-bold text-slate-800">$1,250</h3>
             </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm flex items-center gap-4">
             <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
               <Users size={24} />
             </div>
             <div className={isRtl ? 'text-right' : 'text-left'}>
               <p className="text-slate-500 text-sm font-bold">{t('dash_families_helped')}</p>
               <h3 className="text-2xl font-bold text-slate-800">12 {t('dash_families_unit')}</h3>
             </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm flex items-center gap-4">
             <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center">
               <MapPin size={24} />
             </div>
             <div className={isRtl ? 'text-right' : 'text-left'}>
               <p className="text-slate-500 text-sm font-bold">{t('dash_regions')}</p>
               <h3 className="text-2xl font-bold text-slate-800">3 {t('dash_regions_unit')}</h3>
             </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <h3 className={`text-xl font-bold text-slate-800 mb-4 flex items-center gap-2 ${isRtl ? '' : 'flex-row-reverse'}`}>
                {t('dash_map_title')}
                <MapPin size={20} className="text-brand-blue" />
              </h3>
              <div className="bg-blue-50 rounded-xl h-80 w-full relative overflow-hidden flex items-center justify-center border-2 border-dashed border-blue-200">
                <span className="text-blue-300 font-bold text-4xl select-none absolute">SYRIA MAP</span>
                <div className="absolute top-1/4 left-1/3 w-4 h-4 bg-red-500 rounded-full shadow-lg border-2 border-white animate-bounce">
                  <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-white text-xs px-2 py-1 rounded shadow text-slate-800 whitespace-nowrap">
                    {language === 'ar' ? 'إدلب' : 'Idlib'}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm">
               <div className="flex justify-between items-center mb-6">
                 <h3 className="text-xl font-bold text-slate-800">{t('dash_history_title')}</h3>
                 <button className="text-sm text-brand-blue font-bold">{t('dash_history_view_all')}</button>
               </div>
               <div className="space-y-4">
                 {[1,2].map((i) => (
                   <div key={i} className={`flex justify-between items-center p-4 bg-slate-50 rounded-xl ${isRtl ? '' : 'flex-row-reverse'}`}>
                      <div className={`flex items-center gap-3 ${isRtl ? '' : 'flex-row-reverse'}`}>
                        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-brand-green font-bold shadow-sm">$</div>
                        <div className={isRtl ? 'text-right' : 'text-left'}>
                          <p className="font-bold text-slate-800">{language === 'ar' ? 'كفالة تعليمية' : 'Education Sponsorship'}</p>
                          <p className="text-xs text-slate-500">{language === 'ar' ? '12 أكتوبر 2024' : 'Oct 12, 2024'}</p>
                        </div>
                      </div>
                      <span className="font-bold text-slate-700">$50.00</span>
                   </div>
                 ))}
               </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-2xl shadow-sm h-full">
               <h3 className={`text-xl font-bold text-slate-800 mb-6 flex items-center gap-2 ${isRtl ? '' : 'flex-row-reverse'}`}>
                 <Bell size={20} className="text-brand-orange" />
                 {t('dash_updates_title')}
               </h3>
               <div className="space-y-6 relative">
                 <div className={`absolute top-2 bottom-2 ${isRtl ? 'right-[9px]' : 'left-[9px]'} w-[2px] bg-slate-100`}></div>
                 {NOTIFICATIONS.map((notif) => (
                   <div key={notif.id} className={`relative ${isRtl ? 'pr-8' : 'pl-8'}`}>
                     <div className={`absolute ${isRtl ? 'right-0' : 'left-0'} top-1 w-5 h-5 rounded-full border-2 border-white shadow-sm ${notif.isRead ? 'bg-slate-300' : 'bg-brand-orange'}`}></div>
                     <div className={isRtl ? 'text-right' : 'text-left'}>
                       <p className="text-sm font-bold text-slate-800 leading-snug mb-1">
                         {language === 'ar' ? notif.text : 'New update for your school project'}
                       </p>
                       <span className="text-xs text-slate-400 font-cairo">{language === 'ar' ? notif.date : '2h ago'}</span>
                       {!notif.isRead && (
                         <Button size="sm" variant="ghost" className="mt-2 text-xs !py-1 h-auto text-brand-blue px-0 hover:bg-transparent">
                           {t('dash_watch_photos')} {isRtl ? <ArrowLeft size={12} className="mr-1" /> : <ArrowRight size={12} className="ml-1" />}
                         </Button>
                       )}
                     </div>
                   </div>
                 ))}
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};