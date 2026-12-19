import React from 'react';
import { Check } from 'lucide-react';
import { WHY_WORK_WITH_ME } from '../data/studioData';

const SHORT_PROCESS_STEPS = [
  {
    number: '1.',
    title: 'Understand Requirements',
    description: 'Align goals, audience, and workflow bottlenecks.',
  },
  {
    number: '2.',
    title: 'Plan and Design',
    description: 'Map UI architecture, user flow, and automation logic.',
  },
  {
    number: '3.',
    title: 'Develop and Integrate',
    description: 'Build responsive web, 3D visuals, AI, and CRM links.',
  },
  {
    number: '4.',
    title: 'Test and Deliver',
    description: 'Verify cross-device quality, SEO, and smooth launch.',
  },
];

export const ProcessAndWhySection: React.FC = () => {
  return (
    <section
      id="process"
      className="border-b border-white/[0.07] bg-[#080D1B] py-8 lg:py-10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Part 1: My Work Process (Compact 1-4 Steps) */}
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#E8CA68]">
              05. My Work Process
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold leading-tight text-white sm:text-3xl">
              Four Steps From Discovery to Launch.
            </h2>
          </div>
          <p className="text-xs text-[#94A3B8]">
            Clear milestones with zero guesswork.
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SHORT_PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="glass-panel-gold flex flex-col justify-between rounded-xl p-4 sm:p-5"
            >
              <div>
                <span className="text-base font-semibold tabular-nums text-[#E8CA68]">
                  {step.number}
                </span>
                <h3 className="mt-1.5 text-sm font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Part 2: Why Work With Me + Architectural Home & UI/UX Visuals Filling Side Space */}
        <div className="mt-10 border-t border-white/10 pt-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-[#E8CA68]">
                06. Why Work With Me
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-semibold leading-tight text-white sm:text-3xl">
                Built for International Clarity, Trust, and Operational Ease.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                Direct collaboration with the founder—keeping UI/UX design,
                architecture, and automation tightly aligned.
              </p>

              {/* Architectural Home & UI/UX Exploded Node Visuals */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#D4AF37]/25 bg-[#0E162B]">
                  <img
                    src="/src/assets/images/demo_house_cleaning_1797506118311.jpg"
                    alt="Clean modern home interior architecture"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050811]/95 to-transparent p-2.5">
                    <p className="text-[11px] font-medium text-[#E8CA68]">
                      Modern Interior UX
                    </p>
                  </div>
                </div>

                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#D4AF37]/25 bg-[#0E162B]">
                  <img
                    src="/src/assets/images/demo_ai_automation_1797506118992.jpg"
                    alt="Exploded geometric UI-UX and automation architecture"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050811]/95 to-transparent p-2.5">
                    <p className="text-[11px] font-medium text-[#E8CA68]">
                      3D UI/UX Systems
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-white/10 border-y border-white/10">
                {WHY_WORK_WITH_ME.map((item) => (
                  <div
                    key={item.index}
                    className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-start sm:gap-5"
                  >
                    <div className="flex items-center gap-2.5 sm:w-56 shrink-0">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded border border-[#D4AF37]/40 text-[#E8CA68]">
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <h3 className="text-sm font-semibold text-white">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs leading-relaxed text-[#94A3B8] sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
