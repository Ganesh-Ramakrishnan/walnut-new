export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  authorTitle?: string;
  authorLinkedin?: string;
  image: string;
  category: string;
  tags: string[];
  faqs?: Array<{ question: string; answer: string }>;
  seoTitle?: string;
  metaDescription?: string;
  relatedLinks?: Array<{ label: string; href: string }>;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "welcome-to-walnut-ai",
    title: "Introducing WalnutAI: Autonomous Quality Engineering for Modern Teams",
    excerpt:
      "Explore how WalnutAI transforms software testing through generative test synthesis, gap analysis, and self-healing test automation.",
    content: `
      <h2>The Future of Quality Assurance</h2>
      <p>Modern software delivery requires testing speeds that match rapid iteration cycles. WalnutAI connects directly to your codebase, designs, and tickets to synthesize production-ready test suites autonomously.</p>
      <h3>Key Innovations</h3>
      <ul>
        <li><strong>AI Gap Analysis:</strong> Detect missing coverage across acceptance criteria and code changes.</li>
        <li><strong>Self-Healing Tests:</strong> Automatically adapt assertions and selectors when UI and workflows evolve.</li>
        <li><strong>Continuous Traceability:</strong> Link requirements to code and test execution seamlessly.</li>
      </ul>
      <p>Stay tuned for more deep dives into our architecture and benchmarking results.</p>
    `,
    date: "2026-04-15",
    author: "WalnutAI Team",
    authorTitle: "Engineering & Product",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    category: "Product & Engineering",
    tags: ["AI", "Testing", "DevOps", "Automation"],
    faqs: [
      {
        question: "What platforms does WalnutAI integrate with?",
        answer: "WalnutAI integrates with Jira, Azure DevOps, GitHub, Figma, and standard CI/CD pipelines.",
      },
    ],
    seoTitle: "Introducing WalnutAI - Autonomous Quality Engineering",
    metaDescription:
      "Learn how WalnutAI empowers engineering teams with autonomous AI-driven testing, gap analysis, and self-healing test suites.",
  },
];

