import { Code2, Compass, PenTool, Rocket } from 'lucide-react';
import { PROCESS_STEPS, type ProcessStep } from '../data/studioData';

const ICONS: Record<ProcessStep['iconKey'], typeof Compass> = {
  compass: Compass,
  pen: PenTool,
  code: Code2,
  rocket: Rocket,
};

export function ProcessSection() {
  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-12 lg:gap-14">
        <div className="max-w-2xl flex flex-col gap-4">
          <span className="font-label text-[13px] font-medium tracking-[0.04em] text-secondary">
            Our Working Process
          </span>
          <h2 className="font-headline font-bold text-[30px] sm:text-[38px] lg:text-[40px] leading-[1.15] tracking-[-0.02em] text-on-surface text-balance">
            From First Conversation to Launch
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PROCESS_STEPS.map((step) => {
            const Icon = ICONS[step.iconKey];
            const isPrimary = step.accent === 'primary';

            return (
              <div
                key={step.id}
                className={`h-full p-7 rounded-[20px] bg-surface-container-low/90 border border-outline-variant transition-[transform,border-color] duration-180 hover:-translate-y-0.5 flex flex-col gap-5 ${
                  isPrimary ? 'hover:border-primary/60' : 'hover:border-secondary/60'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div
                    className={`w-12 h-12 rounded-[12px] border flex items-center justify-center ${
                      isPrimary
                        ? 'bg-gradient-to-br from-primary-container/20 to-secondary-container/10 border-primary/30 text-primary'
                        : 'bg-gradient-to-br from-secondary-container/20 to-primary-container/10 border-secondary/30 text-secondary'
                    }`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="font-label text-[12px] text-outline tabular-nums">
                    {step.number}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="font-title font-semibold text-[20px] leading-[1.3] text-on-surface">
                    {step.title}
                  </h3>
                  <p className="font-body text-[14px] leading-[1.58] text-on-surface-variant">
                    {step.description}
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
