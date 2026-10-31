import type { LucideIcon } from 'lucide-react';
import {
  Briefcase,
  Building2,
  Factory,
  GraduationCap,
  HeartPulse,
  Landmark,
  Plane,
  Rocket,
  ShoppingCart,
  Truck,
} from 'lucide-react';

const u = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=72`;

export interface Industry {
  slug: string;
  name: string;
  icon: LucideIcon;
  image: string;
  /** Supporting photos: [0] challenges, [1–4] one per solution */
  gallery: string[];
  short: string;
  overview: string;
  challenges: { title: string; description: string }[];
  solutions: { title: string; description: string }[];
  services: string[]; // service slugs
}

export const industries: Industry[] = [
  {
    slug: 'healthcare',
    name: 'Healthcare',
    icon: HeartPulse,
    image: u('1576091160399-112ba8d25d1d'),
    gallery: [u('1666214280391-8ff5bd3c0bf0'), u('1631217868264-e5b90bb7e133'), u('1538108149393-fbbd81895907'), u('1551076805-e1869033e561'), u('1579684385127-1ef15d508118')],
    short: 'Patient portals, appointment systems and clinical workflow tools built with privacy first.',
    overview:
      'Clinics, hospitals and health-tech companies need software that is easy for patients and staff alike while protecting sensitive medical data. We build digital tools that reduce administrative load so care teams can focus on patients.',
    challenges: [
      { title: 'Manual scheduling', description: 'Phone-based booking creates queues, no-shows and overworked front desks.' },
      { title: 'Fragmented records', description: 'Patient information spread across paper files and disconnected systems.' },
      { title: 'Data privacy', description: 'Medical data demands strict access control, encryption and audit trails.' },
      { title: 'Patient engagement', description: 'Reminders, reports and follow-ups often fall through the cracks.' },
    ],
    solutions: [
      { title: 'Online appointment booking', description: 'Self-service booking with reminders via SMS, email and WhatsApp.' },
      { title: 'Patient portals & apps', description: 'Secure access to reports, prescriptions and visit history.' },
      { title: 'Clinic management systems', description: 'Billing, inventory and staff workflows in one place.' },
      { title: 'Telehealth integrations', description: 'Video consultations and remote monitoring connected to records.' },
    ],
    services: ['custom-software-development', 'mobile-app-development', 'cloud-solutions', 'ui-ux-design'],
  },
  {
    slug: 'education',
    name: 'Education',
    icon: GraduationCap,
    image: u('1454165804606-c3d57bc86b40'),
    gallery: [u('1509062522246-3755977927d7'), u('1427504494785-3a9ca7044f45'), u('1513258496099-48168024aec0'), u('1580582932707-520aed937b7b'), u('1503676260728-1c00da094a0b')],
    short: 'Learning platforms, school management systems and student apps that make teaching easier.',
    overview:
      'Schools, coaching institutes and ed-tech start-ups rely on technology to deliver lessons, track progress and communicate with parents. We build learning and administration platforms that are simple for students and powerful for educators.',
    challenges: [
      { title: 'Administrative overload', description: 'Admissions, attendance and fee collection consume staff time.' },
      { title: 'Engaging online learning', description: 'Recorded videos alone rarely keep students motivated.' },
      { title: 'Parent communication', description: 'Updates scattered across calls, diaries and chat groups.' },
      { title: 'Scaling to more learners', description: 'Platforms must handle exam-day and enrolment spikes.' },
    ],
    solutions: [
      { title: 'Learning management systems', description: 'Courses, live classes, quizzes and progress tracking.' },
      { title: 'School ERP', description: 'Admissions, attendance, timetables, fees and report cards.' },
      { title: 'Student & parent apps', description: 'Notifications, assignments and results on mobile.' },
      { title: 'Assessment tools', description: 'Online tests with analytics that show where students struggle.' },
    ],
    services: ['custom-software-development', 'mobile-app-development', 'website-development', 'ai-machine-learning'],
  },
  {
    slug: 'e-commerce',
    name: 'E-commerce',
    icon: ShoppingCart,
    image: u('1556742049-0cfed4f6a45d'),
    gallery: [u('1556740758-90de374c12ad'), u('1563013544-824ae1b704d3'), u('1472851294608-062f824d29cc'), u('1601598851547-4302969d0614'), u('1607083206968-13611e3d76db')],
    short: 'High-converting storefronts, marketplaces and order operations that scale with demand.',
    overview:
      'Online retail is won on speed, trust and convenience. We help brands and retailers build storefronts that convert, and back-office systems that keep inventory, orders and customers in sync across every channel.',
    challenges: [
      { title: 'Cart abandonment', description: 'Slow pages and long checkouts lose ready-to-buy customers.' },
      { title: 'Inventory accuracy', description: 'Overselling and stock mismatches across channels.' },
      { title: 'Sale-day traffic', description: 'Infrastructure that buckles during campaigns and festivals.' },
      { title: 'Customer retention', description: 'Acquiring customers is expensive; keeping them requires personalisation.' },
    ],
    solutions: [
      { title: 'Custom & headless storefronts', description: 'Fast, brand-led shopping experiences on web and mobile.' },
      { title: 'Order & inventory systems', description: 'Real-time stock, fulfilment and returns workflows.' },
      { title: 'Marketplace platforms', description: 'Multi-vendor onboarding, commissions and payouts.' },
      { title: 'Personalisation', description: 'Recommendations and lifecycle marketing based on behaviour.' },
    ],
    services: ['e-commerce-development', 'digital-marketing', 'seo-services', 'cloud-solutions'],
  },
  {
    slug: 'real-estate',
    name: 'Real Estate',
    icon: Building2,
    image: u('1560518883-ce09059eeffa'),
    gallery: [u('1600596542815-ffad4c1539a9'), u('1560520653-9e0e4c89eb11'), u('1574362848149-11496d93a7c7'), u('1564013799919-ab600027ffc6'), u('1582407947304-fd86f028f716')],
    short: 'Property portals, CRM and site-visit tools for developers, brokers and property managers.',
    overview:
      'Real-estate businesses manage high-value leads over long decision cycles. We build property listing platforms, sales CRMs and customer portals that help teams respond faster and keep buyers informed.',
    challenges: [
      { title: 'Lead leakage', description: 'Enquiries from portals, ads and walk-ins tracked inconsistently.' },
      { title: 'Long sales cycles', description: 'Buyers need regular, relevant follow-up over months.' },
      { title: 'Listing management', description: 'Keeping inventory, pricing and availability current everywhere.' },
      { title: 'Post-sale service', description: 'Payment schedules, documents and maintenance requests.' },
    ],
    solutions: [
      { title: 'Property listing portals', description: 'Search, filters, maps and virtual tour integrations.' },
      { title: 'Real-estate CRM', description: 'Lead capture, assignment, follow-ups and site-visit scheduling.' },
      { title: 'Customer portals', description: 'Payment tracking, documents and construction updates.' },
      { title: 'Property management tools', description: 'Rent collection, tenants and maintenance tickets.' },
    ],
    services: ['website-development', 'custom-software-development', 'digital-marketing', 'mobile-app-development'],
  },
  {
    slug: 'finance-banking',
    name: 'Finance & Banking',
    icon: Landmark,
    image: u('1611974789855-9c2a0a7236a3'),
    gallery: [u('1554224155-6726b3ff858f'), u('1559526324-4b87b5e36e44'), u('1621761191319-c6fb62004040'), u('1601597111158-2fceff292cdc'), u('1526304640581-d334cdbbf45e')],
    short: 'Secure fintech platforms, dashboards and integrations with compliance built in.',
    overview:
      'Financial services demand accuracy, security and auditability at every step. We build fintech products, internal tools and integrations with strong engineering discipline around data protection and reliability.',
    challenges: [
      { title: 'Security & compliance', description: 'Regulatory requirements for data, access and audit trails.' },
      { title: 'Legacy systems', description: 'Core systems that are hard to integrate with modern channels.' },
      { title: 'Customer onboarding', description: 'Paper-heavy KYC processes slow down acquisition.' },
      { title: 'Real-time insight', description: 'Decision-makers need accurate, up-to-date numbers.' },
    ],
    solutions: [
      { title: 'Digital onboarding', description: 'e-KYC flows with document capture and verification APIs.' },
      { title: 'Customer apps & portals', description: 'Accounts, statements and payments on web and mobile.' },
      { title: 'Analytics dashboards', description: 'Portfolio, risk and operational reporting.' },
      { title: 'Integration layers', description: 'APIs that connect legacy cores with modern applications.' },
    ],
    services: ['custom-software-development', 'api-development-integration', 'cloud-solutions', 'it-consulting'],
  },
  {
    slug: 'travel-hospitality',
    name: 'Travel & Hospitality',
    icon: Plane,
    image: u('1436491865332-7a61a109cc05'),
    gallery: [u('1530521954074-e64f6810b32d'), u('1566073771259-6a8506099945'), u('1488646953014-85cb44e25828'), u('1542314831-068cd1dbfeeb'), u('1520250497591-112f2f40a3f4')],
    short: 'Booking engines, guest experiences and operations software for travel and hospitality brands.',
    overview:
      'Travellers expect to discover, book and manage trips entirely online. We build booking platforms, guest apps and operations tools that help hotels, tour operators and travel agencies deliver smooth experiences.',
    challenges: [
      { title: 'OTA dependency', description: 'High commissions paid to third-party booking platforms.' },
      { title: 'Availability sync', description: 'Inventory and pricing must match across every channel.' },
      { title: 'Guest communication', description: 'Pre-arrival, in-stay and post-stay touchpoints are often manual.' },
      { title: 'Seasonal demand', description: 'Traffic peaks require elastic, reliable infrastructure.' },
    ],
    solutions: [
      { title: 'Direct booking engines', description: 'Commission-free bookings on your own website.' },
      { title: 'Channel integrations', description: 'Sync rates and availability with channel managers and OTAs.' },
      { title: 'Guest apps', description: 'Itineraries, digital check-in and service requests.' },
      { title: 'Operations dashboards', description: 'Occupancy, revenue and staff task management.' },
    ],
    services: ['website-development', 'mobile-app-development', 'api-development-integration', 'seo-services'],
  },
  {
    slug: 'manufacturing',
    name: 'Manufacturing',
    icon: Factory,
    image: u('1581091226825-a6a2a5aee158'),
    gallery: [u('1567789884554-0b844b597180'), u('1581092160562-40aa08e78837'), u('1504917595217-d4dc5ebe6122'), u('1537462715879-360eeb61a0ad'), u('1581091877018-dac6a371d50f')],
    short: 'Production tracking, quality and supply-chain visibility for modern manufacturers.',
    overview:
      'Manufacturers increasingly compete on visibility and efficiency. We build systems that digitise shop-floor data, connect production with planning, and give managers real-time insight into output and quality.',
    challenges: [
      { title: 'Paper-based tracking', description: 'Production and quality data captured on paper or spreadsheets.' },
      { title: 'Limited visibility', description: 'Managers lack real-time insight into output and downtime.' },
      { title: 'Quality control', description: 'Defects are found late and root causes are hard to trace.' },
      { title: 'Disconnected systems', description: 'ERP, machines and warehouse data do not talk to each other.' },
    ],
    solutions: [
      { title: 'Production tracking', description: 'Digital job cards, work orders and shift reports.' },
      { title: 'Quality management', description: 'Inspection checklists, defect logging and traceability.' },
      { title: 'IoT dashboards', description: 'Machine data visualised for utilisation and downtime.' },
      { title: 'ERP integrations', description: 'Connect shop-floor tools with planning and accounts.' },
    ],
    services: ['custom-software-development', 'api-development-integration', 'ai-machine-learning', 'cloud-solutions'],
  },
  {
    slug: 'logistics',
    name: 'Logistics',
    icon: Truck,
    image: u('1586528116311-ad8dd3c8310d'),
    gallery: [u('1553413077-190dd305871c'), u('1494412574643-ff11b0a5c1c3'), u('1566576721346-d4a3b4eaeb55'), u('1519003722824-194d4455a60c'), u('1578575437130-527eed3abbec')],
    short: 'Fleet, warehouse and shipment-tracking software that keeps goods and information moving.',
    overview:
      'Logistics runs on timing and information. We build tracking, dispatch and warehouse tools that give operators and customers real-time visibility, and that cut down on calls asking “where is my shipment?”.',
    challenges: [
      { title: 'Shipment visibility', description: 'Customers and teams lack live status updates.' },
      { title: 'Route efficiency', description: 'Manual planning leads to longer routes and higher fuel costs.' },
      { title: 'Proof of delivery', description: 'Paper PODs delay billing and cause disputes.' },
      { title: 'Warehouse accuracy', description: 'Picking errors and stock discrepancies.' },
    ],
    solutions: [
      { title: 'Tracking portals', description: 'Live shipment status for customers and partners.' },
      { title: 'Driver apps', description: 'Assignments, navigation and digital proof of delivery.' },
      { title: 'Dispatch & routing', description: 'Optimised routes and load planning.' },
      { title: 'Warehouse management', description: 'Barcode-based receiving, picking and stock control.' },
    ],
    services: ['mobile-app-development', 'custom-software-development', 'api-development-integration', 'cloud-solutions'],
  },
  {
    slug: 'startups',
    name: 'Startups',
    icon: Rocket,
    image: u('1556761175-5973dc0f32e7'),
    gallery: [u('1556761175-b413da4baf72'), u('1522071820081-009f0129c71c'), u('1531482615713-2afd69097998'), u('1559136555-9303baea8ebd'), u('1519389950473-47ba0277781c')],
    short: 'MVPs, product engineering and technical guidance for founders moving fast.',
    overview:
      'Founders need to validate ideas quickly without accumulating technical debt that slows them down later. We act as a product engineering partner — scoping a focused MVP, building it properly and helping you iterate based on real user feedback.',
    challenges: [
      { title: 'Limited runway', description: 'Every week and rupee spent must move the product forward.' },
      { title: 'Unclear scope', description: 'Too many features delay launch and learning.' },
      { title: 'No in-house tech team', description: 'Non-technical founders need a trustworthy engineering partner.' },
      { title: 'Investor readiness', description: 'Products must be demo-ready and technically credible.' },
    ],
    solutions: [
      { title: 'MVP development', description: 'A focused first version in weeks, not months.' },
      { title: 'Product design', description: 'Prototypes to test with users before building.' },
      { title: 'Scalable foundations', description: 'Clean architecture that grows with traction.' },
      { title: 'Fractional CTO support', description: 'Technical advice for hiring, roadmaps and due diligence.' },
    ],
    services: ['custom-software-development', 'ui-ux-design', 'mobile-app-development', 'it-consulting'],
  },
  {
    slug: 'corporate-businesses',
    name: 'Corporate Businesses',
    icon: Briefcase,
    image: u('1600880292203-757bb62b4baf'),
    gallery: [u('1573164713988-8665fc963095'), u('1486406146926-c627a92ad1ab'), u('1497366216548-37526070297c'), u('1542744173-8e7e53415bb0'), u('1517245386807-bb43f82c33c4')],
    short: 'Intranets, workflow automation and enterprise integrations for established organisations.',
    overview:
      'Established organisations often run on a patchwork of tools and manual processes. We help corporate teams modernise — automating workflows, integrating systems and building internal tools that employees actually like using.',
    challenges: [
      { title: 'Manual workflows', description: 'Approvals and reports handled over email and spreadsheets.' },
      { title: 'System silos', description: 'Departments using tools that do not share data.' },
      { title: 'Legacy software', description: 'Ageing applications that are costly and risky to maintain.' },
      { title: 'Security & governance', description: 'Access control and audit requirements across teams.' },
    ],
    solutions: [
      { title: 'Workflow automation', description: 'Digital approvals, notifications and SLAs.' },
      { title: 'Internal portals', description: 'Intranets, HR self-service and knowledge bases.' },
      { title: 'System integration', description: 'Connect ERP, CRM, HRMS and finance tools.' },
      { title: 'Application modernisation', description: 'Re-platform legacy apps to the cloud safely.' },
    ],
    services: ['custom-software-development', 'it-consulting', 'cloud-solutions', 'maintenance-support'],
  },
];

export const findIndustry = (slug: string) => industries.find((i) => i.slug === slug);
