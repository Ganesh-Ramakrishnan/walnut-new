import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Cpu, Layers } from "lucide-react";

const categories = [
  {
    title: "Requirements Intelligence",
    features: [
      {
        name: "Intelligence Hub",
        description:
          "Convert documents into structured Epics, Features, and User Stories instantly.",
        link: "/features/intelligence-hub",
      },
      {
        name: "Code-to-Story",
        description:
          "Turn existing codebases into complete, structured requirements.",
        link: "/features/code-to-story",
      },
      {
        name: "Jira & Azure DevOps Import",
        description:
          "Sync stories and work items without duplicate entry or requirement drift.",
        link: "/features/jira-azure-import",
      },
      {
        name: "Figma Design Import",
        description:
          "Generate user stories directly from Figma screens and user flows.",
        link: "/features/figma-import",
      },
    ],
  },
  {
    title: "Code Generation",
    features: [
      {
        name: "Cloud Agent",
        description:
          "Let AI agents implement stories and create draft pull requests.",
        link: "/features/cloud-agent",
      },
      {
        name: "Auto-Fix Defects from Workboard",
        description:
          "Automatically analyze defects, fix code, and create pull requests.",
        link: "/features/auto-fix-defects",
      },
      {
        name: "VS Code AI Extension",
        description:
          "Analyze code, plan implementations, and launch AI agents from VS Code.",
        link: "/features/vscode-extension",
      },
      {
        name: "External MCP Integration",
        description:
          "Connect GitHub, Figma, databases, and external tools to WalnutAI.",
        link: "/features/mcp-integration",
      },
    ],
  },
  {
    title: "Gap Analysis",
    features: [
      {
        name: "AI-Powered Gap Analysis",
        description:
          "Find missing, incomplete, and outdated implementations automatically.",
        link: "/features/ai-gap-analysis",
      },
    ],
  },
  {
    title: "Test Intelligence",
    features: [
      {
        name: "AI Test Case Generation",
        description:
          "Generate API, UI, and integration test cases from user stories.",
        link: "/features/ai-test-case-generation",
      },
      {
        name: "Smart Test Recording",
        description:
          "Turn user interactions into structured tests without scripting.",
        link: "/features/smart-test-recording",
      },
      {
        name: "Requirement Traceability Matrix (RTM)",
        description:
          "Connect requirements, tests, and defects with automated traceability.",
        link: "/features/requirement-traceability-matrix",
      },
      {
        name: "Test Execution & Reporting",
        description:
          "Execute tests, capture failures, and generate detailed reports.",
        link: "/features/test-execution-reporting",
      },
    ],
  },
  {
    title: "Analytics",
    features: [
      {
        name: "Analytics & LLM Insights",
        description:
          "Monitor testing, defects, productivity, and AI usage in one dashboard.",
        link: "/features/analytics-llm-insights",
      },
    ],
  },
  {
    title: "AI Infrastructure",
    features: [
      {
        name: "Multi-Model AI Configuration",
        description:
          "Use OpenAI, Claude, Gemini, or local AI models with spending controls.",
        link: "/features/multi-model-ai",
      },
    ],
  },
  {
    title: "Security & Compliance",
    features: [
      {
        name: "Role-Based Access Control & Audit Logs",
        description:
          "Manage access with enterprise RBAC and long-term audit logs.",
        link: "/features/rbac-audit-logs",
      },
    ],
  },
];

