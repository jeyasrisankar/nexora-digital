import { useState, type FormEvent } from 'react';
import { Check, CheckCircle2, MessageCircle, RotateCcw } from 'lucide-react';
import { SERVICES, type ServiceId } from '../data/studioData';
import { BUSINESS_WHATSAPP_URL } from '../data/contact';

interface ContactSectionProps {
  preselectedService: ServiceId;
  onServiceChange: (service: ServiceId) => void;
}

interface StoredEnquiry {
  id: string;
  name: string;
  email: string;
  businessName: string;
  service: ServiceId;
  description: string;
  submittedAt: string;
}


export function ContactSection({ preselectedService, onServiceChange }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedEnquiry, setSubmittedEnquiry] = useState<StoredEnquiry | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedDescription = description.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your name so we know who to reply to.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (trimmedDescription.length < 10) {
      setError('Please share a brief note about your project (at least 10 characters).');
      return;
    }

    setError(null);

    const record: StoredEnquiry = {
      id: `NX-${Math.floor(1000 + Math.random() * 9000)}`,
      name: trimmedName,
      email: trimmedEmail,
      businessName: businessName.trim(),
      service: preselectedService,
      description: trimmedDescription,
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    const message = [
      'Hi Nexora Digital! I would like to discuss a project.',
      `Reference: ${record.id}`,
      `Name: ${record.name}`,
      `Email: ${record.email}`,
      record.businessName ? `Business: ${record.businessName}` : '',
      `Service: ${record.service}`,
      `Project details: ${record.description}`,
    ].filter(Boolean).join('\n');

    // Open WhatsApp directly from the form submission so the browser allows the new tab.
    window.open(`${BUSINESS_WHATSAPP_URL}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    setSubmittedEnquiry(record);
    setName('');
    setEmail('');
    setBusinessName('');
    setDescription('');
  };

  const whatsappText = submittedEnquiry
    ? encodeURIComponent(
        `Hi Nexora Digital, I just submitted an enquiry (${submittedEnquiry.id}) for ${submittedEnquiry.service}. ${submittedEnquiry.businessName ? `Business: ${submittedEnquiry.businessName}. ` : ''}${submittedEnquiry.description}`
      )
    : encodeURIComponent(
        `Hi Nexora Digital, I'd like to discuss a ${preselectedService} project for my business.`
      );

  return (
    <section id="contact" className="relative py-24 lg:py-32 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[480px] h-[480px] rounded-full bg-gradient-to-tl from-primary-container/20 via-secondary-container/10 to-transparent blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start relative">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <span className="font-label text-[13px] font-medium tracking-[0.04em] text-primary">
            Contact
          </span>
          <h2 className="font-headline font-bold text-[30px] sm:text-[38px] lg:text-[40px] leading-[1.15] tracking-[-0.02em] text-on-surface text-balance">
            Have an Idea? Let&apos;s Build It Together.
          </h2>
          <p className="font-body text-[17px] leading-[1.6] text-on-surface-variant text-pretty">
            Tell us about your business and what you want to launch or automate. Prefer a
            quick chat? Reach out directly on WhatsApp.
          </p>

          <ul className="flex flex-col gap-3 pt-1">
            <li className="flex items-center gap-3 font-body text-[14px] text-on-surface-variant">
              <Check className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
              <span>Direct response within 1 business day</span>
            </li>
            <li className="flex items-center gap-3 font-body text-[14px] text-on-surface-variant">
              <Check className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
              <span>Clear project scope &amp; transparent estimate</span>
            </li>
          </ul>

          <div className="pt-2">
            <a
              href={`${BUSINESS_WHATSAPP_URL}?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-[10px] bg-surface-container-high border border-outline-variant text-on-surface font-body text-[15px] font-semibold whitespace-nowrap shrink-0 hover:border-secondary hover:text-secondary hover:-translate-y-0.5 transition-[transform,border-color,color] duration-180 focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-9 rounded-[20px] bg-surface-container-low/95 backdrop-blur-md border border-primary/25 shadow-[0_24px_64px_-16px_rgba(10,14,25,0.85)]">
          {submittedEnquiry ? (
            <div className="flex flex-col gap-6 py-4">
              <div className="flex items-start gap-4">
                <span className="w-11 h-11 rounded-[12px] bg-success/15 border border-success/35 flex items-center justify-center text-success shrink-0">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-title font-semibold text-[22px] text-on-surface">
                    Your enquiry is ready
                  </h3>
                  <p className="font-body text-[15px] text-on-surface-variant">
                    Thanks, {submittedEnquiry.name}. WhatsApp should have opened with your project details. Send the pre-filled message to reach us directly. If it did not open, use the button below.
                  </p>
                </div>
              </div>

              <div className="rounded-[12px] bg-surface-container-lowest border border-outline-variant p-5 flex flex-col gap-3 text-[14px]">
                <div className="flex items-center justify-between gap-4 border-b border-outline-variant/60 pb-2.5">
                  <span className="font-label text-[12px] text-outline">Reference</span>
                  <span className="font-label text-[13px] text-primary tabular-nums">
                    {submittedEnquiry.id}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 border-b border-outline-variant/60 pb-2.5">
                  <span className="font-label text-[12px] text-outline">Service</span>
                  <span className="font-body text-on-surface font-medium">
                    {submittedEnquiry.service}
                  </span>
                </div>
                {submittedEnquiry.businessName && (
                  <div className="flex items-center justify-between gap-4 border-b border-outline-variant/60 pb-2.5">
                    <span className="font-label text-[12px] text-outline">Business</span>
                    <span className="font-body text-on-surface">
                      {submittedEnquiry.businessName}
                    </span>
                  </div>
                )}
                <div className="flex flex-col gap-1 pt-0.5">
                  <span className="font-label text-[12px] text-outline">Project summary</span>
                  <p className="font-body text-on-surface-variant leading-[1.5]">
                    {submittedEnquiry.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`${BUSINESS_WHATSAPP_URL}?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[10px] bg-primary-container text-on-primary-container font-body text-[15px] font-semibold hover:bg-electric-purple transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Continue on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmittedEnquiry(null)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[10px] bg-surface-container-high border border-outline-variant text-on-surface font-body text-[15px] font-medium hover:border-primary/60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Send another enquiry</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <label className="flex flex-col gap-2">
                <span className="font-label text-[13px] font-medium text-on-surface-variant">
                  Name
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-4 py-3 rounded-[10px] bg-surface-container-lowest border border-outline-variant text-on-surface placeholder-outline font-body text-[15px] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-180"
                />
              </label>

              <label className="flex flex-col gap-2">
                <span className="font-label text-[13px] font-medium text-on-surface-variant">
                  Email
                </span>
                <input
                  type="email"
                  required
                  inputMode="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@business.com"
                  className="w-full px-4 py-3 rounded-[10px] bg-surface-container-lowest border border-outline-variant text-on-surface placeholder-outline font-body text-[15px] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-180"
                />
              </label>

              <label className="flex flex-col gap-2">
                <span className="font-label text-[13px] font-medium text-on-surface-variant">
                  Business name
                </span>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g. Harbor Cove Hotel"
                  className="w-full px-4 py-3 rounded-[10px] bg-surface-container-lowest border border-outline-variant text-on-surface placeholder-outline font-body text-[15px] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-180"
                />
              </label>

              <label className="flex flex-col gap-2">
                <span className="font-label text-[13px] font-medium text-on-surface-variant">
                  Service required
                </span>
                <select
                  value={preselectedService}
                  onChange={(e) => onServiceChange(e.target.value as ServiceId)}
                  className="w-full px-4 py-3 rounded-[10px] bg-surface-container-lowest border border-outline-variant text-on-surface font-body text-[15px] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-180"
                >
                  {SERVICES.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.title}
                    </option>
                  ))}
                </select>
              </label>

              <label className="sm:col-span-2 flex flex-col gap-2">
                <span className="font-label text-[13px] font-medium text-on-surface-variant">
                  Project description
                </span>
                <textarea
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Share your goals, timeline, and key features you need..."
                  className="w-full px-4 py-3 rounded-[10px] bg-surface-container-lowest border border-outline-variant text-on-surface placeholder-outline font-body text-[15px] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-180 resize-y"
                />
              </label>

              {error && (
                <p
                  role="alert"
                  className="sm:col-span-2 font-body text-[14px] text-error"
                >
                  {error}
                </p>
              )}

              <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-[10px] bg-primary-container text-on-primary-container font-body text-[15px] font-semibold hover:bg-electric-purple hover:-translate-y-0.5 shadow-[0_12px_28px_-8px_rgba(124,58,237,0.6)] transition-[transform,background-color,box-shadow] duration-180 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                >
                  Continue to WhatsApp
                </button>
                <span className="font-body text-[13px] text-outline">
                  Your message will be sent through WhatsApp.
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
