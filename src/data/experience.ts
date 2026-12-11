/** Three brand colours, blended into the gradient glow around the company's card. */
export type BrandColors = readonly [string, string, string];

export interface Experience {
  company: string;
  role: string;
  period: string;
  location?: string;
  /** Small pill shown next to the company name, e.g. "Incoming" or "YCombinator Alumni". */
  badge?: string;
  /** Public path to the company logo, rendered as a faint silhouette behind the card. Without one, the card shows the company's initials instead. */
  logo?: string;
  /** The company's own palette, rendered as a soft gradient glow hugging the card's edges. */
  brandColors?: BrandColors;
  bullets: string[];
  tags: string[];
  highlight?: {
    url: string;
    label: string;
    metrics: { value: string; label: string }[];
  };
}

export const experiences: Experience[] = [
  {
    company: "Salesforce",
    logo: "/logos/salesforce.svg",
    // Blues from salesforce.com's design tokens
    brandColors: ["#1b96ff", "#0176d3", "#90d0fe"],
    role: "Associate Member of Technical Staff (AMTS)",
    period: "Starting Feb 2027",
    badge: "Incoming · Full-Time",
    bullets: [
      "Returning to Salesforce full-time as a software engineer after my Summer 2026 internship on the Analytics org",
    ],
    tags: ["AMTS", "Software Engineering"],
  },
  {
    company: "Prophet",
    logo: "/logos/prophet.svg",
    // Green, purple and magenta from prophet.com's named palette (its blue is left out: too close to Salesforce)
    brandColors: ["#22ffab", "#8037d0", "#c214b9"],
    role: "AI Engineering Intern",
    period: "Sep 2026 – Present",
    location: "New York, NY",
    bullets: [
      "Delivered Copilot agents and LLM-integrated AI applications for brand and marketing teams across 3+ client consulting engagements",
      "Designed hybrid pipelines that pair decision models and other non-LLM models with LLMs, auto-routing across providers so not everything is sent to an LLM, improving both output quality and efficiency",
      "Built 4+ gold sets with manual scoring and calibration, and benchmarked models across LLM providers to guide model selection",
      "Created large Claude-driven automated test suites in TypeScript and Playwright covering UI/UX, functionality and feature regression for SaaS products, with unit tests and structured LLM outputs enforced in CI",
    ],
    tags: ["TypeScript", "Playwright", "Claude", "Copilot Agents", "Decision Models", "Gold Sets", "LLM Evals", "CI"],
  },
  {
    company: "Salesforce",
    logo: "/logos/salesforce.svg",
    // Blues from salesforce.com's design tokens
    brandColors: ["#1b96ff", "#0176d3", "#90d0fe"],
    role: "Software Engineering Intern",
    period: "Jun 2026 – Aug 2026",
    location: "Seattle, WA",
    bullets: [
      "Migrated Web and Desktop data-source header implementations off separate C++ and C# codepaths into a single shared TypeScript + React module, unifying cross-platform maintenance to one codebase",
      "Engineered agentic coding workflows with Claude Code to trace cross-component dependencies and execute multi-file TypeScript/React refactors across a legacy codebase",
      "Built a self-verifying, adversarial LLM code-review pipeline with cross-round memory that raised bug-detection recall from 87.5% to 93.8%, and engineered a cost-optimized model cascade cutting inference cost ~4.5x",
      "Benchmarked 5+ leading LLMs across 7 bug-detection test sets using bootstrap confidence intervals, and expanded Jasmine/Karma unit-test coverage to 95% across the migrated codebase",
    ],
    tags: ["Analytics Org", "TypeScript", "React", "C++", "C#", "Claude Code"],
  },
  {
    company: "Arka Packaging",
    logo: "/logos/arka.svg",
    // arka.com is black-and-white, so its glow stays neutral
    brandColors: ["#b8b8b8", "#7a7a7a", "#5c6670"],
    role: "Software Engineering Intern",
    period: "Nov 2025 – Apr 2026",
    location: "Remote",
    badge: "YCombinator Alumni",
    bullets: [
      "Resolved 10+ merchant-reported issues across multiple codebases, strengthening app stability and decreasing recurring support requests",
      "Architected Warehouse Management and Cargo Optimization systems for a DoW-facing logistics application, enabling automated transport planning",
      "Developed a Graph-RAG pipeline utilizing AWS Bedrock & Knowledge Base to interpret 10k+ DoW transport and warehouse records and 100+ government spec documents",
      "Engineered and deployed custom AI Agents via HubSpot MCP, automating 70% of initial lead responses and increasing lead-to-meeting conversion rates by 10%",
    ],
    tags: ["AWS Bedrock", "Graph-RAG", "HubSpot MCP", "TypeScript", "Node.js"],
    highlight: {
      url: "https://arbiter.arka.com",
      label: "arbiter.arka.com",
      metrics: [
        { value: "$500K+", label: "Annual Savings for PACAF & MSC" },
        { value: "70%", label: "Lead Responses Automated" },
        { value: "10%", label: "Conversion Rate Increase" },
        { value: "10K+", label: "Records Processed via Graph-RAG" },
      ],
    },
  },
  {
    company: "Uncork Digital",
    // Indigo, violet and pale blue from uncorkdigital.com's theme
    brandColors: ["#4f39f6", "#8677f9", "#c5d5ea"],
    role: "Full Stack Developer",
    period: "Jan 2025 – Nov 2025",
    location: "Remote",
    bullets: [
      "Architected a B2B SaaS platform leveraging LLMs and data analytics to automate marketing workflows for 5 retail clients",
      "Engineered REST API-driven systems for automated captioning, image customization, and email distribution with seamless UI/UX",
      "Deployed a cloud-based multi-tenant architecture on Vercel, integrating AWS Lambda, S3, and structured CI/CD pipelines",
      "Designed backend with MongoDB + Express, queuing resource-heavy tasks with SQS to prevent crashes",
    ],
    tags: ["React", "Next.js", "MongoDB", "AWS Lambda", "S3", "SQS", "Vercel"],
  },
];
