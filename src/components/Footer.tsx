import React from 'react';
import { Linkedin, Mail, MessageSquare, Lock } from 'lucide-react';
import { STUDIO_CONFIG, buildWhatsAppUrl } from '../config/studioConfig';

interface FooterProps {
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdmin }) => {
  const whatsappUrl = buildWhatsAppUrl();
  const currentYear = new Date().getFullYear();

  const handleScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    selector: string
  ) => {
    e.preventDefault();
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="border-t border-white/10 bg-[#04060D] py-6">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-display text-xl font-semibold tracking-wider text-white">
              {STUDIO_CONFIG.brandName}
            </p>
            <p className="mt-1 text-sm text-[#CBD5E1]">
              Founded by {STUDIO_CONFIG.founderName}.
            </p>
            <p className="mt-0.5 text-xs text-[#94A3B8]">
              {STUDIO_CONFIG.founderTitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#94A3B8]">
            <a
              href="#about"
              onClick={(e) => handleScroll(e, '#about')}
              className="transition-colors hover:text-[#E8CA68]"
            >
              About
            </a>
            <a
              href="#services"
              onClick={(e) => handleScroll(e, '#services')}
              className="transition-colors hover:text-[#E8CA68]"
            >
              Services
            </a>
            <a
              href="#portfolio"
              onClick={(e) => handleScroll(e, '#portfolio')}
              className="transition-colors hover:text-[#E8CA68]"
            >
              Portfolio
            </a>
            <a
              href="#process"
              onClick={(e) => handleScroll(e, '#process')}
              className="transition-colors hover:text-[#E8CA68]"
            >
              Process
            </a>
            <a
              href="#contact"
              onClick={(e) => handleScroll(e, '#contact')}
              className="transition-colors hover:text-[#E8CA68]"
            >
              Contact
            </a>
          </div>

          {/* Social & Contact Icons */}
          <div className="flex items-center gap-3">
            <a
              href={STUDIO_CONFIG.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile of Swati Patil"
              title="LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#090F1E] text-[#CBD5E1] transition-colors hover:border-[#D4AF37]/60 hover:text-[#E8CA68]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={`mailto:${STUDIO_CONFIG.contact.email}`}
              aria-label={`Email ${STUDIO_CONFIG.contact.email}`}
              title={STUDIO_CONFIG.contact.email}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#090F1E] text-[#CBD5E1] transition-colors hover:border-[#D4AF37]/60 hover:text-[#E8CA68]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>

            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact on WhatsApp"
                title="WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#090F1E] text-[#CBD5E1] transition-colors hover:border-[#D4AF37]/60 hover:text-[#E8CA68]"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <a
                href="#contact"
                onClick={(e) => handleScroll(e, '#contact')}
                aria-label="Open WhatsApp and Contact section"
                title="WhatsApp & Contact"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#090F1E] text-[#CBD5E1] transition-colors hover:border-[#D4AF37]/60 hover:text-[#E8CA68]"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <div className="mt-5 flex flex-col justify-between gap-2 border-t border-white/[0.07] pt-4 text-xs text-[#64748B] sm:flex-row sm:items-center">
          <p>{STUDIO_CONFIG.tagline}</p>
          <div className="flex flex-wrap items-center gap-4">
            <p className="tabular-nums">
              &copy; {currentYear} {STUDIO_CONFIG.brandName}. All rights reserved.
            </p>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#090F1E] px-2.5 py-1 text-[11px] font-medium text-[#94A3B8] transition-colors hover:border-[#D4AF37]/50 hover:text-[#E8CA68] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <Lock className="h-3 w-3" aria-hidden="true" />
              Admin Portal
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
