import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { LINKS, NAV_ITEMS } from '../../lib/constants';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollDir, setScrollDir] = useState('up');
  const [lastY, setLastY] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setScrollDir(y > lastY && y > 80 ? 'down' : 'up');
      setLastY(y);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [lastY]);

  return (
    <motion.header
      data-testid="site-navbar"
      initial={{ y: -100 }}
      animate={{ y: scrollDir === 'down' && scrolled ? -100 : 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled
          ? 'backdrop-blur-2xl border-b'
          : 'border-b border-transparent'
      }`}
      style={{
        background: scrolled ? 'rgba(5,5,5,0.85)' : 'transparent',
        borderColor: scrolled ? 'rgba(15,23,42,0.7)' : 'transparent',
      }}
    >
      {/* Top border gradient — always visible but subtle */}
      {scrolled && <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(20,184,166,0.2), transparent)' }} />}

      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 h-16 sm:h-18 flex items-center justify-between">

        {/* Logo */}
        <a href="#top" data-testid="navbar-logo" className="group flex items-center gap-3">
          <div className="relative w-8 h-8 flex-shrink-0">
            <img src="/assets/mhs-logo.png" alt="MHS-ScaleOps" className="w-full h-full object-contain" />
          </div>
          <div className="leading-tight">
            <div className="font-display font-black text-white text-[15px] tracking-tight group-hover:text-teal-300 transition-colors duration-300">
              MHS-ScaleOps
            </div>
            <div className="text-[8px] uppercase tracking-[0.25em] text-teal-500 font-medium">
              Operator · Pakistan → Global
            </div>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              data-testid={`nav-link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
              className="relative text-[13px] text-slate-400 hover:text-white tracking-wide font-medium transition-colors duration-300 group py-1"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-px bg-teal-500 group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={LINKS.calendly}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="navbar-calendly-cta"
            className="group btn-amber shine-on-hover inline-flex items-center gap-2 px-5 py-2.5 font-semibold text-[13px] tracking-wide rounded-sm"
          >
            Book Free Call
            <ArrowUpRight size={13} className="transition-transform duration-300 group-hover:rotate-45" />
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="toggle menu"
          data-testid="navbar-mobile-toggle"
          className="lg:hidden p-2 text-white hover:text-teal-400 transition-colors"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22,1,0.36,1] }}
            className="lg:hidden overflow-hidden"
            style={{ background: 'rgba(5,5,5,0.97)', borderTop: '1px solid rgba(15,23,42,0.7)' }}
          >
            <div className="px-6 py-7 flex flex-col gap-5">
              {NAV_ITEMS.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  data-testid={`mobile-nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                  className="text-slate-300 hover:text-teal-400 text-base font-medium transition-colors flex items-center gap-3"
                >
                  <span className="w-4 h-px bg-slate-700" />
                  {item.label}
                </motion.a>
              ))}
              <motion.a
                href={LINKS.calendly}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: NAV_ITEMS.length * 0.06 }}
                data-testid="mobile-calendly-cta"
                className="mt-2 btn-amber shine-on-hover inline-flex justify-center items-center gap-2 px-5 py-3.5 font-bold text-[14px] tracking-wide rounded-sm glow-amber"
              >
                Book Free Call
                <ArrowUpRight size={14} />
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
