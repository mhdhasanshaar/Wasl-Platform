import React, { useState } from 'react';
import { CheckCircle, CreditCard, Heart, ChevronDown, ChevronUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const StepCard: React.FC<{ icon: React.ReactNode; title: string; desc: string; number: string; isRtl: boolean }> = ({ icon, title, desc, number, isRtl }) => (
  <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative overflow-hidden">
    <div className={`absolute ${isRtl ? '-left-4' : '-right-4'} -top-4 text-9xl font-bold text-slate-50 opacity-50 z-0 font-sans`}>{number}</div>
    <div className="relative z-10">
      <div className="w-16 h-16 bg-brand-blue/10 text-brand-blue rounded-full flex items-center justify-center mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-800 mb-3">{title}</h3>
      <p className="text-slate-500 font-cairo leading-relaxed">{desc}</p>
    </div>
  </div>
);

export const GuidePage: React.FC = () => {
  const { t, isRtl, language } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: language === 'ar' ? 'كيف أضمن وصول تبرعي؟' : 'How do I ensure my donation reaches?',
      answer: language === 'ar' ? 'نحن نتبع سياسة شفافية صارمة. يتم توثيق كل مشروع بالفيديو والصور.' : 'We follow a strict transparency policy. Every project is documented with videos and photos.'
    },
    {
      question: language === 'ar' ? 'هل أحصل على إيصال ضريبي؟' : 'Do I get a tax receipt?',
      answer: language === 'ar' ? 'نعم، منظمة وصل مسجلة رسمياً، ونصدر إيصالات تبرع رسمية مقبولة.' : 'Yes, Wasl is officially registered, and we issue official donation receipts accepted for tax purposes.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-brand-dark mb-4">{t('guide_title')}</h1>
          <p className="text-slate-600 font-cairo">{t('guide_subtitle')}</p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          <StepCard 
            number="01"
            icon={<Heart size={32} />}
            title={t('guide_step1_title')}
            desc={t('guide_step1_desc')}
            isRtl={isRtl}
          />
          <StepCard 
            number="02"
            icon={<CreditCard size={32} />}
            title={t('guide_step2_title')}
            desc={t('guide_step2_desc')}
            isRtl={isRtl}
          />
          <StepCard 
            number="03"
            icon={<CheckCircle size={32} />}
            title={t('guide_step3_title')}
            desc={t('guide_step3_desc')}
            isRtl={isRtl}
          />
        </div>

        {/* FAQ */}
        <div>
          <h2 className="text-2xl font-bold text-brand-dark mb-8 text-center">{t('guide_faq_title')}</h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                <button 
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className={`w-full flex items-center justify-between p-6 focus:outline-none ${isRtl ? 'text-right' : 'text-left'}`}
                >
                  <span className="font-bold text-slate-800 text-lg">{faq.question}</span>
                  {openFaq === index ? <ChevronUp className="text-brand-blue" /> : <ChevronDown className="text-slate-400" />}
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-6 pt-0 text-slate-600 font-cairo leading-relaxed border-t border-slate-50 mt-2">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};