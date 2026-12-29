import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { AlertCircle, CheckCircle2, Loader2, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/profile';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function ContactForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error | unconfigured
  const [feedback, setFeedback] = useState('');

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();

  const isConfigured = Boolean(
    serviceId &&
      templateId &&
      publicKey &&
      !serviceId.startsWith('your_') &&
      !templateId.startsWith('your_') &&
      !publicKey.startsWith('your_')
  );

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please add a subject.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please write a message (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status === 'success' || status === 'error' || status === 'unconfigured') {
      setStatus('idle');
      setFeedback('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'loading') return;
    if (!validate()) return;

    if (!isConfigured) {
      setStatus('unconfigured');
      setFeedback(
        'EmailJS credentials are not configured yet. Please add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in your .env file, or reach out directly by email.'
      );
      return;
    }

    setStatus('loading');
    setFeedback('');

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: form.name.trim(),
          from_email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          reply_to: form.email.trim(),
          to_email: PROFILE.email,
        },
        { publicKey }
      );

      setStatus('success');
      setFeedback('Message sent successfully. Thank you for reaching out — I will respond soon.');
      setForm(INITIAL_FORM);
    } catch (err) {
      setStatus('error');
      setFeedback(
        err?.text
          ? `Unable to send right now (${err.text}). Please try again or email ${PROFILE.email} directly.`
          : `Unable to send message right now. Please try again or email ${PROFILE.email} directly.`
      );
    }
  };

  const mailtoFallback = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    form.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    form.message ? `${form.message}\n\n— ${form.name || ''}`.trim() : ''
  )}`;

  const inputBase =
    'w-full rounded-xl border bg-white/70 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-violet-electric focus:outline-none dark:bg-obsidian/65 dark:focus:border-cyan-neon';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="glass-panel rounded-2xl p-6 sm:p-8"
      aria-label="Contact form"
    >
      <div className="mb-6 flex items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            Send a Message
          </h3>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            All fields are required. Powered by EmailJS.
          </p>
        </div>
        <span
          className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider ${
            isConfigured
              ? 'border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
              : 'border border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300'
          }`}
        >
          {isConfigured ? 'EmailJS Ready' : 'Setup Required'}
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="Your full name"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'error-name' : undefined}
            className={`${inputBase} ${
              errors.name ? 'border-rose-500/70' : 'border-[var(--border-subtle)]'
            }`}
          />
          {errors.name && (
            <p id="error-name" className="mt-1 text-xs text-rose-500">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'error-email' : undefined}
            className={`${inputBase} ${
              errors.email ? 'border-rose-500/70' : 'border-[var(--border-subtle)]'
            }`}
          />
          {errors.email && (
            <p id="error-email" className="mt-1 text-xs text-rose-500">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-subject"
          className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          value={form.subject}
          onChange={handleChange}
          placeholder="AI Collaboration / Internship Opportunity"
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'error-subject' : undefined}
          className={`${inputBase} ${
            errors.subject ? 'border-rose-500/70' : 'border-[var(--border-subtle)]'
          }`}
        />
        {errors.subject && (
          <p id="error-subject" className="mt-1 text-xs text-rose-500">
            {errors.subject}
          </p>
        )}
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-message"
          className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell me about the project, role, or idea you'd like to discuss..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'error-message' : undefined}
          className={`${inputBase} resize-none ${
            errors.message ? 'border-rose-500/70' : 'border-[var(--border-subtle)]'
          }`}
        />
        {errors.message && (
          <p id="error-message" className="mt-1 text-xs text-rose-500">
            {errors.message}
          </p>
        )}
      </div>

      {/* Status Feedback */}
      <div aria-live="polite" className="mt-4 min-h-[1px]">
        {status === 'success' && (
          <div className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            <p>{feedback}</p>
          </div>
        )}
        {(status === 'error' || status === 'unconfigured') && (
          <div className="flex flex-col gap-2.5 rounded-xl border border-amber-500/35 bg-amber-500/10 p-3.5 text-xs text-amber-800 dark:text-amber-200">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <p>{feedback}</p>
            </div>
            <a
              href={mailtoFallback}
              className="inline-flex w-fit items-center gap-1.5 font-medium underline underline-offset-4 hover:text-cyan-neon"
            >
              <Mail className="h-3.5 w-3.5" />
              Open in your email client
            </a>
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={status === 'loading'}
        className="btn-primary mt-5 w-full disabled:cursor-not-allowed disabled:opacity-65"
      >
        {status === 'loading' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending Message...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Send Message
          </>
        )}
      </button>
    </form>
  );
}
