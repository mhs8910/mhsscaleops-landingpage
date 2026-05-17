import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

const LOOM_PLACEHOLDER = '';

export default function VideoIntro() {
  const [playing, setPlaying] = useState(false);

  return (
    <section data-testid="video-intro-section" className="relative py-20 sm:py-24 overflow-hidden">
      {/* Connector from above */}
      <div className="flex justify-center -mt-20 pt-20 mb-0">
        <div className="w-px h-12 section-connector" />
      </div>

      <div className="max-w-[900px] mx-auto px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22,1,0.36,1] }}
          className="text-center mb-10"
        >
          <div className="label-eyebrow mb-4">90-Second Intro</div>
          <h2 className="heading-tight text-white text-[clamp(2rem,4vw,3.5rem)] mb-4">
            From the operator<span className="text-gradient-amber">.</span>
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto text-base leading-relaxed">
            A short straight-talk explainer on the model, who it's for, and how we'll work together.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22,1,0.36,1] }}
          className="relative aspect-video rounded-sm overflow-hidden border border-slate-800/60 group"
          style={{ background: '#0a0b0e' }}
        >
          {/* Top gradient line */}
          <div className="absolute top-0 left-0 right-0 z-10 divider-glow-bright opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {playing && LOOM_PLACEHOLDER ? (
            <iframe
              title="MHS-ScaleOps Founder Intro"
              src={LOOM_PLACEHOLDER}
              allow="autoplay; fullscreen; picture-in-picture"
              className="w-full h-full border-0"
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              data-testid="video-play-button"
              disabled={!LOOM_PLACEHOLDER}
              className="absolute inset-0 w-full h-full flex flex-col items-center justify-center text-white"
              aria-label="Play founder intro video"
            >
              <img
                src="https://images.pexels.com/photos/10657877/pexels-photo-10657877.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=720&w=1280"
                alt=""
                className="absolute inset-0 w-full h-full object-cover grayscale opacity-35 group-hover:opacity-45 transition-opacity duration-700 group-hover:scale-[1.02] transition-transform"
              />
              <div className="absolute inset-0"
                style={{ background: 'linear-gradient(135deg, rgba(5,5,5,0.95) 0%, rgba(5,5,5,0.65) 50%, rgba(20,184,166,0.08) 100%)' }} />

              {/* Play button with pulse rings */}
              <div className="relative z-10 flex flex-col items-center gap-5">
                <div className="relative">
                  <div className="pulse-ring" />
                  <div className="pulse-ring pulse-ring-delay" />
                  <div className={`relative w-20 h-20 rounded-full bg-amber-500 text-black flex items-center justify-center shadow-2xl glow-amber group-hover:scale-110 transition-transform duration-300 ${!LOOM_PLACEHOLDER ? 'opacity-70' : ''}`}>
                    <Play size={26} fill="currentColor" className="ml-1" />
                  </div>
                </div>
                {!LOOM_PLACEHOLDER && (
                  <div className="glass border border-slate-700/50 px-5 py-2.5 rounded-sm text-xs text-slate-400 tracking-wide">
                    Founder video coming soon — Hassan will record this directly.
                  </div>
                )}
              </div>
            </button>
          )}
        </motion.div>
      </div>

      <div className="flex justify-center mt-12">
        <div className="w-px h-12 section-connector" />
      </div>
    </section>
  );
}
