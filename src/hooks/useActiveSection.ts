import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds: string[], defaultId = 'home') {
  const [activeSection, setActiveSection] = useState<string>(defaultId);

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibilityMap = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibilityMap.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        let bestId: string | null = null;
        let bestRatio = 0;

        elements.forEach((el) => {
          const ratio = visibilityMap.get(el.id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = el.id;
          }
        });

        if (bestId) {
          setActiveSection(bestId);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
      }
    );

    elements.forEach((el) => observer.observe(el));

    // Also update cleanly when reaching the very top or bottom of the page.
    const handleScrollEdge = () => {
      if (window.scrollY < 80) {
        setActiveSection(sectionIds[0] ?? defaultId);
      } else if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveSection(sectionIds[sectionIds.length - 1] ?? defaultId);
      }
    };

    window.addEventListener('scroll', handleScrollEdge, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollEdge);
    };
  }, [sectionIds, defaultId]);

  return activeSection;
}
