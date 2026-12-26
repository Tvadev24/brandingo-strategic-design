import type { BlogCard, BlogDetail, Paginated, ProjectCard, ServiceCard, ServiceDetail, SiteSettings } from '@/types';

const img = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=75`;

const FALLBACK_SETTINGS: SiteSettings = {
  company: {
    legalName: 'Brandingo Strategic Design',
    tagline: 'Innovating Today. Engineering Tomorrow.',
    email: 'inquiry@brandingostrategicdesign.com',
    careersEmail: null,
    phone: '+91 99799 92804',
    whatsapp: null,
    address: '612, Emporis By Poddar Realty Group,\nbeside Decathlon Road, Motera,\nAhmedabad, Gujarat 380005',
    businessHours: null,
    mapQuery: 'BRANDINGO STRATEGIC DESIGN, 612, Emporis By Poddar Realty Group, beside Decathlon Road, Motera, Ahmedabad, Gujarat 380005',
    mapUrl: 'https://maps.app.goo.gl/tiUj12eWUDrgbPGX8',
    foundedYear: null,
  },
  socials: { linkedin: null, instagram: null, facebook: null, x: null, github: null, youtube: null },
  highlights: [],
  about: { intro: null, story: null, mission: null, vision: null },
};

const FALLBACK_SERVICES: ServiceDetail[] = [
  {
    slug: 'website-development',
    title: 'Website Development',
    icon: 'Globe',
    tagline: 'Fast, accessible websites that turn visitors into enquiries.',
    summary: 'Marketing sites, corporate websites and web portals built for speed, search visibility and easy content updates.',
    image: img('1498050108023-c5249f4df085'),
    order: 0,
    overview: `Your website is usually the first conversation a customer has with your business. We design and build websites that load quickly, read clearly on every screen and make the next step obvious — whether that is a call, a quote request or a purchase.

Every build starts from your goals and your content, not from a template. We set up a content management workflow your team can actually use, wire in analytics from day one, and hand over a site that scores well on Core Web Vitals and accessibility audits.`,
    features: [
      { title: 'Custom design system', description: 'Typography, colour and components designed around your brand so every new page stays consistent.' },
      { title: 'Performance by default', description: 'Optimised images, code-splitting and caching so pages load in well under three seconds on mobile networks.' },
      { title: 'Content management', description: 'Headless CMS or custom admin panels so your team can publish pages and posts without a developer.' },
      { title: 'Technical SEO', description: 'Semantic markup, structured data, sitemaps and clean URLs built in rather than bolted on.' },
      { title: 'Accessibility', description: 'Keyboard navigation, colour contrast and screen-reader support aligned with WCAG 2.2 AA.' },
      { title: 'Analytics & tracking', description: 'Conversion events, form tracking and privacy-respecting analytics configured before launch.' },
    ],
    benefits: [
      { title: 'More qualified leads', description: 'Clear page structure and calls to action guide visitors towards an enquiry.' },
      { title: 'Lower running costs', description: 'Modern static and server-rendered stacks need less hosting and maintenance.' },
      { title: 'Independence', description: 'You own the code, the content and the hosting accounts — no lock-in.' },
      { title: 'Room to grow', description: 'A component-based build makes new sections and landing pages quick to add.' },
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Vercel', 'AWS'],
    process: [
      { title: 'Discovery', description: 'Goals, audience, sitemap and content inventory.' },
      { title: 'Wireframes', description: 'Page structure and user journeys agreed before visual design.' },
      { title: 'Visual design', description: 'High-fidelity designs for key templates on desktop and mobile.' },
      { title: 'Build & integrate', description: 'Development, CMS setup, forms, analytics and SEO foundations.' },
      { title: 'Launch & handover', description: 'Performance and accessibility checks, go-live and team training.' },
    ],
    faqs: [
      { question: 'How long does a typical website take?', answer: 'A focused marketing website usually takes four to eight weeks from kickoff to launch. Larger portals with integrations take longer; we give you a dated plan after discovery.' },
      { question: 'Can we update the website ourselves?', answer: 'Yes. We set up a content management workflow suited to your team and include a training session at handover.' },
      { question: 'Do you redesign existing websites?', answer: 'Yes. We audit your current site, keep what works (including search rankings via proper redirects) and rebuild the rest.' },
      { question: 'Will the site work on mobile?', answer: 'Every layout is designed and tested for phones, tablets and desktops — mobile is not an afterthought.' },
    ],
    projects: [],
  },
  {
    slug: 'custom-software-development',
    title: 'Custom Software Development',
    icon: 'Boxes',
    tagline: 'Software shaped around how your business actually works.',
    summary: 'Internal tools, SaaS products and workflow automation engineered for reliability, security and long-term maintainability.',
    image: img('1555066931-4365d14bab8c'),
    order: 1,
    overview: `Off-the-shelf software forces your team to work around its limits. Custom software removes those workarounds: it models your real processes, connects the systems you already use and gives you data you can trust.

