import React, { useEffect, useState, useRef } from 'react';
import { DollarSign, CheckCircle, Users, Heart } from 'lucide-react';
import { STATS_DATA } from '../constants';
import { Reveal } from './Reveal';
import { useLanguage } from '../context/LanguageContext';

const iconMap: Record<string, React.ReactNode> = {
  DollarSign: <DollarSign size={32} />,
  CheckCircle: <CheckCircle size={32} />,
  Users: <Users size={32} />,
  Heart: <Heart size={32} />,
};

const AnimatedNumber: React.FC<{ value: string }> = ({ value }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  
  const numericValue = parseInt(value.replace(/[^0-9]/g, '')) || 0;
  
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setIsVisible(true); observer.disconnect(); }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const end = numericValue;
    const duration = 2000;
    const incrementTime = 20;
    const steps = duration / incrementTime;
    const increment = end / steps;
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) { setDisplayValue(end); clearInterval(timer); }
      else { setDisplayValue(Math.floor(start)); }
    }, incrementTime);
    return () => clearInterval(timer);
  }, [isVisible, numericValue]);

  return (
    <span ref={ref} className="tabular-nums">
      {value.includes('$') ? '$' : ''}
      {value.includes('+') ? '+' : ''}
      {displayValue.toLocaleString()}
    </span>
  );
};

export const StatsSection: React.FC = () => {
  const { t, language } = useLanguage();
  
  const statsKeys = [
    { key: 'stats_donations', value: '$1,540,200', icon: 'DollarSign' },
    { key: 'stats_projects', value: '185', icon: 'CheckCircle' },
    { key: 'stats_beneficiaries', value: '+90,000', icon: 'Users' },
    { key: 'stats_donors', value: '25,400', icon: 'Heart' },
  ];

  return (
    <section className="bg-white py-12 shadow-sm border-b border-slate-100 relative z-20 -mt-10 mx-4 md:mx-auto max-w-7xl rounded-2xl">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 px-6">
        {statsKeys.map((stat, index) => (
          <Reveal key={stat.key} delay={index * 0.1} className="flex flex-col items-center text-center p-4 group">
            <div className="w-16 h-16 rounded-full bg-brand-blue/10 text-brand-blue flex items-center justify-center mb-4 group-hover:bg-brand-blue group-hover:text-white group-hover:scale-110 transition-all duration-300">
              {iconMap[stat.icon]}
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-800 mb-1">
              <AnimatedNumber value={stat.value} />
            </h3>
            <p className="text-slate-500 font-medium font-cairo">{t(stat.key)}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
};