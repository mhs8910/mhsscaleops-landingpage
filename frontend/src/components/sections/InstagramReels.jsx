import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Instagram, ArrowUpRight, Play } from 'lucide-react';
import { LINKS } from '../../lib/constants';
import { useTilt } from '../../hooks/useTilt';

gsap.registerPlugin(ScrollTrigger);

const REELS = [
  {
    label: 'Most-Viewed Reel', accent: 'amber',
    src: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=720&q=80',
    caption: 'How experts launched a $0 → $20K/mo training business in 90 days.',
    url: LINKS.naixol,
  },
  {
    label: 'Behind the Build', accent: 'teal',
    src: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=720&q=80',
    caption: 'Funnel, content, ads — built end-to-end. Watch the operator playbook.',
    url: LINKS.naixol,
  },
  {
    label: 'Operator Insight', accent: 'teal',
    src: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=720&q=80',
    caption: 'Why I refuse to take retainer until your training business pays you.',
    url: LINKS.naixol,
  },
];

function ReelCard({ reel, index }) {
  const tiltRef = useTilt({ max: 8, damping: 0.11 });
  return (
    <div
      ref={tiltRef}
      data-testid={`reel-card-${index}`}
      className="reel-card group relative aspect-[9/16] border border-slate-800/50 rounded-sm overflow-hidden will-change-transform cursor-pointer shine-on-hover"
      style={{ background: '#0a0b0e' }}
    >
      <img
        src={reel.src}
        alt={reel.caption}
        className="absolute inset-0 w-full h-full object-cover opacity-65 group-hover:opacity-85 transition-all duration-700 group-hover:scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/35 to-transparent" />

      {/* Top gradient reveal */}
      <div className="absolute top-0 left-0 right-0 divider-glow opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

      {/* Badge */}
      {reel.accent === 'amber' ? (
        <div className="absolute top-4 left-4 px-2.5 py-1 bg-amber-500 text-black text-[9px] uppercase tracking-[0.2em] font-bold rounded-sm">
          {reel.label}
        </div>
      ) : (
        <div className="absolute top-4 left-4 px-2.5 py-1 border border-teal-500/50 text-teal-300 text-[9px] uppercase tracking-[0.2em] font-semibold rounded-sm backdrop-blur-sm"
          style={{ background: 'rgba(5,5,5,0.5)' }}>
          {reel.label}
        </div>
      )}

      {/* Centered play button */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="relative w-14 h-14 rounded-full bg-amber-500/90 text-black flex items-center justify-center shadow-2xl glow-amber group-hover:scale-110 transition-transform duration-300">
          <div className="pulse-ring" style={{ borderColor: 'rgba(245,158,11,0.4)' }} />
          <Play size={18} fill="currentColor" className="ml-1 relative z-10" />
        </div>
      </div>

      {/* Bottom caption */}
      <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-1 group-hover:translate-y-0 transition-transform duration-400">
        <p className="font-display font-bold text-white text-[0.95rem] leading-snug mb-3">{reel.caption}</p>
        <a
          href={reel.url}
          target="_blank"
          rel="noopener noreferrer"
          data-testid={`reel-link-${index}`}
          className="inline-flex items-center gap-1.5 text-xs text-teal-300 hover:text-teal-200 font-semibold tracking-wide transition-colors"
        >
          Watch on Instagram <ArrowUpRight size={12} />
        </a>
      </div>
    </div>
  );
}

export default function InstagramReels() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cards = el.querySelectorAll('.reel-card');
    if (!cards.length) return;

    const ctx = gsap.context(() => {
      gsap.set(cards, {
        opacity: 0, y: 100, z: -400,
        rotateY: (i) => (i - 1) * 30,
        rotateX: 15, scale: 0.75,
        transformPerspective: 1600, force3D: true,
      });
      gsap.to(cards, {
        opacity: 1, y: 0, z: 0,
        rotateY: 0, rotateX: 0, scale: 1,
        duration: 1.2, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 75%', toggleActions: 'play none none reverse' },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="instagram-highlights"
      data-testid="instagram-reels-section"
      className="relative py-28 sm:py-36 overflow-hidden grain-overlay"
      style={{ perspective: '1600px' }}
    >
      {/* Ambient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full pointer-events-none -z-10"
        style={{ background: 'radial-gradient(ellipse, rgba(245,158,11,0.04) 0%, transparent 70%)' }} />

      {/* Top connector */}
      <div className="flex justify-center -mt-28 pt-28 mb-0">
        <div className="w-px h-16 section-connector" />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        <div className="absolute top-16 right-10 section-num" aria-hidden>06</div>

        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-14">
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22,1,0.36,1] }}
          >
            <div className="label-eyebrow mb-4">From the Feed</div>
            <h2 className="heading-tight text-white text-[clamp(2.5rem,5vw,4.5rem)]">
              The work in <span className="text-gradient-teal">motion</span>
              <span className="text-gradient-amber">.</span>
            </h2>
          </motion.div>
          <motion.div
            className="lg:col-span-5 lg:pb-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22,1,0.36,1] }}
          >
            <p className="text-slate-400 text-base leading-relaxed">
              Operator playbooks, build sessions, and client wins — published in real-time.
              Hover any reel to feel the depth; click through to watch.
            </p>
          </motion.div>
        </div>

        {/* Reels grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5" style={{ perspective: '1600px' }}>
          {REELS.map((r, i) => <ReelCard key={i} reel={r} index={i} />)}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22,1,0.36,1] }}
          className="mt-14 flex justify-center"
        >
          <a
            href={LINKS.naixol}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="instagram-section-cta"
            className="group btn-amber shine-on-hover inline-flex items-center gap-2.5 px-7 py-4 font-bold text-[15px] tracking-wide rounded-sm glow-amber"
          >
            <Instagram size={17} />
            Follow the build on Instagram
            <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:rotate-45" />
          </a>
        </motion.div>
      </div>

      <div className="flex justify-center mt-16">
        <div className="w-px h-16 section-connector" />
      </div>
    </section>
  );
}
