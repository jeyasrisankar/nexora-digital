import { useEffect } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import type { ServiceItem } from '../data/studioData';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onRequestService: (serviceId: ServiceItem['id']) => void;
}

export function ServiceDetailModal({
  service,
  onClose,
  onRequestService,
}: ServiceDetailModalProps) {
  useEffect(() => {
    if (!service) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-surface-container-lowest/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-modal-enter w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[20px] bg-surface-container-low border border-outline-variant shadow-[0_32px_80px_-20px_rgba(0,0,0,0.85)] p-6 sm:p-8 flex flex-col gap-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <span className="font-label text-[12px] font-medium text-primary tabular-nums">
              {service.number} · {service.timeline}
            </span>
            <h2
              id="service-modal-title"
              className="font-headline font-bold text-[26px] sm:text-[30px] leading-[1.18] text-on-surface"
            >
              {service.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="w-10 h-10 rounded-[10px] bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface hover:border-primary/60 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="font-body text-[16px] leading-[1.6] text-on-surface-variant">
          {service.summary}
        </p>

        <div className="rounded-[14px] bg-surface-container-lowest border border-outline-variant p-5 flex flex-col gap-3">
          <h3 className="font-label text-[12px] font-medium text-secondary">
            What is included
          </h3>
          <ul className="flex flex-col gap-2.5">
            {service.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 font-body text-[14px] leading-[1.5] text-on-surface"
              >
                <Check className="w-4 h-4 text-success mt-0.5 shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-1">
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-[12px] text-outline">Ideal for</span>
            <p className="font-body text-[14px] text-on-surface-variant leading-[1.55]">
              {service.idealFor.join(' · ')}
            </p>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-[12px] text-outline">Business outcome</span>
            <p className="font-body text-[14px] text-on-surface-variant leading-[1.55]">
              {service.outcome}
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-outline-variant flex flex-wrap items-center justify-between gap-4">
          <span className="font-body text-[13px] text-outline">
            Scope: {service.startingScope}
          </span>
          <button
            type="button"
            onClick={() => onRequestService(service.id)}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[10px] bg-primary-container text-on-primary-container font-body text-[15px] font-semibold hover:bg-electric-purple transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Request This Service</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
