import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { PHASES } from '../../lib/constants';

function PhaseCard({ p, i }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22,1,0.36,1] }}
      data-testid={`phase-${i + 1}`}
      className="xray-card group relative rounded-sm h-full p-8 sm:p-10 cursor-default"
    >
      <div className="xray-grid-bg" />
      <div className="xray-scanner" />
      <div className="xray-veil" />

      {/* Giant number watermark */}
      <div className="absolute top-4 right-5 font-display font-black text-[6rem] sm:text-[7rem] leading-none tracking-tighter pointer-events-none transition-colors duration-500 z-[1] select-none"
        style={{ color: 'rgba(20,184,166,0.05)' }}>
        0{i + 1}
      </div>

      {/* Always visible header */}
      <div className="relative z-[4]">
        <div className="flex items-center gap-3 mb-4">
          <span className="label-eyebrow">{p.phase}</span>
          <span className="text-slate-700">·</span>
          <span className="text-[10px] text-slate-500 uppercase tracking-[0.2em]">{p.period}</span>
        </div>
        <h3 className="heading-tight text-white text-[clamp(1.8rem,3vw,2.5rem)] mb-5">{p.title}</h3>
        <div className="flex items-baseline gap-3 mb-2">
          <span className="font-display font-black text-amber-500 text-2xl sm:text-3xl tracking-tight">{p.rate}</span>
          <span className="text-[10px] text-slate-400 uppercase tracking-[0.18em]">{p.rate_label}</span>
        </div>
        <div className="h-px w-10 mt-5 mb-5 transition-colors duration-400 group-hover:bg-teal-500/50"
          style={{ background: 'rgba(30,41,59,0.8)' }} />
      </div>

      {/* X-Ray revealed content */}
      <div className="relative z-[4] xray-hidden">
        <p className="text-slate-300 leading-relaxed text-sm mb-6">{p.desc}</p>
        <ul className="space-y-2.5">
          {p.points.map((pt) => (
            <li key={pt} className="flex items-center gap-2.5 text-sm text-slate-200">
              <div className="w-4 h-4 rounded-full border border-teal-500/40 flex items-center justify-center flex-shrink-0">
                <Check size={10} className="text-teal-400" />
              </div>
              {pt}
            </li>
          ))}
        </ul>
      </div>

      {/* Hover prompt */}
      <div className="absolute bottom-6 left-8 right-8 flex items-center gap-2 z-[3] transition-all duration-300 group-hover:opacity-0 group-hover:translate-y-2">
        <span className="h-px flex-1" style={{ background: 'rgba(30,41,59,0.8)' }} />
        <span className="text-[9px] uppercase tracking-[0.25em] text-slate-600 font-semibold">Hover to scan</span>
        <span className="h-px w-4 bg-teal-500/40" />
      </div>
    </motion.div>
  );
}

export default function HowItWorks() {
  return (
    <section id="how-it-works" data-testid="how-it-works-section"
      className="relative py-28 sm:py-36 grain-overlay overflow-hidden"
      style={{ background: 'rgba(7,7,9,0.85)' }}>

      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full"
          style={{ background: 'radial-gradient(ellipse, rgba(20,184,166,0.05) 0%, transparent 70%)' }} />
      </div>

      {/* Top connector */}
      <div className="flex justify-center mb-0 -mt-28 pt-28">
        <div className="w-px h-16 section-connector" />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        {/* Section number watermark */}
        <div className="absolute top-16 right-10 section-num" aria-hidden>02</div>

        <div className="max-w-3xl mb-16 lg:mb-20" data-reveal>
          <div className="label-eyebrow mb-4">How It Works</div>
          <h2 className="heading-tight text-white text-[clamp(2.5rem,5vw,4.5rem)] mb-6">
            Commission first<span className="text-gradient-teal">.</span>{' '}
            <br className="hidden sm:block" />
            Retainer when proven<span className="text-gradient-amber">.</span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed">
            A three-phase model engineered to remove every objection. You pay nothing until your training
            business pays you. Hover each phase to scan it.
          </p>
        </div>

        {/* Phase cards — with connecting lines between them */}
        <div className="relative grid md:grid-cols-3 gap-px">
          {/* Connecting horizontal line */}
          <div className="absolute top-[60px] left-0 right-0 h-px hidden md:block pointer-events-none"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(20,184,166,0.15) 20%, rgba(20,184,166,0.15) 80%, transparent)' }} />
          {PHASES.map((p, i) => (
            <PhaseCard key={p.phase} p={p} i={i} />
          ))}
        </div>
      </div>

      {/* Bottom connector */}
      <div className="flex justify-center mt-16">
        <div className="w-px h-16 section-connector" />
      </div>
    </section>
  );
}
