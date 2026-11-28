'use client';

import { useState, useEffect } from 'react';

export function useActiveSection() {
  // 'home' while the hero is in view, matching what the scroll handler reports there.
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'experience', 'projects', 'skills', 'education', 'gallery', 'contact'];

      const scrollY = window.scrollY;
      const viewportH = window.innerHeight || 0;
      const viewportFocusY = scrollY + viewportH * 0.35;

      const firstSection = document.getElementById(sections[0]);
      if (firstSection && viewportFocusY < firstSection.offsetTop) {
        setActiveSection('home');
        return;
      }

      let bestId = sections[0];
      let bestScore = Number.POSITIVE_INFINITY;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (!el) continue;
        const top = el.offsetTop;
        const height = el.offsetHeight;
        const center = top + height / 2;
        const distance = Math.abs(center - viewportFocusY);
        if (distance < bestScore) {
          bestScore = distance;
          bestId = sectionId;
        }
      }

      const doc = document.documentElement;
      const scrollBottom = scrollY + viewportH;
      const maxScroll = doc.scrollHeight;
      if (scrollY < viewportH * 0.2) {
        bestId = 'home';
      } else if (maxScroll - scrollBottom < 140 && document.getElementById('contact')) {
        bestId = 'contact';
      }

      setActiveSection(bestId);
    };

    handleScroll();
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return { activeSection };
}
