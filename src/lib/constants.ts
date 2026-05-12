import type {
  LogoItem,
  StatItem,
  ProductCardProps,
  CapabilityCard,
  ProcessStep,
  TechPill,
  NavLink,
  NavProduct,
  NavService,
  DifferentiatorCard,
} from '@/types';

// ─── BB-100: Site-wide contact constants ─────────────────────────────────────

export const CONTACT_EMAIL    = 'hello@binbyte.co.ke';
export const CONTACT_LOCATION = 'Nairobi, Kenya';
// @/types/index.ts  (or wherever your types live)
export type ProductStatus = 'live' | 'In Development' | 'Beta' | 'Deprecated';
export const SITE_URL = 'https://binbyte.co.ke';
// ─── BB-106: Navigation links ────────────────────────────────────────────────

export const NAV_LINKS: NavLink[] = [
  { label: 'Products', href: '#products' },
  { label: 'Docs',     href: '#docs' },
];

// ─── BB-107: Products dropdown nav ───────────────────────────────────────────

export const NAV_PRODUCTS: NavProduct[] = [
  {
    name: 'Trato',
    href: '/products/trato',
    description: 'Business Management & POS for East African SMBs',
    status: 'live',
  },
  {
    name: 'ByteReach',
    href: '/products/bytereach',
    description: 'Multi-tenant CRM with SMS, USSD & M-PESA billing',
    status: 'live',
  },
  {
    name: 'ByteWear',
    href: '/products/bytewear',
    description: 'Community-driven print-on-demand platform',
    status: 'live',
  },
  {
    name: 'OneTech Computers KE',
    href: '/products/onetech',
    description: "Kenya's online computer store",
    status: 'live',
  },
  {
    name: 'JobPilot',
    href: '/products/jobpilot',
    description: 'Smart job-matching platform — in active development',
    status: 'dev',
  },
];

// ─── BB-108: Services dropdown nav ───────────────────────────────────────────

export const NAV_SERVICES: NavService[] = [
  {
    name: 'SaaS Platform Development',
    href: '/services/saas-development',
    description: 'End-to-end multi-tenant SaaS built for African scale',
  },
  {
    name: 'Fintech & Payment Systems',
    href: '/services/fintech-payments',
    description: 'M-PESA Daraja, Africa\'s Talking, subscription billing',
  },
  {
    name: 'Marketing, SEO & Growth',
    href: '/services/marketing-growth',
    description: 'SEO, Google Ads, social media & email campaigns',
    highlight: true,
  },
  {
    name: 'Infrastructure & DevOps',
    href: '/services/infrastructure',
    description: 'Kubernetes, Terraform, GitOps, 99.9% uptime SLAs',
  },
];

// ─── BB-205: Technology & partner logos (hero marquee) ───────────────────────

export const TECH_LOGOS: LogoItem[] = [
  {
    id: 'django',
    name: 'Django',
    src: '/src/assets/logos/django.svg',
    gradient: 'from-green-500/20 to-green-600/20',
    hoverGradient: 'from-green-500 to-green-600',
  },
  {
    id: 'react',
    name: 'React',
    src: '/src/assets/logos/react.svg',
    gradient: 'from-blue-400/20 to-cyan-400/20',
    hoverGradient: 'from-blue-400 to-cyan-400',
  },
  {
    id: 'mpesa',
    name: 'M-PESA',
    src: '/src/assets/logos/mpesa.svg',
    gradient: 'from-green-600/20 to-emerald-500/20',
    hoverGradient: 'from-green-600 to-emerald-500',
  },
  {
    id: 'africas-talking',
    name: "Africa's Talking",
    src: '/src/assets/logos/africas-talking.svg',
    gradient: 'from-teal-500/20 to-teal-600/20',
    hoverGradient: 'from-teal-500 to-teal-600',
  },
  {
    id: 'kubernetes',
    name: 'Kubernetes',
    src: '/src/assets/logos/kubernetes.svg',
    gradient: 'from-blue-600/20 to-blue-700/20',
    hoverGradient: 'from-blue-600 to-blue-700',
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    src: '/src/assets/logos/postgresql.svg',
    gradient: 'from-blue-700/20 to-indigo-600/20',
    hoverGradient: 'from-blue-700 to-indigo-600',
  },
  {
    id: 'aws',
    name: 'AWS',
    src: '/src/assets/logos/aws.svg',
    gradient: 'from-amber-400/20 to-orange-400/20',
    hoverGradient: 'from-amber-400 to-orange-400',
  },
  {
    id: 'stripe',
    name: 'Stripe',
    src: '/src/assets/logos/stripe.svg',
    gradient: 'from-purple-500/20 to-violet-600/20',
    hoverGradient: 'from-purple-500 to-violet-600',
  },
];

// ─── BB-301: Stats strip ─────────────────────────────────────────────────────

export const STATS: StatItem[] = [
  { value: '5+',     label: 'Business locations on Trato' },
  { value: '15+',    label: 'Production systems shipped' },
  { value: '4+',     label: 'Years building for African markets' },
  // { value: '99.9%',  label: 'Uptime across live platforms' },
  { value: '2,000+', label: 'Daily active users served' },
];

// ─── BB-304: About differentiators ───────────────────────────────────────────

export const DIFFERENTIATORS: DifferentiatorCard[] = [
  {
    title: 'Built for African Infrastructure',
    body: "M-PESA, Africa's Talking, local compliance — native integrations, no workarounds.",
  },
  {
    title: 'Production-Grade from Day One',
    body: 'Multi-tenant architecture, Kubernetes orchestration, and 99.9%+ uptime SLAs.',
  },
  {
    title: 'Full-Stack Ownership',
    body: 'DB schema to UI — one team, one quality standard, end to end.',
  },
  {
    title: 'African Market Experience',
    body: 'Deployed across East Africa, built around last-mile realities and local user behaviour.',
  },
];

