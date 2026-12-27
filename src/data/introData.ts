export type IntroCityId =
  | 'mumbai'
  | 'delhi-ncr'
  | 'bengaluru'
  | 'hyderabad'
  | 'chennai';

export interface IntroCity {
  id: IntroCityId;
  orderLabel: string;
  name: string;
  region: string;
  tagline: string;
  description: string;
  landmarkLabel: string;
  architecturalNote: string;
  sectors: string[];
  layoutVariant: 'poster' | 'split-right' | 'panoramic' | 'split-left' | 'framed';
  /** Approximate pin position on the gold-mesh India map (%) */
  mapPin: { left: string; top: string };
  /** SVG 0-100 coordinates for non-overlapping label + hairline leader line */
  mapLabel: {
    pinX: number;
    pinY: number;
    labelX: number;
    labelY: number;
    align: 'left' | 'right';
    shortText: string;
  };
}

export interface IntroJourneyStage {
  number: string;
  index: number;
  title: string;
  shortTitle: string;
  description: string;
  activities: string[];
  ownerLabel: string;
}

export const INTRO_CITIES: IntroCity[] = [
  {
    id: 'mumbai',
    orderLabel: '01',
    name: 'MUMBAI',
    region: 'Maharashtra',
    tagline: 'Where global capital meets Indian opportunity.',
    description:
      'India’s primary financial gateway and preferred address for international corporate headquarters, commercial trading desks, and AD Category-I banking coordination.',
    landmarkLabel: 'Gateway of India',
    architecturalNote: '1924 • Indo-Saracenic Basalt Arch',
    sectors: ['Financial Services', 'Corporate HQ', 'Global Trading'],
    layoutVariant: 'poster',
    mapPin: { left: '30.5%', top: '57.5%' },
    mapLabel: { pinX: 30.5, pinY: 57.5, labelX: 16.5, labelY: 56.5, align: 'right', shortText: 'MUMBAI' },
  },
  {
    id: 'delhi-ncr',
    orderLabel: '02',
    name: 'DELHI NCR',
    region: 'National Capital Region',
    tagline: 'Connecting businesses to India’s decision-makers.',
    description:
      'Encompassing New Delhi, Gurugram, and Noida — pairing proximity to central ministries and embassies with major enterprise campuses and manufacturing belts.',
    landmarkLabel: 'India Gate',
    architecturalNote: '1931 • Triumphal Sandstone Arch',
    sectors: ['Consulting & Policy', 'Enterprise Services', 'Manufacturing'],
    layoutVariant: 'split-right',
    mapPin: { left: '36.8%', top: '33.5%' },
    mapLabel: { pinX: 36.8, pinY: 33.5, labelX: 50.0, labelY: 32.5, align: 'left', shortText: 'DELHI NCR' },
  },
  {
    id: 'bengaluru',
    orderLabel: '03',
    name: 'BENGALURU',
    region: 'Karnataka',
    tagline: 'Where technology meets opportunity.',
    description:
      'India’s technology and product-engineering capital — home to global capability centres, SaaS ventures, and deep-tech R&D subsidiaries built by international founders.',
    landmarkLabel: 'Vidhana Soudha',
    architecturalNote: '1956 • Neo-Dravidian Granite Facade',
    sectors: ['IT & Software', 'SaaS & AI', 'R&D / GCC'],
    layoutVariant: 'panoramic',
    mapPin: { left: '37.8%', top: '73.5%' },
    mapLabel: { pinX: 37.8, pinY: 73.5, labelX: 23.0, labelY: 75.5, align: 'right', shortText: 'BENGALURU' },
  },
  {
    id: 'hyderabad',
    orderLabel: '04',
    name: 'HYDERABAD',
    region: 'Telangana',
    tagline: 'A growing destination for innovation and enterprise.',
    description:
      'A rapidly expanding southern hub anchoring life-sciences parks, pharmaceutical R&D, biotech innovation, and large-scale enterprise technology operations.',
    landmarkLabel: 'Charminar',
    architecturalNote: '1591 • Four-Minaret Heritage Square',
    sectors: ['Life Sciences', 'Pharma & Biotech', 'Enterprise Tech'],
    layoutVariant: 'split-left',
    mapPin: { left: '41.2%', top: '61.5%' },
    mapLabel: { pinX: 41.2, pinY: 61.5, labelX: 57.5, labelY: 58.0, align: 'left', shortText: 'HYDERABAD' },
  },
  {
    id: 'chennai',
    orderLabel: '05',
    name: 'CHENNAI',
    region: 'Tamil Nadu',
    tagline: 'A gateway to India’s industrial strength.',
    description:
      'A strategic coastal and port hub serving global automotive, precision engineering, electronics manufacturing, and established Japanese industrial corridors.',
    landmarkLabel: 'Chennai Central',
    architecturalNote: '1873 • Gothic-Revival Clock Terminal',
    sectors: ['Automotive', 'Industrial Mfg', 'Ports & Logistics'],
    layoutVariant: 'framed',
    mapPin: { left: '45.0%', top: '73.0%' },
    mapLabel: { pinX: 45.0, pinY: 73.0, labelX: 61.5, labelY: 74.5, align: 'left', shortText: 'CHENNAI' },
  },
];

