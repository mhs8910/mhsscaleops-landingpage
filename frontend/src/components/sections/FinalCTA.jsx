import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Calendar } from 'lucide-react';
import { LINKS } from '../../lib/constants';

export default function FinalCTA() {
  const ref = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (loaded) return;
    const obs = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) { setLoaded(true); obs.disconnect(); } }); },
      { rootMargin: '200px' }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [loaded]);

  return (
    <section id="book" data-testid="final-cta-section" ref={ref}
      className="relative py-28 sm:py-36 overflow-hidden grain-overlay"
      style={{ background: 'rgba(5,5,5,0.97)', borderTop: '1px solid rgba(15,23,42,0.8)' }}>

      {/* Ambient glows */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(20,184,166,0.07) 0%, transparent 65%)' }} />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.05) 0%, transparent 65%)' }} />
        <div className="absolute inset-0 grid-texture-full opacity-50" />
      </div>

      {/* Top connector */}
      <div className="flex justify-center -mt-28 pt-28 mb-0">
        <div className="w-px h-16 section-connector" />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22,1,0.36,1] }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="label-eyebrow mb-5 block">Final Step</div>
          <h2 className="heading-tight text-white text-[clamp(2.5rem,6vw,5.5rem)] mb-6">
            Let's launch your{' '}
            <span className="text-gradient-teal">training</span>{' '}
            <br className="hidden sm:block" />
            business<span className="text-gradient-amber">.</span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed mb-10">
            One 30-minute call. We map your expertise into a sellable training business and decide if
            we're a fit. Zero pressure. Zero pitch deck. Just a clear next step.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={LINKS.calendly}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="final-calendly-cta"
              className="group btn-amber shine-on-hover inline-flex items-center justify-center gap-2.5 px-8 py-4 font-bold text-[15px] tracking-wide rounded-sm glow-amber"
            >
              <Calendar size={17} />
              Book Free Strategy Call
              <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:rotate-45" />
            </a>
            <a
              href="#apply"
              data-testid="final-jotform-cta"
              className="btn-teal border border-teal-500/50 text-teal-300 inline-flex items-center justify-center gap-2 px-8 py-4 font-semibold text-[15px] tracking-wide rounded-sm"
            >
              Apply via Form
            </a>
          </div>
        </motion.div>

        {/* Calendly embed */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22,1,0.36,1] }}
          data-testid="calendly-embed"
          className="relative rounded-sm overflow-hidden border border-slate-800/60"
          style={{ background: 'rgba(10,11,14,0.9)' }}
        >
          <div className="absolute top-0 left-0 right-0 h-px divider-glow-bright" />
          {loaded ? (
            <iframe
              title="Book a Call"
              src={`${LINKS.calendly}?hide_landing_page_details=1&hide_gdpr_banner=1&background_color=0a0b0e&text_color=ffffff&primary_color=14b8a6`}
              className="w-full h-[700px] sm:h-[760px] border-0"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-[700px] sm:h-[760px] flex flex-col items-center justify-center gap-4 text-slate-500">
              <div className="w-8 h-8 border border-teal-500/40 border-t-teal-500 rounded-full animate-spin" />
              <span className="text-sm">Loading calendar...</span>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
