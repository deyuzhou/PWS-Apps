import heroFiberImg from '../assets/images/hero_fiber_optics_1796450332993.jpg';
import bentoInterconnectImg from '../assets/images/bento_optical_interconnect_1796450334878.jpg';
import bentoSiliconPicImg from '../assets/images/bento_silicon_photonics_1796450333382.jpg';
import bentoPhotonicsLabImg from '../assets/images/bento_photonics_lab_1796450334869.jpg';

export const DEYU_MEDIA = {
  heroFiber: heroFiberImg,
  interconnect: bentoInterconnectImg,
  siliconPic: bentoSiliconPicImg,
  photonicsLab: bentoPhotonicsLabImg,
} as const;

export const DEYU_PROFILE = {
  brandName: 'Dr. Deyu Zhou',
  fullName: 'Deyu Zhou, Ph.D.',
  title: 'Principal Product Strategist & Photonics Executive',
  location: 'Los Gatos, CA 95030',
  citizenship: 'U.S. Citizen',
  phone: '408-596-1882',
  phoneHref: 'tel:4085961882',
  email: 'deyuzhou@alumni.princeton.edu',
  resumePath: `${import.meta.env.BASE_URL}assets/aistudio/Deyu_Zhou_PhD_leader_in_business_and_technology_March2026_e5adac54.pdf`,
  resumeDownloadName: 'Deyu_Zhou_PhD_Resume_March2026.pdf',
  heroKicker: 'Princeton Ph.D. · Photonics, AI · Los Gatos, CA',
  heroHeadline: 'Lightwave Architecture for AI-Scale Interconnects.',
  heroLead:
    '25+ years defining product strategy, scaling optical interconnect businesses from ground zero toward $1B, and leading global engineering across silicon photonics, 1.6T/3.2T pluggables, CPO/LPO, coherent transport, and optical circuit switching.',
  careerObjective:
    'Define & Execute Strategy, Grow Business, Develop Processes, and Lead Global Teams.',
} as const;

export interface HeroMetric {
  value: string;
  unit?: string;
  label: string;
  detail: string;
}

export const HERO_METRICS: HeroMetric[] = [
  {
    value: '~$1B',
    label: '0-to-1 Business Growth',
    detail: 'CPO, LPO & 1.6T interconnects at Coherent Corp',
  },
  {
    value: '$350M+',
    label: 'Annual Photonics Spend',
    detail: 'Global sourcing & ODM leadership at Infinera',
  },
  {
    value: '25+ Yrs',
    label: 'Optical Industry Leadership',
    detail: 'Coherent · Infinera · JDSU · Opnext · Bell Labs',
  },
  {
    value: '35',
    label: 'Published Papers',
    detail: 'Semiconductor lasers, optical networks & applied physics',
  },
];

export const MARQUEE_ITEMS: string[] = [
  '1.6T & 3.2T Pluggables',
  '200G/λ & 400G/λ IM-DD',
  'Co-Packaged Optics (CPO)',
  'LPO · NPO · XPO',
  'Silicon Photonics (PIC)',
  '400G–1.6T Coherent Optics',
  'Optical Circuit Switching (OCS)',
  'IEEE · OIF · OCP · PCIe Standards',
  'Hyperscaler Design-In & NPI',
];

export type DomainCategory =
  | 'All'
  | 'AI Interconnects'
  | 'Coherent & PIC'
  | 'Operations & NPI';

export interface TechnicalDomain {
  id: string;
  category: Exclude<DomainCategory, 'All'>;
  kicker: string;
  title: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  primaryMetric: string;
  primaryMetricLabel: string;
  standards: string[];
  deepDive: string[];
  ecosystemImpact: string;
}

