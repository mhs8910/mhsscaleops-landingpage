import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * 3D scroll reveal hook — animates the element on scroll-into-view with a
 * "fly in from depth" effect (z + rotateX + opacity) and optional stagger on children.
 *
 * @param {object} opts
 * @param {string} opts.children - selector for child elements to stagger (default: none)
 * @param {number} opts.distance - initial Z offset in px (default: -300)
 * @param {number} opts.rotateX - initial X rotation in deg (default: -18)
 * @param {number} opts.duration - animation duration (default: 1.1)
 * @param {number} opts.stagger - child stagger (default: 0.05)
 * @param {string} opts.start - ScrollTrigger start (default: 'top 85%')
 */
export function useScrollReveal({
  children = null,
  distance = -300,
  rotateX = -18,
  duration = 1.1,
  stagger = 0.05,
  start = 'top 85%',
  scrub = false,
} = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const targets = children ? el.querySelectorAll(children) : [el];
    if (!targets.length) return;

    // Set perspective on the parent
    el.style.perspective = '1400px';
    el.style.transformStyle = 'preserve-3d';

    const ctx = gsap.context(() => {
      gsap.set(targets, {
        opacity: 0,
        y: 60,
        z: distance,
        rotateX,
        transformOrigin: '50% 50% -200',
        transformPerspective: 1400,
        force3D: true,
      });

      gsap.to(targets, {
        opacity: 1,
        y: 0,
        z: 0,
        rotateX: 0,
        duration,
        stagger: children ? stagger : 0,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start,
          end: scrub ? 'bottom 60%' : undefined,
          scrub: scrub ? 1 : false,
          toggleActions: scrub ? undefined : 'play none none reverse',
        },
      });
    }, el);

    return () => ctx.revert();
  }, [children, distance, rotateX, duration, stagger, start, scrub]);

  return ref;
}
