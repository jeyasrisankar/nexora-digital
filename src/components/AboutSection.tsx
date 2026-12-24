import { INDUSTRIES } from '../data/studioData';

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 lg:py-32 bg-surface-container-lowest border-y border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        <div className="lg:col-span-7 flex flex-col gap-5">
          <span className="font-label text-[13px] font-medium tracking-[0.04em] text-primary">
            About Nexora
          </span>
          <h2 className="font-headline font-bold text-[30px] sm:text-[38px] lg:text-[40px] leading-[1.15] tracking-[-0.02em] text-on-surface text-balance">
            An Independent Technology Studio Built Around Your Business
          </h2>
          <p className="font-body text-[17px] leading-[1.65] text-on-surface-variant max-w-[62ch] text-pretty">
            Nexora Digital is an independent freelance technology studio focused on helping
            small and medium-sized businesses use modern technology without complexity.
          </p>
          <p className="font-body text-[16px] leading-[1.65] text-on-surface-variant max-w-[62ch] text-pretty">
            Whether you run a boutique hotel, resort, restaurant, salon, clinic, or an emerging
            startup, you work directly with a dedicated developer who cares about speed,
            clarity, and practical results.
          </p>
        </div>

        <div className="lg:col-span-5 p-7 lg:p-8 rounded-[20px] bg-surface-container-low/95 border border-outline-variant flex flex-col gap-6">
          <span className="font-label text-[13px] font-medium tracking-[0.04em] text-secondary">
            Who We Serve
          </span>

          <ul className="divide-y divide-outline-variant/60">
            {INDUSTRIES.map((sector) => (
              <li
                key={sector.name}
                className="py-3 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4"
              >
                <span className="font-body text-[15px] font-medium text-on-surface">
                  {sector.name}
                </span>
                <span className="font-body text-[13px] text-outline text-right">
                  {sector.focus}
                </span>
              </li>
            ))}
          </ul>

          <div className="pt-4 border-t border-outline-variant">
            <p className="font-label text-[13px] font-medium text-primary">
              We Build. We Automate. We Grow.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