export const INTRO_STAGES: IntroJourneyStage[] = [
  {
    number: '01',
    index: 0,
    title: 'Discovery & Eligibility',
    shortTitle: 'Discovery & Eligibility',
    description:
      'Assess sector eligibility, automatic vs government entry route, LBC beneficial ownership flags, and preliminary setup timelines.',
    activities: ['FDI Route Screening', 'LBC Ownership Check', 'Cost & Timeline Preview'],
    ownerLabel: 'Platform Self-Serve',
  },
  {
    number: '02',
    index: 1,
    title: 'Structure & Planning',
    shortTitle: 'Structure & Planning',
    description:
      'Compare WOS (Private Limited), LLP, Branch, Liaison, and Project Office options along with resident-director and DTAA planning notes.',
    activities: ['5-Entity Comparison', '182-Day Director Note', 'Shareholding Plan'],
    ownerLabel: 'Platform + Advisory',
  },
  {
    number: '03',
    index: 2,
    title: 'Document Readiness',
    shortTitle: 'Document Readiness',
    description:
      'Organise foreign parent incorporation records, apostilles, director KYC, UBO declarations, and source-of-funds evidence early.',
    activities: ['Dynamic Checklist', 'Apostille Tracking', 'Readiness Score'],
    ownerLabel: 'Platform + Review',
  },
  {
    number: '04',
    index: 3,
    title: 'CA / CS Professional Marketplace',
    shortTitle: 'CA / CS Marketplace',
    description:
      'Connect with independent Chartered Accountants and Company Secretaries in the “Yaha CA Aayega” marketplace with transparent scopes.',
    activities: ['Compare Proposals', 'Language & Country Fit', 'Milestone Scope Lock'],
    ownerLabel: 'Independent Professionals',
  },
  {
    number: '05',
    index: 4,
    title: 'Company Incorporation',
    shortTitle: 'Incorporation',
    description:
      'Navigate name reservation, DSC/DIN, MoA/AoA drafting, and SPICe+ / AGILE-PRO-S filings to receive COI, PAN, and TAN.',
    activities: ['RUN / SPICe+ Part A', 'DSC & DIN Issuance', 'COI, PAN & TAN'],
    ownerLabel: 'Engaged CA / CS',
  },
  {
    number: '06',
    index: 5,
    title: 'Capital Infusion & FEMA',
    shortTitle: 'Capital & FEMA',
    description:
      'Coordinate corporate bank onboarding, inward remittance, FIRC collection, 60-day share allotment, Entity Master, and FC-GPR filing.',
    activities: ['AD Bank & FIRC', 'Valuation Certificate', '30-Day FC-GPR'],
    ownerLabel: 'Engaged CA / CS',
  },
  {
    number: '07',
    index: 6,
    title: 'Ongoing Compliance',
    shortTitle: 'Ongoing Compliance',
    description:
      'Track INC-20A commencement of business, statutory audits, annual ROC filings, GST/ITR, transfer pricing, and the 15 July FLA return.',
    activities: ['INC-20A & ADT-1', 'Annual ROC & GST', '15 July FLA Return'],
    ownerLabel: 'Platform + Retainer',
  },
];

export interface IntroSceneMeta {
  id: string;
  navLabel: string;
  shortNavLabel: string;
  kind: 'opening' | 'city' | 'journey' | 'closing';
  cityIndex?: number;
}

export const INTRO_SCENES: IntroSceneMeta[] = [
  { id: 'opening', navLabel: 'Start', shortNavLabel: '00', kind: 'opening' },
  { id: 'mumbai', navLabel: 'Mumbai', shortNavLabel: '01', kind: 'city', cityIndex: 0 },
  { id: 'delhi-ncr', navLabel: 'Delhi NCR', shortNavLabel: '02', kind: 'city', cityIndex: 1 },
  { id: 'bengaluru', navLabel: 'Bengaluru', shortNavLabel: '03', kind: 'city', cityIndex: 2 },
  { id: 'hyderabad', navLabel: 'Hyderabad', shortNavLabel: '04', kind: 'city', cityIndex: 3 },
  { id: 'chennai', navLabel: 'Chennai', shortNavLabel: '05', kind: 'city', cityIndex: 4 },
  { id: 'journey', navLabel: '7-Stage Path', shortNavLabel: '06', kind: 'journey' },
  { id: 'closing', navLabel: 'Enter', shortNavLabel: '07', kind: 'closing' },
];
