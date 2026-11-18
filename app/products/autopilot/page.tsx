"use client";

import { AnimatedHeading } from "@/components/AnimatedHeading";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Bot,
  ArrowRight,
  GitPullRequest,
  Activity,
  Code2,
  RefreshCcw,
  LayoutGrid,
  Terminal,
  CheckCircle2,
  Zap,
  FileCode,
  ShieldCheck,
  Search,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

const achieveItems = [
  {
    step: "01",
    title: "Parallel Agent Runs",
    tagline: "Fleet Execution",
    description:
      "Assign multiple stories to isolated agents simultaneously. Implement the sprint's boilerplate overnight while engineers focus on core architecture.",
    icon: LayoutGrid,
    badge: "Concurrency",
    stats: "Up to 24 parallel runs",
  },
  {
    step: "02",
    title: "Live Observability",
    tagline: "WebSocket Stream",
    description:
      "Inspect agent steps in real time via live terminal output-every tool invocation, file read, syntax validation, and token cost breakdown.",
    icon: Terminal,
    badge: "Real-time",
    stats: "Sub-second telemetry",
  },
  {
    step: "03",
    title: "Context & Codebase Mapping",
    tagline: "Pattern Analysis",
    description:
      "Maps your entire repo's AST, directory structure, module boundaries, and conventions first so every file aligns cleanly with existing patterns.",
    icon: Search,
    badge: "AST Mapping",
    stats: "100% pattern alignment",
  },
  {
    step: "04",
    title: "End-to-End Implementation",
    tagline: "Full-Stack Scope",
    description:
      "Creates and updates files across directories, follows your conventions, runs existing tests, and verifies zero breakage before committing.",
    icon: Code2,
    badge: "Multi-file",
    stats: "Zero partial diffs",
  },
  {
    step: "05",
    title: "Automated Draft PRs",
    tagline: "Native Git Delivery",
    description:
      "Pushes clean feature branches (walnut-ai/[story-slug]) and opens draft PRs on GitHub, GitLab, Bitbucket, or Azure DevOps with diff summaries.",
    icon: GitPullRequest,
    badge: "Git Integration",
    stats: "Ready for team review",
  },
  {
    step: "06",
    title: "Auto-Fix PR Feedback",
    tagline: "Review Loop",
    description:
      "Reviewer comments trigger automatic fixes via webhooks. The agent reads feedback, updates code, and pushes fix commits automatically.",
    icon: RefreshCcw,
    badge: "Webhook Loop",
    stats: "Instant turnaround",
  },
];

const capabilities = [
  {
    title: "CRUD & API Endpoints",
    desc: "Scaffolds standard query/mutation handlers, Zod schemas, and DB transactions with zero boilerplate drudgery.",
    badge: "Backend",
    icon: Code2,
    color: "text-orange-500 bg-orange-500/10 border-orange-500/20",
  },
  {
    title: "UI & Form Handlers",
    desc: "Converts story specs into clean, accessible React components with error states and validation.",
    badge: "Frontend",
    icon: LayoutGrid,
    color: "text-blue-500 bg-blue-500/10 border-blue-500/20",
  },
  {
    title: "Automated Unit Tests",
    desc: "Generates Jest, Vitest, or PyTest suites targeting newly created paths with edge-case test coverage.",
    badge: "Testing",
    icon: CheckCircle2,
    color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
  },
  {
    title: "Schema Migrations",
    desc: "Produces Prisma/TypeORM migrations, environment flags, and CI/CD workflow patches seamlessly.",
    badge: "DevOps",
    icon: Zap,
    color: "text-amber-500 bg-amber-500/10 border-amber-500/20",
  },
  {
    title: "PR Review Resolution",
    desc: "Listens to review threads on GitHub/GitLab, addresses feedback, and commits follow-up fixes automatically.",
    badge: "Collaboration",
    icon: RefreshCcw,
    color: "text-purple-500 bg-purple-500/10 border-purple-500/20",
  },
  {
    title: "Ephemeral Sandboxing",
    desc: "Runs every agent in an isolated container. Code is never retained or trained on public models.",
    badge: "Security",
    icon: ShieldCheck,
    color: "text-rose-500 bg-rose-500/10 border-rose-500/20",
  },
];

const gitPlatforms = [
  { name: "GitHub", badge: "Actions & Apps" },
  { name: "GitLab", badge: "Pipelines & Webhooks" },
  { name: "Bitbucket", badge: "Cloud & Data Center" },
  { name: "Azure DevOps", badge: "Repos & Boards" },
];

