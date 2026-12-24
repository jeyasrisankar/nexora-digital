import { ArrowRight, Bot, LayoutDashboard, LayoutPanelTop, Mic } from 'lucide-react';
import { SERVICES, type ServiceId, type ServiceItem } from '../data/studioData';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

const SERVICE_ICONS: Record<ServiceId, typeof LayoutPanelTop> = {
  'Website Development': LayoutPanelTop,
  'Web Application Development': LayoutDashboard,
  'AI Voice Assistants': Mic,
  'Business Automation': Bot,
};

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="py-24 lg:py-32 bg-surface-container-lowest border-y border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-12 lg:gap-14">
        <div className="max-w-2xl flex flex-col gap-4">
          <span className="font-label text-[13px] font-medium tracking-[0.04em] text-primary">
            Services
          </span>
          <h2 className="font-headline font-bold text-[30px] sm:text-[38px] lg:text-[40px] leading-[1.15] tracking-[-0.02em] text-on-surface text-balance">
            Digital Capabilities Built for Real Business Growth
          </h2>
          <p className="font-body text-[17px] leading-[1.6] text-on-surface-variant text-pretty">
            From customer-facing websites to custom operations software and 24/7 AI voice
            assistants, every system is engineered around how your business actually works.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id];
            const isPrimary = service.accent === 'primary';

            return (
              <article
                key={service.id}
                className={`group h-full flex flex-col justify-between gap-7 p-7 lg:p-8 rounded-[20px] bg-surface-container-low/90 border border-outline-variant transition-[transform,border-color,background-color,box-shadow] duration-180 hover:-translate-y-1 hover:bg-surface-container ${
                  isPrimary
                    ? 'hover:border-primary/70 hover:shadow-[0_20px_48px_-16px_rgba(124,58,237,0.28)]'
                    : 'hover:border-secondary/70 hover:shadow-[0_20px_48px_-16px_rgba(5,102,217,0.28)]'
                }`}
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`w-14 h-14 rounded-[14px] flex items-center justify-center border group-hover:scale-105 transition-transform duration-180 ${
                        isPrimary
                          ? 'bg-gradient-to-br from-primary-container/25 to-secondary-container/15 border-primary/30 text-primary'
                          : 'bg-gradient-to-br from-secondary-container/25 to-primary-container/15 border-secondary/30 text-secondary'
                      }`}
                    >
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <span className="font-label text-[12px] text-outline tabular-nums">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="font-title font-semibold text-[21px] leading-[1.3] text-on-surface">
                    {service.title}
                  </h3>
                  <p className="font-body text-[16px] leading-[1.55] text-on-surface-variant">
                    {service.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-outline-variant/60 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="inline-flex items-center gap-2 font-body text-[15px] font-semibold text-primary group-hover:text-secondary transition-colors duration-180 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-[4px]"
                  >
                    <span>Learn More</span>
                    <ArrowRight
                      className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-180"
                      aria-hidden="true"
                    />
                  </button>
                  <span className="font-label text-[12px] text-outline truncate">
                    {service.timeline}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
