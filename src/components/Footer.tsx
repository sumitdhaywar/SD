import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { navLinks, profile } from '../data/content';

export function Footer() {
  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    history.pushState(null, '', '#');
  };

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.pushState(null, '', href);
    }
  };

  return (
    <footer className="border-t border-[var(--line)] bg-[var(--bg)]">
      <div className="section-wrap py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto_1fr] lg:items-start">
          <div>
            <p className="font-display text-[2rem] leading-none tracking-[-0.02em] text-[var(--fg)]">
              {profile.initials}<span className="text-[var(--accent)]">.</span>
            </p>
            <p className="mt-4 text-[14px] text-[var(--fg-muted)] max-w-[280px] leading-[1.8]">
              {profile.name}
              <br />
              <span className="text-[var(--fg-subtle)]">{profile.title}</span>
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3 lg:justify-center">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNav(e, link.href)}
                className="text-[13px] text-[var(--fg-muted)] hover:text-[var(--accent)] transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 lg:justify-end">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center border border-[var(--line)] text-[var(--fg-muted)] transition-all duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              aria-label="GitHub"
              title="GitHub"
            >
              <Github size={17} />
            </a>
            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center border border-[var(--line)] text-[var(--fg-muted)] transition-all duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <Linkedin size={17} />
              </a>
            )}
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex h-10 w-10 items-center justify-center border border-[var(--line)] text-[var(--fg-muted)] transition-all duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              aria-label="Email"
              title="Email"
            >
              <Mail size={17} />
            </a>
            <button
              onClick={scrollTop}
              className="inline-flex h-10 w-10 items-center justify-center border border-[var(--line)] text-[var(--fg-muted)] transition-all duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)] hover:-translate-y-0.5 ml-2"
              aria-label="Back to top"
              title="Back to top"
            >
              <ArrowUp size={17} />
            </button>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[var(--line)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-[12px] text-[var(--fg-subtle)]">
            &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-subtle)]">
            Designed &amp; built with care
          </p>
        </div>
      </div>
    </footer>
  );
}
