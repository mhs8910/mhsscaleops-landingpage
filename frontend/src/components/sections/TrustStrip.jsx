import { NICHES } from '../../lib/constants';

export default function TrustStrip() {
  const items = [...NICHES, ...NICHES, ...NICHES];
  return (
    <section data-testid="trust-strip" className="relative overflow-hidden py-0">
      {/* Top line */}
      <div className="divider-glow-bright" />

      <div className="relative py-7 bg-[#07070a]">
        {/* Left/right gradient fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(90deg, #07070a, transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(-90deg, #07070a, transparent)' }} />

        {/* Label */}
        <div className="absolute left-6 sm:left-10 top-1/2 -translate-y-1/2 z-20">
          <span className="label-eyebrow bg-[#07070a] pr-4">Built for experts in</span>
        </div>

        {/* Marquee */}
        <div className="marquee-track overflow-hidden">
          <div className="marquee-inner" style={{ paddingLeft: '260px' }}>
            {items.map((n, i) => (
              <div key={i} className="flex items-center gap-0">
                <span
                  className="font-display font-light text-[clamp(1.3rem,2.5vw,2rem)] text-slate-600 tracking-tight whitespace-nowrap px-8
                             hover:text-slate-300 transition-colors duration-300 cursor-default"
                >
                  {n}
                </span>
                <span className="w-1 h-1 rounded-full bg-teal-500/40 flex-shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom line + connector dot */}
      <div className="divider-glow-bright" />
      <div className="flex justify-center py-0">
        <div className="w-px h-16 section-connector" />
      </div>
    </section>
  );
}
