import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  RotateCcw,
  Send,
} from 'lucide-react';
import { CONTACT_CONFIG, PROJECT_TYPES } from '../../constants/sections';
import { SectionHeader } from './SectionHeader';
import { useSectionMotion } from './useSectionMotion';

interface FormValues {
  fullName: string;
  email: string;
  projectType: string;
  description: string;
}

type FormErrors = Partial<Record<'fullName' | 'email' | 'description', string>>;

const INITIAL_VALUES: FormValues = {
  fullName: '',
  email: '',
  projectType: PROJECT_TYPES[1],
  description: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const WORKSPACE_IMAGE_URL =
  'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=85';

function buildInquirySummary(values: FormValues): string {
  return [
    'Project Inquiry — Galvin Web Studio',
    '-----------------------------------',
    `Name: ${values.fullName.trim()}`,
    `Email: ${values.email.trim()}`,
    `Project Type: ${values.projectType}`,
    '',
    'Message:',
    values.description.trim(),
  ].join('\n');
}

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (values.description.trim().length < 10) {
    errors.description = 'Please share a brief message (at least 10 characters).';
  }

  return errors;
}

const inputBaseClass =
  'w-full rounded-xl border bg-[#070511]/80 px-4 py-3 text-sm text-white placeholder-[#7C7C94] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]/80 focus-visible:border-[#00D9FF]/60';

const ContactSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useSectionMotion(sectionRef, { y: 24, stagger: 0.09, duration: 0.7 });

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (name === 'fullName' || name === 'email' || name === 'description') {
      if (errors[name]) {
        setErrors((prev) => ({ ...prev, [name]: undefined }));
      }
    }
  };

  const handleCopySummary = async () => {
    const text = submittedSummary ?? buildInquirySummary(values);
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstInvalid = Object.keys(validationErrors)[0];
      const field = document.getElementById(`contact-${firstInvalid}`);
      field?.focus();
      return;
    }

    setErrors({});
    setCopied(false);
    setSubmittedSummary(buildInquirySummary(values));
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmittedSummary(null);
    setCopied(false);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="relative scroll-mt-24 overflow-hidden bg-[#05030D] py-24 sm:py-28 lg:py-32"
    >
      {/* Ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 50% 45% at 15% 45%, rgba(121, 40, 255, 0.14), transparent 70%), radial-gradient(ellipse 45% 40% at 88% 75%, rgba(0, 217, 255, 0.08), transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: headline, workspace image & GitHub link */}
          <div className="lg:col-span-5">
            <SectionHeader
              headingId="contact-heading"
              eyebrow="LET'S CREATE SOMETHING"
              title="Your Next Big Idea"
              accentLine="Starts Here."
              description="Share what you're building—whether it's an interactive 3D hero, a full studio website, or a focused interface redesign."
            />

            <div data-reveal="contact-media" className="mt-8 space-y-4">
              {/* Framed Unsplash workspace image */}
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/[0.10] bg-[#100D1D]">
                <img
                  src={WORKSPACE_IMAGE_URL}
                  alt="Minimalist dark workspace with a silver laptop on a desk"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(121, 40, 255, 0.22) 0%, rgba(5, 3, 13, 0.18) 50%, rgba(0, 217, 255, 0.18) 100%), linear-gradient(to top, rgba(5, 3, 13, 0.72) 0%, transparent 55%)',
                  }}
                />
              </div>

              {/* Verified GitHub Repository link */}
              <a
                href={CONTACT_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.10] bg-[#100D1D]/70 p-4 backdrop-blur-md transition-all duration-300 hover:border-[#00D9FF]/40 hover:bg-[#131024]/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9FF] sm:p-5"
              >
                <div className="flex items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.12] bg-white/[0.04] text-white transition-colors duration-300 group-hover:border-[#00D9FF]/40 group-hover:text-[#00D9FF]"
                  >
                    <Github className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <div>
                    <span className="block font-display text-sm font-semibold text-white">
                      GitHub Repository
                    </span>
                    <span className="mt-0.5 block text-xs text-[#B8B8C7]">
                      Galvinmariaalversa / D-Interactive-Web-Studio
                    </span>
                  </div>
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#B8B8C7] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#00D9FF]"
                />
              </a>
            </div>
          </div>

          {/* Right column: simple frontend-only contact form */}
          <div data-reveal="contact-form" className="lg:col-span-7">
            <div className="rounded-2xl bg-gradient-to-br from-white/[0.16] via-[#7928FF]/25 to-[#00D9FF]/20 p-[1px]">
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-label="Project inquiry form"
                className="rounded-[15px] bg-[#0B0816]/90 p-6 backdrop-blur-xl sm:p-8 lg:p-10"
              >
                {submittedSummary ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="py-4"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#00D9FF]/40 bg-gradient-to-br from-[#7928FF]/25 to-[#00D9FF]/15 text-[#00D9FF]">
                      <Check aria-hidden="true" className="h-6 w-6" strokeWidth={2} />
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-semibold text-white">
                      Your message is ready
                    </h3>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#B8B8C7]">
                      Thanks, {values.fullName.trim()}. Your project brief has been formatted below
                      so you can copy and share it anytime.
                    </p>

                    <pre className="mt-6 max-h-60 overflow-auto whitespace-pre-wrap rounded-xl border border-white/[0.10] bg-[#070511]/80 p-4 font-sans text-xs leading-relaxed text-[#D4D4E2] sm:text-sm">
                      {submittedSummary}
                    </pre>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#7928FF] via-[#2563FF] to-[#00D9FF] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_-6px_rgba(121,40,255,0.65)] transition-all duration-300 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9FF]"
                      >
                        {copied ? (
                          <>
                            <Check aria-hidden="true" className="h-4 w-4" />
                            Copied Summary
                          </>
                        ) : (
                          <>
                            <Copy aria-hidden="true" className="h-4 w-4" />
                            Copy Summary
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-[#D4D4E2] transition-colors duration-200 hover:border-white/[0.28] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9FF]"
                      >
                        <RotateCcw aria-hidden="true" className="h-4 w-4" />
                        Reset Form
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="grid gap-5 sm:grid-cols-2">
                      {/* Full name */}
                      <div>
                        <label
                          htmlFor="contact-fullName"
                          className="mb-2 block text-xs font-medium uppercase tracking-[0.12em] text-[#D4D4E2]"
                        >
                          Full Name <span className="text-[#00D9FF]">*</span>
                        </label>
                        <input
                          id="contact-fullName"
                          name="fullName"
                          type="text"
                          required
                          autoComplete="name"
                          placeholder="Alex Rivera"
                          value={values.fullName}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={errors.fullName ? 'contact-fullName-error' : undefined}
                          className={`${inputBaseClass} ${
                            errors.fullName
                              ? 'border-rose-400/70'
                              : 'border-white/[0.12] hover:border-white/[0.22]'
                          }`}
                        />
                        {errors.fullName && (
                          <p
                            id="contact-fullName-error"
                            className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                          >
                            <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-2 block text-xs font-medium uppercase tracking-[0.12em] text-[#D4D4E2]"
                        >
                          Email Address <span className="text-[#00D9FF]">*</span>
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          placeholder="alex@company.com"
                          value={values.email}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'contact-email-error' : undefined}
                          className={`${inputBaseClass} ${
                            errors.email
                              ? 'border-rose-400/70'
                              : 'border-white/[0.12] hover:border-white/[0.22]'
                          }`}
                        />
                        {errors.email && (
                          <p
                            id="contact-email-error"
                            className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                          >
                            <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Project type */}
                    <div className="mt-5">
                      <label
                        htmlFor="contact-projectType"
                        className="mb-2 block text-xs font-medium uppercase tracking-[0.12em] text-[#D4D4E2]"
                      >
                        Project Type
                      </label>
                      <select
                        id="contact-projectType"
                        name="projectType"
                        value={values.projectType}
                        onChange={handleChange}
                        className={`${inputBaseClass} cursor-pointer border-white/[0.12] hover:border-white/[0.22]`}
                      >
                        {PROJECT_TYPES.map((type) => (
                          <option key={type} value={type} className="bg-[#0B0816] text-white">
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Message / Project description */}
                    <div className="mt-5">
                      <label
                        htmlFor="contact-description"
                        className="mb-2 block text-xs font-medium uppercase tracking-[0.12em] text-[#D4D4E2]"
                      >
                        Message <span className="text-[#00D9FF]">*</span>
                      </label>
                      <textarea
                        id="contact-description"
                        name="description"
                        required
                        rows={5}
                        placeholder="Tell us about your project goals, preferred direction, key pages, or desired interactive features..."
                        value={values.description}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.description)}
                        aria-describedby={
                          errors.description ? 'contact-description-error' : undefined
                        }
                        className={`${inputBaseClass} resize-y ${
                          errors.description
                            ? 'border-rose-400/70'
                            : 'border-white/[0.12] hover:border-white/[0.22]'
                        }`}
                      />
                      {errors.description && (
                        <p
                          id="contact-description-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                        >
                          <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                          {errors.description}
                        </p>
                      )}
                    </div>

                    {/* Submit button */}
                    <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-xs text-[#8E8EA5]">
                        Fields marked with <span className="text-[#00D9FF]">*</span> are required.
                      </p>

                      <button
                        type="submit"
                        className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7928FF] via-[#2563FF] to-[#00D9FF] px-7 py-3 text-sm font-semibold text-white shadow-[0_0_24px_-6px_rgba(121,40,255,0.65)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_32px_-4px_rgba(0,217,255,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9FF]"
                      >
                        Send Message
                        <Send aria-hidden="true" className="h-4 w-4" />
                      </button>
                    </div>
                  </>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
