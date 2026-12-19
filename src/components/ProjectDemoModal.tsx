import React, { useEffect, useState } from 'react';
import {
  X,
  ArrowUpRight,
  CheckCircle2,
  Building2,
  Calendar,
  Sparkles,
  Workflow,
  MessageSquare,
} from 'lucide-react';
import { PortfolioProject } from '../data/studioData';
import { buildWhatsAppUrl } from '../config/studioConfig';

interface ProjectDemoModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onRequestSimilar: (projectTitle: string) => void;
}

export const ProjectDemoModal: React.FC<ProjectDemoModalProps> = ({
  project,
  onClose,
  onRequestSimilar,
}) => {
  // Interactive Demo States for each category
  const [selectedUnit, setSelectedUnit] = useState<'penthouse' | 'villa'>('penthouse');
  const [selectedTreatment, setSelectedTreatment] = useState('Smile Design Consultation');
  const [selectedSlot, setSelectedSlot] = useState('10:30 AM');
  const [cleaningSize, setCleaningSize] = useState<'apartment' | 'villa'>('villa');
  const [cleaningFreq, setCleaningFreq] = useState<'one-time' | 'weekly'>('weekly');
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(0);
  const [demoNotice, setDemoNotice] = useState<string | null>(null);

  useEffect(() => {
    setDemoNotice(null);
    setActiveWorkflowStep(0);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const hasExternalUrl = Boolean(project.demoUrl.trim());
  const whatsappUrl = buildWhatsAppUrl(
    `Hello Swati, I explored the "${project.title}" concept demo on SWATI DIGITAL STUDIO and would like to discuss a similar build.`
  );

  const workflowStages = [
    {
      step: 'Step 01 · Inbound Trigger',
      title: 'Web Enquiry or Voice Call Received',
      detail:
        'Lead submits property/clinic form or calls AI Voice Agent powered by Vapi.',
    },
    {
      step: 'Step 02 · Gemini Intent Qualification',
      title: 'Structured Budget & Timeline Extraction',
      detail:
        'Gemini classifies service urgency, language preference, and ideal appointment window.',
    },
    {
      step: 'Step 03 · n8n & Supabase Sync',
      title: 'CRM Record & Instant Team Alert',
      detail:
        'n8n writes validated lead data to Supabase and notifies your sales advisor in real time.',
    },
    {
      step: 'Step 04 · Automated Follow-Up',
      title: 'WhatsApp Brochure & Calendar Confirmation',
      detail:
        'Prospect receives a personalized WhatsApp reply with booking link within seconds.',
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#D4AF37]/30 bg-[#090F1E] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/10 bg-[#090F1E]/95 px-6 py-4 backdrop-blur-md">
          <div>
            <p className="text-xs font-medium text-[#E8CA68]">
              {project.kicker}
            </p>
            <h3
              id="demo-modal-title"
              className="mt-0.5 font-display text-xl font-semibold text-white sm:text-2xl"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close concept preview"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-[#CBD5E1] transition-colors hover:border-[#D4AF37]/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {/* Interactive Concept Sandbox */}
          <div className="overflow-hidden rounded-xl border border-white/10 bg-[#050811]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="relative aspect-[4/3] lg:col-span-5 lg:aspect-auto">
                <img
                  src={project.imageSrc}
                  alt={project.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050811] via-[#050811]/60 to-transparent p-4">
                  <p className="text-xs text-[#E8CA68]">
                    Interactive Studio Preview · Demo Data
                  </p>
                </div>
              </div>

              <div className="p-6 lg:col-span-7">
                {project.id === 'realEstate' && (
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-[#E8CA68]">
                      <Building2 className="h-4 w-4" aria-hidden="true" />
                      Interactive Property Listing Switcher
                    </div>

                    <div className="mt-4 flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedUnit('penthouse');
                          setDemoNotice(null);
                        }}
                        className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                          selectedUnit === 'penthouse'
                            ? 'bg-[#D4AF37] text-[#050811]'
                            : 'border border-white/15 text-[#CBD5E1] hover:text-white'
                        }`}
                      >
                        Marina Sky Penthouse
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedUnit('villa');
                          setDemoNotice(null);
                        }}
                        className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                          selectedUnit === 'villa'
                            ? 'bg-[#D4AF37] text-[#050811]'
                            : 'border border-white/15 text-[#CBD5E1] hover:text-white'
                        }`}
                      >
                        Palm Waterfront Villa
                      </button>
                    </div>

                    <div className="mt-5 rounded-xl border border-white/10 bg-[#0A1122] p-4">
                      <p className="font-display text-xl font-semibold text-white">
                        {selectedUnit === 'penthouse'
                          ? 'Marina Sky Penthouse · Concept Residence'
                          : 'Palm Waterfront Villa · Concept Residence'}
                      </p>
                      <p className="mt-1 text-xs text-[#94A3B8]">
                        {selectedUnit === 'penthouse'
                          ? '4 Bedrooms · 5,400 sq.ft · Private Terrace & Infinity Pool'
                          : '6 Bedrooms · 9,200 sq.ft · Private Beach Access & Courtyard'}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            setDemoNotice(
                              'Demo enquiry simulated: Private viewing request routed with property ID and instant WhatsApp notification.'
                            )
                          }
                          className="rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-semibold text-[#050811] hover:bg-[#E8CA68]"
                        >
                          Simulate Private Viewing Enquiry
                        </button>
                        {whatsappUrl && (
                          <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E8CA68] hover:underline"
                          >
                            <MessageSquare className="h-3.5 w-3.5" />
                            WhatsApp Concierge
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {project.id === 'dentalClinic' && (
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-[#E8CA68]">
                      <Calendar className="h-4 w-4" aria-hidden="true" />
                      Interactive Patient Appointment Flow
                    </div>

                    <div className="mt-4">
                      <label className="block text-xs text-[#94A3B8]">
                        Select Treatment Focus
                      </label>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {[
                          'Smile Design Consultation',
                          'Clear Aligners',
                          'Preventive Hygiene',
                        ].map((item) => (
                          <button
                            key={item}
                            type="button"
                            onClick={() => {
                              setSelectedTreatment(item);
                              setDemoNotice(null);
                            }}
                            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                              selectedTreatment === item
                                ? 'bg-[#D4AF37] text-[#050811]'
                                : 'border border-white/15 text-[#CBD5E1] hover:text-white'
                            }`}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4">
                      <label className="block text-xs text-[#94A3B8]">
                        Preferred Consultation Slot
                      </label>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {['10:30 AM', '01:00 PM', '04:15 PM'].map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => {
                              setSelectedSlot(slot);
                              setDemoNotice(null);
                            }}
                            className={`rounded-md px-3 py-1.5 text-xs font-medium tabular-nums transition-colors ${
                              selectedSlot === slot
                                ? 'bg-white text-[#050811]'
                                : 'border border-white/15 text-[#CBD5E1] hover:text-white'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setDemoNotice(
                          `Demo booking simulated: ${selectedTreatment} requested for ${selectedSlot} with automatic patient confirmation.`
                        )
                      }
                      className="mt-5 rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-semibold text-[#050811] hover:bg-[#E8CA68]"
                    >
                      Simulate Appointment Request
                    </button>
                  </div>
                )}

                {project.id === 'houseCleaning' && (
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-[#E8CA68]">
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                      Interactive Service Package Estimator
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <p className="text-xs text-[#94A3B8]">Property Type</p>
                        <div className="mt-2 flex gap-2">
                          <button
                            type="button"
                            onClick={() => setCleaningSize('apartment')}
                            className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                              cleaningSize === 'apartment'
                                ? 'bg-[#D4AF37] text-[#050811]'
                                : 'border border-white/15 text-[#CBD5E1]'
                            }`}
                          >
                            Apartment
                          </button>
                          <button
                            type="button"
                            onClick={() => setCleaningSize('villa')}
                            className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                              cleaningSize === 'villa'
                                ? 'bg-[#D4AF37] text-[#050811]'
                                : 'border border-white/15 text-[#CBD5E1]'
                            }`}
                          >
                            Private Villa
                          </button>
                        </div>
                      </div>

                      <div>
                        <p className="text-xs text-[#94A3B8]">Care Cadence</p>
                        <div className="mt-2 flex gap-2">
                          <button
                            type="button"
                            onClick={() => setCleaningFreq('one-time')}
                            className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                              cleaningFreq === 'one-time'
                                ? 'bg-white text-[#050811]'
                                : 'border border-white/15 text-[#CBD5E1]'
                            }`}
                          >
                            Deep Clean
                          </button>
                          <button
                            type="button"
                            onClick={() => setCleaningFreq('weekly')}
                            className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                              cleaningFreq === 'weekly'
                                ? 'bg-white text-[#050811]'
                                : 'border border-white/15 text-[#CBD5E1]'
                            }`}
                          >
                            Weekly Care
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 rounded-xl border border-white/10 bg-[#0A1122] p-4">
                      <p className="text-xs text-[#94A3B8]">
                        Recommended Concept Scope
                      </p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        {cleaningSize === 'villa'
                          ? '3-Specialist Villa Team · Eco-Surface Care'
                          : '2-Specialist Residence Team · Detail Finish'}
                        {' · '}
                        {cleaningFreq === 'weekly'
                          ? 'Recurring Priority Slot'
                          : 'Full Top-to-Bottom Reset'}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          setDemoNotice(
                            `Demo booking prepared for ${cleaningSize} (${cleaningFreq}) with instant calendar dispatch.`
                          )
                        }
                        className="mt-3 rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-semibold text-[#050811] hover:bg-[#E8CA68]"
                      >
                        Simulate Booking Request
                      </button>
                    </div>
                  </div>
                )}

                {project.id === 'aiAutomation' && (
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-[#E8CA68]">
                      <Workflow className="h-4 w-4" aria-hidden="true" />
                      Interactive 4-Stage Automation Pipeline Demo
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {workflowStages.map((stage, idx) => (
                        <button
                          key={stage.step}
                          type="button"
                          onClick={() => setActiveWorkflowStep(idx)}
                          className={`rounded-md px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                            activeWorkflowStep === idx
                              ? 'bg-[#D4AF37] text-[#050811]'
                              : 'border border-white/15 text-[#CBD5E1] hover:text-white'
                          }`}
                        >
                          Stage 0{idx + 1}
                        </button>
                      ))}
                    </div>

                    <div className="mt-4 rounded-xl border border-white/10 bg-[#0A1122] p-4">
                      <p className="text-xs font-medium text-[#E8CA68]">
                        {workflowStages[activeWorkflowStep].step}
                      </p>
                      <p className="mt-1 text-base font-semibold text-white">
                        {workflowStages[activeWorkflowStep].title}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
                        {workflowStages[activeWorkflowStep].detail}
                      </p>
                    </div>
                  </div>
                )}

                {demoNotice && (
                  <div className="mt-4 flex flex-col gap-2 rounded-lg border border-[#D4AF37]/35 bg-[#D4AF37]/10 p-3 text-xs text-[#F8E7B4] sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#E8CA68]"
                        aria-hidden="true"
                      />
                      <span>{demoNotice}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onRequestSimilar(project.title);
                      }}
                      className="shrink-0 font-semibold text-[#E8CA68] underline underline-offset-2 hover:text-white"
                    >
                      Book Real Appointment
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Demo Summary & Action Footer */}
          <div className="mt-6 flex flex-col justify-between gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs text-[#94A3B8]">
                Stack: {project.technologies.join(' · ')}
              </p>
              <p className="mt-1 text-xs text-[#64748B]">
                {hasExternalUrl
                  ? 'Live project URL connected via studioConfig.ts.'
                  : 'Concept demonstration build — real client links can be configured in src/config/studioConfig.ts.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {hasExternalUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:border-[#D4AF37] hover:text-[#E8CA68]"
                >
                  Open Live Project
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestSimilar(project.title);
                }}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#D4AF37] px-5 py-2 text-xs font-semibold text-[#050811] hover:bg-[#E8CA68]"
              >
                Request a Similar Solution
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
