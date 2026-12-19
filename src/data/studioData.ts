import { STUDIO_CONFIG } from '../config/studioConfig';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  category: 'Web Experience' | 'AI & Automation';
  description: string;
  deliverable: string;
  featured?: boolean;
}

export interface PortfolioProject {
  id: 'realEstate' | 'dentalClinic' | 'houseCleaning' | 'aiAutomation';
  category: 'Websites' | 'AI Automation';
  kicker: string;
  title: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  technologies: string[];
  highlights: string[];
  demoUrl: string;
  demoStatusLabel: string;
}

export interface TechnologyItem {
  id: string;
  name: string;
  role: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface WhyWorkItem {
  index: string;
  title: string;
  description: string;
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'real-estate-web',
    index: '01',
    title: 'Real Estate Website Design',
    category: 'Web Experience',
    description:
      'High-trust property showcases with curated architectural galleries, interactive floorplan filters, private viewing forms, and instant WhatsApp buyer routing.',
    deliverable: 'Property Showcase · Lead Routing · Multi-Currency Ready',
    featured: true,
  },
  {
    id: '3d-web-experiences',
    index: '02',
    title: '3D Website Experiences',
    category: 'Web Experience',
    description:
      'Interactive WebGL and Three.js spatial scenes that elevate brand authority, spotlight flagship products, and distinguish international businesses.',
    deliverable: 'Interactive 3D · Smooth Performance · Mobile Adaptive',
    featured: true,
  },
  {
    id: 'business-web-dev',
    index: '03',
    title: 'Business Website Development',
    category: 'Web Experience',
    description:
      'Clean, fast-loading corporate and service websites engineered with responsive layouts, SEO foundations, and clear conversion pathways.',
    deliverable: 'Responsive UI · Technical SEO · Conversion Architecture',
  },
  {
    id: 'ai-voice-agents',
    index: '04',
    title: 'AI Voice Agents',
    category: 'AI & Automation',
    description:
      'Natural-sounding conversational voice assistants that answer inbound calls, qualify prospects, and book calendar appointments around the clock.',
    deliverable: '24/7 Call Handling · Qualification · Calendar Sync',
  },
  {
    id: 'whatsapp-automation',
    index: '05',
    title: 'WhatsApp Automation',
    category: 'AI & Automation',
    description:
      'Automated WhatsApp messaging flows for instant enquiry responses, brochure delivery, appointment reminders, and multilingual lead capture.',
    deliverable: 'Instant Replies · Booking Flows · Lead Qualification',
  },
  {
    id: 'crm-integration',
    index: '06',
    title: 'CRM Integration',
    category: 'AI & Automation',
    description:
      'Seamless synchronization between website forms, messaging channels, and your CRM so every prospect is tracked with zero manual data entry.',
    deliverable: 'Pipeline Sync · Lead Scoring · Follow-Up Triggers',
  },
  {
    id: 'n8n-workflow',
    index: '07',
    title: 'n8n Workflow Automation',
    category: 'AI & Automation',
    description:
      'Custom end-to-end backend workflows connecting forms, databases, email, AI models, and team notifications into reliable automated operations.',
    deliverable: 'Custom Nodes · API Orchestration · Error Resilience',
  },
  {
    id: 'ai-business-solutions',
    index: '08',
    title: 'AI Business Solutions',
    category: 'AI & Automation',
    description:
      'Tailored Gemini-powered assistants, smart enquiry triage, and internal operational tools designed around your exact business bottlenecks.',
    deliverable: 'Custom AI Systems · Practical ROI · Human-Centered UX',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'realEstate',
    category: 'Websites',
    kicker: 'Real Estate · Studio Concept Demo',
    title: 'Luxury Waterfront Property Portal',
    summary:
      'A high-conversion real estate concept crafted for international property brokerages in Dubai and global luxury markets, featuring curated property listings, architectural detail views, private viewing enquiry forms, and direct WhatsApp lead routing.',
    imageSrc: '/src/assets/images/demo_real_estate_1797506114995.jpg',
    imageAlt:
      'Architectural twilight view of a luxury waterfront penthouse with infinity pool and warm interior lighting',
    technologies: ['React', 'Tailwind CSS', 'Interactive Listings', 'WhatsApp Routing'],
    highlights: [
      'Filterable luxury residence listings with currency & area views',
      'Detailed property gallery, architectural specs, and floor summary',
      'Direct private viewing enquiry form & WhatsApp quick-connect',
    ],
    demoUrl: STUDIO_CONFIG.projectDemoUrls.realEstate,
    demoStatusLabel: 'Interactive Concept Demo',
  },
  {
    id: 'dentalClinic',
    category: 'Websites',
    kicker: 'Healthcare · Studio Concept Demo',
    title: 'Serene Boutique Dental Clinic',
    summary:
      'A calm, patient-friendly dental practice concept designed to build immediate clinical trust. Features clear treatment breakdowns, specialist profiles, and an effortless appointment enquiry flow.',
    imageSrc: '/src/assets/images/demo_dental_clinic_1797506118237.jpg',
    imageAlt:
      'Minimalist luxury boutique dental clinic reception with fluted walnut panels and travertine desk',
    technologies: ['Modern Web UI', 'Appointment Flow', 'SEO Structure', 'Accessible Design'],
    highlights: [
      'Structured treatment directory from cosmetic veneers to aligners',
      'Frictionless online consultation & time-slot request flow',
      'Warm hospitality-inspired typography for anxious patients',
    ],
    demoUrl: STUDIO_CONFIG.projectDemoUrls.dentalClinic,
    demoStatusLabel: 'Interactive Concept Demo',
  },
  {
    id: 'houseCleaning',
    category: 'Websites',
    kicker: 'Home Services · Studio Concept Demo',
    title: 'Signature Residence Care & Cleaning',
    summary:
      'A refined residential cleaning service concept built for discerning homeowners and property managers, combining transparent service packages, an instant booking estimator, and multi-channel contact options.',
    imageSrc: '/src/assets/images/demo_house_cleaning_1797506118311.jpg',
    imageAlt:
      'Immaculate sunlit modern living room with limestone floors and minimalist linen curtains',
    technologies: ['Booking Estimator', 'Responsive Layout', 'Lead Capture', 'WhatsApp Ready'],
    highlights: [
      'Clear service tiers: Deep Clean, Villa Maintenance, Move-In Ready',
      'Interactive residence size & frequency booking request builder',
      'One-tap contact options tailored for busy homeowners',
    ],
    demoUrl: STUDIO_CONFIG.projectDemoUrls.houseCleaning,
    demoStatusLabel: 'Interactive Concept Demo',
  },
  {
    id: 'aiAutomation',
    category: 'AI Automation',
    kicker: 'AI Systems · Studio Concept Demo',
    title: 'Intelligent Lead & Voice Automation Suite',
    summary:
      'Practical workflow automation concepts integrating AI voice agents, WhatsApp qualification, n8n orchestration, and CRM syncing to capture, qualify, and follow up with business leads automatically.',
    imageSrc: '/src/assets/images/demo_ai_automation_1797506118992.jpg',
    imageAlt:
      'Sleek dark obsidian geometric prisms connected by warm gold optical pathways',
    technologies: ['n8n', 'Vapi Voice AI', 'Gemini', 'Supabase', 'CRM Sync'],
    highlights: [
      '24/7 inbound AI voice & WhatsApp lead qualification pipeline',
      'Automated CRM record creation and instant sales notification',
      'Custom n8n orchestration linking web forms to smart follow-ups',
    ],
    demoUrl: STUDIO_CONFIG.projectDemoUrls.aiAutomation,
    demoStatusLabel: 'Interactive Concept Demo',
  },
];

