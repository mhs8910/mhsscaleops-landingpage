import { motion } from 'framer-motion';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { LINKS } from '../../lib/constants';

const DELIVERABLES = [
  'Full course architecture + curriculum design',
  'Branded landing experience + funnel',
  'Content engine across YouTube, Instagram, LinkedIn',
  'Acquisition system for qualified, paying students',
];

const STATS = [
  { v: '0→Live', l: 'Build to launch' },
  { v: 'Multi-cohort', l: 'Programs running' },
  { v: 'Global', l: 'Student base' },
];

export default function CaseStudy() {
  return (
    <section id="proof" data-testid="case-study-section"
      className="relative py-28 sm:py-36 overflow-hidden grain-overlay"
      style={{ background: 'rgba(7,7,9,0.9)', borderTop: '1px solid rgba(15,23,42,0.6)', borderBottom: '1px solid rgba(15,23,42,0.6)' }}>

      {/* Ambient */}
      <div className="absolute top-1/3 -right-32 w-[500px] h-[500px] rounded-full pointer-events-none -z-10"
        style={{ background: 'radial-gradient(circle, rgba(20,184,166,0.05) 0%, transparent 65%)' }} />

      {/* Top connector */}
      <div className="flex justify-center -mt-28 pt-28 mb-0">
        <div className="w-px h-16 section-connector" />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        <div className="absolute top-16 right-10 section-num" aria-hidden>03</div>

        <div className="mb-14" data-reveal>
          <div className="label-eyebrow mb-4">Featured Case Study</div>
          <h2 className="heading-tight text-white text-[clamp(2.2rem,5vw,4rem)]">
            The <span className="text-gradient-teal">Naixol International</span>{' '}
            story<span className="text-gradient-amber">.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">

          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22,1,0.36,1] }}
            className="lg:col-span-7"
          >
            <div className="relative aspect-video border border-slate-800/50 overflow-hidden rounded-sm group">
              <img
                src="https://images.unsplash.com/photo-1607799632518-da91dd151b38?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200"
                alt="Naixol case study"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#050505]/90 via-[#050505]/30 to-transparent" />
              {/* Scan line on hover */}
              <div className="absolute inset-x-0 h-px bg-teal-500/30 group-hover:bg-teal-500/60 transition-all duration-700"
                style={{ top: '50%', transform: 'scaleX(0)', animation: 'none' }} />
              <div className="absolute top-0 left-0 right-0 divider-glow opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Branding overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9">
                <div className="flex items-center gap-4">
                  {/* Naixol logo */}
                  <div className="flex-shrink-0 h-10 px-3 py-1.5 rounded-sm flex items-center justify-center"
                    style={{ background: 'rgba(10,11,14,0.9)', border: '1px solid rgba(20,184,166,0.25)' }}>
                    <img
                      src="/assets/naixol-logo.png"
                      alt="Naixol International"
                      className="h-full w-auto object-contain"
                      style={{ filter: 'brightness(0) invert(1) sepia(1) saturate(2) hue-rotate(130deg)' }}
                    />
                  </div>
                  <div>
                    <div className="text-white font-display font-bold text-lg tracking-tight">Naixol International</div>
                    <div className="label-eyebrow" style={{ color: '#2dd4bf' }}>Tech Education · Pakistan → Global</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.12, ease: [0.22,1,0.36,1] }}
            className="lg:col-span-5"
          >
            {/* Naixol logo — prominent display */}
            <div className="mb-8 inline-flex items-center">
              <div className="px-5 py-3 rounded-sm border border-teal-500/20 hover:border-teal-500/40 transition-colors duration-300"
                style={{ background: 'rgba(10,11,14,0.9)' }}>
                <img
                  src="/assets/naixol-logo.png"
                  alt="Naixol International"
                  className="h-10 w-auto object-contain"
                  style={{ filter: 'brightness(0) invert(1) sepia(1) saturate(2) hue-rotate(130deg)' }}
                />
              </div>
            </div>

            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              Naixol came in with strong technical authority but no online training infrastructure.
              We built the entire system from zero — positioning, course architecture, funnel,
              content engine, and a student acquisition channel — and ran it as a true revenue partner.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-px overflow-hidden rounded-sm mb-8 border border-slate-800/50">
              {STATS.map((s, i) => (
                <div key={i} data-testid={`case-stat-${i}`}
                  className="px-4 py-5 text-center"
                  style={{ background: 'rgba(10,11,14,0.9)' }}>
                  <div className="font-display font-black text-white text-[1.2rem] sm:text-xl tracking-tight leading-none">{s.v}</div>
                  <div className="text-[9px] uppercase tracking-[0.16em] text-teal-400 font-semibold mt-1.5">{s.l}</div>
                </div>
              ))}
            </div>

            {/* Deliverable bullets */}
            <ul className="space-y-3 mb-8">
              {DELIVERABLES.map((b, i) => (
                <motion.li
                  key={b}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.07 }}
                  className="flex gap-3 items-start text-slate-300 text-sm"
                >
                  <div className="mt-1.5 w-4 h-px flex-shrink-0 bg-teal-500/60" />
                  {b}
                </motion.li>
              ))}
            </ul>

            <a
              href={LINKS.naixol}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="naixol-instagram-link"
              className="group inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 font-semibold text-sm tracking-wide transition-colors duration-300"
            >
              View Naixol on Instagram
              <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:rotate-45" />
            </a>
          </motion.div>
        </div>
      </div>

      <div className="flex justify-center mt-16">
        <div className="w-px h-16 section-connector" />
      </div>
    </section>
  );
}