export default function FeaturesPage() {
  return (
    <div className="space-y-24 bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative pt-10 pb-12 md:pt-16 md:pb-16 flex flex-col items-center justify-center text-center px-4 border-b border-border/40">
        {/* Background blobs */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[300px] md:h-[400px] opacity-10 pointer-events-none blur-[100px] bg-gradient-to-tr from-orange-500 via-orange-400 to-transparent rounded-full" />

        <div className="relative z-10 max-w-4xl mx-auto space-y-6 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-muted/50 text-xs font-medium text-muted-foreground shadow-sm hover:bg-muted transition-colors cursor-pointer">
            <Sparkles className="w-3.5 h-3.5 text-orange-500" />
            <span className="flex-1">
              Discover the complete WalnutAI platform
            </span>
            <ArrowRight className="w-3.5 h-3.5 ml-1 opacity-50" />
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-tight">
            From Requirements to Tests, <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-400">
              Automatically.
            </span>
          </h1>

          <p className="max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed">
            Most teams manage requirements in one tool, build in another, and
            test in a third. WalnutAI connects all three. Upload a document, get
            structured stories, generate code, and automate tests - all in one
            AI-orchestrated loop.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3 pt-3 w-full sm:w-auto">
            <Link
              href="/signup"
              className="inline-flex items-center justify-center h-11 px-8 rounded-full bg-orange-500 text-white text-sm font-semibold hover:bg-orange-600 transition-all shadow-lg hover:shadow-xl w-full sm:w-auto"
            >
              Start Building Free
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
            <Link
              href="#features"
              className="inline-flex items-center justify-center h-11 px-8 rounded-full bg-background border border-border text-foreground text-sm font-semibold hover:bg-muted transition-colors w-full sm:w-auto"
            >
              Explore Features
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 pt-6 text-muted-foreground w-full max-w-2xl">
            <div className="flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-orange-500/70" />
              <span className="text-sm font-medium">
                Requirements Intelligence
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-orange-500/70" />
              <span className="text-sm font-medium">Autonomous Agents</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container max-w-6xl mx-auto px-4 space-y-32 py-16">
        {categories.map((category) => (
          <div key={category.title} className="space-y-10">
            <div className="flex items-start justify-start gap-4 w-full">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground text-left">
                {category.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
              {category.features.map((feature) => (
                <div
                  key={feature.name}
                  className="group relative flex flex-col bg-card rounded-xl border border-border/50 overflow-hidden hover:shadow-2xl hover:shadow-orange-500/20 hover:border-orange-500/60 transition-all duration-500"
                >
                  {/* Top Visual Block */}
                  <div className="relative w-full h-32 overflow-hidden flex flex-col justify-end p-5 text-left bg-zinc-950">
                    {/* Stronger hover gradient */}
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-500/40 via-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Subtle grid pattern background */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808025_1px,transparent_1px),linear-gradient(to_bottom,#80808025_1px,transparent_1px)] bg-[size:14px_24px]" />

                    <div className="relative z-10 w-full min-h-[3.5rem] flex flex-col justify-start">
                      <h3 className="text-transparent bg-clip-text bg-gradient-to-r from-orange-300 to-orange-600 font-bold text-md md:text-lg tracking-tight group-hover:scale-105 transition-transform duration-500 origin-left drop-shadow-sm w-full">
                        {feature.name}
                      </h3>
                    </div>
                  </div>

                  {/* Text Content */}
                  <div className="flex flex-col gap-3 p-5 flex-1 bg-gradient-to-b from-card to-card/50">
                    <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                      {feature.description}
                    </p>

                    <div className="mt-auto pt-3 border-t border-border/50">
                      <Link
                        href={feature.link}
                        className="group/link flex items-center justify-between w-full text-sm font-medium text-foreground hover:text-orange-500 transition-colors"
                      >
                        <span>Explore Feature</span>
                        <div className="w-8 h-8 rounded-full bg-orange-500/10 flex items-center justify-center group-hover/link:bg-orange-500 group-hover/link:text-white transition-all duration-300">
                          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/link:-rotate-45" />
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* CTA Section */}
      <div className="container max-w-6xl mx-auto px-4 pb-24">
        <section className="relative bg-zinc-950 border border-border/50 rounded-3xl p-12 overflow-hidden text-center text-white space-y-8">
          {/* Subtle background glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[800px] h-[400px] bg-orange-500/10 blur-[120px] rounded-full pointer-events-none" />

          <div className="relative z-10 space-y-6">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              Ready to ship with confidence?
            </h2>
            <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              See how WalnutAI connects requirements, code, testing, and
              deployment into one intelligent workflow.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center bg-orange-500 text-white px-8 py-3.5 rounded-full font-semibold hover:bg-orange-600 transition-all shadow-lg shadow-orange-500/20"
              >
                Start Free Trial
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center border border-zinc-700 bg-zinc-900/50 text-white px-8 py-3.5 rounded-full font-semibold hover:bg-zinc-800 transition-colors"
              >
                View Pricing
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