export const TECHNICAL_DOMAINS: TechnicalDomain[] = [
  {
    id: 'ai-interconnects-cpo-lpo',
    category: 'AI Interconnects',
    kicker: 'Coherent Corp & Photonics, AI · 2022–Present',
    title: '1.6T / 3.2T Pluggables, LPO, NPO & Co-Packaged Optics',
    summary:
      'Full-lifecycle product strategy and P&L ownership for ultra-high-density optical interconnects serving hyperscale AI training clusters and HPC fabrics.',
    image: bentoInterconnectImg,
    imageAlt:
      'High-speed 1.6T and 3.2T pluggable optical transceivers with fiber optic patch cables on a brushed aluminum bench',
    featured: true,
    primaryMetric: '$0 → ~$1B',
    primaryMetricLabel: 'Multi-year optical interconnect revenue trajectory',
    standards: ['IEEE 802.3dj', 'OIF CEI-224G', 'OCP', 'PCIe Optical'],
    deepDive: [
      'Architected 0-to-1 and volume production roadmaps spanning 1.6T pluggables (200G/λ IM-DD), Linear-Drive Pluggable Optics (LPO/NPO), and Co-Packaged Optics (CPO/XPO).',
      'Orchestrated next-generation 3.2T and 400G/λ IM-DD technology definitions aligned with hyperscaler switch radix and power envelopes.',
      'Engaged directly with Nvidia, Google, Meta, Microsoft, Apple, router/switch OEMs, and telecom carriers to secure multi-year design-ins and align 5-year CapEx capacity plans.',
    ],
    ecosystemImpact:
      'Bridges optical physics with hyperscaler silicon roadmaps—optimizing pJ/bit, shoreline bandwidth density, thermal budgets, and gross margin at scale.',
  },
  {
    id: 'silicon-photonics-coherent-pic',
    category: 'Coherent & PIC',
    kicker: 'Infinera Corp & Princeton Ph.D. · Coherent Systems',
    title: 'Photonic Integrated Circuits & Coherent Optical Engines',
    summary:
      'End-to-end engineering program leadership from PIC wafer-level photonics to Tx/Rx optical subassemblies and 400G–1.6T coherent pluggables.',
    image: bentoSiliconPicImg,
    imageAlt:
      'Silicon photonics integrated circuit die under optical fiber probe alignment on a precision stage',
    primaryMetric: '400G–1.6T',
    primaryMetricLabel: 'Coherent pluggable & embedded optical engines',
    standards: ['OIF 400ZR / 800ZR', 'OpenZR+', 'ITU-T DWDM Grid'],
    deepDive: [
      'Directed coherent optical product engineering at Infinera from Photonic Integrated Circuits (PIC) through Tx/Rx optical modules to pluggable transceivers.',
      'Aligned Product Line Management (PLM), systems architecture, and foundry/packaging engineering to hit optical OSNR, schedule, and target cost milestones.',
      'Advises on 400G, 800G, 1.2T, and 1.6T coherent pluggable and embedded strategies for DCI and long-haul transport.',
    ],
    ecosystemImpact:
      'Unites deep device physics with DFM discipline so complex coherent PIC platforms transition smoothly into high-yield production.',
  },
  {
    id: 'photonics-research-ocs',
    category: 'AI Interconnects',
    kicker: 'Bell Labs · Telcordia · Photonics, AI Consulting',
    title: 'Optical Circuit Switching (OCS) & Lightwave Diagnostics',
    summary:
      'Reconfigurable all-optical switching for AI datacenter topologies grounded in foundational lightwave networking and optical packet switching research.',
    image: bentoPhotonicsLabImg,
    imageAlt:
      'Fiber optics and coherent laser bench with coiled fiber spools, mirror mounts, and real-time oscilloscopes',
    primaryMetric: '35 Papers',
    primaryMetricLabel: 'Peer-reviewed lightwave, laser & physics research',
    standards: ['All-Optical Switching', 'Semiconductor Lasers & Amplifiers', 'Laser Diagnostics'],
    deepDive: [
      'Strategic consulting on Optical Circuit Switching (OCS) deployment in AI datacenters and telecommunication networks to reduce O-E-O latency and switch power.',
      'Built foundational expertise as Senior Scientist in optical packet switching & routing at Telcordia Technologies and MTS at Bell Labs, Lucent Technologies.',
      'Published 35 papers in internationally renowned journals and esteemed conferences across semiconductor lasers, amplifiers, optical networks, components and subsystems, laser diagnostics, spectroscopies, combustion, fluid mechanics, and applied physics.',
    ],
    ecosystemImpact:
      'Connects first-principles optics with modern cluster topology economics to unlock lower-power, bit-rate-agnostic optical fabrics.',
  },
  {
    id: 'global-npi-supply-chain',
    category: 'Operations & NPI',
    kicker: 'Infinera · JDSU (Lumentum) · Opnext · 2002–2020',
    title: 'Global NPI, Technology Sourcing & Manufacturing Scale',
    summary:
      'Built resilient Asia and North America supply chains, ODM amplifier portfolios, and yield/test engineering engines across $100M–$350M+ operating budgets.',
    primaryMetric: '16%+ / Yr',
    primaryMetricLabel: 'Sustained annual optical product cost reduction',
    standards: ['DFM / DFT', 'Global CM Transfer', 'ODM & OEM Strategy', 'Quality & Reliability'],
    deepDive: [
      'Directed $350M+ annual technology sourcing and a 30+ person SCOPE team at Infinera, owning ODM design and operations for the entire optical amplifier portfolio.',
      'Led $100M+ pluggable transmission operations at JDSU (Lumentum), saving $10M+ in CapEx in 12 months via test efficiency while transferring NPI lines to Thailand and China.',
      'Grew Opnext pluggable revenue from $0 to ~$60M and saved $6M+ via manufacturable TOSA/ROSA optical subassembly architectures.',
    ],
    ecosystemImpact:
      'Turns leading-edge photonics prototypes into bankable, high-yield volume products with security of supply and competitive BOM structure.',
  },
];