const faqs = [
  {
    id: "item-1",
    question: "What is an AI code generation agent?",
    answer:
      "An AI code generation agent is an autonomous AI that reads a software requirement, explores your codebase, writes the implementation, and delivers it as a pull request-without human intervention.",
  },
  {
    id: "item-2",
    question: "Does the Cloud Agent modify production code?",
    answer:
      "No. The Cloud Agent creates isolated feature branches (walnut-ai/story-slug) and opens draft pull requests. It never pushes directly to production branches, keeping your team in full control of merges.",
  },
  {
    id: "item-3",
    question: "What Git platforms does WalnutAI support?",
    answer:
      "WalnutAI natively supports GitHub, GitLab, Bitbucket, and Azure DevOps through OAuth, fine-grained tokens, and webhooks.",
  },
  {
    id: "item-4",
    question: "How does Auto-Fix PR work?",
    answer:
      "When reviewers comment on an AI-generated pull request, WalnutAI receives a webhook event. The agent re-analyzes the feedback, updates code, runs tests, and pushes a fix commit directly to the branch.",
  },
  {
    id: "item-5",
    question: "Can multiple agents run concurrently?",
    answer:
      "Yes. You can assign stories to multiple agents simultaneously across your sprint. Each agent runs in its own sandboxed environment with independent compute profiles.",
  },
  {
    id: "item-6",
    question: "What happens if an agent fails or tests don't pass?",
    answer:
      "If the agent encounters an ambiguous requirement or failing test it cannot resolve within policy limits, it halts safely and flags the blocker in a draft PR so developers can step in.",
  },
];

const TerminalAnimation = () => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((s) => (s + 1) % 5);
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  return (
    <Card className="w-full max-w-3xl mx-auto bg-black/95 border-border/50 text-left shadow-2xl backdrop-blur-xl gap-0 py-0 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/10">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <div className="text-xs text-zinc-400 font-mono flex items-center gap-2">
          <Terminal className="w-3.5 h-3.5 text-orange-400" />
          cloud-agent // sprint-worker
        </div>
        <Badge
          variant="outline"
          className="text-[10px] text-emerald-400 border-emerald-500/30 bg-emerald-500/10"
        >
          ● RUNNING
        </Badge>
      </div>

      <CardContent className="p-6 font-mono text-sm min-h-[290px] flex flex-col gap-4 text-zinc-300">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <span className="text-orange-500 font-bold">~</span> $ walnutai agent
          --story JIRA-402
        </motion.div>

        {step >= 1 && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3"
          >
            <Activity className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
            <span>
              <span className="text-orange-400 font-semibold">[Analysis]</span>{" "}
              Mapping AST & repo conventions...
            </span>
          </motion.div>
        )}

        {step >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3"
          >
            <FileCode className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
            <span>
              <span className="text-yellow-400 font-semibold">[Writing]</span>{" "}
              Implemented <code>auth.service.ts</code> &{" "}
              <code>routes/v2/auth.ts</code>
            </span>
          </motion.div>
        )}

        {step >= 3 && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3"
          >
            <ShieldCheck className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
            <span>
              <span className="text-purple-400 font-semibold">[Testing]</span>{" "}
              14/14 unit & integration tests passed.
            </span>
          </motion.div>
        )}

        {step >= 4 && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3 text-emerald-400 bg-emerald-500/10 p-3 rounded-lg border border-emerald-500/20"
          >
            <GitPullRequest className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              <strong>Draft PR #142 opened:</strong>{" "}
              <code>walnut-ai/feat-jira-402</code>
            </span>
          </motion.div>
        )}
      </CardContent>

      <div className="px-6 py-2.5 bg-white/[0.02] border-t border-white/5 flex items-center justify-between text-xs text-zinc-500 font-mono">
        <span>Tokens: 3,420 · Latency: 4.2s</span>
        <span className="text-orange-400 font-semibold">Status: Ready</span>
      </div>
    </Card>
  );
};

