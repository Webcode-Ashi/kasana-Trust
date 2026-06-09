import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { impactStats } from '../data/galleryData';
import { Users, HeartPulse, Home, GraduationCap, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const statIcons = [
  <Users className="w-8 h-8 text-gold" />,
  <HeartPulse className="w-8 h-8 text-gold" />,
  <Home className="w-8 h-8 text-gold" />,
  <GraduationCap className="w-8 h-8 text-gold" />,
  <Sparkles className="w-8 h-8 text-gold" />
];

export default function ImpactCounters() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const counters = containerRef.current.querySelectorAll('.counter-val');
      
      counters.forEach((counter) => {
        const target = parseInt(counter.getAttribute('data-target'), 10);
        const suffix = counter.getAttribute('data-suffix') || '';
        const obj = { value: 0 };

        gsap.to(obj, {
          value: target,
          duration: 2.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: counter,
            start: 'top 90%',
            toggleActions: 'play none none none'
          },
          onUpdate: () => {
            counter.innerText = Math.floor(obj.value).toLocaleString() + suffix;
          }
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="grid grid-cols-2 md:grid-cols-5 gap-6 sm:gap-8 max-w-7xl mx-auto">
      {impactStats.map((stat, idx) => (
        <div 
          key={stat.label} 
          className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col items-center text-center shadow-xl hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-1"
        >
          <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center mb-4 border border-white/15 shadow-inner">
            {statIcons[idx]}
          </div>
          
          {/* Animated counter number */}
          <span 
            className="counter-val text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-sans mb-2"
            data-target={stat.value}
            data-suffix={stat.suffix}
          >
            0
          </span>
          
          <span className="text-gray-300 text-xs sm:text-sm font-medium tracking-wide uppercase">
            {stat.label}
          </span>
        </div>
      ))}
    </div>
  );
}
