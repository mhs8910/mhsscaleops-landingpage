import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { LINKS } from '../../lib/constants';

const PRINCIPLES = [
  "I don't take retainer until I've earned your trust with revenue.",
  "I build operating systems, not slide decks.",
  "I refuse work where the expert won't show up.",
  "I optimize for compounding outcomes, not vanity metrics.",
];

export default function Founder() {
  return (
    <section data-testid="founder-section"
      className="relative py-28 sm:py-36 overflow-hidden grain-overlay"
      style={{ background: 'rgba(7,7,9,0.9)', borderTop: '1px solid rgba(15,23,42,0.6)', borderBottom: '1px solid rgba(15,23,42,0.6)' }}>

      {/* Ambient */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none -z-10"
        style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.06) 0%, transparent 65%)' }} />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full pointer-events-none -z-10"
        style={{ background: 'radial-gradient(circle, rgba(20,184,166,0.04) 0%, transparent 65%)' }} />

      {/* Top connector */}
      <div className="flex justify-center -mt-28 pt-28 mb-0">
        <div className="w-px h-16 section-connector" />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        <div className="absolute top-16 right-10 section-num" aria-hidden>05</div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22,1,0.36,1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative max-w-[420px]">
              {/* Decorative offset border */}
              <div className="absolute inset-0 translate-x-4 translate-y-4 border border-amber-500/20 rounded-sm pointer-events-none" />
              <div className="absolute inset-0 translate-x-2 translate-y-2 border border-teal-500/15 rounded-sm pointer-events-none" />

              {/* Portrait container */}
              <div className="relative border border-slate-800/60 rounded-sm overflow-hidden aspect-[4/5]"
                style={{ background: 'linear-gradient(180deg, #0a0b0e 0%, #0f1115 100%)' }}>
                <img
                  src="/assets/hassan-cutout.png"
                  alt="Muhammad Hassan Shafiq"
                  className="w-full h-full object-contain object-bottom"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#07070a] via-[#07070a]/20 to-transparent pointer-events-none" />
                <div className="absolute inset-0 pointer-events-none"
                  style={{ background: 'radial-gradient(circle at 50% 25%, rgba(20,184,166,0.10), transparent 60%)' }} />

                {/* Name badge */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="divider-glow mb-4" />
                  <div className="font-display font-black text-white text-xl tracking-tight">Muhammad Hassan Shafiq</div>
                  <div className="label-eyebrow mt-1">Founder · MHS-ScaleOps</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22,1,0.36,1] }}
            className="lg:col-span-7"
          >
            <div className="label-eyebrow mb-5">The Operator</div>
            <h2 className="heading-tight text-white text-[clamp(2.2rem,5vw,4rem)] mb-8">
              I don't sell decks<span className="text-gradient-amber">.</span>
              <br />
              I build <span className="text-gradient-teal">businesses</span>.
            </h2>

            <p className="text-slate-300 text-lg leading-relaxed mb-5">
              I'm Hassan. I build online training businesses for experts who are great at their craft
              but tired of the noise around how to "monetize" it.
            </p>
            <p className="text-slate-400 text-base leading-relaxed mb-10">
              My model is simple: you bring expertise, I bring execution. I take zero upfront and only earn
              when paying students show up. That alignment is what makes this actually work — not a sales pitch,
              an operating principle.
            </p>

            {/* Principles */}
            <div className="space-y-4 mb-10">
              {PRINCIPLES.map((p, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.08, ease: [0.22,1,0.36,1] }}
                  data-testid={`principle-${i}`}
                  className="flex items-start gap-4 group"
                >
                  <div className="mt-1.5 flex-shrink-0 w-5 h-5 rounded-sm border border-teal-500/30 flex items-center justify-center group-hover:border-teal-500/60 transition-colors duration-300"
                    style={{ background: 'rgba(20,184,166,0.05)' }}>
                    <span className="text-teal-400 text-[10px] font-bold">{i + 1}</span>
                  </div>
                  <p className="text-slate-300 text-[15px] leading-relaxed group-hover:text-white transition-colors duration-300">{p}</p>
                </motion.div>
              ))}
            </div>

            <a
              href={LINKS.calendly}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="founder-calendly-cta"
              className="group btn-amber shine-on-hover inline-flex items-center gap-2.5 px-7 py-4 font-bold text-[15px] tracking-wide rounded-sm glow-amber"
            >
              Talk to me directly
              <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:rotate-45" />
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