We build web-based platforms, dashboards and back-office systems with a strong focus on architecture. That means clear domain models, automated tests, role-based security and documentation — so the system remains easy to change years after launch.`,
    features: [
      { title: 'Domain-driven design', description: 'Your business rules modelled explicitly, so the software speaks the same language as your team.' },
      { title: 'Role-based access', description: 'Fine-grained permissions, audit trails and secure authentication.' },
      { title: 'Workflow automation', description: 'Approvals, notifications and scheduled jobs that replace spreadsheets and manual follow-ups.' },
      { title: 'Reporting & dashboards', description: 'Operational metrics and exports for the people who make decisions.' },
      { title: 'Integrations', description: 'Connections to ERPs, CRMs, payment gateways and third-party APIs.' },
      { title: 'Automated testing', description: 'Unit, integration and end-to-end tests that protect every release.' },
    ],
    benefits: [
      { title: 'Fewer manual steps', description: 'Automating repetitive work frees your team for higher-value tasks.' },
      { title: 'One source of truth', description: 'Centralised data reduces errors caused by copies and re-keying.' },
      { title: 'Competitive edge', description: 'Software tailored to your process is something competitors cannot simply buy.' },
      { title: 'Predictable scaling', description: 'Architecture planned for growth in users, data and features.' },
    ],
    technologies: ['TypeScript', 'Node.js', 'Python', 'PHP', 'Laravel', 'React', 'PostgreSQL', 'Docker'],
    process: [
      { title: 'Process mapping', description: 'We document current workflows and pain points with the people who use them.' },
      { title: 'Solution architecture', description: 'Data model, integrations, security and hosting decided up front.' },
      { title: 'Iterative delivery', description: 'Working software every two weeks, reviewed with your stakeholders.' },
      { title: 'Quality gates', description: 'Code review, automated tests and staging sign-off before each release.' },
      { title: 'Rollout', description: 'Data migration, user training and a supported go-live period.' },
    ],
    faqs: [
      { question: 'Who owns the source code?', answer: 'You do. Code, documentation and infrastructure accounts are transferred to you as part of the engagement.' },
      { question: 'Can you work with our existing system?', answer: 'Yes. We often extend or gradually replace legacy systems while keeping the business running.' },
      { question: 'How is pricing structured?', answer: 'We offer fixed-scope pricing for well-defined projects and monthly team-based pricing for evolving products.' },
    ],
    projects: [],
  },
  {
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    icon: 'Smartphone',
    tagline: 'Native-quality apps for iOS and Android from one codebase.',
    summary: 'Cross-platform mobile apps with smooth interfaces, offline support and secure back-ends — from prototype to app store.',
    image: img('1512941937669-90a1b58e7e9c'),
    order: 2,
    overview: `A good mobile app feels effortless: it opens instantly, works with a weak signal and respects the conventions of each platform. We build cross-platform apps with React Native and Flutter that deliver that experience on both iOS and Android without doubling your budget.

We handle the full lifecycle — product scoping, interface design, API development, app store submission and post-launch updates — and we instrument every app so you can see how people actually use it.`,
    features: [
      { title: 'Cross-platform builds', description: 'One codebase for iOS and Android with platform-specific polish where it matters.' },
      { title: 'Offline-first data', description: 'Local storage and background sync so the app stays useful without connectivity.' },
      { title: 'Push notifications', description: 'Targeted, permission-aware notifications that bring users back.' },
      { title: 'Secure authentication', description: 'Biometric login, token refresh and encrypted local storage.' },
      { title: 'Payments & subscriptions', description: 'In-app purchases and payment gateway integrations.' },
      { title: 'Store release management', description: 'App Store and Play Store listings, review guidelines and release tracks.' },
    ],
    benefits: [
      { title: 'Faster time to market', description: 'Shared code shortens development and keeps both platforms in sync.' },
      { title: 'Direct customer channel', description: 'An app on the home screen keeps your brand one tap away.' },
      { title: 'Lower maintenance', description: 'Fixes and features ship to both platforms at once.' },
      { title: 'Data-informed roadmap', description: 'Built-in analytics show which features deserve investment.' },
    ],
    technologies: ['React Native', 'Flutter', 'TypeScript', 'Node.js', 'Firebase', 'PostgreSQL'],
    process: [
      { title: 'Product scoping', description: 'Core user journeys and a realistic first release.' },
      { title: 'Interactive prototype', description: 'Clickable prototype tested with real users.' },
      { title: 'App & API build', description: 'Mobile app and back-end developed in parallel sprints.' },
      { title: 'Device testing', description: 'Testing across screen sizes, OS versions and network conditions.' },
      { title: 'Store launch', description: 'Submission, review handling and post-launch monitoring.' },
    ],
    faqs: [
      { question: 'Native or cross-platform?', answer: 'For most business apps, cross-platform frameworks deliver native-quality results at lower cost. We recommend fully native development only where hardware or performance needs demand it.' },
      { question: 'Do you publish the app for us?', answer: 'Yes. We prepare store listings and handle submission under your developer accounts.' },
      { question: 'Can you take over an existing app?', answer: 'Yes. We start with a code and architecture audit, then agree a plan for fixes and new features.' },
    ],
    projects: [],
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    icon: 'PenTool',
    tagline: 'Interfaces people understand at first glance.',
    summary: 'User research, information architecture, wireframes and design systems that make complex products feel simple.',
    image: img('1552664730-d307ca884978'),
    order: 3,
    overview: `Good design is not decoration — it is how a product works. Our design practice starts with the people who will use your product: what they are trying to achieve, what confuses them today and what would make them come back.

