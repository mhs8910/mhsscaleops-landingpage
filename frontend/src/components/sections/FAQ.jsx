import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { FAQS } from '../../lib/constants';

function FAQItem({ f, i, isOpen, onToggle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22,1,0.36,1] }}
      data-testid={`faq-item-${i}`}
      className="faq-item group"
    >
      <button
        data-testid={`faq-trigger-${i}`}
        onClick={() => onToggle(i)}
        className="w-full flex items-start justify-between gap-6 py-6 text-left"
        aria-expanded={isOpen}
      >
        <span className={`font-display font-bold text-[1rem] sm:text-lg tracking-tight leading-snug transition-colors duration-300 ${isOpen ? 'text-teal-300' : 'text-white group-hover:text-teal-200'}`}>
          {f.q}
        </span>
        <div className={`flex-shrink-0 w-6 h-6 rounded-full border flex items-center justify-center transition-all duration-300 mt-0.5 ${isOpen ? 'border-teal-500/60 bg-teal-500/10 text-teal-400' : 'border-slate-700 text-slate-500 group-hover:border-slate-600'}`}>
          {isOpen ? <Minus size={12} /> : <Plus size={12} />}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            data-testid={`faq-content-${i}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22,1,0.36,1] }}
            className="overflow-hidden"
          >
            <p className="text-slate-400 text-base leading-relaxed pb-6 pr-10">{f.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(null);

  const toggle = (i) => setOpenIdx(prev => prev === i ? null : i);

  return (
    <section id="faq" data-testid="faq-section" className="relative py-28 sm:py-36 grain-overlay overflow-hidden">

      {/* Ambient */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(20,184,166,0.04) 0%, transparent 70%)' }} />
      </div>

      {/* Top connector */}
      <div className="flex justify-center -mt-28 pt-28 mb-0">
        <div className="w-px h-16 section-connector" />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        <div className="absolute top-16 right-10 section-num" aria-hidden>07</div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">

          {/* Left: Header */}
          <div className="lg:col-span-4" data-reveal>
            <div className="label-eyebrow mb-5">Common Questions</div>
            <h2 className="heading-tight text-white text-[clamp(2.2rem,4vw,3.5rem)] mb-6">
              The honest <br />
              answers<span className="text-gradient-amber">.</span>
            </h2>
            <p className="text-slate-400 text-base leading-relaxed mb-8">
              Everything skill-holders ask before agreeing to a zero-upfront partnership. Direct, operator answers.
            </p>
            <div className="hidden lg:flex items-center gap-3">
              <div className="w-8 h-px bg-teal-500/40" />
              <span className="text-[10px] uppercase tracking-[0.2em] text-slate-600 font-semibold">
                {FAQS.length} questions answered
              </span>
            </div>
          </div>

          {/* Right: Accordion */}
          <div className="lg:col-span-8">
            <div className="border-t border-slate-800/60">
              {FAQS.map((f, i) => (
                <FAQItem key={i} f={f} i={i} isOpen={openIdx === i} onToggle={toggle} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center mt-16">
        <div className="w-px h-16 section-connector" />
      </div>
    </section>
  );
}
