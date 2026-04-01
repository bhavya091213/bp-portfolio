export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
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
    role: "Incoming Software Engineer",
    period: "Jun 2026 – Present",
    location: "Seattle, WA",
    bullets: [],
    tags: ["Analytics"],
  },
  {
    company: "Arka Packaging",
    role: "Software Engineering Intern",
    period: "Nov 2025 – Apr 2026",
    location: "Remote",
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
