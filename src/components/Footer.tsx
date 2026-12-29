import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { NAV_ITEMS, PROFILE, SITE_META, SOCIAL_LINKS } from '../data/content';

const socialIconMap = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
};

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="hairline-t bg-bg">
      <div className="container-editorial py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          {/* Left monogram and identity */}
          <div className="lg:col-span-5">
            <a
              href="#home"
              className="inline-block font-display text-6xl font-extrabold leading-none tracking-[-0.05em] text-fg transition-opacity hover:opacity-85 sm:text-7xl"
              aria-label="Back to home"
            >
              {PROFILE.initials}
              <span className="text-accent">.</span>
            </a>
            <p className="mt-5 font-display text-lg font-semibold tracking-tight text-fg">
              {PROFILE.fullName}
            </p>
            <p className="mt-1 text-sm text-fg-muted">{PROFILE.role}</p>
          </div>

          {/* Center nav links */}
          <nav aria-label="Footer navigation" className="lg:col-span-4">
            <p className="micro-label mb-4">Navigation</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-xs uppercase tracking-[0.16em] text-fg-muted transition-colors hover:text-fg"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right social buttons + back to top */}
          <div className="flex flex-col items-start gap-5 lg:col-span-3 lg:items-end">
            <div className="flex items-center gap-2.5">
              {SOCIAL_LINKS.map((link) => {
                const Icon = socialIconMap[link.id];
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    aria-label={
                      link.external
                        ? `${link.label} (${link.handle}, opens in new tab)`
                        : `Email ${PROFILE.email}`
                    }
                    className="icon-square"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}

              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                title="Back to top"
                className="icon-square ml-1 border-accent/60 text-accent hover:border-accent hover:text-fg"
              >
                <ArrowUp className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="micro-label">{PROFILE.shortLocation}</p>
          </div>
        </div>

        <div className="hairline-t mt-14 flex flex-col items-start justify-between gap-3 pt-6 text-xs text-fg-subtle sm:flex-row sm:items-center">
          <p>
            © {SITE_META.year} {PROFILE.fullName}
          </p>
          <p className="uppercase tracking-[0.16em] text-[10px]">{SITE_META.copyrightNote}</p>
        </div>
      </div>
    </footer>
  );
}