We turn those insights into flows, wireframes and polished interfaces, then document everything as a reusable design system so engineering can build consistently and quickly.`,
    features: [
      { title: 'User research', description: 'Interviews, surveys and analytics reviews to ground decisions in evidence.' },
      { title: 'Information architecture', description: 'Navigation and content structure that match how users think.' },
      { title: 'Wireframes & prototypes', description: 'Low- and high-fidelity prototypes to test ideas before building.' },
      { title: 'Visual design', description: 'Distinctive, on-brand interfaces with careful typography and spacing.' },
      { title: 'Design systems', description: 'Tokens, components and usage guidelines in Figma, mirrored in code.' },
      { title: 'Usability testing', description: 'Task-based testing sessions that reveal friction early.' },
    ],
    benefits: [
      { title: 'Higher conversion', description: 'Removing friction from key journeys directly lifts sign-ups and sales.' },
      { title: 'Fewer support requests', description: 'Self-explanatory interfaces reduce confusion and tickets.' },
      { title: 'Faster development', description: 'A clear design system cuts back-and-forth between design and engineering.' },
      { title: 'Consistent brand', description: 'Every screen looks and behaves like part of one product.' },
    ],
    technologies: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator', 'Design Tokens', 'Storybook'],
    process: [
      { title: 'Research', description: 'Understand users, goals and the competitive landscape.' },
      { title: 'Define', description: 'Personas, journeys and success metrics.' },
      { title: 'Ideate', description: 'Sketches, flows and wireframes.' },
      { title: 'Design', description: 'High-fidelity UI and interactive prototypes.' },
      { title: 'Validate', description: 'Usability tests and iteration before development.' },
    ],
    faqs: [
      { question: 'Do you only design, or also build?', answer: 'Both. You can engage us for design alone, or have the same team carry the design through to development.' },
      { question: 'What do we receive at the end?', answer: 'Organised Figma files, a component library, prototypes and design documentation.' },
      { question: 'Can you improve our existing product?', answer: 'Yes. A UX audit identifies the highest-impact improvements, which we then prioritise with you.' },
    ],
    projects: [],
  },
  {
    slug: 'e-commerce-development',
    title: 'E-commerce Development',
    icon: 'ShoppingBag',
    tagline: 'Online stores built to sell, scale and stay fast.',
    summary: 'Custom storefronts, headless commerce and marketplace platforms with secure checkout and inventory integrations.',
    image: img('1563013544-824ae1b704d3'),
    order: 4,
    overview: `Every second of load time and every extra checkout field costs sales. We build e-commerce experiences that are quick to browse, easy to search and frictionless to buy from — on any device.

Whether you need a custom storefront, a headless setup on top of an existing platform or a multi-vendor marketplace, we take care of catalogue structure, payments, shipping, taxes and the integrations that keep orders flowing.`,
    features: [
      { title: 'Custom storefronts', description: 'Brand-led shopping experiences that are not limited by theme constraints.' },
      { title: 'Secure checkout', description: 'PCI-compliant payment gateways, UPI, wallets and saved cards.' },
      { title: 'Catalogue & search', description: 'Variants, filters and fast product search across large catalogues.' },
      { title: 'Order management', description: 'Inventory, fulfilment, returns and customer notifications.' },
      { title: 'Marketplace features', description: 'Multi-vendor onboarding, commissions and payouts.' },
      { title: 'Marketing integrations', description: 'Coupons, abandoned-cart flows and product feeds.' },
    ],
    benefits: [
      { title: 'Higher conversion', description: 'Fast pages and short checkouts reduce drop-off.' },
      { title: 'Operational efficiency', description: 'Automated stock and order flows reduce manual work.' },
      { title: 'Omnichannel ready', description: 'One catalogue feeding web, app and marketplaces.' },
      { title: 'Scales with demand', description: 'Infrastructure prepared for sale-day traffic spikes.' },
    ],
    technologies: ['Next.js', 'React', 'Node.js', 'Laravel', 'PostgreSQL', 'MySQL', 'Stripe', 'Razorpay'],
    process: [
      { title: 'Commerce strategy', description: 'Catalogue, pricing, payments and fulfilment requirements.' },
      { title: 'UX & design', description: 'Product listing, product detail and checkout flows.' },
      { title: 'Platform build', description: 'Storefront, admin and integrations.' },
      { title: 'Data migration', description: 'Products, customers and order history moved safely.' },
      { title: 'Launch & optimise', description: 'Go-live, monitoring and conversion improvements.' },
    ],
    faqs: [
      { question: 'Which payment gateways do you support?', answer: 'We integrate the major Indian and international gateways, including Razorpay, Stripe, PayPal and others your bank supports.' },
      { question: 'Can you migrate us from another platform?', answer: 'Yes. We plan migrations carefully, including URL redirects so search rankings are preserved.' },
      { question: 'Do you build marketplaces?', answer: 'Yes, including vendor onboarding, commission rules and split payouts.' },
    ],
    projects: [],
  },
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    icon: 'Megaphone',
    tagline: 'Campaigns measured by results, not impressions.',
    summary: 'Performance marketing, social media and content strategies tied to clear, trackable business outcomes.',
    image: img('1460925895917-afdab827c52f'),
    order: 5,
    overview: `Marketing spend should be accountable. We plan and run digital campaigns with clear objectives, proper tracking and regular reporting in plain language — so you always know what is working and what is not.

