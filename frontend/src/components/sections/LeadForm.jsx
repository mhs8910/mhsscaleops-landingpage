import { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { ArrowRight, Check, Loader2, AlertCircle, Mail } from 'lucide-react';
import { LINKS } from '../../lib/constants';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const REVENUE_TIERS = [
  'Pre-revenue · Just starting',
  '$0 – $500 / month',
  '$500 – $2,000 / month',
  '$2,000 – $10,000 / month',
  '$10,000+ / month',
];

const BENEFITS = [
  'No sales pitch — operator-led conversation',
  'No upfront cost ever required',
  "You'll know exactly what we build, in what order",
];

function Field({ label, required, children }) {
  return (
    <label className="block group">
      <span className="text-[10px] uppercase tracking-[0.22em] text-slate-500 font-semibold mb-2 block group-focus-within:text-teal-400 transition-colors duration-300">
        {label}{required && <span className="text-amber-500"> *</span>}
      </span>
      {children}
    </label>
  );
}

const inputCls = "w-full bg-transparent border border-slate-800 px-4 py-3 text-white text-sm focus:border-teal-500/60 focus:outline-none transition-colors duration-300 rounded-sm placeholder:text-slate-600 hover:border-slate-700";

export default function LeadForm() {
  const [form, setForm] = useState({ name: '', email: '', expertise: '', monthly_revenue: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === 'loading') return;
    setStatus('loading');
    setErrorMsg('');
    try {
      const payload = { ...form };
      if (!payload.monthly_revenue) delete payload.monthly_revenue;
      if (!payload.message) delete payload.message;
      await axios.post(`${API}/leads`, payload);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      const detail = err?.response?.data?.detail;
      setErrorMsg(typeof detail === 'string' ? detail : 'Something went wrong. Try again or email us directly.');
    }
  };

  return (
    <section id="apply" data-testid="lead-form-section"
      className="relative py-28 sm:py-36 overflow-hidden grain-overlay"
      style={{ background: 'rgba(7,7,9,0.92)', borderTop: '1px solid rgba(15,23,42,0.6)', borderBottom: '1px solid rgba(15,23,42,0.6)' }}>

      {/* Ambient glows */}
      <div className="absolute -top-20 -left-20 w-[500px] h-[500px] rounded-full pointer-events-none -z-10"
        style={{ background: 'radial-gradient(circle, rgba(20,184,166,0.06) 0%, transparent 65%)' }} />
      <div className="absolute -bottom-20 -right-20 w-[500px] h-[500px] rounded-full pointer-events-none -z-10"
        style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.04) 0%, transparent 65%)' }} />

      {/* Top connector */}
      <div className="flex justify-center -mt-28 pt-28 mb-0">
        <div className="w-px h-16 section-connector" />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        <div className="absolute top-16 right-10 section-num" aria-hidden>08</div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">

          {/* Left */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22,1,0.36,1] }}
          >
            <div className="label-eyebrow mb-5">Apply to Build With Me</div>
            <h2 className="heading-tight text-white text-[clamp(2.2rem,4.5vw,3.8rem)] mb-6">
              Tell me about<br />
              your <span className="text-gradient-teal">expertise</span>
              <span className="text-gradient-amber">.</span>
            </h2>
            <p className="text-slate-400 text-base leading-relaxed mb-10">
              Two minutes. Five questions. If we're a fit, you'll get a Calendly link in your inbox within
              24 hours. If we're not, I'll tell you straight — no pretending.
            </p>

            <ul className="space-y-4 mb-10">
              {BENEFITS.map((b, i) => (
                <motion.li
                  key={b}
                  initial={{ opacity: 0, x: 15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                  className="flex gap-3 items-start text-slate-300 text-sm"
                >
                  <div className="mt-0.5 w-4 h-4 rounded-sm border border-teal-500/40 flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(20,184,166,0.08)' }}>
                    <Check size={10} className="text-teal-400" />
                  </div>
                  {b}
                </motion.li>
              ))}
            </ul>

            <div className="flex items-center gap-2 text-sm">
              <Mail size={13} className="text-slate-600 flex-shrink-0" />
              <span className="text-slate-500">Prefer email?</span>
              <a href={`mailto:${LINKS.email}`} className="text-teal-400 hover:text-teal-300 transition-colors">{LINKS.email}</a>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22,1,0.36,1] }}
          >
            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                data-testid="lead-form-success"
                className="glass border border-teal-500/30 p-8 sm:p-10 rounded-sm"
                style={{ background: 'rgba(20,184,166,0.03)' }}
              >
                <div className="w-14 h-14 bg-teal-500 text-black flex items-center justify-center rounded-sm mb-6 glow-teal-sm">
                  <Check size={26} strokeWidth={3} />
                </div>
                <h3 className="font-display font-black text-white text-3xl tracking-tight mb-3">Got it. Talk soon.</h3>
                <p className="text-slate-300 text-base leading-relaxed mb-8">
                  Your application is in. I personally read every one. You'll hear from me within 24 hours
                  — usually faster — with a Calendly link or a clear "not a fit" note.
                </p>
                <a
                  href={LINKS.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="lead-form-calendly-cta"
                  className="group btn-amber shine-on-hover inline-flex items-center gap-2 px-6 py-3 font-bold text-sm tracking-wide rounded-sm"
                >
                  Or grab a slot now <ArrowRight size={15} />
                </a>
              </motion.div>
            ) : (
              <form
                onSubmit={onSubmit}
                data-testid="lead-form"
                className="glass border border-slate-800/50 p-7 sm:p-9 rounded-sm space-y-5"
                style={{ background: 'rgba(10,11,14,0.9)' }}
              >
                {/* Top gradient line */}
                <div className="divider-glow-bright -mt-9 sm:-mt-9 mb-7 -mx-7 sm:-mx-9" />

                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Name" required>
                    <input name="name" type="text" required minLength={2} value={form.name} onChange={onChange}
                      data-testid="lead-form-name" className={inputCls} placeholder="Muhammad Ali" />
                  </Field>
                  <Field label="Email" required>
                    <input name="email" type="email" required value={form.email} onChange={onChange}
                      data-testid="lead-form-email" className={inputCls} placeholder="you@domain.com" />
                  </Field>
                </div>

                <Field label="Your expertise / niche" required>
                  <input name="expertise" type="text" required minLength={2} value={form.expertise} onChange={onChange}
                    data-testid="lead-form-expertise" className={inputCls}
                    placeholder="e.g. Cardiology · IELTS prep · Frontend dev · Trading psychology" />
                </Field>

                <Field label="Current monthly revenue (optional)">
                  <select name="monthly_revenue" value={form.monthly_revenue} onChange={onChange}
                    data-testid="lead-form-revenue"
                    className={`${inputCls} cursor-pointer`} style={{ background: '#050505' }}>
                    <option value="">Select a range</option>
                    {REVENUE_TIERS.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </Field>

                <Field label="What are you trying to build? (optional)">
                  <textarea name="message" rows={4} value={form.message} onChange={onChange}
                    data-testid="lead-form-message" className={`${inputCls} resize-none`}
                    placeholder="Tell me what you teach, what you've tried, and where you're stuck." />
                </Field>

                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    data-testid="lead-form-error"
                    className="flex items-start gap-2 border border-red-500/30 bg-red-500/5 p-4 text-sm text-red-300 rounded-sm"
                  >
                    <AlertCircle size={15} className="shrink-0 mt-0.5" />
                    {errorMsg}
                  </motion.div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  data-testid="lead-form-submit"
                  className="w-full btn-amber shine-on-hover inline-flex items-center justify-center gap-2 px-6 py-4 font-bold text-base tracking-wide rounded-sm glow-amber disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? (
                    <><Loader2 size={18} className="animate-spin" /> Submitting...</>
                  ) : (
                    <>Send Application <ArrowRight size={17} /></>
                  )}
                </button>

                <p className="text-[11px] text-slate-600 text-center">
                  By submitting, you agree to be contacted about this application. We don't share or sell data.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      <div className="flex justify-center mt-16">
        <div className="w-px h-16 section-connector" />
      </div>
    </section>
  );
}
