/**
 * Centralized Studio Configuration
 * Update contact details, WhatsApp number, and live portfolio URLs here.
 */

export interface StudioConfig {
  brandName: string;
  tagline: string;
  founderName: string;
  founderTitle: string;
  contact: {
    email: string;
    linkedinUrl: string;
    linkedinHandle: string;
    /**
     * Enter digits only with country code (e.g. "971501234567" or "14155551234").
     * Leave empty ("") until your dedicated WhatsApp Business number is connected.
     */
    whatsappNumber: string;
    whatsappDefaultMessage: string;
  };
  projectDemoUrls: {
    realEstate: string;
    dentalClinic: string;
    houseCleaning: string;
    aiAutomation: string;
  };
}

export const STUDIO_CONFIG: StudioConfig = {
  brandName: 'SWATI DIGITAL STUDIO',
  tagline: 'Smart Websites. Intelligent Automation. Better Business.',
  founderName: 'Swati Patil',
  founderTitle: 'AI Website Designer & Automation Specialist',
  contact: {
    email: 'personalswati88@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/swati-patil-123801296',
    linkedinHandle: 'linkedin.com/in/swati-patil-123801296',
    whatsappNumber: '',
    whatsappDefaultMessage:
      'Hello Swati, I visited SWATI DIGITAL STUDIO and would like to discuss a website or AI automation project.',
  },
  projectDemoUrls: {
    realEstate: '',
    dentalClinic: '',
    houseCleaning: '',
    aiAutomation: '',
  },
};

export function buildWhatsAppUrl(customMessage?: string): string | null {
  const sanitized = STUDIO_CONFIG.contact.whatsappNumber.replace(/\D/g, '');
  if (!sanitized) return null;
  const text = encodeURIComponent(
    customMessage || STUDIO_CONFIG.contact.whatsappDefaultMessage
  );
  return `https://wa.me/${sanitized}?text=${text}`;
}