Because we are also a technology team, we can fix the things that quietly hurt campaign performance: slow landing pages, broken tracking and forms that leak leads.`,
    features: [
      { title: 'Paid search & social', description: 'Google Ads, Meta and LinkedIn campaigns with structured testing.' },
      { title: 'Landing pages', description: 'Purpose-built pages designed and developed for each campaign.' },
      { title: 'Conversion tracking', description: 'Server-side and tag-based tracking you can trust.' },
      { title: 'Content marketing', description: 'Articles, guides and social content aligned to buyer questions.' },
      { title: 'Email automation', description: 'Nurture sequences that move leads towards a decision.' },
      { title: 'Transparent reporting', description: 'Monthly dashboards focused on leads, cost per lead and revenue.' },
    ],
    benefits: [
      { title: 'Measurable ROI', description: 'Every rupee tied to an outcome you can see.' },
      { title: 'Better-quality leads', description: 'Targeting and messaging refined continuously.' },
      { title: 'Brand consistency', description: 'Campaigns that match your website and product experience.' },
      { title: 'One accountable partner', description: 'Marketing and web development handled by the same team.' },
    ],
    technologies: ['Google Ads', 'Meta Ads', 'Google Analytics 4', 'Google Tag Manager', 'HubSpot', 'Mailchimp'],
    process: [
      { title: 'Audit', description: 'Review current channels, tracking and competitors.' },
      { title: 'Strategy', description: 'Audiences, channels, budget and KPIs.' },
      { title: 'Launch', description: 'Campaigns, creatives and landing pages go live.' },
      { title: 'Optimise', description: 'Weekly testing of audiences, ads and pages.' },
      { title: 'Report', description: 'Monthly reviews with clear next steps.' },
    ],
    faqs: [
      { question: 'Is ad spend included in your fee?', answer: 'No. Ad spend is paid directly to the platforms from your accounts; our fee covers strategy, management and reporting.' },
      { question: 'How soon will we see results?', answer: 'Paid campaigns typically produce data within the first few weeks; meaningful optimisation usually takes two to three months.' },
      { question: 'Do we keep the ad accounts?', answer: 'Yes. Accounts are created in your name and you retain full access.' },
    ],
    projects: [],
  },
  {
    slug: 'seo-services',
    title: 'SEO Services',
    icon: 'Search',
    tagline: 'Be found by the people already searching for you.',
    summary: 'Technical SEO, content strategy and local search optimisation that build durable organic traffic.',
    image: img('1504868584819-f8e8b4b6d7e3'),
    order: 6,
    overview: `Search engine optimisation is a long-term asset: traffic you earn rather than rent. We approach SEO as engineers and writers — fixing technical foundations first, then building content that genuinely answers your customers' questions.

We follow search engine guidelines strictly. No link schemes, no keyword stuffing — just sustainable practices that hold up through algorithm updates.`,
    features: [
      { title: 'Technical audit', description: 'Crawlability, indexing, Core Web Vitals and structured data.' },
      { title: 'Keyword research', description: 'Search demand mapped to your services and buyer journey.' },
      { title: 'On-page optimisation', description: 'Titles, headings, internal linking and content improvements.' },
      { title: 'Content strategy', description: 'Topic clusters and editorial calendars that build authority.' },
      { title: 'Local SEO', description: 'Google Business Profile and local citations for location-based searches.' },
      { title: 'Monthly reporting', description: 'Rankings, traffic and conversions explained clearly.' },
    ],
    benefits: [
      { title: 'Compounding traffic', description: 'Rankings keep delivering visitors without per-click costs.' },
      { title: 'Credibility', description: 'Appearing in organic results builds trust with buyers.' },
      { title: 'Better site quality', description: 'Technical fixes improve speed and usability for everyone.' },
      { title: 'Insight into demand', description: 'Search data shows what customers actually want.' },
    ],
    technologies: ['Google Search Console', 'Google Analytics 4', 'Ahrefs', 'Screaming Frog', 'Schema.org', 'PageSpeed Insights'],
    process: [
      { title: 'Audit', description: 'Technical and content baseline.' },
      { title: 'Fix foundations', description: 'Resolve technical issues and site structure.' },
      { title: 'Optimise', description: 'Improve priority pages and internal links.' },
      { title: 'Create', description: 'Publish content that targets real search intent.' },
      { title: 'Measure', description: 'Track, report and refine monthly.' },
    ],
    faqs: [
      { question: 'Can you guarantee first-page rankings?', answer: 'No honest agency can. We commit to best-practice work, transparent reporting and steady progress on the metrics that matter.' },
      { question: 'How long does SEO take?', answer: 'Technical fixes can show impact within weeks; content-driven growth typically builds over three to six months.' },
      { question: 'Do you write the content?', answer: 'Yes, our writers produce content in collaboration with your subject-matter experts.' },
    ],
    projects: [],
  },
  {
    slug: 'ai-machine-learning',
    title: 'AI & Machine Learning Solutions',
    icon: 'BrainCircuit',
    tagline: 'Practical AI that solves a defined business problem.',
    summary: 'AI assistants, document automation, predictive models and LLM integrations designed with accuracy and privacy in mind.',
    image: img('1551288049-bebda4e38f71'),
    order: 7,
    overview: `AI is most valuable when it is pointed at a specific, measurable problem: answering repetitive customer questions, extracting data from documents, forecasting demand or flagging anomalies. We help you identify those opportunities and build solutions that work reliably in production.

