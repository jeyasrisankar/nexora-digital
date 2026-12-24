import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/studioData';
import { SafeImage } from './SafeImage';

interface ProjectsSectionProps {
  onOpenDemo: (project: ProjectItem) => void;
}

const FILTERS: Array<'All' | ProjectCategory> = ['All', 'Website', 'Web Application', 'AI Voice'];

export function ProjectsSection({ onOpenDemo }: ProjectsSectionProps) {
  const [selectedFilter, setSelectedFilter] = useState<'All' | ProjectCategory>('All');

  const visibleProjects =
    selectedFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedFilter);

  return (
    <section
      id="work"
      className="py-24 lg:py-32 bg-surface-container-lowest border-y border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-10 lg:gap-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl flex flex-col gap-4">
            <span className="font-label text-[13px] font-medium tracking-[0.04em] text-primary">
              Featured Projects
            </span>
            <h2 className="font-headline font-bold text-[30px] sm:text-[38px] lg:text-[40px] leading-[1.15] tracking-[-0.02em] text-on-surface text-balance">
              Studio Demonstration Concepts
            </h2>
            <p className="font-body text-[17px] leading-[1.6] text-on-surface-variant text-pretty">
              Interactive demonstration builds showcasing how Nexora Digital solves real-world
              hospitality, operations, and customer-enquiry challenges.
            </p>
          </div>

          <p className="font-label text-[12px] text-outline shrink-0">
            Demonstration Builds · Not Client Work
          </p>
        </div>

        {/* Interactive category filter control */}
        <div
          role="tablist"
          aria-label="Filter demonstration projects"
          className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-[12px] bg-surface-container-low border border-outline-variant self-start"
        >
          {FILTERS.map((filter) => {
            const active = selectedFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedFilter(filter)}
                className={`px-4 py-2 rounded-[8px] font-body text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-180 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                  active
                    ? 'bg-primary-container text-on-primary-container'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <div
          className={`grid grid-cols-1 gap-6 lg:gap-8 items-stretch ${
            visibleProjects.length === 1
              ? 'lg:grid-cols-1 max-w-2xl'
              : visibleProjects.length === 2
                ? 'lg:grid-cols-2'
                : 'lg:grid-cols-3'
          }`}
        >
          {visibleProjects.map((project) => {
            const isPrimary = project.accent === 'primary';

            return (
              <article
                key={project.id}
                className={`group h-full flex flex-col justify-between gap-5 p-6 rounded-[20px] bg-surface-container-low/95 border border-outline-variant transition-[transform,border-color,box-shadow] duration-180 hover:-translate-y-1 ${
                  isPrimary
                    ? 'hover:border-primary/70 hover:shadow-[0_24px_48px_-16px_rgba(124,58,237,0.28)]'
                    : 'hover:border-secondary/70 hover:shadow-[0_24px_48px_-16px_rgba(5,102,217,0.28)]'
                }`}
              >
                <div className="flex flex-col gap-5">
                  <div className="flex items-center justify-between gap-3 text-[13px]">
                    <span className="font-label font-medium text-secondary">
                      {project.category}
                    </span>
                    <span className="font-label text-[12px] text-outline">Demo</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenDemo(project)}
                    aria-label={`Open interactive demo for ${project.title}`}
                    className="w-full h-56 sm:h-60 overflow-hidden rounded-[14px] border border-outline-variant bg-surface-container block cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <SafeImage
                      src={project.image}
                      alt={project.imageAlt}
                      fallbackTitle={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </button>

                  <div className="flex flex-col gap-2">
                    <h3 className="font-title font-semibold text-[20px] leading-[1.3] text-on-surface">
                      {project.title}
                    </h3>
                    <p className="font-body text-[14px] leading-[1.58] text-on-surface-variant">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-outline-variant/60 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenDemo(project)}
                    className="inline-flex items-center gap-2 font-body text-[14px] font-semibold text-primary group-hover:text-secondary transition-colors duration-180 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-[4px]"
                  >
                    <span>{project.demoLabel}</span>
                    <ArrowUpRight
                      className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-180"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
