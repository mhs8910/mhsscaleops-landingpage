import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * SectionReveal wrapper — applies a "fly in from depth" 3D entrance to the
 * wrapped section as it scrolls into view. Stacks on top of existing
 * framer-motion child reveals without conflict because this animates the
 * SECTION wrapper, not individual children.
 */
export default function SectionReveal({ children, depth = 120, rotate = -6, testid }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.set(el, {
        opacity: 0,
        z: -depth,
        rotateX: rotate,
        y: 50,
        transformPerspective: 1800,
        transformOrigin: '50% 100%',
        force3D: true,
      });
      gsap.to(el, {
        opacity: 1,
        z: 0,
        rotateX: 0,
        y: 0,
        duration: 1.6,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none reverse',
        },
      });
    }, el);

    return () => ctx.revert();
  }, [depth, rotate]);

  return (
    <div
      ref={ref}
      data-testid={testid}
      style={{ perspective: '1600px', transformStyle: 'preserve-3d', willChange: 'transform, opacity' }}
    >
      {children}
    </div>
  );
}