We take evaluation seriously. Every AI feature we ship comes with test sets, accuracy measurements, human-review fallbacks and clear data-handling rules.`,
    features: [
      { title: 'LLM applications', description: 'Assistants and copilots grounded in your own documents and data.' },
      { title: 'Document intelligence', description: 'Extract, classify and validate data from invoices, forms and contracts.' },
      { title: 'Predictive analytics', description: 'Forecasting, churn prediction and recommendation models.' },
      { title: 'Process automation', description: 'AI-assisted workflows with human approval where it matters.' },
      { title: 'Evaluation & monitoring', description: 'Accuracy benchmarks, guardrails and production monitoring.' },
      { title: 'Data pipelines', description: 'Clean, well-governed data flows that models depend on.' },
    ],
    benefits: [
      { title: 'Time saved', description: 'Automate repetitive reading, sorting and answering tasks.' },
      { title: 'Better decisions', description: 'Forecasts and insights surfaced where decisions are made.' },
      { title: 'Responsible by design', description: 'Privacy, access control and human oversight built in.' },
      { title: 'Grounded expectations', description: 'Proof-of-concept first, so investment follows evidence.' },
    ],
    technologies: ['Python', 'TensorFlow', 'PyTorch', 'scikit-learn', 'LangChain', 'OpenAI API', 'Claude API', 'PostgreSQL + pgvector'],
    process: [
      { title: 'Use-case discovery', description: 'Identify problems where AI offers measurable value.' },
      { title: 'Data review', description: 'Assess data quality, access and privacy constraints.' },
      { title: 'Proof of concept', description: 'Small, evaluated prototype against real examples.' },
      { title: 'Production build', description: 'Integrate, secure and scale the solution.' },
      { title: 'Monitor & improve', description: 'Track accuracy and retrain or refine over time.' },
    ],
    faqs: [
      { question: 'Is our data used to train public models?', answer: 'No. We configure providers and deployments so your data is not used for training, and we can host models privately when required.' },
      { question: 'Do we need a lot of data to start?', answer: 'Not always. Many LLM-based solutions work with your existing documents; predictive models need historical data, which we assess first.' },
      { question: 'How do you handle wrong answers?', answer: 'We measure accuracy before launch, add confidence thresholds and route uncertain cases to people.' },
    ],
    projects: [],
  },
  {
    slug: 'cloud-solutions',
    title: 'Cloud Solutions',
    icon: 'Cloud',
    tagline: 'Infrastructure that is secure, observable and cost-aware.',
    summary: 'Cloud architecture, migration, DevOps and CI/CD pipelines on AWS and Azure — built for uptime and predictable cost.',
    image: img('1558494949-ef010cbdcc31'),
    order: 8,
    overview: `Cloud infrastructure should be boring in the best sense: secure, predictable and quietly reliable. We design, migrate and operate cloud environments on AWS and Azure using infrastructure-as-code, automated deployments and proper monitoring.

We also pay attention to the bill. Right-sized resources, autoscaling and clear cost reporting keep your cloud spend aligned with actual usage.`,
    features: [
      { title: 'Cloud architecture', description: 'Well-architected designs for availability, security and cost.' },
      { title: 'Migration', description: 'Move applications and databases from on-premise or other providers with minimal downtime.' },
      { title: 'Containers & orchestration', description: 'Docker-based workloads on managed container services.' },
      { title: 'CI/CD pipelines', description: 'Automated build, test and deploy on every merge.' },
      { title: 'Monitoring & alerting', description: 'Logs, metrics and alerts so issues are caught early.' },
      { title: 'Backup & recovery', description: 'Automated backups and tested disaster-recovery plans.' },
    ],
    benefits: [
      { title: 'Higher availability', description: 'Redundant, self-healing infrastructure reduces downtime.' },
      { title: 'Faster releases', description: 'Automated pipelines make deployment routine and safe.' },
      { title: 'Cost control', description: 'Pay for what you use with visibility into every resource.' },
      { title: 'Stronger security', description: 'Least-privilege access, encryption and patching by default.' },
    ],
    technologies: ['AWS', 'Microsoft Azure', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'Nginx', 'Linux'],
    process: [
      { title: 'Assessment', description: 'Current infrastructure, risks and costs.' },
      { title: 'Design', description: 'Target architecture and migration plan.' },
      { title: 'Automate', description: 'Infrastructure-as-code and CI/CD pipelines.' },
      { title: 'Migrate', description: 'Phased cut-over with rollback plans.' },
      { title: 'Operate', description: 'Monitoring, patching and cost reviews.' },
    ],
    faqs: [
      { question: 'AWS or Azure — which should we choose?', answer: 'It depends on your existing tools, team skills and compliance needs. We recommend based on your situation, not a preferred vendor.' },
      { question: 'Will migration cause downtime?', answer: 'We plan migrations to minimise downtime, typically scheduling cut-overs in low-traffic windows with tested rollback.' },
      { question: 'Can you manage our infrastructure long-term?', answer: 'Yes, through a monthly managed-services agreement with defined response times.' },
    ],
    projects: [],
  },
  {
    slug: 'api-development-integration',
    title: 'API Development & Integration',
    icon: 'Plug',
    tagline: 'Connect your systems so data flows where it is needed.',
    summary: 'REST and GraphQL APIs, third-party integrations and middleware that keep your applications in sync.',
    image: img('1461749280684-dccba630e2f6'),
    order: 9,
    overview: `Most businesses run on a mix of tools — CRM, accounting, e-commerce, logistics, communication. When those tools do not talk to each other, people end up copying data by hand. We build the APIs and integrations that connect them reliably.