// ─── BB-402–407: Products ─────────────────────────────────────────────────────

export const PRODUCTS: ProductCardProps[] = [
  {
    id: 'trato',
    slug: 'trato',
    name: 'Trato',
    tagline: 'Point-of-Sale & Retail Management',
    description:
      'A fully-featured retail management platform built for African businesses. Native M-PESA integration, offline capability, and a developer portal for custom extensions.',
    features: [
      'M-PESA Daraja POS',
      'Developer Portal',
      'Offline-capable POS queue',
      'Multi-location inventory',
      'Real-time sales analytics',
      'Staff & role management',
    ],
    status: 'Live',
    accentColor: 'blue',
    highlight: true,
    builtFor: ['Retail SMBs', 'Multi-location stores', 'Kenyan merchants', 'Franchise operators'],

  },
  {
    id: 'bytereach',
    slug: 'bytereach',
    name: 'ByteReach',
    tagline: 'Multi-Tenant SaaS CRM',
    description:
      "Schema-per-tenant CRM with Africa's Talking for SMS/USSD/Email communications and M-PESA subscription billing built in.",
    features: [
      'Schema-per-tenant isolation',
      "Africa's Talking SMS/USSD/Email",
      'M-PESA subscription billing',
      'Custom pipeline builder',
      'White-label ready',
    ],
    status: 'Live',
    accentColor: 'teal',
    highlight: true,
  },
  {
    id: 'bytewear',
    slug: 'bytewear',
    name: 'ByteWear',
    tagline: 'Custom Apparel Design Platform',
    description:
      'A community-driven apparel customisation platform with a Fabric.js canvas editor and direct-to-order pipeline.',
    features: [
      'Fabric.js canvas editor',
      'Community design library',
      'Direct-to-order pipeline',
      'Print supplier integrations',
    ],
    status: 'Live',
    accentColor: 'purple',
    highlight: false,
  },
  {
    id: 'onetech',
    slug: 'onetech',
    name: 'OneTech Computers KE',
    tagline: 'E-Commerce for Tech Hardware',
    description:
      'A performance-optimised e-commerce platform for tech hardware retail, with a custom product seeding engine and CloudLinux optimisation.',
    features: [
      'Custom product seeding engine',
      'CloudLinux optimisation',
      'Full unit & integration test coverage',
      'Automated pricing engine',
    ],
    status: 'Live',
    accentColor: 'slate',
    highlight: false,
  },
  {
    id: 'jobpilot',
    slug: 'jobpilot',
    name: 'JobPilot',
    tagline: 'Smart Job-Matching Platform',
    description:
      'A mobile-first job platform with smart candidate-job matching, application tracking, and recruiter dashboards. Currently in active development.',
    features: [
      'Smart job-candidate matching',
      'Application tracking',
      'Mobile-first experience',
      'Recruiter dashboard',
    ],
    status: 'In Development',
    accentColor: 'amber',
    highlight: false,
  },
];

// ─── BB-502: Services capability cards ───────────────────────────────────────

export const CAPABILITIES: CapabilityCard[] = [
  {
    icon: 'Layers',
    title: 'SaaS Platforms',
    body: 'End-to-end multi-tenant platforms built to scale from day one.',
  },
  {
    icon: 'CreditCard',
    title: 'Fintech & Payment Systems',
    body: 'M-PESA Daraja, Stripe, and custom payment rail integrations.',
  },
  {
    icon: 'LayoutDashboard',
    title: 'Internal Tools & Dashboards',
    body: 'Bespoke operations dashboards, admin panels, and reporting tools.',
  },
  {
    icon: 'Webhook',
    title: 'API Development & Integrations',
    body: 'RESTful and GraphQL APIs; third-party integration orchestration.',
  },
  {
    icon: 'Brain',
    title: 'Data & ML Systems',
    body: 'Pipelines, predictive models, and ML-powered product features.',
  },
  {
    icon: 'Server',
    title: 'Infrastructure & DevOps',
    body: 'Kubernetes, Terraform, AWS — zero-downtime deployments at scale.',
  },
];

// ─── BB-503: Process steps ────────────────────────────────────────────────────

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discovery',
    body: 'We map your business, users, and constraints — then validate assumptions before writing a line of code.',
  },
  {
    number: '02',
    title: 'Architecture',
    body: 'System design, data models, API contracts, and infrastructure blueprint — reviewed and agreed before build.',
  },
  {
    number: '03',
    title: 'Build',
    body: 'Iterative sprints with weekly demos. You see progress every week, not just at the end.',
  },
  {
    number: '04',
    title: 'Launch',
    body: 'Staged rollout, smoke tests, monitoring dashboards live before first user hits production.',
  },
  {
    number: '05',
    title: 'Support',
    body: 'SLA-backed support, proactive monitoring, and a dedicated channel post-launch.',
  },
];

// ─── BB-504: Tech stack pills ─────────────────────────────────────────────────

export const TECH_PILLS: TechPill[] = [
  { label: 'Python' },
  { label: 'TypeScript' },
  { label: 'Go' },
  { label: 'SQL' },
  { label: 'React' },
  { label: 'Next.js' },
  { label: 'Django' },
  { label: 'FastAPI' },
  { label: 'Node.js' },
  { label: 'M-PESA Daraja' },
  { label: "Africa's Talking" },
  { label: 'PostgreSQL' },
  { label: 'Redis' },
  { label: 'MongoDB' },
  { label: 'Docker' },
  { label: 'Kubernetes' },
  { label: 'AWS' },
  { label: 'Terraform' },
  { label: 'TensorFlow' },
  { label: 'PyTorch' },
  { label: 'scikit-learn' },
];