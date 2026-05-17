import { motion } from 'framer-motion';
import {
  Stethoscope, Cpu, Briefcase, Megaphone,
  Activity, Palette, TrendingUp, GraduationCap, Brain, Code,
} from 'lucide-react';

const NICHES_RICH = [
  { label: 'Doctors',        icon: Stethoscope, a: '#14b8a6', b: '#2dd4bf' },
  { label: 'Engineers',      icon: Cpu,         a: '#0d9488', b: '#14b8a6' },
  { label: 'Coaches',        icon: Briefcase,   a: '#f59e0b', b: '#fbbf24' },
  { label: 'Marketers',      icon: Megaphone,   a: '#14b8a6', b: '#f59e0b' },
  { label: 'Fitness',        icon: Activity,    a: '#fbbf24', b: '#f59e0b' },
  { label: 'Designers',      icon: Palette,     a: '#2dd4bf', b: '#0d9488' },
  { label: 'Finance',        icon: TrendingUp,  a: '#f59e0b', b: '#14b8a6' },
  { label: 'Educators',      icon: GraduationCap, a: '#14b8a6', b: '#fbbf24' },
  { label: 'Knowledge Pros', icon: Brain,       a: '#0d9488', b: '#f59e0b' },
  { label: 'Freelancers',    icon: Code,        a: '#2dd4bf', b: '#14b8a6' },
];

const CRITERIA = [
  { label: 'Earned expertise',  desc: "You've actually done the work — not just read about it." },
  { label: 'Willing on camera', desc: "You'll show up consistently for content and calls." },
  { label: 'Long-game mindset', desc: "You measure in months, not days. We build assets, not noise." },
];

export default function Niches() {
  return (
    <section id="niches" data-testid="niches-section" className="relative py-28 sm:py-36 grain-overlay overflow-hidden">
      {/* Ambient */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-1/2 left-0 w-[500px] h-[400px] rounded-full"
          style={{ background: 'radial-gradient(ellipse, rgba(20,184,166,0.04) 0%, transparent 70%)' }} />
      </div>

      {/* Top connector */}
      <div className="flex justify-center -mt-28 pt-28 mb-0">
        <div className="w-px h-16 section-connector" />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-14">
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22,1,0.36,1] }}
          >
            <div className="label-eyebrow mb-4">Who It's Built For</div>
            <h2 className="heading-tight text-white text-[clamp(2.5rem,5vw,4.5rem)]">
              Real expertise<span className="text-gradient-teal">.</span>
              <br />
              Ready to be packaged<span className="text-gradient-amber">.</span>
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
              The model works in any field where someone has earned, teachable expertise — and the willingness
              to show up. Hover to reveal each niche.
            </p>
          </motion.div>
        </div>

        {/* Pill nav */}
        <ul className="pill-nav flex flex-wrap gap-4" data-testid="niches-pill-nav">
          {NICHES_RICH.map((n, i) => {
            const Icon = n.icon;
            return (
              <motion.li
                key={n.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.05, ease: [0.22,1,0.36,1] }}
                className="pill-nav-slot"
              >
                <button
                  type="button"
                  className="pill-nav-item"
                  style={{ '--pillA': n.a, '--pillB': n.b }}
                  data-testid={`niche-pill-${i}`}
                  aria-label={n.label}
                >
                  <span className="pill-nav-icon">
                    <Icon size={20} strokeWidth={1.6} />
                  </span>
                  <span className="pill-nav-label">{n.label}</span>
                </button>
              </motion.li>
            );
          })}
        </ul>

        {/* Criteria grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22,1,0.36,1] }}
          className="mt-20"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-8 h-px bg-teal-500/40" />
            <span className="label-eyebrow">Selection criteria</span>
          </div>
          <div className="grid sm:grid-cols-3 gap-px border border-slate-800/50 overflow-hidden rounded-sm">
            {CRITERIA.map((c, i) => (
              <div
                key={i}
                data-testid={`niches-criteria-${i}`}
                className="hover-card p-7 border border-transparent"
                style={{ background: 'rgba(10,11,14,0.9)' }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-6 h-6 rounded-sm border border-teal-500/30 flex items-center justify-center text-[11px] font-bold text-teal-400"
                    style={{ background: 'rgba(20,184,166,0.06)' }}>
                    {i + 1}
                  </div>
                  <div className="font-display font-bold text-white text-lg tracking-tight">{c.label}</div>
                </div>
                <div className="text-sm text-slate-400 leading-relaxed pl-9">{c.desc}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="flex justify-center mt-16">
        <div className="w-px h-16 section-connector" />
      </div>
    </section>
  );
}