Our APIs are documented, versioned and secured, with rate limiting, monitoring and clear error handling, so other teams and partners can build on them with confidence.`,
    features: [
      { title: 'REST & GraphQL APIs', description: 'Well-designed, versioned APIs with OpenAPI documentation.' },
      { title: 'Third-party integrations', description: 'Payment, SMS, email, maps, ERP and CRM connections.' },
      { title: 'Webhooks & events', description: 'Real-time event delivery with retries and idempotency.' },
      { title: 'Authentication', description: 'OAuth 2.0, API keys and JWT with scoped permissions.' },
      { title: 'Data synchronisation', description: 'Scheduled and event-driven sync between systems.' },
      { title: 'Monitoring', description: 'Request logging, latency tracking and error alerts.' },
    ],
    benefits: [
      { title: 'No more double entry', description: 'Data entered once is available everywhere it is needed.' },
      { title: 'Partner-ready', description: 'Documented APIs make it easy for partners to integrate with you.' },
      { title: 'Reliability', description: 'Retries, queues and monitoring prevent silent data loss.' },
      { title: 'Future flexibility', description: 'Swap tools without rebuilding everything around them.' },
    ],
    technologies: ['Node.js', 'Express.js', 'Python', 'PHP', 'Laravel', 'GraphQL', 'PostgreSQL', 'Redis'],
    process: [
      { title: 'Systems mapping', description: 'Which systems, what data and how often.' },
      { title: 'Contract design', description: 'API specification agreed before implementation.' },
      { title: 'Build & secure', description: 'Implementation with auth, validation and rate limits.' },
      { title: 'Integration testing', description: 'End-to-end tests against sandbox environments.' },
      { title: 'Document & monitor', description: 'Docs, dashboards and alerting at launch.' },
    ],
    faqs: [
      { question: 'Can you integrate with software that has no public API?', answer: 'Often yes — through database connectors, file exchanges or vendor partner programmes. We assess feasibility first.' },
      { question: 'Do you provide API documentation?', answer: 'Yes. Every API we build ships with OpenAPI documentation and usage examples.' },
      { question: 'How do you secure APIs?', answer: 'Authentication, input validation, rate limiting, encryption in transit and least-privilege access by default.' },
    ],
    projects: [],
  },
  {
    slug: 'it-consulting',
    title: 'IT Consulting',
    icon: 'Lightbulb',
    tagline: 'Clear technology decisions, explained without jargon.',
    summary: 'Technology strategy, architecture reviews and digital transformation roadmaps from engineers who build.',
    image: img('1551836022-d5d88e9218df'),
    order: 10,
    overview: `Technology decisions are expensive to reverse. Our consulting engagements help leadership teams make them with confidence — choosing the right platforms, planning modernisation, assessing vendors and estimating realistically.

Our advice comes from hands-on engineering experience. We give you a written recommendation with trade-offs, costs and a practical roadmap, whether or not you engage us for the build.`,
    features: [
      { title: 'Technology strategy', description: 'Align technology investments with business priorities.' },
      { title: 'Architecture review', description: 'Independent assessment of scalability, security and maintainability.' },
      { title: 'Digital transformation', description: 'Roadmaps for replacing manual processes and legacy tools.' },
      { title: 'Vendor selection', description: 'Objective evaluation of software and service providers.' },
      { title: 'Security posture', description: 'Practical review of access, data handling and risks.' },
      { title: 'Team augmentation', description: 'Senior engineers or tech leads embedded with your team.' },
    ],
    benefits: [
      { title: 'Avoid costly mistakes', description: 'Validate decisions before committing budget.' },
      { title: 'Clarity for leadership', description: 'Recommendations written for decision-makers, not just engineers.' },
      { title: 'Realistic plans', description: 'Roadmaps with effort, risk and sequencing spelled out.' },
      { title: 'Independent view', description: 'Honest advice, including when the answer is "do less".' },
    ],
    technologies: ['Architecture Reviews', 'Cloud Strategy', 'Security Assessment', 'Agile Delivery', 'Cost Modelling'],
    process: [
      { title: 'Stakeholder interviews', description: 'Understand goals, constraints and concerns.' },
      { title: 'Current-state review', description: 'Systems, processes, costs and risks.' },
      { title: 'Options analysis', description: 'Alternatives compared on cost, risk and value.' },
      { title: 'Recommendation', description: 'Written report with a prioritised roadmap.' },
      { title: 'Support', description: 'Optional help executing the plan.' },
    ],
    faqs: [
      { question: 'How long is a typical consulting engagement?', answer: 'Focused assessments usually take two to four weeks. Ongoing advisory can be arranged monthly.' },
      { question: 'Do we have to hire you for implementation?', answer: 'No. Our recommendations are yours to execute with any team.' },
      { question: 'Do you sign NDAs?', answer: 'Yes, as standard before any detailed discussion.' },
    ],
    projects: [],
  },
  {
    slug: 'maintenance-support',
    title: 'Maintenance & Support',
    icon: 'LifeBuoy',
    tagline: 'Keep your software secure, fast and up to date.',
    summary: 'Proactive monitoring, security updates, bug fixes and small enhancements under clear service levels.',
    image: img('1544197150-b99a580bb7a8'),
    order: 11,
    overview: `Software needs care after launch: dependencies age, browsers change, security patches arrive and users ask for improvements. Our maintenance plans keep your applications healthy so problems are prevented rather than discovered by customers.

