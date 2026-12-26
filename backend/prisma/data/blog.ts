const img = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=75`;

export interface PostSeed {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  coverImage: string;
  publishedAt: string;
  content: string;
}

const AUTHOR = 'Brandingo Editorial Team';
export const blogAuthor = AUTHOR;

export const posts: PostSeed[] = [
  {
    slug: 'core-web-vitals-practical-guide',
    title: 'Core Web Vitals in practice: what actually moves the numbers',
    excerpt:
      'LCP, INP and CLS explained in plain terms, with the handful of fixes that make the biggest difference on real business websites.',
    category: 'Web Development',
    tags: ['performance', 'seo', 'web vitals'],
    coverImage: img('1488590528505-98d2b5aba04b'),
    publishedAt: '2026-10-06',
    content: `Google's Core Web Vitals measure three things a visitor feels immediately: how quickly the main content appears, how quickly the page responds when they interact, and whether the layout jumps around while loading. They also feed into search ranking signals, so they matter to marketing as much as engineering.

## The three metrics

**Largest Contentful Paint (LCP)** measures when the largest visible element — usually a hero image or headline — finishes rendering. Aim for under 2.5 seconds.

**Interaction to Next Paint (INP)** measures how long the page takes to visually respond after a click, tap or key press, across the whole visit. Aim for under 200 milliseconds.

**Cumulative Layout Shift (CLS)** measures unexpected movement of content. Aim for a score below 0.1.

## Fixes with the best return

