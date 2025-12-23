import React, { useState } from 'react';
import { ChevronsLeftRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface BeforeAfterProps {
  beforeImage: string;
  afterImage: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterProps> = ({ beforeImage, afterImage }) => {
  const { t, isRtl } = useLanguage();
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleDrag = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  return (
    <div className="relative w-full h-80 md:h-[500px] overflow-hidden rounded-2xl shadow-2xl select-none group border-4 border-white ring-1 ring-slate-200">
      {/* 1. After Image (Base Layer) */}
      <img
        src={afterImage}
        alt="After transformation"
        className="absolute inset-0 w-full h-full object-cover"
      />
      
      {/* Label for After (Standard Right in RTL, Left in LTR) */}
      <div className={`absolute top-6 ${isRtl ? 'right-6' : 'left-6'} bg-brand-green/90 backdrop-blur-sm text-white px-4 py-1.5 rounded-full text-sm font-bold z-10 shadow-lg pointer-events-none`}>
        {t('after')}
      </div>

      {/* 2. Before Image (Top Layer) */}
      <div 
        className="absolute inset-0 w-full h-full"
        style={{ clipPath: isRtl ? `inset(0 ${100 - sliderPosition}% 0 0)` : `inset(0 0 0 ${sliderPosition}%)` }}
      >
        <img
          src={beforeImage}
          alt="Before transformation"
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        {/* Label for Before (Opposite side) */}
        <div className={`absolute top-6 ${isRtl ? 'left-6' : 'right-6'} bg-slate-800/90 backdrop-blur-sm text-white px-4 py-1.5 rounded-full text-sm font-bold z-10 shadow-lg pointer-events-none`}>
          {t('before')}
        </div>
      </div>

      {/* 3. Slider Handle Line */}
      <div
        className="absolute inset-y-0 w-1 bg-white cursor-ew-resize z-20 shadow-[0_0_10px_rgba(0,0,0,0.3)]"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-xl text-brand-dark transition-transform group-hover:scale-110">
          <ChevronsLeftRight size={20} />
        </div>
      </div>

      {/* 4. Range Input */}
      <input
        type="range"
        min="0"
        max="100"
        value={sliderPosition}
        onChange={handleDrag}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30 m-0 p-0"
        aria-label="Compare before and after"
      />
    </div>
  );
};