Plans include monitoring, regular updates, backups and a monthly pool of hours for fixes and enhancements, with agreed response times for urgent issues.`,
    features: [
      { title: 'Uptime monitoring', description: '24/7 checks with alerts when something goes wrong.' },
      { title: 'Security updates', description: 'Regular dependency, framework and server patching.' },
      { title: 'Bug fixes', description: 'Prioritised fixes with agreed response times.' },
      { title: 'Performance tuning', description: 'Periodic speed and database optimisation.' },
      { title: 'Backups', description: 'Automated backups with periodic restore tests.' },
      { title: 'Small enhancements', description: 'Monthly hours for content changes and new features.' },
    ],
    benefits: [
      { title: 'Peace of mind', description: 'Someone is watching your systems so you do not have to.' },
      { title: 'Reduced risk', description: 'Timely patches close security gaps quickly.' },
      { title: 'Predictable cost', description: 'A fixed monthly plan instead of unplanned emergency fees.' },
      { title: 'Continuous improvement', description: 'Your software keeps getting better after launch.' },
    ],
    technologies: ['Uptime Monitoring', 'Sentry', 'GitHub', 'Docker', 'AWS', 'Azure', 'Linux'],
    process: [
      { title: 'Onboarding audit', description: 'Review code, hosting, backups and access.' },
      { title: 'Stabilise', description: 'Fix urgent issues and set up monitoring.' },
      { title: 'Maintain', description: 'Scheduled updates and health checks.' },
      { title: 'Respond', description: 'Ticket handling within agreed service levels.' },
      { title: 'Review', description: 'Monthly report and recommendations.' },
    ],
    faqs: [
      { question: 'Do you support software built by another company?', answer: 'Yes. We begin with an onboarding audit to understand the codebase and hosting before taking responsibility.' },
      { question: 'What are your response times?', answer: 'Response times are defined per plan, with faster commitments for critical production issues.' },
      { question: 'Can unused hours roll over?', answer: 'Plan terms vary; we agree roll-over rules up front so there are no surprises.' },
    ],
    projects: [],
  },
];

const FALLBACK_POSTS: BlogDetail[] = [
  {
    slug: 'core-web-vitals-practical-guide',
    title: 'Core Web Vitals in practice: what actually moves the numbers',
    excerpt: 'LCP, INP and CLS explained in plain terms, with the handful of fixes that make the biggest difference on real business websites.',
    category: 'Web Development',
    tags: ['performance', 'seo', 'web vitals'],
    coverImage: img('1488590528505-98d2b5aba04b'),
    authorName: 'Brandingo Editorial Team',
    readMinutes: 3,
    publishedAt: '2026-10-06T00:00:00.000Z',
    updatedAt: '2026-10-06T00:00:00.000Z',
    related: [],
    content: `Google's Core Web Vitals measure three things a visitor feels immediately: how quickly the main content appears, how quickly the page responds when they interact, and whether the layout jumps around while loading.

## The three metrics

**Largest Contentful Paint (LCP)** measures when the largest visible element — usually a hero image or headline — finishes rendering. Aim for under 2.5 seconds.

**Interaction to Next Paint (INP)** measures how long the page takes to visually respond after a click, tap or key press, across the whole visit. Aim for under 200 milliseconds.

**Cumulative Layout Shift (CLS)** measures unexpected movement of content. Aim for a score below 0.1.

## The takeaway

Performance is rarely fixed by one clever trick. It comes from a handful of disciplined habits applied consistently: prioritise what the visitor sees first, reserve space, and keep JavaScript lean.`,
  },
  {
    slug: 'llm-features-that-work-in-production',
    title: 'Building AI features that hold up in production',
    excerpt: 'Demos are easy; dependable AI features are not. A practical checklist for evaluation, grounding, privacy and human oversight.',
    category: 'AI & Machine Learning',
    tags: ['ai', 'llm', 'product'],
    coverImage: img('1550751827-4bd374c3f58b'),
    authorName: 'Brandingo Editorial Team',
    readMinutes: 3,
    publishedAt: '2026-09-22T00:00:00.000Z',
    updatedAt: '2026-09-22T00:00:00.000Z',
    related: [],
    content: `Large language models make it remarkably easy to build an impressive demo. Turning that demo into a feature customers rely on every day is a different discipline.

