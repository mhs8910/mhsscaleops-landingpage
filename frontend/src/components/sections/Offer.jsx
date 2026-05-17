import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { DELIVERABLES } from '../../lib/constants';
import { useTilt } from '../../hooks/useTilt';

gsap.registerPlugin(ScrollTrigger);

function DeliverableCard({ d, index }) {
  const tiltRef = useTilt({ max: 4, damping: 0.15 });
  return (
    <div
      ref={tiltRef}
      data-testid={`deliverable-${d.num}`}
      className="deliverable-card spotlight-card group glass border border-slate-800/50 p-7 sm:p-8 cursor-default will-change-transform shine-on-hover"
      style={{ background: 'rgba(10,11,14,0.85)' }}
    >
      {/* Number watermark */}
      <div className="flex items-start justify-between mb-6">
        <span
          className="font-display font-black text-[3.5rem] leading-none tracking-tighter transition-colors duration-500"
          style={{ color: 'rgba(20,184,166,0.07)' }}
        >
          {d.num}
        </span>
        <div className="w-8 h-px mt-4" style={{ background: 'rgba(30,41,59,0.8)' }} />
      </div>

      <h3 className="font-display font-bold text-white text-[1.1rem] tracking-tight mb-3 group-hover:text-teal-300 transition-colors duration-400">
        {d.title}
      </h3>
      <p className="text-sm text-slate-400 leading-relaxed pr-6 group-hover:text-slate-300 transition-colors duration-300">
        {d.desc}
      </p>

      {/* Arrow appears on hover */}
      <div className="mt-5 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-400">
        <div className="w-4 h-px bg-teal-500" />
        <span className="text-[10px] uppercase tracking-[0.2em] text-teal-400 font-semibold">Included</span>
      </div>
    </div>
  );
}

export default function Offer() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    const grid = gridRef.current;
    if (!el || !grid) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cards = grid.querySelectorAll('.deliverable-card');
    if (!cards.length) return;

    const ctx = gsap.context(() => {
      cards.forEach((card, idx) => {
        const dx = (Math.random() - 0.5) * 1000;
        const dy = (Math.random() - 0.5) * 600 - 150;
        const dz = -700 - Math.random() * 500;
        gsap.set(card, {
          opacity: 0, x: dx, y: dy, z: dz,
          rotateX: (Math.random() - 0.5) * 70,
          rotateY: (Math.random() - 0.5) * 140,
          rotateZ: (Math.random() - 0.5) * 60,
          scale: 0.3,
          transformPerspective: 1400,
          force3D: true,
        });
        gsap.to(card, {
          opacity: 1, x: 0, y: 0, z: 0,
          rotateX: 0, rotateY: 0, rotateZ: 0, scale: 1,
          duration: 1.5, delay: idx * 0.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="offer"
      data-testid="offer-section"
      className="relative py-28 sm:py-36 grain-overlay"
      style={{ perspective: '1400px' }}
    >
      {/* Background number watermark */}
      <div className="absolute top-10 right-10 section-num select-none pointer-events-none" aria-hidden>01</div>

      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">

        {/* ── Header ── */}
        <div className="grid lg:grid-cols-12 gap-10 mb-16 lg:mb-20">
          <div className="lg:col-span-5" data-reveal>
            <div className="label-eyebrow mb-4">The Offer</div>
            <h2 className="heading-tight text-white text-[clamp(2.5rem,5vw,4.5rem)]">
              What I build<br />
              for you<span className="text-gradient-amber">.</span>
            </h2>
          </div>
          <div className="lg:col-span-7 lg:pt-6" data-reveal>
            <p className="text-slate-200 text-lg leading-relaxed mb-4 font-medium">
              Twelve deliverables. One online training business. Zero upfront cost.
            </p>
            <p className="text-slate-400 text-base leading-relaxed">
              I'm not a consultant who hands you a deck. I build the entire engine — course, funnel,
              content, traffic — and run it until your students start paying. Then we talk about retainer.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <div className="w-12 h-px bg-teal-500/40" />
              <span className="text-[11px] uppercase tracking-[0.2em] text-slate-500 font-semibold">
                12 deliverables · end-to-end build
              </span>
            </div>
          </div>
        </div>

        {/* ── Cards grid ── */}
        <div
          ref={gridRef}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px border border-slate-800/50 overflow-hidden rounded-sm"
          style={{ perspective: '1400px', transformStyle: 'preserve-3d', background: 'rgba(10,11,14,0.5)' }}
        >
          {DELIVERABLES.map((d, i) => (
            <DeliverableCard key={d.num} d={d} index={i} />
          ))}
        </div>

        {/* ── Bottom CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22,1,0.36,1] }}
          className="mt-12 flex items-center justify-center gap-6"
        >
          <div className="flex-1 max-w-[120px] divider-glow" />
          <a
            href="#apply"
            className="btn-amber shine-on-hover inline-flex items-center gap-2 px-6 py-3 font-bold text-sm tracking-wide rounded-sm"
          >
            Apply to get all 12
            <ArrowUpRight size={15} />
          </a>
          <div className="flex-1 max-w-[120px] divider-glow" />
        </motion.div>
      </div>

      {/* Section bottom connector */}
      <div className="flex justify-center mt-16">
        <div className="w-px h-16 section-connector" />
      </div>
    </section>
  );
}
