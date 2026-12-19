import React, { useState } from 'react';
import { ArrowUpRight, Eye, Layers } from 'lucide-react';
import { PORTFOLIO_PROJECTS, PortfolioProject } from '../data/studioData';

interface PortfolioSectionProps {
  onOpenDemo: (project: PortfolioProject) => void;
}

type FilterOption = 'All' | 'Websites' | 'AI Automation';

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  onOpenDemo,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const filteredProjects = PORTFOLIO_PROJECTS.filter((project) => {
    if (activeFilter === 'All') return true;
    return project.category === activeFilter;
  });

  return (
    <section
      id="portfolio"
      className="border-b border-white/[0.07] bg-[#080D1B] py-8 lg:py-10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header & Interactive Filter Segmented Control */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#E8CA68]">
              03. Selected Studio Concepts
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-semibold leading-tight text-white sm:text-3xl">
              Demo Showcases Crafted for High-Growth Industries.
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8] sm:text-sm">
              Interactive studio concept builds demonstrating architecture,
              user journeys, and automation workflows.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter studio concepts by category"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-white/10 bg-[#0D1528] p-1"
          >
            {(['All', 'Websites', 'AI Automation'] as FilterOption[]).map(
              (tab) => {
                const isActive = activeFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab)}
                    className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                      isActive
                        ? 'bg-[#D4AF37] text-[#050811]'
                        : 'text-[#CBD5E1] hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                );
              }
            )}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredProjects.map((project) => {
            const hasImageError = Boolean(brokenImages[project.id]);
            const hasExternalUrl = Boolean(project.demoUrl.trim());

            return (
              <article
                key={project.id}
                className="group glass-panel flex flex-col overflow-hidden rounded-2xl transition-all duration-200 hover:border-[#D4AF37]/45"
              >
                {/* Media Container (16:10) */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E162B]">
                  {!hasImageError ? (
                    <img
                      src={project.imageSrc}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenImages((prev) => ({
                          ...prev,
                          [project.id]: true,
                        }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#121D38] to-[#060913] p-6 text-center">
                      <Layers
                        className="h-8 w-8 text-[#D4AF37]"
                        aria-hidden="true"
                      />
                      <p className="mt-3 font-display text-xl font-semibold text-white">
                        {project.title}
                      </p>
                    </div>
                  )}

                  {/* Subtle bottom gradient scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#090F1E] via-[#090F1E]/40 to-transparent"
                  />
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    {/* Clean unboxed metadata kicker */}
                    <p className="text-xs font-medium text-[#E8CA68]">
                      {project.kicker}
                    </p>

                    <h3 className="mt-2 font-display text-2xl font-semibold text-white sm:text-[1.65rem]">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                      {project.summary}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-4 text-xs text-[#94A3B8]">
                      {project.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#D4AF37]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Footer Metadata & Action */}
                  <div className="mt-6 border-t border-white/10 pt-5">
                    {/* Zero-pill technology stack metadata */}
                    <p className="text-xs text-[#94A3B8]">
                      {project.technologies.join(' · ')}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onOpenDemo(project)}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-xs font-semibold text-[#050811] transition-colors duration-200 hover:bg-[#E8CA68] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8CA68]"
                      >
                        <Eye className="h-4 w-4" aria-hidden="true" />
                        View Demo
                      </button>

                      {hasExternalUrl ? (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#CBD5E1] transition-colors hover:text-[#E8CA68] whitespace-nowrap shrink-0"
                        >
                          Open Live Link
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="text-xs text-[#94A3B8]">
                          {project.demoStatusLabel}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
