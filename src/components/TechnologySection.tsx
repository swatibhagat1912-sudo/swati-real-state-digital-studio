import React from 'react';
import {
  Sparkles,
  Workflow,
  Database,
  PhoneCall,
  BrainCircuit,
  GitBranch,
  Globe,
  Bot,
} from 'lucide-react';
import { TECHNOLOGIES } from '../data/studioData';

const TECH_ICONS: Record<string, React.ReactNode> = {
  'google-ai-studio': <Sparkles className="h-5 w-5 text-[#D4AF37]" aria-hidden="true" />,
  n8n: <Workflow className="h-5 w-5 text-[#D4AF37]" aria-hidden="true" />,
  supabase: <Database className="h-5 w-5 text-[#D4AF37]" aria-hidden="true" />,
  vapi: <PhoneCall className="h-5 w-5 text-[#D4AF37]" aria-hidden="true" />,
  gemini: <BrainCircuit className="h-5 w-5 text-[#D4AF37]" aria-hidden="true" />,
  github: <GitBranch className="h-5 w-5 text-[#D4AF37]" aria-hidden="true" />,
  netlify: <Globe className="h-5 w-5 text-[#D4AF37]" aria-hidden="true" />,
  'ai-automation-tools': <Bot className="h-5 w-5 text-[#D4AF37]" aria-hidden="true" />,
};

export const TechnologySection: React.FC = () => {
  return (
    <section
      id="technology"
      className="border-b border-white/[0.07] bg-[#050811] py-8 lg:py-10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#E8CA68]">
              04. Technology &amp; Ecosystem
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold leading-tight text-white sm:text-3xl">
              Core Technology Stack
            </h2>
          </div>
          <p className="text-xs text-[#94A3B8] sm:text-sm">
            Modern tools for web, 3D, voice AI, and automation.
          </p>
        </div>

        {/* Short Compact Icon + Name Tiles */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {TECHNOLOGIES.map((tech) => (
            <div
              key={tech.id}
              className="group glass-panel flex flex-col items-center justify-center rounded-xl px-3 py-4 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4AF37]/45"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4AF37]/25 bg-[#0E162B]">
                {TECH_ICONS[tech.id]}
              </div>
              <h3 className="mt-2.5 text-xs font-semibold text-white transition-colors group-hover:text-[#E8CA68]">
                {tech.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
