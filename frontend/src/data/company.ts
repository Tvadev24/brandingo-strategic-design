/** Company capability content shared across pages. Contains no invented figures. */

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services', dropdown: 'services' },
  { label: 'Industries', to: '/industries', dropdown: 'industries' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact Us', to: '/contact' },
] as const;

export const PROCESS = [
  {
    title: 'Requirement Analysis',
    description: 'We listen first: goals, users, constraints and what success looks like, captured in a shared brief.',
    output: 'Project brief',
  },
  {
    title: 'Research & Planning',
    description: 'Architecture, technology choices, milestones and risks — turned into a dated, realistic plan.',
    output: 'Roadmap & estimate',
  },
  {
    title: 'UI/UX Design',
    description: 'User flows, wireframes and high-fidelity designs reviewed with you before a line of code.',
    output: 'Clickable prototype',
  },
  {
    title: 'Development',
    description: 'Two-week sprints with working demos, code reviews and a staging environment you can try.',
    output: 'Working software',
  },
  {
    title: 'Testing & QA',
    description: 'Automated and manual testing across devices, plus security and performance checks.',
    output: 'QA sign-off',
  },
  {
    title: 'Deployment',
    description: 'Automated, reversible releases with monitoring switched on from the first minute.',
    output: 'Live product',
  },
  {
    title: 'Maintenance & Support',
    description: 'Updates, fixes and improvements under clear service levels after launch.',
    output: 'Ongoing care',
  },
];

export const WHY_CHOOSE = [
  { title: 'Experienced Development Team', description: 'Engineers and designers who have shipped and maintained real production systems.' },
  { title: 'Modern Technologies', description: 'Proven, well-supported tools — chosen for your needs, not for novelty.' },
  { title: 'Custom-Built Solutions', description: 'Software shaped around your process instead of forcing you into a template.' },
  { title: 'Transparent Communication', description: 'One point of contact, weekly updates and access to the work in progress.' },
  { title: 'Quality Assurance', description: 'Code review, automated tests and QA on every release — not just before launch.' },
  { title: 'On-Time Delivery', description: 'Honest estimates, visible milestones and early warning if anything changes.' },
  { title: 'Ongoing Technical Support', description: 'We stay after go-live with maintenance plans and agreed response times.' },
  { title: 'Scalable Solutions', description: 'Architecture designed to handle more users, data and features as you grow.' },
];

export const VALUES = [
  { title: 'Innovation', description: 'Always exploring new possibilities.' },
  { title: 'Integrity', description: 'Building trust through honesty and transparency.' },
  { title: 'Excellence', description: 'Delivering quality in every solution.' },
  { title: 'Collaboration', description: 'Growing together with our clients.' },
  { title: 'Customer Focus', description: 'Your success is our priority.' },
  { title: 'Continuous Growth', description: 'Evolving for a better tomorrow.' },
];

export const DEFAULT_MISSION =
  'To help businesses grow through dependable, well-crafted software — built transparently, delivered on time and supported long after launch.';
export const DEFAULT_VISION =
  'To be the technology partner growing companies trust first: known for engineering quality, honest advice and products people enjoy using.';
export const DEFAULT_INTRO =
  'Brandingo Strategic Design is a software development and IT solutions company. We design, build and maintain websites, custom software, mobile apps, cloud infrastructure and AI-powered tools for businesses that want technology to work for them — not the other way round.';
export const DEFAULT_STORY = `Brandingo Strategic Design was founded on a simple observation: many businesses are let down not by technology itself, but by how it is delivered — vague estimates, poor communication and software that becomes hard to change soon after launch.

We set out to work differently. Every engagement starts with understanding the business problem, not the feature list. We plan in the open, show working software early and often, and write code that the next engineer can understand.

Our name comes from the vortex — a force that draws energy inward and turns it into motion. That is how we see our role: bringing together strategy, design and engineering, and turning them into momentum for our clients.`;

export const BUDGETS = ['Under ₹1 Lakh', '₹1 – 5 Lakh', '₹5 – 15 Lakh', '₹15 Lakh +', 'Not sure yet'];

