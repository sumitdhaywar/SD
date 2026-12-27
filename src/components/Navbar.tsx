import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Download, Menu, Moon, Sun, X } from 'lucide-react';
import { navLinks, profile } from '../data/content';
import { useActiveSection } from '../hooks/useActiveSection';

type Props = {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
};

export function Navbar({ theme, onToggleTheme }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const activeRaw = useActiveSection(['about', 'skills', 'projects', 'experience', 'work', 'contact']);
  const active = activeRaw || 'top';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const goTo = (href: string) => {
    setOpen(false);
    const id = href.replace('#', '');
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      history.pushState(null, '', '#');
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.pushState(null, '', href);
    }
  };

  const goTop = (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    history.pushState(null, '', '#');
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled || open
            ? 'bg-[var(--nav-bg)] backdrop-blur-xl border-b border-[var(--line)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <nav className="section-wrap flex h-[72px] sm:h-[80px] items-center justify-between gap-6" aria-label="Primary">
          <a
            href="#top"
            onClick={goTop}
            className="relative z-10 font-display font-extrabold text-[1.45rem] leading-none tracking-[-0.03em] text-[var(--fg)] transition-colors duration-300 hover:text-[var(--accent)]"
            aria-label="Go to top"
          >
            {profile.initials}
            <span className="text-[var(--accent)]">.</span>
          </a>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const id = link.href.replace('#', '');
              const isActive = active === id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); goTo(link.href); }}
                  className={`relative py-2 text-[13px] tracking-[0.02em] transition-colors duration-300 ${
                    isActive ? 'text-[var(--fg)]' : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                  }`}
                  aria-current={isActive ? 'true' : undefined}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 -bottom-0.5 h-px bg-[var(--accent)] transition-all duration-300 ${
                      isActive ? 'w-full opacity-100' : 'w-0 opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={onToggleTheme}
              className="inline-flex h-10 w-10 items-center justify-center border border-[var(--line)] text-[var(--fg-muted)] transition-all duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <a
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              className="inline-flex items-center gap-2.5 border border-[var(--line-strong)] px-5 py-2.5 text-[12px] font-medium tracking-[0.05em] text-[var(--fg)] transition-all duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>Resume</span>
              <Download size={14} />
            </a>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={onToggleTheme}
              className="inline-flex h-10 w-10 items-center justify-center border border-[var(--line)] text-[var(--fg-muted)] transition-all duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <button
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center border border-[var(--line)] text-[var(--fg)] transition-all duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-nav"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            className="fixed inset-0 z-40 bg-[var(--bg)] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="section-wrap flex h-full flex-col justify-end pb-10 pt-28">
              <p className="eyebrow mb-8">Navigation</p>
              <div className="flex flex-col">
                {navLinks.map((link, i) => {
                  const id = link.href.replace('#', '');
                  const isActive = active === id;
                  return (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => { e.preventDefault(); goTo(link.href); }}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.04 * i, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="group flex items-center justify-between border-t border-[var(--line)] py-5"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-[11px] text-[var(--accent)]">0{i + 1}</span>
                        <span className={`font-display font-bold text-[2rem] sm:text-[2.6rem] leading-none tracking-[-0.03em] transition-colors duration-300 ${isActive ? 'text-[var(--accent)]' : 'text-[var(--fg)] group-hover:text-[var(--accent)]'}`}>
                          {link.label}
                        </span>
                      </span>
                      <ArrowUpRight size={20} className="text-[var(--fg-subtle)] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[var(--accent)]" />
                    </motion.a>
                  );
                })}
                <div className="border-t border-[var(--line)]" />
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href={profile.resumeUrl}
                  download={profile.resumeFileName}
                  className="btn-primary"
                  onClick={() => setOpen(false)}
                >
                  <span>Download Resume</span>
                  <Download size={15} />
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}