export const TECHNOLOGIES: TechnologyItem[] = [
  {
    id: 'google-ai-studio',
    name: 'Google AI Studio',
    role: 'AI Prototyping & App Engineering',
    description: 'Rapid design and validation of intelligent web experiences and Gemini-powered business workflows.',
  },
  {
    id: 'n8n',
    name: 'n8n',
    role: 'Workflow Orchestration',
    description: 'Visual backend automation connecting forms, webhooks, CRMs, WhatsApp, and custom APIs.',
  },
  {
    id: 'supabase',
    name: 'Supabase',
    role: 'Database & Backend Auth',
    description: 'Scalable PostgreSQL data storage, real-time sync, and secure user management for web apps.',
  },
  {
    id: 'vapi',
    name: 'Vapi',
    role: 'AI Voice Agents',
    description: 'Low-latency conversational voice agents capable of answering calls, qualifying leads, and booking.',
  },
  {
    id: 'gemini',
    name: 'Gemini',
    role: 'Multimodal Intelligence',
    description: 'Reasoning, lead intent classification, structured data extraction, and tailored customer responses.',
  },
  {
    id: 'github',
    name: 'GitHub',
    role: 'Version Control & CI',
    description: 'Clean repository architecture, maintainable codebases, and reliable deployment pipelines.',
  },
  {
    id: 'netlify',
    name: 'Netlify',
    role: 'Global Edge Hosting',
    description: 'Fast, secure global CDN delivery and serverless functions for international client websites.',
  },
  {
    id: 'ai-automation-tools',
    name: 'AI Automation Tools',
    role: 'Connected Business Ecosystem',
    description: 'WhatsApp Business APIs, CRM webhooks, calendar schedulers, and custom prompt engineering.',
  },
];

export const WORK_PROCESS: ProcessStep[] = [
  {
    number: '01',
    title: 'Understand Business Requirements',
    description:
      'Every project begins by mapping your audience, target market, sales bottlenecks, and operational goals so technology serves a clear business outcome.',
  },
  {
    number: '02',
    title: 'Plan and Design',
    description:
      'Structuring information architecture, luxury visual direction, user journeys, and automation logic blueprints before a single line of production code is written.',
  },
  {
    number: '03',
    title: 'Develop and Integrate',
    description:
      'Building the responsive frontend, 3D interactive elements, AI voice or chat workflows, and CRM/WhatsApp integrations with clean, maintainable architecture.',
  },
  {
    number: '04',
    title: 'Test and Deliver',
    description:
      'Rigorous cross-device QA, form validation checks, automation edge-case testing, SEO verification, and smooth handover with clear configuration controls.',
  },
];

export const WHY_WORK_WITH_ME: WhyWorkItem[] = [
  {
    index: '01',
    title: 'Modern Design Approach',
    description:
      'Clean luxury aesthetics, deliberate typography, and responsive layouts built to earn immediate credibility in competitive markets like Dubai and the USA.',
  },
  {
    index: '02',
    title: 'Practical AI-Powered Solutions',
    description:
      'No gimmicks—only focused AI voice, chat, and workflow automations that save hours of manual work and prevent missed enquiries.',
  },
  {
    index: '03',
    title: 'Business-Focused Thinking',
    description:
      'Every section, call to action, and integration is designed around real conversion paths, clarity of offer, and measurable operational ease.',
  },
  {
    index: '04',
    title: 'Clear Communication',
    description:
      'Structured milestones, transparent documentation, and direct collaboration across international time zones without agency bureaucracy.',
  },
  {
    index: '05',
    title: 'Customized Solutions',
    description:
      'Rooted in scientific analytical rigor from my Biotechnology background—every website and automation stack is tailored to your exact workflow.',
  },
];
