import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Compass,
  Layers,
  Sparkles,
  Bot,
  BrainCircuit,
  Kanban,
  Code2,
  ShieldCheck,
  FileText,
  Boxes,
  ArrowRight,
  ExternalLink,
  BookOpen,
  Calendar,
  Lock,
  Scale,
  CreditCard,
  Building,
  Mail,
  Zap,
  Calculator,
  Clock,
  ShieldAlert,
  Rocket,
} from "lucide-react";
import { getAllPostsFromWix } from "@/lib/blogData";

export const revalidate = 3600; // Revalidate dynamic blog list every hour

export default async function SitemapPage() {
  let blogs: Array<{ slug: string; title: string; category?: string; date?: string }> = [];

  try {
    const rawPosts = await getAllPostsFromWix();
    blogs = rawPosts.map((p) => ({
      slug: p.slug,
      title: p.title,
      category: p.category,
      date: p.date,
    }));
  } catch (err) {
    console.error("Failed to fetch blog list for sitemap page:", err);
  }

  const corePages = [
    { name: "Home", href: "/", description: "Autonomous Quality Engineering & AI SDLC Platform" },
    { name: "Pricing", href: "/pricing", description: "Plans, pricing tiers, and feature comparison" },
    { name: "Features Overview", href: "/features", description: "Explore the end-to-end AI SDLC capabilities" },
    { name: "Products Overview", href: "/products", description: "Autonomous agents, test hubs, and IDE extensions" },
    { name: "Integrations", href: "/integrations", description: "Jira, Azure DevOps, Figma, Playwright, MCP, and more" },
    { name: "Changelog", href: "/changelog", description: "Latest product updates, fixes, and release notes" },
    { name: "Contact Us", href: "/contact", description: "Get in touch for demos, pricing, and enterprise support" },
    { name: "HTML Sitemap", href: "/sitemap", description: "Complete directory of all pages, calculators, and articles" },
  ];

  const toolsAndCalculators = [
    {
      name: "Calculators Directory Hub",
      href: "/tools",
      badge: "Hub",
      badgeColor: "text-orange-500 bg-orange-500/10 border-orange-500/20",
      description: "Overview and access to all WalnutAI engineering value & ROI estimators",
      icon: Calculator,
    },
    {
      name: "Autonomous QE ROI Calculator",
      href: "/tools/roi",
      badge: "Flagship",
      badgeColor: "text-orange-500 bg-orange-500/10 border-orange-500/20",
      description: "Measure team ROI %, annual dollar savings, and payback period in months",
      icon: Calculator,
    },
    {
      name: "Test Flakiness & Maintenance Cost",
      href: "/tools/maintenance",
      badge: "Cost Reduction",
      badgeColor: "text-amber-500 bg-amber-500/10 border-amber-500/20",
      description: "Quantify annual engineering spend lost to false-positive CI/CD failures",
      icon: Clock,
    },
    {
      name: "Production Defect & Release Risk Loss",
      href: "/tools/risk-loss",
      badge: "Risk Mitigation",
      badgeColor: "text-red-500 bg-red-500/10 border-red-500/20",
      description: "Estimate financial losses averted by detecting story-to-code gaps early",
      icon: ShieldAlert,
    },
    {
      name: "Sprint Velocity & Time-to-Market",
      href: "/tools/time-to-market",
      badge: "Velocity",
      badgeColor: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
      description: "Calculate days shaved off release cycles and feature ship rate acceleration",
      icon: Zap,
    },
  ];

  const products = [
    {
      name: "Autopilot",
      href: "/products/autopilot",
      badge: "Autonomous",
      description: "Autonomous AI agents for executing, triage, and self-healing tests",
    },
    {
      name: "Intelligence Hub",
      href: "/products/intelligence-hub",
      badge: "Knowledge Base",
      description: "Centralized test intelligence, flake diagnostics, and failure insights",
    },
    {
      name: "Jira & Azure",
      href: "/products/jira-and-azure",
      badge: "Integration",
      description: "Bi-directional story-to-test mapping and automated requirement sync",
    },
    {
      name: "VS Code Extension",
      href: "/products/vs-code",
      badge: "IDE Extension",
      description: "In-editor autonomous test generation and real-time gap analysis",
    },
  ];

  const features = [
    { name: "AI Gap Analysis", href: "/features/ai-gap-analysis", desc: "Detect coverage gaps between requirements, code, and tests" },
    { name: "AI Test Case Generation", href: "/features/ai-test-case-generation", desc: "Autonomous BDD and Playwright script authoring" },
    { name: "Analytics & LLM Insights", href: "/features/analytics-llm-insights", desc: "Actionable metrics on suite health and failure clusters" },
    { name: "Auto-Fix from Workboard", href: "/features/auto-fix-defects", desc: "Automated patch generation directly from defect tickets" },
    { name: "Cloud Agent", href: "/features/cloud-agent", desc: "Cloud execution agent for autonomous pull request creation" },
    { name: "Code-to-Story", href: "/features/code-to-story", desc: "Reverse engineer user stories and documentation from existing code" },
    { name: "Figma Import", href: "/features/figma-import", desc: "Generate test assertions and flows directly from Figma UI designs" },
    { name: "Intelligence Hub", href: "/features/intelligence-hub", desc: "Aggregated flake detection and diagnostic triage" },
    { name: "Jira & Azure Import", href: "/features/jira-azure-import", desc: "Sync epics, stories, and bugs into executable test specs" },
    { name: "External MCP Integration", href: "/features/mcp-integration", desc: "Model Context Protocol connections for your custom tools" },
    { name: "Multi-Model AI Config", href: "/features/multi-model-ai", desc: "Configure custom LLM models and local providers" },
    { name: "Access & Audit Logs (RBAC)", href: "/features/rbac-audit-logs", desc: "Role-based controls, team scoping, and compliance auditing" },
    { name: "Requirement Traceability Matrix", href: "/features/requirement-traceability-matrix", desc: "Live matrix linking requirements, code, and test results" },
    { name: "Smart Test Recording", href: "/features/smart-test-recording", desc: "Capture real-world user interactions into Playwright suites" },
    { name: "Test Execution Reporting", href: "/features/test-execution-reporting", desc: "Detailed execution analytics, video recordings, and logs" },
    { name: "VS Code Extension", href: "/features/vscode-extension", desc: "AI assistant inside your IDE for instant test creation" },
  ];

  const trustLegalPages = [
    { name: "Privacy Policy", href: "/privacy", description: "How we collect, use, and protect your personal information" },
    { name: "Terms of Use", href: "/terms", description: "Terms governing platform, cloud, on-premises, and AI product usage" },
    { name: "Security Policy", href: "/security", description: "Architecture, encryption, RBAC, and vulnerability disclosure standards" },
    { name: "Compliance & Security Reports", href: "/reports", description: "Official ISO/IEC 27001:2022 accredited certificate and audit documents" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-transparent text-foreground relative selection:bg-orange-500/20 selection:text-orange-400">
      {/* Background Decorative Blur */}
      <div className="absolute top-16 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[380px] opacity-20 pointer-events-none blur-[130px] bg-gradient-to-tr from-orange-500/40 via-amber-500/20 to-orange-600/40 rounded-full" />

      {/* --- HERO SECTION --- */}
      <section className="relative pt-20 pb-12 px-4 sm:px-6 lg:px-8 border-b border-border/40">
        <div className="max-w-6xl mx-auto text-center space-y-4">
          <Badge
            variant="outline"
            className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-orange-500 border-orange-500/30 bg-orange-500/10 rounded-full"
          >
            <Compass className="h-3.5 w-3.5" />
            Site Navigation Directory
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
            WalnutAI Sitemap
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed pt-1">
            Browse through all core product pages, AI features, engineering calculators, compliance reports, legal policies, and published engineering blogs.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-xs text-muted-foreground">
            <span className="bg-card/70 border border-border/60 px-3 py-1 rounded-full font-medium">
              {corePages.length} Core Pages
            </span>
            <span className="bg-card/70 border border-border/60 px-3 py-1 rounded-full font-medium text-orange-500">
              {toolsAndCalculators.length} Calculators &amp; Tools
            </span>
            <span className="bg-card/70 border border-border/60 px-3 py-1 rounded-full font-medium">
              {products.length} Products
            </span>
            <span className="bg-card/70 border border-border/60 px-3 py-1 rounded-full font-medium">
              {features.length} Features
            </span>
            <span className="bg-card/70 border border-border/60 px-3 py-1 rounded-full font-medium">
              {trustLegalPages.length} Trust &amp; Legal
            </span>
            <span className="bg-card/70 border border-border/60 px-3 py-1 rounded-full font-medium">
              {blogs.length} Blog Articles
            </span>
          </div>
        </div>
      </section>

      {/* --- SITEMAP CONTENT CONTAINER --- */}
      <main className="relative py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-16">
          {/* 1. Core Platform Pages */}
          <section className="space-y-6">
            <div className="flex items-center gap-2.5 pb-3 border-b border-border/60">
              <div className="h-9 w-9 rounded-lg bg-orange-500/10 text-orange-500 flex items-center justify-center border border-orange-500/20">
                <Layers className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                  Core Pages
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Primary landing pages and essential destination routes
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {corePages.map((page) => (
                <Link
                  key={page.href}
                  href={page.href}
                  className="group rounded-xl border border-border/70 bg-card/60 p-4 hover:border-orange-500/40 hover:bg-card transition-all shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="font-semibold text-foreground group-hover:text-orange-500 transition-colors flex items-center justify-between text-base">
                      {page.name}
                      <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-orange-500 group-hover:translate-x-1 transition-all" />
                    </div>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                      {page.description}
                    </p>
                  </div>
                  <span className="text-xs font-mono text-muted-foreground/80 mt-3 pt-2 border-t border-border/40">
                    {page.href}
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* 2. Engineering Calculators & ROI Tools (NEW SECTION) */}
          <section className="space-y-6">
            <div className="flex items-center gap-2.5 pb-3 border-b border-border/60">
              <div className="h-9 w-9 rounded-lg bg-orange-500/10 text-orange-500 flex items-center justify-center border border-orange-500/20">
                <Calculator className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                  Calculators &amp; Value Estimators
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Interactive quantitative models for ROI, flake costs, release risk, and sprint acceleration
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {toolsAndCalculators.map((tool) => {
                const IconComponent = tool.icon;
                return (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    className="group rounded-xl border border-border/70 bg-card/60 p-4 hover:border-orange-500/40 hover:bg-card transition-all shadow-xs flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${tool.badgeColor}`}
                        >
                          {tool.badge}
                        </span>
                        <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-orange-500 group-hover:translate-x-1 transition-all" />
                      </div>
                      <h3 className="font-bold text-foreground group-hover:text-orange-500 transition-colors text-base flex items-center gap-2">
                        <IconComponent className="h-4 w-4 text-orange-500 shrink-0" />
                        {tool.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        {tool.description}
                      </p>
                    </div>
                    <span className="text-xs font-mono text-muted-foreground/80 mt-3 pt-2 border-t border-border/40">
                      {tool.href}
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* 3. Products Section */}
          <section className="space-y-6">
            <div className="flex items-center gap-2.5 pb-3 border-b border-border/60">
              <div className="h-9 w-9 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center border border-blue-500/20">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                  Products
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Specialized AI test automation and intelligence engines
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {products.map((prod) => (
                <Link
                  key={prod.href}
                  href={prod.href}
                  className="group rounded-xl border border-border/70 bg-card/60 p-4 hover:border-blue-500/40 hover:bg-card transition-all shadow-xs flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-500 border border-blue-500/20">
                        {prod.badge}
                      </span>
                      <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
                    </div>
                    <h3 className="font-bold text-foreground group-hover:text-blue-500 transition-colors text-base">
                      {prod.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      {prod.description}
                    </p>
                  </div>
                  <span className="text-xs font-mono text-muted-foreground/80 mt-3 pt-2 border-t border-border/40">
                    {prod.href}
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* 4. Features Section */}
          <section className="space-y-6">
            <div className="flex items-center gap-2.5 pb-3 border-b border-border/60">
              <div className="h-9 w-9 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center border border-emerald-500/20">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                  Features &amp; Capabilities
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Deep-dive feature pages for requirements, code generation, and test execution
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {features.map((feat) => (
                <Link
                  key={feat.href}
                  href={feat.href}
                  className="group rounded-xl border border-border/70 bg-card/60 p-4 hover:border-emerald-500/40 hover:bg-card transition-all shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-semibold text-foreground group-hover:text-emerald-500 transition-colors text-sm flex items-center justify-between">
                      {feat.name}
                      <ArrowRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-emerald-500 group-hover:translate-x-0.5 transition-all" />
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                      {feat.desc}
                    </p>
                  </div>
                  <span className="text-xs font-mono text-muted-foreground/70 mt-3 pt-2 border-t border-border/40">
                    {feat.href}
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* 5. Trust, Security & Legal */}
          <section className="space-y-6">
            <div className="flex items-center gap-2.5 pb-3 border-b border-border/60">
              <div className="h-9 w-9 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center border border-amber-500/20">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                  Trust, Security &amp; Legal
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Compliance certifications, privacy terms, and information security standards
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {trustLegalPages.map((leg) => (
                <Link
                  key={leg.href}
                  href={leg.href}
                  className="group rounded-xl border border-border/70 bg-card/60 p-4 hover:border-amber-500/40 hover:bg-card transition-all shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-semibold text-foreground group-hover:text-amber-500 transition-colors text-base flex items-center justify-between">
                      {leg.name}
                      <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-amber-500 group-hover:translate-x-0.5 transition-all" />
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                      {leg.description}
                    </p>
                  </div>
                  <span className="text-xs font-mono text-muted-foreground/80 mt-3 pt-2 border-t border-border/40">
                    {leg.href}
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* 6. Blog Directory (All Blog Articles) */}
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-border/60">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-lg bg-orange-500/10 text-orange-500 flex items-center justify-center border border-orange-500/20">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                    Blog Posts &amp; Articles
                  </h2>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    Engineering deep-dives, quality engineering tutorials, and product announcements
                  </p>
                </div>
              </div>

              <Link
                href="/blog"
                className="text-xs sm:text-sm font-semibold text-orange-500 hover:text-orange-400 inline-flex items-center gap-1.5 self-start sm:self-auto"
              >
                Visit Blog Hub
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {blogs.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {blogs.map((b) => (
                  <Link
                    key={b.slug}
                    href={`/blog/${b.slug}`}
                    className="group rounded-xl border border-border/70 bg-card/60 p-4 hover:border-orange-500/40 hover:bg-card transition-all shadow-xs flex flex-col justify-between"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span className="font-semibold text-orange-500 uppercase tracking-wider text-[11px]">
                          {b.category || "Article"}
                        </span>
                        {b.date && (
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {b.date}
                          </span>
                        )}
                      </div>
                      <h3 className="font-semibold text-foreground group-hover:text-orange-500 transition-colors text-sm line-clamp-2">
                        {b.title}
                      </h3>
                    </div>
                    <span className="text-xs font-mono text-muted-foreground/70 mt-3 pt-2 border-t border-border/40 truncate">
                      /blog/{b.slug}
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-border/70 bg-card/40 p-8 text-center text-muted-foreground text-sm space-y-2">
                <BookOpen className="h-8 w-8 mx-auto text-muted-foreground/60" />
                <p>Blog articles can be accessed directly at our blog hub.</p>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-1 text-orange-500 hover:underline font-semibold text-xs"
                >
                  Open Blog Listing
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
