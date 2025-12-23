import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number; // Delay in seconds
}

export const Reveal: React.FC<RevealProps> = ({ children, className = "", delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Only animate once
        }
      },
      {
        threshold: 0.1, // Trigger when 10% of the element is visible
        rootMargin: "0px 0px -50px 0px"
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  const style = {
    animationDelay: `${delay}s`,
    opacity: 0, // Initially hidden to prevent flash
  };

  return (
    <div 
      ref={ref} 
      className={`${className} ${isVisible ? 'animate-fade-up' : ''}`}
      style={isVisible ? { ...style, opacity: 1 } : style} // Override opacity when animating
    >
      {children}
    </div>
  );
};