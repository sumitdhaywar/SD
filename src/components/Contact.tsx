import { useState } from 'react';
import { ArrowUpRight, Copy, Check, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { profile } from '../data/content';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

type FormState = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof FormState, string>>;

const initial: FormState = { name: '', email: '', subject: '', message: '' };

export function Contact() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [copied, setCopied] = useState(false);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name as keyof FormState]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const validate = () => {
    const next: Errors = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) next.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email address.';
    if (!form.subject.trim()) next.subject = 'Please add a subject.';
    if (!form.message.trim()) next.message = 'Please write a message.';
    else if (form.message.trim().length < 10) next.message = 'A bit more detail would help (10+ characters).';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('submitting');

    // No backend is configured. We compose a mailto link as an honest, working fallback.
    try {
      const subject = encodeURIComponent(form.subject);
      const body = encodeURIComponent(
        `Hi Sumit,\n\n${form.message}\n\nâ€” ${form.name}\n${form.email}`
      );
      const mailto = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      window.location.href = mailto;
      setStatus('success');
      setForm(initial);
    } catch {
      setStatus('error');
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // fallback
      const ta = document.createElement('textarea');
      ta.value = profile.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <section id="contact" className="section-pad border-t border-[var(--line)]" aria-labelledby="contact-heading">
      <div className="section-wrap">
        <SectionHeading
          index="05"
          label="Contact"
          title="Let's connect."
          description="Have an opportunity, a project idea, or just want to say hello? I'd be glad to hear from you."
        />

        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 xl:gap-24 items-start">
          {/* Left: details */}
          <Reveal>
            <div>
              <p className="font-display font-bold text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.25] tracking-[-0.03em] text-[var(--fg)] max-w-[480px]">
                Open to internships, collaborations, and <span className="text-[var(--accent)] italic">learning opportunities.</span>
              </p>

              <div className="mt-10 space-y-0 border-t border-[var(--line)]">
                <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] py-5">
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 inline-flex h-10 w-10 items-center justify-center border border-[var(--line)] text-[var(--accent)] flex-shrink-0">
                      <Mail size={17} />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-subtle)] mb-1">Email</p>
                      <a href={`mailto:${profile.email}`} className="text-[15px] text-[var(--fg)] hover:text-[var(--accent)] transition-colors duration-300 break-all">
                        {profile.email}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={copyEmail}
                    className="inline-flex h-9 w-9 items-center justify-center border border-[var(--line)] text-[var(--fg-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all duration-300 flex-shrink-0"
                    aria-label="Copy email address"
                    title="Copy email"
                  >
                    {copied ? <Check size={15} /> : <Copy size={15} />}
                  </button>
                </div>

                <div className="flex items-start gap-4 border-b border-[var(--line)] py-5">
                  <span className="mt-0.5 inline-flex h-10 w-10 items-center justify-center border border-[var(--line)] text-[var(--accent)] flex-shrink-0">
                    <MapPin size={17} />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-subtle)] mb-1">Location</p>
                    <p className="text-[15px] text-[var(--fg)]">{profile.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 border-b border-[var(--line)] py-5">
                  <span className="mt-0.5 inline-flex h-10 w-10 items-center justify-center border border-[var(--line)] text-[var(--accent)] flex-shrink-0">
                    <Github size={17} />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-subtle)] mb-1">GitHub</p>
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-[15px] text-[var(--fg)] hover:text-[var(--accent)] transition-colors duration-300"
                    >
                      <span>@sumitdhaywar</span>
                      <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>

                {profile.linkedin && (
                  <div className="flex items-start gap-4 border-b border-[var(--line)] py-5">
                    <span className="mt-0.5 inline-flex h-10 w-10 items-center justify-center border border-[var(--line)] text-[var(--accent)] flex-shrink-0">
                      <Linkedin size={17} />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-subtle)] mb-1">LinkedIn</p>
                      <a
                        href={profile.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 text-[15px] text-[var(--fg)] hover:text-[var(--accent)] transition-colors duration-300"
                      >
                        <span>@sumit-dhaywar</span>
                        <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <p className="mt-8 text-[13px] leading-[1.8] text-[var(--fg-subtle)] max-w-[420px]">
                <span className="text-[var(--fg-muted)]">Note:</span> The form below opens your email client with the message pre-filled (no backend connected). You can also email me directly.
              </p>
            </div>
          </Reveal>

          {/* Right: form */}
          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} className="border border-[var(--line)] bg-[var(--bg-elevated)] p-6 sm:p-8 lg:p-10" noValidate>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="field-label">Name <span className="text-[var(--accent)]">*</span></label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={onChange}
                    className={`field-input ${errors.name ? 'error' : ''}`}
                    placeholder="Your name"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && <p id="name-error" className="mt-2 text-[12px] text-[#D96C6C]">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="field-label">Email <span className="text-[var(--accent)]">*</span></label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={onChange}
                    className={`field-input ${errors.email ? 'error' : ''}`}
                    placeholder="you@example.com"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && <p id="email-error" className="mt-2 text-[12px] text-[#D96C6C]">{errors.email}</p>}
                </div>
              </div>

              <div className="mt-6">
                <label htmlFor="subject" className="field-label">Subject <span className="text-[var(--accent)]">*</span></label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={onChange}
                  className={`field-input ${errors.subject ? 'error' : ''}`}
                  placeholder="What's this about?"
                  aria-invalid={!!errors.subject}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                />
                {errors.subject && <p id="subject-error" className="mt-2 text-[12px] text-[#D96C6C]">{errors.subject}</p>}
              </div>

              <div className="mt-6">
                <label htmlFor="message" className="field-label">Message <span className="text-[var(--accent)]">*</span></label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={onChange}
                  className={`field-input resize-y min-h-[140px] ${errors.message ? 'error' : ''}`}
                  placeholder="Tell me about your idea, opportunity, or question..."
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && <p id="message-error" className="mt-2 text-[12px] text-[#D96C6C]">{errors.message}</p>}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <button type="submit" className="btn-primary" disabled={status === 'submitting'}>
                  <span>{status === 'submitting' ? 'Opening mail...' : 'Send message'}</span>
                  <Send size={15} />
                </button>
                <p className="text-[12px] text-[var(--fg-subtle)]">* Required fields</p>
              </div>

              {status === 'success' && (
                <div className="mt-6 border border-[#7FB77E]/30 bg-[#7FB77E]/[0.07] px-4 py-3 text-[13px] text-[var(--fg-muted)]" role="status">
                  Your email client should open with the message ready to send. If it didn&apos;t, email me directly at{' '}
                  <a className="text-[var(--accent)] underline underline-offset-2" href={`mailto:${profile.email}`}>{profile.email}</a>.
                </div>
              )}
              {status === 'error' && (
                <div className="mt-6 border border-[#D96C6C]/30 bg-[#D96C6C]/[0.07] px-4 py-3 text-[13px] text-[var(--fg-muted)]" role="alert">
                  Something went wrong. Please email me directly at{' '}
                  <a className="text-[var(--accent)] underline underline-offset-2" href={`mailto:${profile.email}`}>{profile.email}</a>.
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
