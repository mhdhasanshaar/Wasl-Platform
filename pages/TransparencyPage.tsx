import React from 'react';
import { PARTNERS } from '../constants';
import { Download, ExternalLink, FileText } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const TransparencyPage: React.FC = () => {
  const { t, language, isRtl } = useLanguage();

  return (
    <div className="bg-white min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-brand-dark mb-4">{t('trans_title')}</h1>
          <p className="text-slate-600 max-w-2xl mx-auto font-cairo">
            {t('trans_subtitle')}
          </p>
        </div>

        {/* Financial Dashboard */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
            <h3 className="text-xl font-bold text-slate-800 mb-6">{t('trans_chart1_title')}</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1 font-bold text-slate-700">
                  <span>{t('trans_chart1_p1')}</span>
                  <span>92%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-3">
                  <div className="bg-brand-green h-3 rounded-full" style={{ width: '92%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1 font-bold text-slate-700">
                  <span>{t('trans_chart1_p2')}</span>
                  <span>5%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-3">
                  <div className="bg-brand-blue h-3 rounded-full" style={{ width: '5%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1 font-bold text-slate-700">
                  <span>{t('trans_chart1_p3')}</span>
                  <span>3%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-3">
                  <div className="bg-brand-orange h-3 rounded-full" style={{ width: '3%' }}></div>
                </div>
              </div>
            </div>
            <p className="text-xs text-slate-400 mt-6 font-cairo">{t('trans_chart1_note')}</p>
          </div>

          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 flex flex-col justify-center">
             <h3 className="text-xl font-bold text-slate-800 mb-6">{t('trans_chart2_title')}</h3>
             <div className="flex items-end justify-between h-48 gap-2 px-4">
                {[2021, 2022, 2023, 2024].map((year, i) => (
                   <div key={year} className="w-full bg-brand-blue rounded-t-lg relative" style={{ height: `${40 + (i*20)}%`, opacity: 0.3 + (i*0.2) }}>
                      <span className="absolute -top-6 w-full text-center text-xs font-bold text-slate-500">{year}</span>
                   </div>
                ))}
             </div>
          </div>
        </div>

        {/* Partners */}
        <div className="mb-20">
          <h2 className="text-2xl font-bold text-brand-dark mb-8">{t('trans_partners_title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PARTNERS.map((partner, idx) => (
              <div key={idx} className="flex items-center gap-4 p-6 border border-slate-100 rounded-xl hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center font-bold text-xl text-slate-400">
                  {partner.logo}
                </div>
                <div className={isRtl ? 'text-right' : 'text-left'}>
                  <h4 className="font-bold text-slate-800">{language === 'ar' ? partner.name : (partner.name === 'فريق ملهم التطوعي' ? 'Molham Team' : 'Banfsaj')}</h4>
                  <p className="text-sm text-brand-blue">{language === 'ar' ? partner.role : 'Field Partner'}</p>
                </div>
                <ExternalLink className={`${isRtl ? 'mr-auto' : 'ml-auto'} text-slate-300 w-4 h-4`} />
              </div>
            ))}
          </div>
        </div>

        {/* Reports Download */}
        <div className="bg-brand-dark text-white rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between gap-8">
           <div className={isRtl ? 'text-right' : 'text-left'}>
             <h2 className="text-2xl font-bold mb-2">{t('trans_reports_title')}</h2>
             <p className="text-slate-400 font-cairo">{t('trans_reports_desc')}</p>
           </div>
           <div className="flex gap-4">
             <button className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-6 py-3 rounded-xl transition-colors">
               <FileText size={20} />
               <span>Q1 2024</span>
               <Download size={16} />
             </button>
           </div>
        </div>
      </div>
    </div>
  );
};