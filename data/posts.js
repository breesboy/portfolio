const posts = [
  {
    id: 2,
    title: "Why I Switched from REST to tRPC for My Side Projects",
    excerpt:
      "End-to-end type safety, zero API schema drift, and a developer experience that makes you feel like you're cheating. Here's my honest take after 8 months of use.",
    category: "Backend",
    readTime: 6,
    date: "March 14, 2025",
    content: `
      <p>I've built REST APIs for years. I know the patterns, the pitfalls, the OpenAPI boilerplate. So when tRPC started appearing in every Next.js starter template, I was skeptical. Another abstraction layer?</p>
      <h2>The Problem With REST in Full-Stack TypeScript</h2>
      <p>The subtle pain of REST in a TypeScript monorepo is the gap between your backend types and your frontend types. You write a response type, export it, import it on the client — and then three months later someone changes the backend and forgets to update the shared types. The client silently breaks at runtime.</p>
      <h2>tRPC Closes That Gap</h2>
      <p>With tRPC, your router IS your API contract. The client infers types directly from the server. There is no schema file, no code generation step, no drift. If the backend changes, the frontend TypeScript errors guide you.</p>
      <p>This sounds small. It isn't. It fundamentally changes how fast you can iterate.</p>
      <h2>The Trade-offs Are Real</h2>
      <p>tRPC ties your frontend and backend together. For a public API consumed by third parties, REST (or GraphQL) is still the right answer. For a private full-stack TypeScript app? tRPC is genuinely delightful.</p>
    `,
  },
  {
    id: 3,
    title: "CSS in 2025: What's Changed, What's Stayed, What Matters",
    excerpt:
      "Container queries, @layer, :has(), and scroll-driven animations — the platform has grown up. A practical guide to what's worth learning right now.",
    category: "Frontend",
    readTime: 7,
    date: "February 3, 2025",
    content: `
      <p>CSS has had a remarkable few years. Features that developers begged for decade after decade have shipped, browser interop has never been better, and the gap between "what CSS can do" and "what most developers use" is widening fast.</p>
      <h2>Container Queries Are Here and Transformative</h2>
      <p>Media queries answer "how big is the viewport?" Container queries answer "how big is my parent?" For component-based design systems, this is the feature we've been waiting for since CSS3. A card component can now adapt its own layout based on where it's placed — no media queries, no JavaScript.</p>
      <h2>:has() Is the Parent Selector We Never Had</h2>
      <p>You can now style a form differently when it contains an invalid input. Style a card differently when it contains an image. Style a nav item differently when it contains a nested active link. The logic that used to require JavaScript is now expressible in pure CSS.</p>
      <h2>Scroll-Driven Animations Without JavaScript</h2>
      <p>The new animation-timeline: scroll() and animation-timeline: view() APIs let you tie any CSS animation to scroll position declaratively. Progress bars, reveal animations, parallax — all without a single scroll event listener.</p>
      <p>The platform is genuinely exciting right now. The best time to refresh your CSS knowledge is today.</p>
    `,
  },
  {
    id: 4,
    title: "Designing for Slow Connections: A Practical Checklist",
    excerpt:
      "Most users aren't on 1Gbps fiber. A collection of patterns and techniques that make your app feel fast when the network isn't.",
    category: "Frontend",
    readTime: 5,
    date: "January 19, 2025",
    content: `
      <p>Performance is a feature. But when we talk about web performance, we often talk about it in the context of fast connections — Time to Interactive on a 4G connection, Lighthouse scores on simulated throttled network. Real users in real places experience something different.</p>
      <h2>The Checklist</h2>
      <p><strong>Serve images in modern formats.</strong> WebP and AVIF at the same quality as JPEG are 30–70% smaller. Use picture with format fallbacks.</p>
      <p><strong>Lazy-load everything below the fold.</strong> Images, iframes, heavy components. The browser's native loading="lazy" attribute covers most cases.</p>
      <p><strong>Skeleton screens over spinners.</strong> A spinner tells the user "waiting." A skeleton tells the user "here's where content will appear." It reduces perceived wait time significantly.</p>
      <p><strong>Optimistic UI for mutations.</strong> When a user hits Like, update the UI immediately. Roll back on error. Waiting for a network round-trip for every interaction is felt on slow connections.</p>
      <p><strong>Cache aggressively, invalidate carefully.</strong> A well-configured Cache-Control header means repeat visitors experience your app instantly.</p>
    `,
  },
  {
    id: 5,
    title: "How I Ship Side Projects: From Idea to Deployed in 48 Hours",
    excerpt:
      "My personal template, tech stack choices, and mental frameworks for going from blank repo to live product without burning out.",
    category: "Productivity",
    readTime: 8,
    date: "December 5, 2024",
    content: `
      <p>I've shipped over a dozen side projects in the last two years. Some flopped immediately. A few got real users. All of them taught me something. Here's the system I've converged on.</p>
      <h2>The 48-Hour Rule</h2>
      <p>If I can't deploy a working version in 48 hours, the project dies. Not because 48 hours is enough to build something good — it isn't — but because the constraint forces ruthless prioritization. What is the one thing this product does? Ship that. Nothing else.</p>
      <h2>The Stack That Gets Out of Your Way</h2>
      <p>Next.js + Vercel for web. Supabase for data. Clerk for auth. Stripe for payments if needed. All of these have generous free tiers and deploy in minutes. I've stopped trying to be clever about infrastructure on side projects.</p>
      <h2>Naming and Deploying First</h2>
      <p>Before I write any code, I pick a name and buy the domain. The domain purchase is a forcing function — it makes the project feel real. Psychologically, this matters more than you'd think.</p>
      <h2>Launch Quietly, Iterate Publicly</h2>
      <p>I post in one small community — usually a relevant subreddit or Discord server. I look for the first five people who engage. I talk to them. Everything after that is shaped by those conversations.</p>
    `,
  },
  {
    id: 6,
    title:
      "PostgreSQL Full-Text Search vs Elasticsearch: When Each Makes Sense",
    excerpt:
      "You might not need a separate search cluster. A guide to what PostgreSQL's built-in FTS can handle — and the exact point where Elasticsearch is worth the complexity.",
    category: "Backend",
    readTime: 10,
    date: "November 22, 2024",
    content: `
      <p>Every product needs search. And at some point, every developer faces the question: do we add Elasticsearch (or OpenSearch, Meilisearch, Typesense...) or do we try to make PostgreSQL work?</p>
      <h2>What PostgreSQL FTS Can Do Well</h2>
      <p>With tsvector columns, GIN indexes, and the ts_rank function, PostgreSQL can handle full-text search for most small to medium applications. For a dataset under a few million rows with moderate query volume, it's often more than sufficient. You get ACID guarantees, no extra infrastructure, and one fewer moving part to operate.</p>
      <h2>Where PostgreSQL FTS Falls Short</h2>
      <p>Typo tolerance (fuzzy matching) is painful in Postgres. Relevance tuning is limited. Faceted search — the "filter by category + price range + brand" pattern common in e-commerce — is possible but awkward. And at high query volume, search can contend with your transactional workload on the same database.</p>
      <h2>My Decision Framework</h2>
      <p>Start with PostgreSQL FTS. Add pg_trgm for fuzzy matching if needed. Move to a dedicated search engine when: you need typo tolerance and synonyms, you need faceted search at scale, or search queries are visibly impacting your primary DB's performance.</p>
      <p>For most projects in their first two years, PostgreSQL FTS is the right answer.</p>
    `,
  },
];
