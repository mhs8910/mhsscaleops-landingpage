import { motion } from 'framer-motion';
import { Mail, Calendar, Instagram, ArrowUpRight } from 'lucide-react';
import { LINKS, NAV_ITEMS } from '../../lib/constants';

export default function Footer() {
  return (
    <footer data-testid="site-footer"
      className="relative pt-20 pb-10 overflow-hidden grain-overlay"
      style={{ background: '#050505', borderTop: '1px solid rgba(10,11,14,1)' }}
    >
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 divider-glow-bright" />

      {/* Ambient glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[300px] pointer-events-none -z-10"
        style={{ background: 'radial-gradient(ellipse, rgba(20,184,166,0.04) 0%, transparent 70%)' }} />

      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">

        {/* ── Top: Big tagline ── */}
        <div className="mb-16 pb-16" style={{ borderBottom: '1px solid rgba(15,23,42,0.6)' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22,1,0.36,1] }}
          >
            <div className="label-eyebrow mb-6">MHS-ScaleOps</div>
            <p className="font-display font-black text-[clamp(2rem,5vw,4rem)] text-white/10 leading-tight tracking-tight max-w-4xl">
              I build expert-led online training businesses — at{' '}
              <span className="text-gradient-teal" style={{ WebkitTextFillColor: 'initial', color: 'rgba(20,184,166,0.25)' }}>zero upfront cost</span>.
              I only get paid when{' '}
              <span style={{ color: 'rgba(245,158,11,0.25)' }}>you make money</span>.
            </p>
          </motion.div>
        </div>

        {/* ── Links grid ── */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10 mb-16">

          {/* Brand col */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <img src="/assets/mhs-logo.png" alt="MHS-ScaleOps" className="h-9 w-9 object-contain" />
              <div>
                <div className="font-display font-black text-white text-[1.05rem] tracking-tight">MHS-ScaleOps</div>
                <div className="text-[9px] uppercase tracking-[0.22em] text-teal-500 font-medium">Operator · Pakistan → Global</div>
              </div>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-sm mb-7">
              Course, funnel, content, and marketing — built end-to-end at zero upfront cost.
              I only get paid when you make money.
            </p>
            <div className="flex gap-2.5">
              {[
                { href: `mailto:${LINKS.email}`, icon: <Mail size={14} />, label: 'Email', testid: 'footer-email-link' },
                { href: LINKS.calendly, icon: <Calendar size={14} />, label: 'Calendly', testid: 'footer-calendly-link' },
                { href: LINKS.naixol, icon: <Instagram size={14} />, label: 'Instagram', testid: 'footer-instagram-link' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  data-testid={s.testid}
                  aria-label={s.label}
                  className="w-9 h-9 border border-slate-800 hover:border-teal-500/50 flex items-center justify-center text-slate-500 hover:text-teal-400 transition-all duration-300 rounded-sm hover:shadow-[0_0_20px_rgba(20,184,166,0.15)]"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigate */}
          <div className="lg:col-span-3">
            <div className="label-eyebrow mb-5">Navigate</div>
            <ul className="space-y-3">
              {NAV_ITEMS.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    data-testid={`footer-nav-${n.label.toLowerCase().replace(/\s+/g, '-')}`}
                    className="group text-sm text-slate-500 hover:text-white transition-colors duration-300 flex items-center gap-2"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-teal-500 transition-all duration-300" />
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <div className="label-eyebrow mb-5">Contact</div>
            <ul className="space-y-4">
              <li>
                <a href={`mailto:${LINKS.email}`}
                  className="group text-sm text-slate-500 hover:text-white transition-colors duration-300 break-all flex items-start gap-2">
                  <Mail size={13} className="mt-0.5 text-slate-600 group-hover:text-teal-400 transition-colors flex-shrink-0" />
                  {LINKS.email}
                </a>
              </li>
              <li>
                <a href={LINKS.calendly} target="_blank" rel="noopener noreferrer"
                  className="group text-sm text-slate-500 hover:text-white transition-colors duration-300 break-all flex items-start gap-2">
                  <Calendar size={13} className="mt-0.5 text-slate-600 group-hover:text-teal-400 transition-colors flex-shrink-0" />
                  {LINKS.calendly.replace('https://', '')}
                </a>
              </li>
              <li>
                <a href="#apply"
                  className="group inline-flex items-center gap-2 text-sm text-teal-500 hover:text-teal-300 transition-colors duration-300 font-semibold">
                  Apply Form
                  <ArrowUpRight size={13} className="transition-transform duration-300 group-hover:rotate-45" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="flex flex-col sm:flex-row justify-between gap-4 pt-7"
          style={{ borderTop: '1px solid rgba(15,23,42,0.6)' }}>
          <div className="text-[11px] text-slate-600">
            © {new Date().getFullYear()} MHS-ScaleOps. Built and operated by Muhammad Hassan Shafiq.
          </div>
          <div className="flex items-center gap-4 text-[11px] text-slate-600">
            <span className="w-1 h-1 rounded-full bg-teal-500/40" />
            <span>Zero upfront · Pay on results</span>
            <span className="w-1 h-1 rounded-full bg-amber-500/40" />
            <span>Pakistan → Global</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
