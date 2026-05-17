import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { LINKS, STATS } from '../../lib/constants';
import HeroPortrait3D from '../effects/HeroPortrait3D';

export default function Hero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const yText = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const opacitySection = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  // Stagger reveal on mount
  const lineVariants = {
    hidden: { y: '105%', opacity: 0 },
    visible: (i) => ({
      y: '0%', opacity: 1,
      transition: { duration: 1.1, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] },
    }),
  };
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1, y: 0,
      transition: { duration: 0.9, delay: 0.5 + i * 0.1, ease: [0.22, 1, 0.36, 1] },
    }),
  };

  return (
    <section
      ref={sectionRef}
      id="top"
      data-testid="hero-section"
      className="relative min-h-[100svh] flex flex-col justify-center pt-24 pb-0 overflow-hidden grain-overlay"
    >
      {/* ── Ambient glows ── */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-[-15%] left-[-10%] w-[700px] h-[700px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(20,184,166,0.12) 0%, transparent 65%)' }} />
        <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.07) 0%, transparent 65%)' }} />
        {/* Subtle grid */}
        <div className="absolute inset-0 grid-texture-full opacity-100" />
      </div>

      <motion.div
        style={{ y: yText, opacity: opacitySection }}
        className="max-w-[1400px] mx-auto px-6 sm:px-10 w-full"
      >
        {/* ── Eyebrow badge ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22,1,0.36,1] }}
          className="flex items-center gap-3 mb-10"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 border border-teal-500/25 bg-teal-500/5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
            <span className="text-[10px] tracking-[0.28em] uppercase text-teal-300 font-semibold">
              Zero Upfront · Pay on Results
            </span>
          </span>
          <div className="h-px flex-1 max-w-[80px]" style={{ background: 'linear-gradient(90deg, rgba(20,184,166,0.4), transparent)' }} />
        </motion.div>

        {/* ── Main layout ── */}
        <div className="grid lg:grid-cols-[1fr_auto] gap-8 lg:gap-16 items-center">

          {/* LEFT — Typography block */}
          <div className="max-w-[820px]">
            {/* Headline — lines slide up from overflow:hidden */}
            <h1 className="heading-display text-[clamp(3rem,8.5vw,7rem)] mb-8 overflow-hidden">
              {['I build expert-led', 'online training', 'businesses.'].map((line, i) => (
                <div key={i} className="overflow-hidden leading-[0.95]">
                  <motion.span
                    custom={i}
                    initial="hidden"
                    animate="visible"
                    variants={lineVariants}
                    className={`block ${
                      i === 1 ? 'text-gradient-teal' : i === 2 ? 'text-gradient-amber' : 'text-white'
                    }`}
                  >
                    {line}
                  </motion.span>
                </div>
              ))}
            </h1>

            {/* Body */}
            <motion.p
              custom={0}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="text-slate-300 text-lg sm:text-xl leading-relaxed mb-10 max-w-[640px]"
            >
              Course, funnel, content, and marketing — built end-to-end at{' '}
              <span className="text-white font-semibold">zero upfront cost</span>.
              I only get paid when you make money. That's the deal.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              custom={1}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-4 mb-14"
            >
              <a
                href={LINKS.calendly}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="hero-calendly-cta"
                className="group btn-amber shine-on-hover inline-flex items-center justify-center gap-2.5 px-8 py-4 font-bold text-[15px] tracking-wide rounded-sm glow-amber"
              >
                Book Free Strategy Call
                <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:rotate-45 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#apply"
                data-testid="hero-jotform-cta"
                className="btn-teal border border-teal-500/50 text-teal-300 inline-flex items-center justify-center gap-2 px-8 py-4 font-semibold text-[15px] tracking-wide rounded-sm"
              >
                Apply to Build With Me
              </a>
            </motion.div>

            {/* Stats strip */}
            <motion.div
              custom={2}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="grid grid-cols-2 sm:grid-cols-4 border border-slate-800/60 rounded-sm overflow-hidden"
              style={{ background: 'rgba(10,11,14,0.8)' }}
            >
              {STATS.map((s, i) => (
                <div
                  key={i}
                  data-testid={`hero-stat-${i}`}
                  className={`px-5 py-5 relative ${i < 3 ? 'border-r border-slate-800/60' : ''}`}
                >
                  {/* Subtle top accent on hover */}
                  <div className="stat-value text-2xl sm:text-3xl mb-1">{s.value}</div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-teal-400 font-semibold">{s.label}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{s.sub}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT — Portrait */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.3, ease: [0.22,1,0.36,1] }}
            className="hidden lg:block relative"
          >
            <div className="relative">
              <HeroPortrait3D />

              {/* Floating chip — left */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-10 top-10 glass border border-slate-700/60 px-5 py-4 rounded-sm shadow-2xl max-w-[210px] z-10"
              >
                <div className="text-[9px] uppercase tracking-[0.22em] text-teal-400 font-semibold mb-1">Operator-led</div>
                <div className="text-white font-display font-bold text-[15px] leading-snug">Built. Launched. Scaled.</div>
                <div className="text-xs text-slate-400 mt-1">In 30 days, not 30 weeks.</div>
              </motion.div>

              {/* Floating chip — right */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
                className="absolute -right-4 bottom-16 glass border border-amber-500/25 px-5 py-4 rounded-sm shadow-2xl z-10"
              >
                <div className="text-[9px] uppercase tracking-[0.22em] text-amber-400 font-semibold mb-1">Commission</div>
                <div className="font-display font-black text-3xl text-white tracking-tight leading-none">25–30%</div>
                <div className="text-xs text-slate-400 mt-1">Until proof of revenue</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* ── Section connector — flows into TrustStrip ── */}
      <div className="relative h-24 mt-8 pointer-events-none">
        <div className="absolute left-1/2 -translate-x-1/2 top-0 w-px h-full section-connector" />
        <motion.div
          animate={{ scaleY: [0, 1] }}
          transition={{ duration: 0.8, delay: 1.4, ease: [0.22,1,0.36,1] }}
          className="absolute left-1/2 -translate-x-1/2 top-0 w-px h-full origin-top"
          style={{ background: 'linear-gradient(180deg, rgba(20,184,166,0.5), transparent)' }}
        />
        <div className="absolute bottom-0 left-0 right-0 divider-glow" />
      </div>
    </section>
  );
}
