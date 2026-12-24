import { SERVICES, type ServiceId } from '../data/studioData';
import { BUSINESS_EMAIL, BUSINESS_WHATSAPP_URL } from '../data/contact';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onSelectServiceLink: (serviceId: ServiceId) => void;
}

export function Footer({ onNavigate, onSelectServiceLink }: FooterProps) {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          <div className="md:col-span-5 flex flex-col gap-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="flex items-center gap-2.5 self-start focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-[6px]"
            >
              <span className="w-8 h-8 rounded-[10px] bg-gradient-to-br from-primary-container to-secondary-container flex items-center justify-center text-on-primary-container">
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 19V5l14 14V5" />
                </svg>
              </span>
              <span className="font-headline font-bold text-[19px] text-on-surface tracking-tight">
                NEXORA <span className="text-primary">DIGITAL</span>
              </span>
            </a>

            <p className="font-body text-[14px] leading-[1.6] text-on-surface-variant max-w-sm">
              Nexora Digital helps small and medium-sized businesses establish their online
              presence and improve their operations through modern technology.
            </p>
            <span className="font-label text-[13px] font-medium text-primary">
              We Build. We Automate. We Grow.
            </span>
          </div>

          <div className="md:col-span-2 flex flex-col gap-2.5">
            <h3 className="font-label text-[13px] font-medium text-on-surface mb-1">
              Navigation
            </h3>
            {[
              { id: 'home', label: 'Home' },
              { id: 'services', label: 'Services' },
              { id: 'work', label: 'Our Work' },
              { id: 'about', label: 'About' },
              { id: 'contact', label: 'Contact' },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className="font-body text-[14px] text-on-surface-variant hover:text-primary transition-colors self-start"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="md:col-span-3 flex flex-col gap-2.5">
            <h3 className="font-label text-[13px] font-medium text-on-surface mb-1">
              Services
            </h3>
            {SERVICES.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelectServiceLink(service.id)}
                className="font-body text-[14px] text-on-surface-variant hover:text-primary transition-colors text-left self-start cursor-pointer"
              >
                {service.title}
              </button>
            ))}
          </div>

          <div className="md:col-span-2 flex flex-col gap-3">
            <h3 className="font-label text-[13px] font-medium text-on-surface">
              Connect
            </h3>
            <a
              href={`mailto:${BUSINESS_EMAIL}`}
              className="font-body text-[14px] text-secondary hover:text-primary transition-colors break-all"
            >
              {BUSINESS_EMAIL}
            </a>
            <a
              href={BUSINESS_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-[14px] text-secondary hover:text-primary transition-colors"
            >
              Chat on WhatsApp
            </a>
            <div className="flex items-center gap-4 pt-1">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-on-surface-variant hover:text-primary transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-on-surface-variant hover:text-primary transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="text-on-surface-variant hover:text-primary transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
                  <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-outline-variant/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[13px] text-outline">
          <span>© 2026 Nexora Digital. All rights reserved.</span>
          <span>Independent Web, Application &amp; AI Studio</span>
        </div>
      </div>
    </footer>
  );
}