### 1. Treat the hero image as critical
The LCP element is often an oversized image discovered late. Serve it in a modern format (WebP or AVIF), size it for the viewport with \`srcset\`, and mark it with \`fetchpriority="high"\`. Never lazy-load the image above the fold.

### 2. Reserve space for everything
Most layout shift comes from images, embeds and banners without dimensions. Set \`width\` and \`height\` (or an \`aspect-ratio\`) on media, and reserve space for cookie banners and late-loading widgets.

### 3. Ship less JavaScript on first load
INP problems usually come from long tasks on the main thread. Split code by route, defer non-essential third-party scripts and avoid hydrating parts of the page that never change.

### 4. Be strict with third-party tags
Chat widgets, heatmaps and multiple analytics tools add up quickly. Audit them every quarter and remove what no one uses.

### 5. Load fonts deliberately
Limit font families and weights, preload the one used in the hero, and use \`font-display: swap\` so text is readable immediately.

## Measure the right data

Lab tools such as Lighthouse are useful for debugging, but rankings use **field data** from real Chrome users. Check the Core Web Vitals report in Search Console and treat it as the source of truth.

## The takeaway

Performance is rarely fixed by one clever trick. It comes from a handful of disciplined habits applied consistently: prioritise what the visitor sees first, reserve space, and keep JavaScript lean.`,
  },
  {
    slug: 'llm-features-that-work-in-production',
    title: 'Building AI features that hold up in production',
    excerpt:
      'Demos are easy; dependable AI features are not. A practical checklist for evaluation, grounding, privacy and human oversight.',
    category: 'AI & Machine Learning',
    tags: ['ai', 'llm', 'product'],
    coverImage: img('1550751827-4bd374c3f58b'),
    publishedAt: '2026-09-22',
    content: `Large language models make it remarkably easy to build an impressive demo. Turning that demo into a feature customers rely on every day is a different discipline. These are the practices we treat as non-negotiable.

## Start from a narrow, measurable task

"Add AI to our product" is not a requirement. "Draft a reply to common support questions using our help centre, for an agent to review" is. A narrow task lets you define what a good answer looks like — and therefore test it.

## Build an evaluation set before you build the feature

Collect fifty to two hundred real examples with expected outcomes. Run every prompt or model change against this set and track accuracy over time. Without it, you are guessing whether a change made things better or worse.

## Ground answers in your own data

Retrieval-augmented generation (RAG) gives the model the relevant passages from your documents at question time. Good RAG depends less on the model and more on the basics:

- clean, up-to-date source documents
- sensible chunking that keeps related information together
- metadata filters so users only see what they are allowed to see
- citations, so answers can be checked

## Design for being wrong

Every model makes mistakes. Decide in advance what happens when it does:

- show sources so users can verify
- use confidence thresholds and hand uncertain cases to a person
- keep a human approval step for anything that sends, publishes or pays

## Treat privacy as architecture

Know which data leaves your systems, where it is processed and whether it is retained. Use providers' business terms that exclude training on your data, redact personal information where possible, and log access.

## Monitor after launch

Track usage, user feedback (a simple thumbs up/down goes a long way), latency and cost per request. Review a sample of real conversations every week.

## The takeaway

Reliable AI features look less like magic and more like good software engineering: a clear scope, tests, guardrails and monitoring. The model is only one component.`,
  },
  {
    slug: 'choosing-a-tech-stack-for-your-product',
    title: 'How to choose a technology stack without regretting it later',
    excerpt:
      'Framework debates miss the point. The questions that really decide whether a stack serves your product for the next five years.',
    category: 'Software Development',
    tags: ['architecture', 'strategy', 'startups'],
    coverImage: img('1517694712202-14dd9538aa97'),
    publishedAt: '2026-09-08',
    content: `Founders and product owners often ask which framework is "best". The honest answer is that several mainstream options will work well. The decision that matters is whether your stack fits your team, your product and your timeline.

## Questions worth more than benchmarks

### Who will maintain it?
A stack your current or future team knows well beats a theoretically faster one nobody can hire for. Check the local hiring market before committing.

### What does the product actually need?
A content-heavy marketing site, a real-time collaboration tool and a data-intensive dashboard have different needs. Server-side rendering, real-time messaging and analytical queries each push you towards different choices.

### How mature is the ecosystem?
Look for active maintenance, stable releases, good documentation and libraries for the boring parts — authentication, payments, file uploads, email.

### What will hosting cost at your expected scale?
Some architectures are cheap at low traffic and expensive later, others the reverse. Estimate both.

## Sensible defaults

For many business applications in 2026, a pragmatic default looks like this:

- **Frontend:** React with TypeScript, using Next.js or Vite depending on SEO needs
- **Backend:** Node.js or Python, or Laravel where a team already knows PHP well
- **Database:** PostgreSQL — reliable, feature-rich and well understood
- **Hosting:** a managed cloud platform with containers and automated deployments

Defaults are a starting point, not a rule. Deviate when you have a concrete reason.

## Avoid these traps

- **Premature microservices.** A well-structured single application is easier to build and change. Split it when you have a clear reason.
- **Chasing novelty.** New tools are exciting; production systems benefit from boring reliability.
- **Ignoring the data model.** Frameworks can be swapped; a poor data model haunts every feature.

## The takeaway

Choose a stack your team can maintain, that fits your product's real requirements and that has a healthy ecosystem. Then invest in tests, documentation and a clean data model — those matter more than any framework choice.`,
  },
  {
    slug: 'digital-transformation-start-small',
    title: 'Digital transformation for growing businesses: start small, finish strong',
    excerpt:
      'Large transformation programmes often stall. A step-by-step approach that delivers value in weeks rather than years.',
    category: 'Digital Transformation',
    tags: ['strategy', 'automation', 'operations'],
    coverImage: img('1521737604893-d14cc237f11d'),
    publishedAt: '2026-08-25',
    content: `"Digital transformation" can sound like a multi-year programme with a large budget. For most growing businesses, the most successful transformations start with one painful process and expand from there.

## Find the process that hurts most

Look for work that is repetitive, error-prone and visible to customers. Typical candidates:

- enquiries tracked in inboxes and spreadsheets
- quotations assembled by copying old documents
- approvals chased over phone and chat
- reports compiled manually every month

Pick one. The goal is a clear, measurable improvement — fewer hours, fewer errors or faster response times.

## Map it before you automate it

Automating a messy process produces a faster messy process. Walk through the current steps with the people who do the work, remove steps that add no value, then decide what software should handle.

## Choose build, buy or integrate

- **Buy** when a mature product fits the process well.
- **Integrate** when good tools exist but do not talk to each other.
- **Build** when the process is distinctive to your business or a source of competitive advantage.

Most real solutions mix all three.

## Deliver in weeks, not quarters

Release a first working version quickly, even if it covers only the most common case. Real use reveals what matters far better than long specification documents.

## Measure and communicate

Record a baseline before you start — hours spent, error rates, turnaround time — and share the improvement. Visible wins build support for the next step.

## Bring people with you

New tools fail when the people expected to use them were not involved. Include them early, train them properly and listen to their feedback.

## The takeaway

Transformation is a series of well-chosen improvements, not a single launch. Start with one process, prove the value, and let each success fund the next.`,
  },
];
