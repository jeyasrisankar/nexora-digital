import { Code2, DollarSign, MessageSquare, ShieldCheck, Smartphone } from 'lucide-react';
import { ADVANTAGES, type AdvantageItem } from '../data/studioData';

const ICONS: Record<AdvantageItem['iconKey'], typeof Code2> = {
  code: Code2,
  smartphone: Smartphone,
  dollar: DollarSign,
  message: MessageSquare,
  shield: ShieldCheck,
};

export function WhyChooseSection() {
  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-4">
          <span className="font-label text-[13px] font-medium tracking-[0.04em] text-secondary">
            Why Choose Nexora?
          </span>
          <h2 className="font-headline font-bold text-[30px] sm:text-[38px] lg:text-[40px] leading-[1.15] tracking-[-0.02em] text-on-surface text-balance">
            Focused Craft Without Agency Overhead
          </h2>
          <p className="font-body text-[17px] leading-[1.6] text-on-surface-variant text-pretty">
            Working directly with an independent studio means clear timelines, honest pricing,
            and software tailored to your exact operations.
          </p>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6">
          {ADVANTAGES.map((item) => {
            const Icon = ICONS[item.iconKey];
            const isPrimary = item.accent === 'primary';

            return (
              <div
                key={item.id}
                className={`p-6 rounded-[20px] bg-surface-container-low/90 border border-outline-variant transition-[transform,border-color] duration-180 hover:-translate-y-0.5 flex items-start gap-4 ${
                  isPrimary ? 'hover:border-primary/60' : 'hover:border-secondary/60'
                } ${item.spanWide ? 'sm:col-span-2' : ''}`}
              >
                <span
                  className={`w-10 h-10 shrink-0 rounded-[10px] bg-surface-container-high border border-outline-variant flex items-center justify-center ${
                    isPrimary ? 'text-primary' : 'text-secondary'
                  }`}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-1.5 min-w-0">
                  <h3 className="font-body text-[16px] font-semibold leading-[1.35] text-on-surface">
                    {item.title}
                  </h3>
                  <p className="font-body text-[14px] leading-[1.55] text-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
