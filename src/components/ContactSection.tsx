import React, { useEffect, useState } from 'react';
import {
  Mail,
  Linkedin,
  MessageSquare,
  Copy,
  Check,
  Send,
  ArrowUpRight,
  AlertCircle,
  Loader2,
  Calendar,
} from 'lucide-react';
import { STUDIO_CONFIG, buildWhatsAppUrl } from '../config/studioConfig';
import { SERVICES_LIST } from '../data/studioData';
import { saveAppointmentBooking } from '../lib/supabaseClient';

interface ContactSectionProps {
  preselectedSubject?: string;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  market: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedSubject,
}) => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    preferredDate: '',
    preferredTime: 'Flexible',
    market: 'Dubai / UAE',
    service: preselectedSubject || SERVICES_LIST[0].title,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [showWhatsAppComposer, setShowWhatsAppComposer] = useState(false);
  const [whatsappNote, setWhatsappNote] = useState(
    STUDIO_CONFIG.contact.whatsappDefaultMessage
  );
  const [copiedWaText, setCopiedWaText] = useState(false);

  useEffect(() => {
    if (preselectedSubject) {
      setForm((prev) => ({ ...prev, service: preselectedSubject }));
      setSubmitted(false);
      setSubmitError(null);
    }
  }, [preselectedSubject]);

  const directWhatsAppUrl = buildWhatsAppUrl(whatsappNote);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email =
        'Please enter a valid business or personal email address.';
    }
    if (form.phone.trim() && form.phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (form.message.trim().length < 15) {
      nextErrors.message =
        'Please share a brief overview of your project or appointment (at least 15 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) return;

    setSubmitting(true);
    const result = await saveAppointmentBooking({
      full_name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || null,
      market: form.market,
      service: form.service,
      preferred_date: form.preferredDate || null,
      preferred_time: form.preferredTime,
      message: form.message.trim(),
      source: 'SWATI DIGITAL STUDIO Website',
    });
    setSubmitting(false);

    if (!result.ok) {
      setSubmitError(
        result.errorMessage ||
          'Could not save your appointment right now. Please try again or reach out via email.'
      );
      return;
    }

    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_CONFIG.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Fallback ignored safely
    }
  };

  const handleCopyWhatsAppDraft = async () => {
    try {
      await navigator.clipboard.writeText(whatsappNote);
      setCopiedWaText(true);
      window.setTimeout(() => setCopiedWaText(false), 2500);
    } catch {
      // Fallback ignored safely
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Appointment Booking: ${form.service} — ${form.name}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone/WhatsApp: ${form.phone || 'Not provided'}\nMarket / Region: ${form.market}\nService Interest: ${form.service}\nPreferred Date: ${form.preferredDate || 'Flexible'}\nPreferred Time: ${form.preferredTime}\n\nDetails:\n${form.message}`
    );
    return `mailto:${STUDIO_CONFIG.contact.email}?subject=${subject}&body=${body}`;
  };

  const todayIso = new Date().toISOString().split('T')[0];

  return (
    <section id="contact" className="bg-[#050811] py-8 lg:py-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-[#E8CA68]">
              07. Start a Conversation
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-semibold leading-tight text-white sm:text-3xl">
              Let&apos;s Build Something Amazing Together.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">
              Book a consultation or send a project enquiry for website design,
              3D digital experiences, and AI automation in Dubai, UAE, USA, and
              worldwide.
            </p>

            {/* Configurable Direct Channels */}
            <div className="mt-5 space-y-3">
              {/* Email Card */}
              <div className="glass-panel rounded-xl p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/30 bg-[#0E162B] text-[#E8CA68]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#94A3B8]">
                        Direct Email
                      </p>
                      <a
                        href={`mailto:${STUDIO_CONFIG.contact.email}`}
                        className="mt-1 block break-all text-sm font-semibold text-white transition-colors hover:text-[#E8CA68]"
                      >
                        {STUDIO_CONFIG.contact.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-9 items-center gap-1.5 rounded-md border border-white/15 px-2.5 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#D4AF37]/60 hover:text-white shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#E8CA68]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* LinkedIn Card */}
              <div className="glass-panel rounded-xl p-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/30 bg-[#0E162B] text-[#E8CA68]">
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#94A3B8]">
                        LinkedIn Profile
                      </p>
                      <a
                        href={STUDIO_CONFIG.contact.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 block break-all text-sm font-semibold text-white transition-colors hover:text-[#E8CA68]"
                      >
                        {STUDIO_CONFIG.contact.linkedinHandle}
                      </a>
                    </div>
                  </div>
                  <a
                    href={STUDIO_CONFIG.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open LinkedIn Profile"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/15 text-[#CBD5E1] transition-colors hover:border-[#D4AF37]/60 hover:text-[#E8CA68]"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* WhatsApp Configurable Card */}
              <div className="glass-panel rounded-xl p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/30 bg-[#0E162B] text-[#E8CA68]">
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#94A3B8]">
                        WhatsApp Business
                      </p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        {directWhatsAppUrl
                          ? 'Direct WhatsApp Chat Ready'
                          : 'Configurable Direct WhatsApp Link'}
                      </p>
                    </div>
                  </div>

                  {directWhatsAppUrl ? (
                    <a
                      href={directWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#D4AF37] px-3.5 py-1.5 text-xs font-semibold text-[#050811] hover:bg-[#E8CA68] shrink-0"
                    >
                      Chat Now
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        setShowWhatsAppComposer((prev) => !prev)
                      }
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#D4AF37]/40 px-3.5 py-1.5 text-xs font-semibold text-[#E8CA68] transition-colors hover:bg-[#D4AF37]/10 shrink-0"
                    >
                      {showWhatsAppComposer ? 'Hide Draft' : 'Compose'}
                    </button>
                  )}
                </div>

                {!directWhatsAppUrl && showWhatsAppComposer && (
                  <div className="mt-4 border-t border-white/10 pt-4">
                    <label
                      htmlFor="wa-draft"
                      className="block text-xs text-[#94A3B8]"
                    >
                      Draft your WhatsApp message (configure real number in{' '}
                      <code className="text-[#E8CA68]">studioConfig.ts</code> to
                      enable one-tap launch):
                    </label>
                    <textarea
                      id="wa-draft"
                      rows={2}
                      value={whatsappNote}
                      onChange={(e) => setWhatsappNote(e.target.value)}
                      className="mt-2 w-full rounded-lg border border-white/15 bg-[#050811] px-3 py-2 text-xs text-white focus:border-[#D4AF37] focus:outline-none"
                    />
                    <div className="mt-2.5 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={handleCopyWhatsAppDraft}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E8CA68] hover:text-white"
                      >
                        {copiedWaText ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            Message Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy Message Draft
                          </>
                        )}
                      </button>
                      <a
                        href={`mailto:${STUDIO_CONFIG.contact.email}?subject=${encodeURIComponent(
                          'WhatsApp / Project Enquiry'
                        )}&body=${encodeURIComponent(whatsappNote)}`}
                        className="text-xs font-medium text-[#CBD5E1] hover:text-white"
                      >
                        Send via Email instead
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Supabase-Connected Appointment Booking & Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel-gold rounded-2xl p-6 sm:p-8">
              {submitted ? (
                <div className="py-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/15 text-[#E8CA68]">
                    <Check className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-semibold text-white sm:text-3xl">
                    Appointment &amp; Enquiry Saved
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                    Thank you, <strong className="text-white">{form.name}</strong>.
                    Your appointment request for{' '}
                    <strong className="text-[#E8CA68]">{form.service}</strong> has
                    been saved for {STUDIO_CONFIG.founderName}.
                  </p>

                  <div className="mt-5 rounded-xl border border-white/10 bg-[#050811] p-4 text-xs text-[#CBD5E1]">
                    <p>
                      <span className="text-[#94A3B8]">Market:</span> {form.market}
                    </p>
                    <p className="mt-1">
                      <span className="text-[#94A3B8]">Email:</span> {form.email}
                    </p>
                    {form.phone && (
                      <p className="mt-1">
                        <span className="text-[#94A3B8]">Phone / WhatsApp:</span>{' '}
                        {form.phone}
                      </p>
                    )}
                    <p className="mt-1">
                      <span className="text-[#94A3B8]">Preferred Schedule:</span>{' '}
                      {form.preferredDate || 'Flexible Date'} · {form.preferredTime}
                    </p>
                    <p className="mt-2 whitespace-pre-line text-[#94A3B8]">
                      {form.message}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2 text-xs font-semibold text-[#050811] transition-colors hover:bg-[#E8CA68]"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Send Copy via Email App
                    </a>

                    {directWhatsAppUrl && (
                      <a
                        href={
                          buildWhatsAppUrl(
                            `Hello Swati, I am ${form.name} (${form.market}). Booked ${form.service} for ${form.preferredDate || 'flexible date'} (${form.preferredTime}): ${form.message}`
                          ) || directWhatsAppUrl
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/20 px-5 py-2 text-xs font-semibold text-white hover:border-[#D4AF37]"
                      >
                        <MessageSquare className="h-4 w-4" />
                        Send via WhatsApp
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm((prev) => ({ ...prev, message: '' }));
                      }}
                      className="text-xs font-medium text-[#94A3B8] hover:text-white"
                    >
                      Book Another Appointment
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-white">
                        Appointment Booking &amp; Enquiry
                      </h3>
                      <p className="mt-0.5 text-xs text-[#94A3B8]">
                        Schedule a consultation or submit your project brief.
                        Fields with * are required.
                      </p>
                    </div>
                    <Calendar
                      className="h-5 w-5 text-[#D4AF37]"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#CBD5E1]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        placeholder="e.g. Tariq Al Mansoor"
                        aria-invalid={Boolean(errors.name)}
                        className="mt-1.5 min-h-[42px] w-full rounded-lg border border-white/15 bg-[#050811] px-3.5 py-2 text-sm text-white placeholder:text-[#64748B] focus:border-[#D4AF37] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-rose-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#CBD5E1]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="you@company.com"
                        aria-invalid={Boolean(errors.email)}
                        className="mt-1.5 min-h-[42px] w-full rounded-lg border border-white/15 bg-[#050811] px-3.5 py-2 text-sm text-white placeholder:text-[#64748B] focus:border-[#D4AF37] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-rose-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-medium text-[#CBD5E1]"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => {
                          setForm({ ...form, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: undefined });
                        }}
                        placeholder="+971 / +1 ..."
                        aria-invalid={Boolean(errors.phone)}
                        className="mt-1.5 min-h-[42px] w-full rounded-lg border border-white/15 bg-[#050811] px-3.5 py-2 text-sm text-white placeholder:text-[#64748B] focus:border-[#D4AF37] focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-rose-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-date"
                        className="block text-xs font-medium text-[#CBD5E1]"
                      >
                        Preferred Date
                      </label>
                      <input
                        id="contact-date"
                        type="date"
                        min={todayIso}
                        value={form.preferredDate}
                        onChange={(e) =>
                          setForm({ ...form, preferredDate: e.target.value })
                        }
                        className="mt-1.5 min-h-[42px] w-full rounded-lg border border-white/15 bg-[#050811] px-3.5 py-2 text-sm text-white [color-scheme:dark] focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-time"
                        className="block text-xs font-medium text-[#CBD5E1]"
                      >
                        Preferred Time
                      </label>
                      <select
                        id="contact-time"
                        value={form.preferredTime}
                        onChange={(e) =>
                          setForm({ ...form, preferredTime: e.target.value })
                        }
                        className="mt-1.5 min-h-[42px] w-full rounded-lg border border-white/15 bg-[#050811] px-3.5 py-2 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
                      >
                        <option value="Flexible">Flexible</option>
                        <option value="10:00 AM">10:00 AM</option>
                        <option value="12:30 PM">12:30 PM</option>
                        <option value="03:00 PM">03:00 PM</option>
                        <option value="05:30 PM">05:30 PM</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-market"
                        className="block text-xs font-medium text-[#CBD5E1]"
                      >
                        Primary Business Market
                      </label>
                      <select
                        id="contact-market"
                        value={form.market}
                        onChange={(e) =>
                          setForm({ ...form, market: e.target.value })
                        }
                        className="mt-1.5 min-h-[42px] w-full rounded-lg border border-white/15 bg-[#050811] px-3.5 py-2 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
                      >
                        <option value="Dubai / UAE">Dubai / UAE</option>
                        <option value="United States">United States</option>
                        <option value="United Kingdom / Europe">
                          United Kingdom / Europe
                        </option>
                        <option value="India / Asia-Pacific">
                          India / Asia-Pacific
                        </option>
                        <option value="Other International Market">
                          Other International Market
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-medium text-[#CBD5E1]"
                      >
                        Service Interest
                      </label>
                      <select
                        id="contact-service"
                        value={form.service}
                        onChange={(e) =>
                          setForm({ ...form, service: e.target.value })
                        }
                        className="mt-1.5 min-h-[42px] w-full rounded-lg border border-white/15 bg-[#050811] px-3.5 py-2 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
                      >
                        {SERVICES_LIST.map((srv) => (
                          <option key={srv.id} value={srv.title}>
                            {srv.title}
                          </option>
                        ))}
                        {preselectedSubject &&
                          !SERVICES_LIST.some(
                            (srv) => srv.title === preselectedSubject
                          ) && (
                            <option value={preselectedSubject}>
                              {preselectedSubject}
                            </option>
                          )}
                        <option value="Custom Website + AI Automation Bundle">
                          Custom Website + AI Automation Bundle
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#CBD5E1]"
                    >
                      Project Details &amp; Appointment Notes *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      required
                      value={form.message}
                      onChange={(e) => {
                        setForm({ ...form, message: e.target.value });
                        if (errors.message)
                          setErrors({ ...errors, message: undefined });
                      }}
                      placeholder="Tell me about your business, website goals, or workflows you want to automate..."
                      aria-invalid={Boolean(errors.message)}
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#050811] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748B] focus:border-[#D4AF37] focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-rose-400">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-lg border border-rose-500/40 bg-rose-950/40 p-3 text-xs text-rose-200"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-[#050811] transition-colors duration-200 hover:bg-[#E8CA68] disabled:cursor-not-allowed disabled:opacity-65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8CA68] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090F1E]"
                  >
                    {submitting ? (
                      <>
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                        Saving Appointment...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        Confirm Appointment &amp; Submit
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
