import { ArrowRight, Sparkles } from 'lucide-react';
import { HERO_IMAGE } from '../data/studioData';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onStartProject: () => void;
  onExploreWork: () => void;
}

export function Hero({ onStartProject, onExploreWork }: HeroProps) {
  return (
    <section id="home" className="relative py-20 lg:py-28 overflow-hidden">
      {/* Ambient background glow matching Stitch */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[640px] h-[640px] rounded-full bg-gradient-to-br from-primary-container/25 via-secondary-container/15 to-transparent blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-32 w-[420px] h-[420px] rounded-full bg-gradient-to-tr from-secondary-container/15 via-primary-container/10 to-transparent blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center relative">
        <div className="lg:col-span-7 flex flex-col items-start gap-6">
          <p className="font-label text-[13px] font-medium tracking-[0.04em] text-secondary">
            We Build. We Automate. We Grow.
          </p>

          <h1
            className="font-display font-bold text-on-surface text-balance tracking-[-0.022em]"
            style={{
              fontSize: 'clamp(2.35rem, 4.1vw, 3.65rem)',
              lineHeight: '1.09',
            }}
          >
            Transform Your Business With Smart Digital Solutions.
          </h1>

          <p className="font-body text-[17px] md:text-[18px] leading-[1.6] text-on-surface-variant max-w-[60ch] text-pretty">
            We design beautiful websites, build powerful web applications and create
            intelligent AI assistants that help businesses grow.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={onStartProject}
              className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-[10px] bg-primary-container text-on-primary-container font-body text-[15px] font-semibold whitespace-nowrap shrink-0 hover:bg-electric-purple hover:-translate-y-0.5 shadow-[0_12px_32px_-8px_rgba(124,58,237,0.65)] transition-[transform,background-color,box-shadow] duration-180 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <span>Start a Project</span>
              <ArrowRight
                className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-180"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={onExploreWork}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-[10px] bg-surface-container-high/80 backdrop-blur-sm border border-outline-variant text-on-surface font-body text-[15px] font-semibold whitespace-nowrap shrink-0 hover:border-primary hover:bg-surface-container-highest hover:-translate-y-0.5 transition-[transform,border-color,background-color] duration-180 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              Explore Our Work
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 relative animate-float-slow">
          <div className="relative rounded-[20px] bg-surface-container-low/75 backdrop-blur-md border border-primary/25 p-2.5 shadow-[0_24px_64px_-16px_rgba(124,58,237,0.3)]">
            <div className="overflow-hidden rounded-[12px] aspect-[4/3] bg-surface-container-lowest">
              <SafeImage
                src={HERO_IMAGE}
                alt="3D architectural digital interface representing Nexora Digital web and AI systems"
                fallbackTitle="Nexora Digital Architecture"
                eager
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-2.5 px-4 py-3 rounded-[10px] bg-surface-container-lowest/90 border border-outline-variant flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-8 h-8 rounded-[6px] bg-gradient-to-br from-primary-container/30 to-secondary-container/25 border border-primary/35 flex items-center justify-center text-primary shrink-0">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-label text-[13px] font-medium text-on-surface truncate">
                    Web · Apps · AI Voice
                  </p>
                  <p className="font-body text-[13px] text-outline truncate">
                    Built for hospitality, clinics &amp; SMBs
                  </p>
                </div>
              </div>
              <span className="font-label text-[12px] font-medium text-secondary whitespace-nowrap shrink-0">
                Studio
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
