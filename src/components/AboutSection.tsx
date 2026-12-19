import React, { useState } from 'react';
import { ArrowUpRight, Dna, Cpu, Globe2 } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studioConfig';

const FOUNDER_IMAGE = '/assets/aistudio/image_0bc23bec.png';

export const AboutSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      className="border-b border-white/[0.07] bg-[#080D1B] py-8 lg:py-10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Founder Portrait Column */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#0E162B]">
              {!imgError ? (
                <img
                  src={FOUNDER_IMAGE}
                  alt="Swati Patil — Founder of SWATI DIGITAL STUDIO, AI Website Designer and Automation Specialist"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-[50%_56%]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#101932] to-[#060913] p-6 text-center">
                  <span className="font-display text-4xl font-semibold text-[#E8CA68]">
                    SP
                  </span>
                  <p className="mt-2 text-sm font-medium text-white">
                    {STUDIO_CONFIG.founderName}
                  </p>
                  <p className="mt-1 text-xs text-[#94A3B8]">
                    {STUDIO_CONFIG.founderTitle}
                  </p>
                </div>
              )}

              {/* Bottom caption scrim with founder name & title */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050811] via-[#050811]/85 to-transparent p-4">
                <p className="font-display text-xl font-semibold text-white sm:text-2xl">
                  {STUDIO_CONFIG.founderName}
                </p>
                <p className="mt-0.5 text-xs font-medium tracking-wide text-[#E8CA68]">
                  Founder · {STUDIO_CONFIG.founderTitle}
                </p>
              </div>
            </div>
          </div>

          {/* Editorial Bio Column */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-[#E8CA68]">
              01. About the Founder
            </p>

            <h2 className="mt-1.5 font-display text-2xl font-semibold leading-tight text-white sm:text-3xl">
              Scientific Precision Meets Modern Digital Design &amp; AI
              Automation.
            </h2>

            <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#CBD5E1]">
              <p>
                I&apos;m <strong className="font-semibold text-white">Swati Patil</strong>,
                founder of <strong className="font-semibold text-white">SWATI DIGITAL STUDIO</strong>,
                an AI Website Designer and Automation Specialist partnering with
                businesses across Dubai, the UAE, the United States, and
                international markets.
              </p>

              <p>
                Starting in <strong className="font-medium text-white">Biotechnology</strong> gave
                me structured systems thinking and analytical precision—which I now
                apply to designing conversion-focused websites and dependable AI
                voice, WhatsApp, and CRM automations.
              </p>
            </div>

            {/* Clean Architectural Highlights (Zero Pills) */}
            <div className="mt-5 grid grid-cols-1 gap-4 border-t border-white/10 pt-4 sm:grid-cols-3">
              <div>
                <Dna className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                <h3 className="mt-2 text-xs font-semibold text-white sm:text-sm">
                  Biotechnology Foundation
                </h3>
                <p className="mt-0.5 text-xs leading-relaxed text-[#94A3B8]">
                  Structured systems analysis and precision architecture.
                </p>
              </div>
              <div>
                <Cpu className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                <h3 className="mt-2 text-xs font-semibold text-white sm:text-sm">
                  Applied AI &amp; Web Craft
                </h3>
                <p className="mt-0.5 text-xs leading-relaxed text-[#94A3B8]">
                  Modern React interfaces, 3D visuals, and n8n &amp; Vapi agents.
                </p>
              </div>
              <div>
                <Globe2 className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                <h3 className="mt-2 text-xs font-semibold text-white sm:text-sm">
                  International Standard
                </h3>
                <p className="mt-0.5 text-xs leading-relaxed text-[#94A3B8]">
                  Tailored for Dubai, UAE, USA, and global businesses.
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-5">
              <a
                href={STUDIO_CONFIG.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#E8CA68] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] sm:text-sm"
              >
                Connect on LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-1 text-xs font-medium text-white transition-colors hover:text-[#E8CA68] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] sm:text-sm"
              >
                Discuss Your Project
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