export default function AutopilotPage() {
  return (
    <div className="min-h-screen bg-transparent text-foreground overflow-hidden">
      {/* --- HERO SECTION --- */}
      <section className="relative min-h-[calc(100vh-4rem)] lg:min-h-[90vh] py-12 lg:py-0 px-4 sm:px-6 lg:px-8 flex items-center justify-center overflow-hidden">
        <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/15 rounded-full blur-[140px] -z-10 pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-[120px] -z-10 pointer-events-none" />

        <div className="container mx-auto max-w-6xl relative z-10 grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-14 w-full">
          {/* Left Column */}
          <div className="flex flex-col items-start text-left max-w-2xl">
            <Badge
              variant="outline"
              className="mb-5 px-3.5 py-1 text-xs font-semibold border-orange-500/30 bg-orange-500/10 text-orange-600 dark:text-orange-400"
            >
              <Bot className="w-3.5 h-3.5 mr-1.5 text-orange-500" />
              WalnutAI Cloud Agent
            </Badge>

            <AnimatedHeading as="h1" className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-5 leading-[1.1]">
              Assign a Story. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-orange-400 to-amber-500">
                Wake Up to Merged PRs.
              </span>
            </AnimatedHeading>

            <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-8 max-w-xl leading-relaxed">
              While your team sleeps, WalnutAI's Cloud Agent implements stories,
              runs test suites, and opens pull requests autonomously.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-3 mb-6 w-full sm:w-auto">
              <Link href="https://app.walnutai.ai/signup" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="bg-orange-500 hover:bg-orange-600 text-white w-full sm:w-auto h-12 px-7 text-base font-semibold shadow-md shadow-orange-500/20"
                >
                  Start Free Trial
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/pricing" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto h-12 px-7 text-base font-semibold"
                >
                  View Pricing
                </Button>
              </Link>
              <a
                href="https://calendly.com/ankita-d-simplify3x/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Button
                  size="lg"
                  variant="ghost"
                  className="w-full sm:w-auto h-12 px-5 text-sm font-semibold text-muted-foreground hover:text-foreground"
                >
                  Book Demo{" "}
                  <ExternalLink className="w-3.5 h-3.5 ml-1.5 opacity-70" />
                </Button>
              </a>
            </div>

            <p className="text-xs text-muted-foreground">
              Trusted by engineering teams shipping faster with autonomous AI
              agents
            </p>
          </div>

          {/* Right Column - Terminal Card */}
          <div className="w-full flex justify-center lg:justify-end">
            <TerminalAnimation />
          </div>
        </div>
      </section>

      {/* --- STATS SECTION --- */}
      <section className="py-10 border-y border-border/40 bg-muted/10">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="text-center p-6 bg-card/60">
              <div className="text-4xl font-extrabold text-orange-500 mb-1">
                80%
              </div>
              <CardTitle className="text-sm uppercase tracking-wider mb-1 text-foreground/80">
                Predictable Boilerplate
              </CardTitle>
              <CardDescription className="text-xs">
                Handled autonomously overnight so engineers focus on core logic.
              </CardDescription>
            </Card>

            <Card className="text-center p-6 bg-card/60">
              <div className="text-4xl font-extrabold text-foreground mb-1">
                10X
              </div>
              <CardTitle className="text-sm uppercase tracking-wider mb-1 text-foreground/80">
                Faster Cycle Time
              </CardTitle>
              <CardDescription className="text-xs">
                From story assignment directly to an open, tested pull request.
              </CardDescription>
            </Card>

            <Card className="text-center p-6 bg-card/60">
              <div className="text-4xl font-extrabold text-orange-500 mb-1">
                3X
              </div>
              <CardTitle className="text-sm uppercase tracking-wider mb-1 text-foreground/80">
                Stories Shipped
              </CardTitle>
              <CardDescription className="text-xs">
                More sprint backlog cleared without developer burnout.
              </CardDescription>
            </Card>
          </div>
        </div>
      </section>

      {/* --- OVERVIEW STATEMENT --- */}
      <section className="py-16 px-4 text-center">
        <div className="container mx-auto max-w-4xl px-4">
          <Badge
            variant="outline"
            className="mb-4 text-xs font-semibold border-orange-500/20 text-orange-500"
          >
            Sprint Automation
          </Badge>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
            Ship more in every sprint without burning out engineers
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Roughly 80% of sprint development-CRUD operations, API endpoints,
            form handlers, schema updates-follows predictable patterns.
            WalnutAI’s Cloud Agent executes this layer, freeing engineers for
            the 20% requiring human judgment.
          </p>
        </div>
      </section>

      {/* --- 6 KEY PILLARS (Cards Grid) --- */}
      <section className="py-20 sm:py-24 px-4 bg-orange-500 text-white relative overflow-hidden">
        {/* Ambient subtle glow */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-400/25 rounded-full blur-[120px] pointer-events-none -z-0" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-sky-400/20 rounded-full blur-[120px] pointer-events-none -z-0" />

        <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <Badge
              variant="outline"
              className="mb-3 text-xs uppercase tracking-wider text-orange-950 bg-white/90 border-white/40 font-bold"
            >
              Core Capabilities
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-3 text-white">
              How the Cloud Agent Works
            </h2>
            <p className="text-sm sm:text-base text-orange-50/90 max-w-xl mx-auto">
              Autonomous end-to-end execution built for engineering standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {achieveItems.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <Card
                  key={idx}
                  className="p-6 flex flex-col justify-between bg-white text-zinc-900 border-none shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-200"
                >
                  <CardHeader className="p-0 gap-2 mb-4">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-600">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <Badge
                        variant="secondary"
                        className="text-[11px] font-mono bg-orange-50 text-orange-700 border border-orange-200"
                      >
                        {item.badge}
                      </Badge>
                    </div>
                    <span className="text-xs font-bold text-orange-600 tracking-wider uppercase mt-1">
                      STEP {item.step} · {item.tagline}
                    </span>
                    <CardTitle className="text-lg font-bold text-zinc-900">
                      {item.title}
                    </CardTitle>
                    <CardDescription className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                      {item.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="p-0 pt-3 border-t border-zinc-100 flex items-center justify-between text-xs text-zinc-500">
                    <span className="font-medium">{item.stats}</span>
                    <span className="text-orange-600 font-bold">Ready</span>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* --- CODE & PR DUAL SHOWCASE --- */}
      <section className="py-16 px-4 border-t border-border/40">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Showcase 1: Code Generation */}
          <Card className="p-6 sm:p-8 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-500 mb-4">
                <Code2 className="w-5 h-5" />
              </div>
              <Badge
                variant="outline"
                className="mb-2 text-xs text-orange-500 border-orange-500/20"
              >
                Full-Scope Code
              </Badge>
              <CardTitle className="text-2xl font-bold mb-3">
                Implements Features End-to-End
              </CardTitle>
              <CardDescription className="text-sm leading-relaxed mb-4">
                Creates and updates files, follows project conventions, and runs
                unit tests before staging any commit.
              </CardDescription>
              <div className="space-y-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  Preserves existing ESLint, Prettier, and TypeScript configs
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  Auto-generates unit and integration test coverage
                </div>
              </div>
            </div>

            <div className="bg-zinc-950 rounded-xl p-4 border border-zinc-800 font-mono text-xs text-zinc-300">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-zinc-800 text-zinc-500 text-[11px]">
                <span>app/api/auth/refresh/route.ts</span>
                <Badge variant="secondary" className="text-[10px] py-0">
                  Generated
                </Badge>
              </div>
              <div className="space-y-1 text-zinc-400 overflow-x-auto">
                <p>
                  <span className="text-purple-400">import</span>{" "}
                  {"{ NextResponse }"}{" "}
                  <span className="text-purple-400">from</span>{" "}
                  <span className="text-emerald-300">"next/server"</span>;
                </p>
                <p>
                  <span className="text-purple-400">export async function</span>{" "}
                  <span className="text-orange-400">POST</span>(req: Request){" "}
                  {"{"}
                </p>
                <p className="pl-4">
                  <span className="text-purple-400">const</span> {"{ token }"} ={" "}
                  <span className="text-purple-400">await</span> req.json();
                </p>
                <p className="pl-4">
                  <span className="text-purple-400">const</span> session ={" "}
                  <span className="text-purple-400">await</span>{" "}
                  verifySession(token);
                </p>
                <p className="pl-4">
                  <span className="text-purple-400">return</span>{" "}
                  NextResponse.json({"{"} session {"}"});
                </p>
                <p>{"}"}</p>
              </div>
            </div>
          </Card>

          {/* Showcase 2: PR Delivery */}
          <Card className="p-6 sm:p-8 grid md:grid-cols-2 gap-8 items-center">
            <div className="order-last md:order-first bg-zinc-950 rounded-xl p-4 border border-zinc-800">
              <div className="flex items-start gap-3 mb-3">
                <GitPullRequest className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-white">
                    feat: JWT Session Refresh
                  </div>
                  <p className="text-xs text-zinc-400 font-mono">
                    branch: walnut-ai/feat-jira-402 · 4 files (+182, -14)
                  </p>
                </div>
              </div>
              <div className="pt-3 border-t border-zinc-800 space-y-1.5 text-xs text-zinc-300">
                <div className="flex items-center gap-2 text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" /> 14/14 unit tests
                  passing
                </div>
                <div className="flex items-center gap-2 text-orange-400">
                  <RefreshCcw className="w-3.5 h-3.5" /> Auto-Fix PR: Webhook
                  listening
                </div>
              </div>
            </div>

            <div>
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-4">
                <GitPullRequest className="w-5 h-5" />
              </div>
              <Badge
                variant="outline"
                className="mb-2 text-xs text-emerald-500 border-emerald-500/20"
              >
                Draft Pull Requests
              </Badge>
              <CardTitle className="text-2xl font-bold mb-3">
                Opens PRs & Handles Review Iterations
              </CardTitle>
              <CardDescription className="text-sm leading-relaxed mb-4">
                Pushes isolated branches and opens draft PRs. Reviewer comments
                trigger automatic fixes directly to the branch.
              </CardDescription>
              <div className="space-y-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  Never pushes directly to production branches
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  Auto-Fix resolves minor code review rounds automatically
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* --- CAPABILITIES GRID --- */}
      <section className="py-20 sm:py-24 px-4 border-t border-border/40 bg-gradient-to-b from-orange-500/[0.03] via-background to-muted/20 relative overflow-hidden">
        {/* Subtle ambient lighting */}
        <div className="absolute top-1/3 left-10 w-96 h-96 bg-orange-500/[0.05] rounded-full blur-[140px] pointer-events-none -z-0" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-500/[0.04] rounded-full blur-[130px] pointer-events-none -z-0" />

        <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge
              variant="outline"
              className="mb-3 text-xs uppercase tracking-wider text-orange-500 border-orange-500/20"
            >
              Full Stack Coverage
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
              Scope of <span className="text-orange-500">Automation</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              Production-ready engineering tasks the Cloud Agent handles
              autonomously.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {capabilities.map((cap, idx) => {
              const IconComponent = cap.icon;
              return (
                <Card
                  key={idx}
                  className="p-6 bg-transparent/80 backdrop-blur-sm border-border/60 hover:border-orange-500/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
                >
                  <CardHeader className="p-0 gap-3 mb-3">
                    <div className="flex items-center justify-between">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-transform duration-300 group-hover:scale-110 ${cap.color}`}
                      >
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <Badge
                        variant="secondary"
                        className="text-[11px] font-medium tracking-wide uppercase px-2.5 py-0.5"
                      >
                        {cap.badge}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg font-bold text-foreground group-hover:text-orange-500 transition-colors">
                      {cap.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                      {cap.desc}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* --- PLATFORMS --- */}
      <section className="py-12 border-t border-border/40">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-bold">
                Compatible With Your Git Provider
              </h3>
              <p className="text-xs text-muted-foreground">
                Connects seamlessly via OAuth and secure webhooks.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full md:w-auto">
              {gitPlatforms.map((plat, idx) => (
                <Card
                  key={idx}
                  className="p-3 text-center min-w-[130px] bg-card/60"
                >
                  <p className="font-semibold text-xs text-foreground">
                    {plat.name}
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    {plat.badge}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-20 px-4 border-t border-border/40 text-center bg-muted/20">
        <div className="container mx-auto max-w-3xl px-4">
          <Badge
            variant="outline"
            className="mb-4 text-xs font-semibold border-orange-500/20 text-orange-500"
          >
            <Zap className="w-3.5 h-3.5 mr-1" /> Ready to Clear Your Backlog?
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Ready to Ship With Confidence?
          </h2>
          <p className="text-base text-muted-foreground mb-8 max-w-xl mx-auto">
            Connect requirements, code, testing, and deployment into one
            intelligent workflow.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="https://app.walnutai.ai/signup" className="w-full sm:w-auto">
              <Button
                size="lg"
                className="bg-orange-500 hover:bg-orange-600 text-white w-full sm:w-auto h-12 px-8 font-semibold"
              >
                Start Free Trial
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/pricing" className="w-full sm:w-auto">
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto h-12 px-8 font-semibold"
              >
                View Pricing
              </Button>
            </Link>
            <a
              href="https://calendly.com/ankita-d-simplify3x/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <Button
                size="lg"
                variant="ghost"
                className="w-full sm:w-auto h-12 px-6 font-semibold text-muted-foreground hover:text-foreground"
              >
                Book a Demo
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* --- SHADCN ACCORDION FAQ SECTION --- */}
      <section className="py-20 px-4 border-t border-border/40">
        <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <Badge
              variant="outline"
              className="mb-2 text-xs font-semibold border-orange-500/20 text-orange-500"
            >
              FAQ
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-muted-foreground">
              Everything you need to know about the WalnutAI Cloud Agent.
            </p>
          </div>

          <Accordion className="w-full border rounded-xl p-2 bg-card">
            {faqs.map((faq) => (
              <AccordionItem key={faq.id} value={faq.id} className="px-4">
                <AccordionTrigger className="text-left text-sm sm:text-base font-semibold py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </div>
  );
}
