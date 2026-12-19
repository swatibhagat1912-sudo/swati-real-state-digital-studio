import React from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studioConfig';
import { Hero3DCanvas } from './Hero3DCanvas';

export const HeroSection: React.FC = () => {
  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.07] bg-[#050811] studio-grid-bg"
    >
      {/* Subtle radial navy/gold ambient illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.12)_0%,rgba(14,22,43,0.22)_45%,transparent_72%)]"
      />

      <div className="mx-auto max-w-7xl px-5 pt-3 pb-6 sm:px-8 lg:pt-4 lg:pb-8">
        {/* Tagline immediately below SWATI DIGITAL STUDIO header */}
        <div className="mb-4 border-b border-[#D4AF37]/20 pb-2">
          <p className="text-xs font-semibold tracking-wider text-[#E8CA68] sm:text-sm">
            {STUDIO_CONFIG.tagline}
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Editorial Headline & Primary Actions */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <h1 className="font-display text-[clamp(2.1rem,3.8vw,3.4rem)] font-semibold leading-[1.06] tracking-tight text-white">
              Transforming Business Ideas Into{' '}
              <span className="italic text-[#E8CA68]">Smart Digital</span>{' '}
              Experiences.
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
              I design modern websites and intelligent AI automation solutions
              that help businesses grow.
            </p>

            <div className="mt-3 flex items-center gap-3">
              <img
                src="/assets/aistudio/image_0bc23bec.png"
                alt={STUDIO_CONFIG.founderName}
                referrerPolicy="no-referrer"
                className="h-10 w-10 rounded-full border border-[#D4AF37]/50 object-cover object-[50%_45%]"
              />
              <p className="text-xs text-[#94A3B8] sm:text-sm">
                <strong className="font-semibold text-white">{STUDIO_CONFIG.founderName}</strong>
                <span className="mx-1.5 text-[#D4AF37]" aria-hidden="true">·</span>
                {STUDIO_CONFIG.founderTitle}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('#portfolio')}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2 text-sm font-semibold text-[#050811] transition-all duration-200 hover:bg-[#E8CA68] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8CA68] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050811]"
              >
                Explore My Work
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('#contact')}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/15 bg-[#0E162B]/80 px-5 py-2 text-sm font-medium text-white transition-all duration-200 hover:border-[#D4AF37]/60 hover:text-[#E8CA68] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                Let&apos;s Work Together
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Column: Interactive 3D Architectural Technology Sculpture */}
          <div className="relative flex flex-col justify-center lg:col-span-6">
            <div className="relative h-[300px] w-full overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-gradient-to-b from-[#0C1428]/90 to-[#060913]/95 lg:h-[360px]">
              <Hero3DCanvas />
            </div>
          </div>
        </div>

        {/* Full-Width International Capabilities Strip Below the Hero Split */}
        <div className="mt-6 grid grid-cols-1 gap-4 border-t border-white/10 pt-4 sm:grid-cols-3">
          <div>
            <p className="text-xs font-medium text-[#94A3B8]">
              International Focus
            </p>
            <p className="mt-1 text-sm font-medium text-white">
              Dubai &amp; UAE · United States · Global Markets
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#94A3B8]">
              Core Disciplines
            </p>
            <p className="mt-1 text-sm font-medium text-white">
              Modern Websites · 3D Experiences · AI Automation
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#94A3B8]">
              Studio Approach
            </p>
            <p className="mt-1 text-sm font-medium text-white">
              Practical Engineering · Direct Founder Collaboration
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