export type ExperienceFilter =
  | 'All'
  | 'Strategy & P&L'
  | 'Engineering & NPI'
  | 'Research & Academia';

export interface ExperienceItem {
  id: string;
  category: Exclude<ExperienceFilter, 'All'>;
  role: string;
  organization: string;
  location: string;
  period: string;
  impactMetric: string;
  impactCaption: string;
  highlights: string[];
}

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'photonics-ai',
    category: 'Strategy & P&L',
    role: 'Principal Product Strategist & Technologist',
    organization: 'Photonics, AI (Advisory & Consulting)',
    location: 'Los Gatos, CA',
    period: 'Sept 2025 – Present',
    impactMetric: '1.6T / 3.2T · OCS',
    impactCaption: 'AI interconnect & HPC photonics advisory',
    highlights: [
      'Strategic consulting for Photonics in AI applications: 1.6T and 3.2T pluggables (200G/λ & 400G/λ IM-DD), 400G–1.6T coherent pluggable/embedded optics, and datacenter/telecom OCS.',
      'Defines roadmap and product positioning across LPO, NPO, CPO, and XPO high-bandwidth-density architectures for AI interconnect and HPC workloads.',
      'Advises executive teams on qualification, NPI, global manufacturing, and supply chain management to accelerate hyperscaler design-in and profitability.',
    ],
  },
  {
    id: 'coherent',
    category: 'Strategy & P&L',
    role: 'Director of Product Management',
    organization: 'Coherent Corp',
    location: 'Fremont, CA',
    period: 'July 2022 – Sept 2025',
    impactMetric: '$0 → ~$1B',
    impactCaption: 'Full-lifecycle optical interconnect business scale',
    highlights: [
      'Owned full-lifecycle product management and P&L for CPO, LPO, and 1.6T pluggable interconnects—scaling the business from ground zero toward nearly $1B over a couple of years.',
      'Orchestrated next-generation strategies beyond current NPIs, including 3.2T and 400G/λ IM-DD platforms, taking innovations from 0 to 1 and into full production.',
      'Built 5-year business plans, CapEx budgets, and cost-reduction targets; partnered directly with Nvidia, Google, Meta, Microsoft, Apple, router/switch OEMs, and telecom carriers.',
      'Tracked and aligned productization with IEEE, OIF, OCP, and PCIe standards bodies.',
    ],
  },
  {
    id: 'infinera-pe',
    category: 'Engineering & NPI',
    role: 'Senior Director, Product Engineering',
    organization: 'Infinera Corporation',
    location: 'Sunnyvale, CA',
    period: 'Sept 2020 – July 2022',
    impactMetric: 'PIC → Pluggable',
    impactCaption: 'End-to-end coherent optical engineering',
    highlights: [
      'Directed coherent optical engineering programs (schedule, cost, performance) spanning Photonic Integrated Circuits (PIC), Tx/Rx optical modules, and pluggable transceivers.',
      'Partnered with PLM and architecture teams to align specifications, lead NPI for manufacturability (DFM), and collaborate with supply chain to achieve target product costs.',
    ],
  },
  {
    id: 'infinera-sourcing',
    category: 'Strategy & P&L',
    role: 'Senior Director of Technology Sourcing',
    organization: 'Infinera Corporation',
    location: 'Sunnyvale, CA',
    period: 'June 2014 – Aug 2020',
    impactMetric: '$350M+ Spend',
    impactCaption: '30+ SCOPE team & full optical amplifier ODM',
    highlights: [
      'Headed global technology sourcing strategy for intelligent optical transport networks with an annual spend exceeding $350M.',
      'Led ODM design, product engineering, and manufacturing operations producing all optical amplifier products across Infinera’s portfolio.',
      'Guided a 30+ person SCOPE organization, negotiating supplier qualification, technology roadmaps, security of supply, and ROI-driven ODM/OEM partnerships.',
    ],
  },
  {
    id: 'jdsu',
    category: 'Engineering & NPI',
    role: 'Sr. Manager, Product Engineering',
    organization: 'JDSU, Inc. (now Lumentum)',
    location: 'Milpitas, CA',
    period: 'March 2012 – May 2014',
    impactMetric: '$10M+ CapEx Saved',
    impactCaption: '$100M+ pluggable ops · 16%+ annual cost down',
    highlights: [
      'Headed operations for JDSU’s Pluggable Transmission business ($100M+ annual budget) and mentored 20+ engineers across product, test, manufacturing, and quality engineering.',
      'Saved $10M+ in capital expenditure over 12 months through production test efficiency and capacity planning while cutting product costs by more than 16% annually.',
      'Led full-lifecycle NPI transfers of pluggable transmission products from North America to contract manufacturing sites in Thailand and China.',
    ],
  },
  {
    id: 'opnext',
    category: 'Engineering & NPI',
    role: 'Director of Technology & Operations (and PLM / Optical Eng. Leadership)',
    organization: 'Opnext Inc. (acquired by Oclaro → Lumentum)',
    location: 'Fremont, CA',
    period: 'Feb 2002 – March 2012',
    impactMetric: '$0 → ~$60M',
    impactCaption: 'Pluggable revenue scale & $6M+ TOSA/ROSA savings',
    highlights: [
      'Provided strategic direction for optical pluggable products growing revenue from zero to ~$60M; led contract manufacturing transfers to Asia reducing CapEx and BOM costs.',
      'Managed P&L as PLM Director for industrial & military optical subassemblies, and led optical design engineering saving $6M+ via manufacturable TOSA/ROSA designs.',
      'Directed QA, test & measurement, and failure analysis across SMT, electrical, and optical components, modules, and systems.',
    ],
  },
  {
    id: 'research-foundation-nj',
    category: 'Research & Academia',
    role: 'Senior Scientist, MTS, Research & Teaching Assistant & Applied Physicist',
    organization:
      'Telcordia Technologies · Bell Labs (Lucent) · Princeton University · M. L. Energia, Inc.',
    location: 'New Jersey',
    period: '1990 – Oct 2001',
    impactMetric: '35 Papers · 3 Yrs Teaching',
    impactCaption: 'Optical networking, photonics & applied physics',
    highlights: [
      'Telcordia Technologies: Senior Scientist in optical packet switching and routing (Red Bank, NJ, May 2000 – Oct 2001); Bell Labs, Lucent Technologies: Member of Technical Staff (Murray Hill, NJ, Summer 1999).',
      'Princeton University: Research and Teaching Assistant/Student in Electrical Engineering (May 1996 – May 2000) and Mechanical and Aerospace Engineering (1990 – 1992, Princeton, NJ); M. L. Energia, Inc.: Applied Physicist (Plainsboro, NJ, Sept. 1992 – May 1996).',
      'Conducted research in optical networking, photonic components, laser diagnostics, spectroscopy, physical chemistry, and applied physics (combustion and fluid mechanics), and taught college students for 3 academic years.',
    ],
  },
  {
    id: 'buaa-faculty',
    category: 'Research & Academia',
    role: 'Assistant Professor',
    organization: 'Beijing University of Aeronautics and Astronautics',
    location: 'Beijing, China',
    period: 'July 1987 – July 1990',
    impactMetric: '3 Yrs Faculty',
    impactCaption: 'Diagnostics, measurements & applied physics',
    highlights: [
      'Conducted research in laser diagnostics, spectroscopy, physical chemistry, and applied physics (fluid mechanics).',
      'Taught college students in diagnostics and measurements.',
    ],
  },
];

