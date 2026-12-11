import { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { FaCopy, FaCheck, FaPaperPlane, FaArrowRight } from 'react-icons/fa';
import { contactInfo } from '../data/contactData';
import { profileSummary } from '../data/aboutData';
import Reveal from '../components/fx/Reveal';
import SpotlightCard from '../components/fx/SpotlightCard';

const inputClass =
  'w-full rounded-xl border border-slate-200 bg-white/70 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/15 dark:border-white/10 dark:bg-white/[0.03] dark:text-white dark:focus:border-blue-400';

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (import.meta.env.VITE_EMAILJS_PUBLIC_KEY) {
      emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
    }
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(profileSummary.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    if (
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY &&
      import.meta.env.VITE_EMAILJS_SERVICE_ID &&
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    ) {
      try {
        await emailjs.send(import.meta.env.VITE_EMAILJS_SERVICE_ID, import.meta.env.VITE_EMAILJS_TEMPLATE_ID, {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          email: formData.email,
          name: formData.name,
        });
        setStatus('sent');
        setFormData({ name: '', email: '', message: '' });
      } catch (error) {
        console.error('Error sending email:', error);
        setStatus('error');
      }
    } else {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
      const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`);
      window.location.href = `mailto:${profileSummary.email}?subject=${subject}&body=${body}`;
      setStatus('sent');
      setFormData({ name: '', email: '', message: '' });
    }
  };

  const handleChange = (e) => setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="glass relative overflow-hidden rounded-[32px] p-6 sm:p-10 lg:p-14">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-blue-500/20 blur-[100px]" />
              <div className="absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-violet-500/20 blur-[110px]" />
              <div className="bg-grid mask-radial absolute inset-0 opacity-60" />
            </div>

            <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <span className="eyebrow">Contact</span>
                <h2 className="mt-4 text-4xl font-semibold leading-[1.05] text-slate-900 dark:text-white sm:text-5xl">
                  Let&apos;s build something{' '}
                  <span className="text-gradient pr-1 font-serif font-normal italic">secure</span>.
                </h2>
                <p className="mt-5 leading-relaxed text-slate-600 dark:text-slate-400">
                  Open to Full-Stack, Application Security and Enterprise GenAI roles. Based in{' '}
                  <strong className="font-semibold text-slate-900 dark:text-white">{profileSummary.location}</strong> and{' '}
                  <strong className="font-semibold text-slate-900 dark:text-white">open to remote opportunities</strong>.
                </p>

                <div className="mt-8 space-y-2.5">
                  {contactInfo.map((info) => (
                    <SpotlightCard
                      key={info.title}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white/60 p-3.5 dark:border-white/[0.07] dark:bg-white/[0.02]"
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/15 to-violet-500/15 text-blue-600 dark:text-blue-300">
                          <info.icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">{info.title}</p>
                          {info.link ? (
                            <a
                              href={info.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block truncate text-sm font-medium text-slate-900 hover:text-blue-600 dark:text-white dark:hover:text-blue-300"
                            >
                              {info.value}
                            </a>
                          ) : (
                            <p className="truncate text-sm font-medium text-slate-900 dark:text-white">{info.value}</p>
                          )}
                        </div>
                      </div>

                      {info.title === 'Email' && (
                        <button
                          onClick={handleCopyEmail}
                          aria-label="Copy email address"
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-700 transition-colors hover:border-blue-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                        >
                          {copiedEmail ? (
                            <>
                              <FaCheck className="text-[9px] text-emerald-500" /> Copied
                            </>
                          ) : (
                            <>
                              <FaCopy className="text-[9px]" /> Copy
                            </>
                          )}
                        </button>
                      )}
                    </SpotlightCard>
                  ))}
                </div>
              </div>

              <form
                onSubmit={handleSubmit}
                className="relative space-y-5 rounded-3xl border border-slate-200/80 bg-white/70 p-6 shadow-xl backdrop-blur-xl dark:border-white/[0.08] dark:bg-ink-800/60 sm:p-8 lg:col-span-7"
              >
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Send a direct message</h3>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Replies within 24 hours.</p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Name
                    </label>
                    <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="Your name" className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Email
                    </label>
                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required placeholder="you@company.com" className={inputClass} />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Tell me about the role or project..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <button type="submit" disabled={status === 'sending'} className="btn-primary group w-full justify-center disabled:opacity-60 sm:w-auto">
                  {status === 'sending' ? (
                    'Sending...'
                  ) : (
                    <>
                      <FaPaperPlane className="text-xs" /> Send message
                      <FaArrowRight className="text-[10px] transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </button>

                {status === 'sent' && (
                  <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
                    Message sent successfully! I will get back to you within 24 hours.
                  </p>
                )}
                {status === 'error' && (
                  <p className="text-sm font-medium text-rose-600 dark:text-rose-400">
                    Failed to send message. Please email {profileSummary.email} directly.
                  </p>
                )}
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Contact;
