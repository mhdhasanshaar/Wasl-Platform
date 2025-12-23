import React, { useState } from 'react';
import { X, CreditCard, Apple, CheckCircle, ShieldCheck, Heart, DollarSign } from 'lucide-react';
import { Project } from '../types';
import { Button } from './Button';
import { useLanguage } from '../context/LanguageContext';

interface DonationModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

const PRESET_AMOUNTS = [10, 50, 100, 200, 500];

export const DonationModal: React.FC<DonationModalProps> = ({ project, isOpen, onClose }) => {
  const { t, language, isRtl } = useLanguage();
  const [amount, setAmount] = useState<number | ''>(50);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple' | 'paypal'>('card');
  const [step, setStep] = useState<'details' | 'success'>('details');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen || !project) return null;

  const percentage = Math.min(100, Math.round((project.raised / project.goal) * 100));
  const remaining = project.goal - project.raised;

  const handleDonate = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep('success');
    }, 1500);
  };

  const resetAndClose = () => {
    setStep('details');
    setAmount(50);
    onClose();
  };

  const getTranslatedTitle = (title: string) => {
    if (language === 'ar') return title;
    if (title.includes('مدرسة')) return 'Restoring Al-Amal School';
    if (title.includes('أدوية')) return 'Cancer Medication Support';
    return 'Community Project';
  };

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-slate-900/75 backdrop-blur-sm transition-opacity" onClick={resetAndClose}></div>
      <div className="flex min-h-screen items-center justify-center p-4 text-center sm:p-0">
        <div className={`relative transform overflow-hidden rounded-2xl bg-white shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-4xl border border-slate-100 ${isRtl ? 'text-right' : 'text-left'}`}>
          
          <button onClick={resetAndClose} className={`absolute top-4 ${isRtl ? 'left-4' : 'right-4'} z-10 p-2 rounded-full bg-white/80 hover:bg-slate-100 text-slate-500`}>
            <X size={24} />
          </button>

          {step === 'success' ? (
            <div className="p-12 flex flex-col items-center justify-center text-center">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6 animate-bounce">
                <CheckCircle size={48} className="text-brand-green" />
              </div>
              <h3 className="text-3xl font-bold text-slate-800 mb-2">{t('modal_success_title')}</h3>
              <p className="text-slate-500 text-lg mb-8 max-w-md font-cairo">{t('modal_success_desc')}</p>
              <div className="flex gap-4">
                <Button onClick={resetAndClose} variant="primary" size="lg">{t('modal_back_home')}</Button>
                <Button variant="outline" size="lg">{t('modal_download_receipt')}</Button>
              </div>
            </div>
          ) : (
            <div className={`flex flex-col lg:flex-row h-full lg:h-[600px] ${isRtl ? '' : 'lg:flex-row-reverse'}`}>
              <div className={`w-full lg:w-2/5 bg-slate-50 p-6 lg:p-8 flex flex-col ${isRtl ? 'lg:border-l' : 'lg:border-r'} border-slate-200`}>
                <div className="relative h-48 lg:h-56 rounded-xl overflow-hidden mb-6 shadow-md">
                  <img src={project.image} alt="" className="w-full h-full object-cover" />
                </div>
                <h3 className="text-xl lg:text-2xl font-bold text-slate-800 mb-2 leading-snug">{getTranslatedTitle(project.title)}</h3>
                <div className="mt-4 space-y-4 font-cairo">
                   <div>
                     <div className="flex justify-between text-sm mb-2 font-bold text-slate-600">
                       <span>{language === 'ar' ? 'تم جمع: ' : 'Raised: '}<span className="text-brand-green text-base">${project.raised.toLocaleString()}</span></span>
                       <span>{language === 'ar' ? 'المتبقي: ' : 'Remaining: '}<span className="text-red-500 text-base">${remaining.toLocaleString()}</span></span>
                     </div>
                     <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                       <div className="bg-brand-green h-3 rounded-full transition-all duration-1000" style={{ width: `${percentage}%` }}></div>
                     </div>
                   </div>
                </div>
              </div>

              <div className="w-full lg:w-3/5 p-6 lg:p-8 flex flex-col overflow-y-auto">
                <div className="mb-8">
                  <h4 className="text-lg font-bold text-slate-800 mb-4">{t('modal_choose_amount')}</h4>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 mb-4">
                    {PRESET_AMOUNTS.map((val) => (
                      <button key={val} onClick={() => setAmount(val)} className={`py-2 px-1 rounded-lg border font-bold transition-all ${amount === val ? 'bg-brand-blue text-white border-brand-blue' : 'bg-white text-slate-600 border-slate-200 hover:text-brand-blue'}`}>${val}</button>
                    ))}
                  </div>
                  <div className="relative">
                    <div className={`absolute inset-y-0 ${isRtl ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none`}>
                      <DollarSign className="h-5 w-5 text-slate-400" />
                    </div>
                    <input type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))} placeholder={t('modal_other_amount')} className={`block w-full py-3 border border-slate-200 rounded-xl focus:ring-brand-blue font-bold text-lg ${isRtl ? 'pr-10 pl-3' : 'pl-10 pr-3'}`} />
                  </div>
                </div>

                <div className="mb-8">
                  <h4 className="text-lg font-bold text-slate-800 mb-4">{t('modal_payment_method')}</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <button onClick={() => setPaymentMethod('card')} className={`flex items-center justify-center gap-2 p-4 rounded-xl border ${paymentMethod === 'card' ? 'border-brand-green bg-green-50 text-brand-green' : 'border-slate-200'}`}><CreditCard size={20} /> <span className="font-bold">{language === 'ar' ? 'بطاقة بنكية' : 'Bank Card'}</span></button>
                    <button onClick={() => setPaymentMethod('apple')} className={`flex items-center justify-center gap-2 p-4 rounded-xl border ${paymentMethod === 'apple' ? 'border-brand-dark bg-slate-100 text-brand-dark' : 'border-slate-200'}`}><Apple size={20} /> <span className="font-bold">Apple Pay</span></button>
                    <button onClick={() => setPaymentMethod('paypal')} className={`flex items-center justify-center gap-2 p-4 rounded-xl border ${paymentMethod === 'paypal' ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-slate-200'}`}><span className="font-bold italic">PayPal</span></button>
                  </div>
                </div>

                <div className="mt-auto">
                  <div className="flex items-center gap-2 mb-4 text-xs text-slate-500 justify-center">
                    <ShieldCheck size={14} className="text-brand-green" />
                    <span>{t('modal_secure_payment')}</span>
                  </div>
                  <Button fullWidth size="lg" onClick={handleDonate} disabled={isLoading || !amount}>
                    {isLoading ? '...' : <span className="flex items-center justify-center gap-2">{t('modal_donate_now_btn')} ${amount} <Heart size={20} fill="currentColor" /></span>}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};