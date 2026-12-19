export interface PricingTier {
  id: string;
  name: string;
  description: string;
  monthlyPrice: string;
  annualPrice: string;
  highlighted?: boolean;
  ctaLabel: string;
  features: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const FEATURES_LIST = [
  {
    title: 'AI Writer with Tone Control',
    benefit: 'Move from rough notes to client-ready proposals, briefs, and specs in seconds.',
    detail: 'Structured content types, tone presets, and persistent draft history.',
  },
  {
    title: 'Document Intelligence',
    benefit: 'Turn long discovery notes into summaries and tracked tasks without manual copy-paste.',
    detail: 'Client-side validation for text formats with one-click action extraction.',
  },
  {
    title: 'Smart Task Manager',
    benefit: 'Keep priorities, due dates, and workflow statuses in a single calm queue.',
    detail: 'Switch between structured List and Kanban Board views with instant filtering.',
  },
  {
    title: 'Operational Analytics',
    benefit: 'Spot bottlenecks across drafts, documents, and task velocity at a glance.',
    detail: 'Live task completion metrics paired with date-filtered trend charts.',
  },
  {
    title: 'Contextual AI Assistant',
    benefit: 'Ask questions against your active backlog without switching tabs.',
    detail: 'Multi-thread history, starter prompts, and copyable responses.',
  },
  {
    title: 'Keyboard-First Command Palette',
    benefit: 'Navigate modules, toggle tasks, and launch AI prompts with Ctrl/Cmd + K.',
    detail: 'Designed for speed, accessible focus states, and zero visual clutter.',
  },
];

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Ingest Briefs & Notes',
    description:
      'Drop meeting transcripts, markdown specs, or project notes into Document Intelligence to extract key takeaways.',
  },
  {
    step: '02',
    title: 'Draft & Structure',
    description:
      'Use AI Writer and Assistant to turn raw context into proposals, client updates, and prioritized deliverables.',
  },
  {
    step: '03',
    title: 'Execute & Measure',
    description:
      'Convert insights directly into Smart Tasks and monitor completion velocity in Analytics.',
  },
];

export const USE_CASES = [
  {
    audience: 'Boutique Agencies & Studios',
    problem: 'Client proposals, call notes, and deliverable boards live in separate tools.',
    solution:
      'Standardize discovery-to-delivery inside one shared workspace with clear priority queues.',
  },
  {
    audience: 'Independent Consultants',
    problem: 'Solo operators spend hours writing status updates and organizing scattered docs.',
    solution:
      'Draft structured client communications quickly and convert document action items into tasks.',
  },
  {
    audience: 'Seed-Stage Startups',
    problem: 'Early teams need operational clarity without configuring heavy enterprise software.',
    solution:
      'Track specs, sprint tasks, and team output in a fast, opinionated interface.',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'sandbox',
    name: 'Sandbox',
    description: 'Explore the full interactive workspace locally in Demo Mode.',
    monthlyPrice: '$0',
    annualPrice: '$0',
    ctaLabel: 'Open Live Demo',
    features: [
      'All 6 workspace modules',
      'Local browser persistence',
      'Simulated AI Writer & Assistant',
      'Client-side text document analysis',
    ],
  },
  {
    id: 'studio',
    name: 'Studio',
    description: 'For independent operators and small agencies shipping client work.',
    monthlyPrice: '$24',
    annualPrice: '$19',
    highlighted: true,
    ctaLabel: 'Preview Studio Plan',
    features: [
      'Everything in Sandbox',
      'Server-side AI API integration (Phase 7)',
      'PDF & DOCX document extraction',
      'Priority rate limits & export tools',
    ],
  },
  {
    id: 'team',
    name: 'Team',
    description: 'Shared workspaces and role controls for growing product teams.',
    monthlyPrice: '$59',
    annualPrice: '$49',
    ctaLabel: 'Preview Team Plan',
    features: [
      'Up to 10 workspace members',
      'Shared task boards & activity audit',
      'Custom AI tone & brief templates',
      'Dedicated data retention controls',
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Is Nexa connected to a live AI backend right now?',
    answer:
      'The current workspace runs in Local Demo Mode so you can test every workflow immediately without API keys. Simulated AI outputs are explicitly badged, and server-side AI proxy integration is scheduled for Phase 7.',
  },
  {
    question: 'How is uploaded document data handled?',
    answer:
      'In Local Demo Mode, uploaded .txt, .md, .csv, and .json files are read directly in your browser and never leave your device. Any future cloud persistence will follow strict data minimization and privacy disclosures.',
  },
  {
    question: 'Are the pricing tiers and metrics final?',
    answer:
      'No—Nexa is a portfolio product concept. Pricing tiers are illustrative concepts, and no fabricated customer logos, testimonials, or unverified metrics are used.',
  },
  {
    question: 'Can I reset the demo workspace at any time?',
    answer:
      'Yes. Open the Profile Menu in the top-right corner of the workspace and click "Reset demo data" to restore all default tasks, notifications, and activity.',
  },
];
