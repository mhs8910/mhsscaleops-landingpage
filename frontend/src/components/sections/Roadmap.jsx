import { motion } from 'framer-motion';
import { ROADMAP } from '../../lib/constants';
import { useTilt } from '../../hooks/useTilt';

const weekColors = [
  { accent: '#14b8a6', label: 'teal' },
  { accent: '#2dd4bf', label: 'teal-light' },
  { accent: '#f59e0b', label: 'amber' },
  { accent: '#fbbf24', label: 'amber-light' },
];

function RoadmapCard({ r, i }) {
  const tiltRef = useTilt({ max: 5, damping: 0.12 });
  const color = weekColors[i] || weekColors[0];

  return (
    <motion.div
      ref={tiltRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22,1,0.36,1] }}
      data-testid={`roadmap-week-${i + 1}`}
      className="roadmap-card glass border border-slate-800/50 p-7 cursor-default will-change-transform shine-on-hover"
      style={{ background: 'rgba(10,11,14,0.9)' }}
    >
      {/* Week number — large watermark */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="text-[9px] uppercase tracking-[0.25em] font-semibold mb-1" style={{ color: color.accent }}>
            {r.week}
          </div>
          <h3 className="font-display font-bold text-white text-xl tracking-tight">{r.title}</h3>
        </div>
        <span
          className="font-display font-black text-[4.5rem] leading-none tracking-tighter select-none"
          style={{ color: `${color.accent}0A` }}
        >
          0{i + 1}
        </span>
      </div>

      {/* Divider */}
      <div className="h-px mb-6 transition-all duration-500"
        style={{ background: `linear-gradient(90deg, ${color.accent}40, transparent)` }} />

      {/* Items */}
      <ul className="space-y-3">
        {r.items.map((it, j) => (
          <li key={it} className="flex gap-3 items-start text-sm text-slate-400 group-hover:text-slate-300 transition-colors">
            <div
              className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
              style={{ background: color.accent, opacity: 0.7 + j * 0.1 }}
            />
            {it}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function Roadmap() {
  return (
    <section data-testid="roadmap-section" className="relative py-28 sm:py-36 grain-overlay overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute bottom-0 left-0 w-[600px] h-[400px] rounded-full"
          style={{ background: 'radial-gradient(ellipse, rgba(20,184,166,0.06) 0%, transparent 70%)' }} />
      </div>

      {/* Top connector */}
      <div className="flex justify-center -mt-28 pt-28 mb-0">
        <div className="w-px h-16 section-connector" />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        <div className="absolute top-16 right-10 section-num" aria-hidden>04</div>

        {/* Header */}
        <div className="max-w-3xl mb-16" data-reveal>
          <div className="label-eyebrow mb-4">The 30-Day Build</div>
          <h2 className="heading-tight text-white text-[clamp(2.5rem,5vw,4.5rem)] mb-6">
            From silence to <br />
            students in <span className="text-gradient-amber">30 days</span>.
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed">
            A clean four-week production sprint. Each week ends with deliverables you can see, click, and share.
          </p>
        </div>

        {/* Timeline track */}
        <div className="relative mb-8 hidden md:block">
          <div className="h-px w-full" style={{ background: 'linear-gradient(90deg, transparent, rgba(20,184,166,0.2) 20%, rgba(20,184,166,0.2) 80%, transparent)' }} />
          <div className="absolute top-0 left-0 h-px"
            style={{ width: '25%', background: 'linear-gradient(90deg, #14b8a6, #2dd4bf)' }} />
          {[0,1,2,3].map(i => (
            <div key={i} className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full border border-teal-500/60"
              style={{ left: `${i * 25 + 12.5}%`, background: '#14b8a6', transform: 'translate(-50%, -50%)' }} />
          ))}
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4" data-stagger>
          {ROADMAP.map((r, i) => (
            <RoadmapCard key={r.week} r={r} i={i} />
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
