import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { CONTACT_CONTENT, PROFILE } from '../data/content';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim()) {
    errors.subject = 'Please add a short subject.';
  }
  if (!values.message.trim()) {
    errors.message = 'Please enter a message.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Please write at least 10 characters.';
  }

  return errors;
}

async function copyTextWithFallback(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to execCommand fallback.
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function Contact() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle');

  const handleCopyEmail = async () => {
    const ok = await copyTextWithFallback(PROFILE.email);
    setCopyState(ok ? 'copied' : 'error');
    window.setTimeout(() => setCopyState('idle'), 2600);
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitStatus !== 'idle') {
      setSubmitStatus('idle');
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitStatus('error');
      return;
    }

    const encodedSubject = encodeURIComponent(values.subject.trim());
    const encodedBody = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
    );

    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodedSubject}&body=${encodedBody}`;
    setSubmitStatus('success');
    window.location.href = mailtoHref;
  };

  const inputBaseClass =
    'w-full border bg-bg px-4 py-3 text-sm text-fg placeholder:text-fg-subtle transition-colors duration-200 focus:border-accent focus:outline-none';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="hairline-t py-20 md:py-28 lg:py-32"
    >
      <div className="container-editorial">
        <SectionHeading
          index={CONTACT_CONTENT.index}
          label={CONTACT_CONTENT.label}
          heading={CONTACT_CONTENT.heading}
          description={CONTACT_CONTENT.description}
          headingId="contact-heading"
        />

        <div className="mt-12 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          {/* Left column: lead line & contact rows */}
          <Reveal className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-display text-2xl font-semibold leading-[1.25] tracking-tight text-fg sm:text-3xl">
                {CONTACT_CONTENT.leadLine}
              </p>

              <ul className="mt-10 divide-y divide-line border-b border-t border-line">
                {/* Email row with copy button */}
                <li className="flex items-center justify-between gap-4 py-5">
                  <div className="flex min-w-0 items-center gap-4">
                    <span className="icon-square shrink-0 pointer-events-none" aria-hidden="true">
                      <Mail className="h-4 w-4 text-accent" />
                    </span>
                    <div className="min-w-0">
                      <p className="micro-label">Email</p>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="mt-0.5 block truncate text-sm font-medium text-fg transition-colors hover:text-accent"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={
                      copyState === 'copied'
                        ? CONTACT_CONTENT.labels.copiedEmail
                        : CONTACT_CONTENT.labels.copyEmail
                    }
                    title={
                      copyState === 'copied'
                        ? CONTACT_CONTENT.labels.copiedEmail
                        : CONTACT_CONTENT.labels.copyEmail
                    }
                    className="icon-square shrink-0"
                  >
                    {copyState === 'copied' ? (
                      <Check className="h-4 w-4 text-status-ok" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </li>

                {/* Location row */}
                <li className="flex items-center gap-4 py-5">
                  <span className="icon-square shrink-0 pointer-events-none" aria-hidden="true">
                    <MapPin className="h-4 w-4 text-accent" />
                  </span>
                  <div>
                    <p className="micro-label">Location</p>
                    <p className="mt-0.5 text-sm font-medium text-fg">{PROFILE.location}</p>
                  </div>
                </li>

                {/* GitHub row */}
                <li className="py-5">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4"
                    aria-label={`GitHub profile ${PROFILE.githubHandle} (opens in new tab)`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className="icon-square shrink-0 transition-colors group-hover:border-fg group-hover:text-fg"
                        aria-hidden="true"
                      >
                        <Github className="h-4 w-4 text-accent" />
                      </span>
                      <div>
                        <p className="micro-label">GitHub</p>
                        <p className="mt-0.5 text-sm font-medium text-fg transition-colors group-hover:text-accent">
                          {PROFILE.githubHandle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 text-fg-subtle transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
                      aria-hidden="true"
                    />
                  </a>
                </li>

                {/* LinkedIn row */}
                <li className="py-5">
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4"
                    aria-label={`LinkedIn profile ${PROFILE.linkedinHandle} (opens in new tab)`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className="icon-square shrink-0 transition-colors group-hover:border-fg group-hover:text-fg"
                        aria-hidden="true"
                      >
                        <Linkedin className="h-4 w-4 text-accent" />
                      </span>
                      <div>
                        <p className="micro-label">LinkedIn</p>
                        <p className="mt-0.5 text-sm font-medium text-fg transition-colors group-hover:text-accent">
                          {PROFILE.linkedinHandle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 text-fg-subtle transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              </ul>

              {copyState !== 'idle' && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`mt-4 text-xs ${
                    copyState === 'copied' ? 'text-status-ok' : 'text-fg-muted'
                  }`}
                >
                  {copyState === 'copied'
                    ? CONTACT_CONTENT.messages.copySuccess
                    : CONTACT_CONTENT.messages.copyError}
                </p>
              )}
            </div>
          </Reveal>

          {/* Right column: bordered mailto form panel */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="border border-line-strong bg-bg-elevated p-6 sm:p-9">
              <div className="mb-7 border-b border-line pb-5">
                <h3 className="font-display text-xl font-bold tracking-tight text-fg sm:text-2xl">
                  {CONTACT_CONTENT.formTitle}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-fg-muted sm:text-sm">
                  {CONTACT_CONTENT.formSubtitle}
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="micro-label mb-2 block text-fg-muted">
                      {CONTACT_CONTENT.labels.name} *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder={CONTACT_CONTENT.placeholders.name}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={`${inputBaseClass} ${
                        errors.name ? 'border-red-600/70 dark:border-red-400/70' : 'border-line-strong'
                      }`}
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="mt-1.5 text-xs text-red-700 dark:text-red-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="micro-label mb-2 block text-fg-muted">
                      {CONTACT_CONTENT.labels.email} *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder={CONTACT_CONTENT.placeholders.email}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={`${inputBaseClass} ${
                        errors.email ? 'border-red-600/70 dark:border-red-400/70' : 'border-line-strong'
                      }`}
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="mt-1.5 text-xs text-red-700 dark:text-red-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="micro-label mb-2 block text-fg-muted">
                    {CONTACT_CONTENT.labels.subject} *
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={values.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    placeholder={CONTACT_CONTENT.placeholders.subject}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    className={`${inputBaseClass} ${
                      errors.subject ? 'border-red-600/70 dark:border-red-400/70' : 'border-line-strong'
                    }`}
                  />
                  {errors.subject && (
                    <p id="contact-subject-error" className="mt-1.5 text-xs text-red-700 dark:text-red-400">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="micro-label mb-2 block text-fg-muted">
                    {CONTACT_CONTENT.labels.message} *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder={CONTACT_CONTENT.placeholders.message}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className={`${inputBaseClass} resize-y ${
                      errors.message ? 'border-red-600/70 dark:border-red-400/70' : 'border-line-strong'
                    }`}
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-1.5 text-xs text-red-700 dark:text-red-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                {submitStatus === 'error' && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 border border-red-600/40 bg-red-500/10 px-4 py-3 text-xs leading-relaxed text-red-800 dark:border-red-400/40 dark:text-red-300"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{CONTACT_CONTENT.messages.errorSummary}</span>
                  </div>
                )}

                {submitStatus === 'success' && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex items-start gap-3 border border-status-ok/40 bg-status-ok/10 px-4 py-3 text-xs leading-relaxed text-fg"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-status-ok"
                      aria-hidden="true"
                    />
                    <span>{CONTACT_CONTENT.messages.success}</span>
                  </div>
                )}

                <div className="pt-2">
                  <button type="submit" className="btn-primary w-full sm:w-auto">
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    {CONTACT_CONTENT.labels.submit}
                  </button>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