## Start from a narrow, measurable task

"Add AI to our product" is not a requirement. "Draft a reply to common support questions using our help centre, for an agent to review" is.

## Ground answers in your own data

Retrieval-augmented generation (RAG) gives the model the relevant passages from your documents at question time.

## The takeaway

Reliable AI features look less like magic and more like good software engineering: a clear scope, tests, guardrails and monitoring.`,
  },
  {
    slug: 'choosing-a-tech-stack-for-your-product',
    title: 'How to choose a technology stack without regretting it later',
    excerpt: 'Framework debates miss the point. The questions that really decide whether a stack serves your product for the next five years.',
    category: 'Software Development',
    tags: ['architecture', 'strategy', 'startups'],
    coverImage: img('1517694712202-14dd9538aa97'),
    authorName: 'Brandingo Editorial Team',
    readMinutes: 3,
    publishedAt: '2026-09-08T00:00:00.000Z',
    updatedAt: '2026-09-08T00:00:00.000Z',
    related: [],
    content: `Founders and product owners often ask which framework is "best". The honest answer is that several mainstream options will work well. The decision that matters is whether your stack fits your team, your product and your timeline.

## The takeaway

Choose a stack your team can maintain, that fits your product's real requirements and that has a healthy ecosystem. Then invest in tests, documentation and a clean data model.`,
  },
  {
    slug: 'digital-transformation-start-small',
    title: 'Digital transformation for growing businesses: start small, finish strong',
    excerpt: 'Large transformation programmes often stall. A step-by-step approach that delivers value in weeks rather than years.',
    category: 'Digital Transformation',
    tags: ['strategy', 'automation', 'operations'],
    coverImage: img('1521737604893-d14cc237f11d'),
    authorName: 'Brandingo Editorial Team',
    readMinutes: 3,
    publishedAt: '2026-08-25T00:00:00.000Z',
    updatedAt: '2026-08-25T00:00:00.000Z',
    related: [],
    content: `"Digital transformation" can sound like a multi-year programme with a large budget. For most growing businesses, the most successful transformations start with one painful process and expand from there.

## The takeaway

Transformation is a series of well-chosen improvements, not a single launch. Start with one process, prove the value, and let each success fund the next.`,
  },
];

const toServiceCard = ({ slug, title, icon, tagline, summary, image, order }: ServiceDetail): ServiceCard => ({
  slug,
  title,
  icon,
  tagline,
  summary,
  image,
  order,
});

const toBlogCard = ({ slug, title, excerpt, coverImage, category, tags, authorName, readMinutes, publishedAt }: BlogDetail): BlogCard => ({
  slug,
  title,
  excerpt,
  coverImage,
  category,
  tags,
  authorName,
  readMinutes,
  publishedAt,
});

/**
 * Returns static fallback data for public GET endpoints when the backend/database is unavailable.
 * Returns `undefined` for endpoints that should still surface errors (e.g. /admin/*).
 */
export function getFallbackGet<T>(rawPath: string): T | undefined {
  const [pathname, queryStr = ''] = rawPath.split('?');
  if (pathname.startsWith('/admin') || pathname.startsWith('/auth')) return undefined;

  const params = new URLSearchParams(queryStr);

  if (pathname === '/settings') return FALLBACK_SETTINGS as T;

  if (pathname === '/services') {
    return FALLBACK_SERVICES.map(toServiceCard) as T;
  }

  if (pathname.startsWith('/services/')) {
    const slug = pathname.slice('/services/'.length);
    const found = FALLBACK_SERVICES.find((s) => s.slug === slug);
    return found as T | undefined;
  }

  if (pathname === '/blog') {
    const category = params.get('category') ?? '';
    const search = (params.get('search') ?? '').toLowerCase();
    const page = Math.max(1, Number(params.get('page') ?? 1));
    const pageSize = Math.max(1, Number(params.get('pageSize') ?? 9));

    const categories = Array.from(new Set(FALLBACK_POSTS.map((p) => p.category)));
    const filtered = FALLBACK_POSTS.filter((p) => {
      if (category && p.category !== category) return false;
      if (search && !`${p.title} ${p.excerpt} ${p.category}`.toLowerCase().includes(search)) return false;
      return true;
    });
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const items = filtered.slice((page - 1) * pageSize, page * pageSize).map(toBlogCard);

    const res: Paginated<BlogCard> & { categories: string[] } = {
      items,
      total,
      page,
      pageSize,
      totalPages,
      categories,
    };
    return res as T;
  }

  if (pathname.startsWith('/blog/')) {
    const slug = pathname.slice('/blog/'.length);
    const found = FALLBACK_POSTS.find((p) => p.slug === slug);
    if (!found) return undefined;
    const related = FALLBACK_POSTS.filter((p) => p.slug !== slug).slice(0, 2).map(toBlogCard);
    return { ...found, related } as T;
  }

  if (pathname === '/projects') {
    return { items: [] as ProjectCard[], categories: [], industries: [] } as T;
  }

  if (pathname === '/testimonials' || pathname === '/jobs' || pathname === '/team') {
    return [] as T;
  }

  return undefined;
}