export interface EducationCredential {
  id: string;
  institution: string;
  degree: string;
  detail: string;
  period: string;
  location: string;
}

export const EDUCATION_CREDENTIALS: EducationCredential[] = [
  {
    id: 'princeton-phd',
    institution: 'Princeton University',
    degree: 'Ph.D., Electrical Engineering — Fiber Optical Communications & Photonics',
    detail:
      'GPA 3.8 (Major 4.0). Also holds M.S.E. in Mechanical & Aerospace Engineering (Princeton), M.S. in Applied Physics (Optics), and B.S. in Physics.',
    period: 'Nov. 2000',
    location: 'Princeton, NJ',
  },
  {
    id: 'cmu-tepper',
    institution: 'Carnegie Mellon University — Tepper School of Business',
    degree: 'Executive Education Certificate in Product Management',
    detail:
      'Executive curriculum focused on strategic product lifecycle management, P&L execution, go-to-market alignment, and cross-functional leadership.',
    period: 'July 2022 – April 2024',
    location: 'Pittsburgh, PA',
  },
];

export interface AdvisoryPillar {
  title: string;
  scope: string;
  description: string;
}

export const ADVISORY_PILLARS: AdvisoryPillar[] = [
  {
    title: 'AI Interconnect & Photonics Strategy',
    scope: '1.6T / 3.2T · CPO · LPO · NPO · OCS',
    description:
      'Product roadmap definition, 200G/λ & 400G/λ IM-DD trade-off analysis, coherent pluggable positioning, and hyperscaler alignment.',
  },
  {
    title: '0-to-1 NPI & Volume Manufacturing',
    scope: 'PIC → Module → Transceiver · DFM / DFT',
    description:
      'Accelerating qualification, test-efficiency CapEx optimization, yield ramp, and North America / Asia contract manufacturing transitions.',
  },
  {
    title: 'Technical Due Diligence & Supply Chain',
    scope: 'M&A · ODM/OEM · Cost & Security of Supply',
    description:
      'Independent optical technology diligence for investors and boards, supplier qualification, and $100M+ BOM & sourcing strategy.',
  },
];

export const CORE_COMPETENCIES: { group: string; items: string[] }[] = [
  {
    group: 'Optical Architectures',
    items: [
      '1.6T & 3.2T Pluggables (200G/λ & 400G/λ IM-DD)',
      'LPO, NPO, CPO, XPO',
      '400G / 800G / 1.2T / 1.6T Coherent Optics',
      'Photonic Integrated Circuits (PIC)',
      'Optical Circuit Switching (OCS)',
      'Optical Amplifiers & TOSA/ROSA',
    ],
  },
  {
    group: 'Executive & Commercial',
    items: [
      'Product Strategy & 5-Year Roadmaps',
      'P&L, Gross Margin & CapEx Management',
      'Hyperscaler Design-In & Business Development',
      'Technical Due Diligence & Negotiation',
      'IEEE · OIF · OCP · PCIe Standards',
    ],
  },
  {
    group: 'Operations & Supply Chain',
    items: [
      'Strategic Technology Sourcing ($350M+)',
      'ODM / OEM Partnership Architecture',
      'Global NPI & Asia CM Transfers',
      'Production Test, Yield & Failure Analysis',
      'Quality & Reliability Engineering',
    ],
  },
];