export const EXPERIENCE_OPTIONS = ['Fresher (0–1 year)', '1–2 years', '2–4 years', '4–7 years', '7–10 years', '10+ years'];

// Review against the company's actual HR policy before going live.
export const CAREER_BENEFITS = [
  { title: 'Continuous learning', description: 'Time and support to learn new tools, earn certifications and share knowledge.' },
  { title: 'Wellbeing', description: 'A sustainable pace, sensible hours and respect for life outside work.' },
  { title: 'Flexible working', description: 'Core collaboration hours with flexibility around them.' },
  { title: 'Modern tooling', description: 'The hardware, software and environments you need to do great work.' },
  { title: 'Paid time off', description: 'Leave and public holidays so you can properly recharge.' },
  { title: 'Clear growth paths', description: 'Transparent levels, regular feedback and mentorship from senior engineers.' },
];

export const CULTURE = [
  { title: 'Small teams, real ownership', description: 'You work directly with clients and own features end to end.' },
  { title: 'Craft over shortcuts', description: 'Code review, testing and documentation are part of the job, not extras.' },
  { title: 'Learning in the open', description: 'Weekly knowledge-sharing sessions and a culture of asking questions.' },
  { title: 'Respect for time', description: 'Realistic plans and protected focus time instead of last-minute heroics.' },
];

export const EMPLOYMENT_LABEL: Record<string, string> = {
  FULL_TIME: 'Full-time',
  PART_TIME: 'Part-time',
  CONTRACT: 'Contract',
  INTERNSHIP: 'Internship',
};
export const WORK_MODE_LABEL: Record<string, string> = { ONSITE: 'On-site', HYBRID: 'Hybrid', REMOTE: 'Remote' };

/** Ways a client can engage the team (Home + Services). */
export const ENGAGEMENTS = [
  {
    title: 'Fixed-scope project',
    description: 'A defined outcome, timeline and price.',
    idealFor: ['Websites and landing pages', 'MVPs and first releases', 'Well-understood builds'],
    image: 'consult',
  },
  {
    title: 'Dedicated team',
    description: 'A cross-functional team working on your roadmap month by month.',
    idealFor: ['Evolving products', 'Long-running roadmaps', 'Scaling an in-house team'],
    image: 'teamLaptops',
  },
  {
    title: 'Support & retainer',
    description: 'Monitoring, updates and improvements with agreed response times after launch.',
    idealFor: ['Live applications', 'Security and version updates', 'Small ongoing improvements'],
    image: 'teamHands',
  },
] as const;

/** Moments from a typical engagement, shown in the image strip on the home page. */
export const WORK_SCENES = [
  { label: 'Discovery workshops', image: 'teamTalk' },
  { label: 'User-flow mapping', image: 'planningBoard' },
  { label: 'Wireframing', image: 'wireframeSketch' },
  { label: 'Interface design', image: 'tabletWireframe' },
  { label: 'Engineering', image: 'codeLaptop' },
  { label: 'Code review', image: 'codeDark' },
  { label: 'Cross-device testing', image: 'deviceTesting' },
  { label: 'Analytics & reporting', image: 'analyticsLaptop' },
  { label: 'Release planning', image: 'meetingDiscuss' },
  { label: 'Infrastructure', image: 'networkCables' },
] as const;

export const HOME_FAQ = [
  {
    question: 'How do you estimate the cost of a project?',
    answer:
      'We start with a short discovery conversation to understand goals, users and scope. From that we share a written estimate with the assumptions behind it, so you can see exactly what is and isn’t included.',
  },
  {
    question: 'Who owns the code and designs?',
    answer: 'You do. Source code, designs and documentation are handed over to you, and we set up repositories and hosting in your accounts wherever possible.',
  },
  {
    question: 'How will I know how the project is going?',
    answer: 'You get regular demos of working software, a shared task board and a single point of contact. Each stage of our process ends with an output you can review.',
  },
  {
    question: 'Can you work on an existing product?',
    answer: 'Yes. We begin with a review of the current code, infrastructure and backlog, then agree on priorities before making changes.',
  },
  {
    question: 'What happens after launch?',
    answer: 'We can stay on through a support retainer for monitoring, updates and improvements, or hand everything over to your own team with documentation.',
  },
];
