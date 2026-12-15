"use client";

import { AnimatedHeading } from "@/components/AnimatedHeading";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Database,
  RefreshCcw,
  CheckCircle2,
  Workflow,
  LayoutTemplate,
  GitMerge,
  Server,
  Cloud,
  Check,
  Link as LinkIcon,
  ExternalLink,
  Zap,
  Flame,
  ShieldCheck,
  Layers,
  Sparkles,
  GitBranch,
  Sliders,
  Table,
  Cpu,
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

const syncPillars = [
  {
    step: "01",
    title: "Import With Full Field Mapping",
    tagline: "Not Just Titles",
    description:
      "WalnutAI maps Jira and Azure DevOps fields-epics, stories, acceptance criteria, priority, labels, assignees, and custom fields-into WalnutAI’s hierarchy without stripping rich context.",
    icon: LayoutTemplate,
    badge: "Full Field Mapping",
    stats: "Epics, criteria & custom fields",
  },
  {
    step: "02",
    title: "Bidirectional Real-Time Sync",
    tagline: "Zero Status Drift",
    description:
      "When a story updates in Jira, WalnutAI reflects the change instantly. When test results or coverage data changes in WalnutAI, the linked Jira or Azure item stays current via webhooks.",
    icon: RefreshCcw,
    badge: "2-Way Webhooks",
    stats: "Sub-second synchronization",
  },
  {
    step: "03",
    title: "Preserve Existing Team Workflows",
    tagline: "Zero Disruption",
    description:
      "Teams don't change how they write stories or manage sprints. WalnutAI adds gap analysis, test generation, and traceability on top-your existing Jira process stays 100% as is.",
    icon: Workflow,
    badge: "Zero Process Change",
    stats: "Fits in, not over",
  },
  {
    step: "04",
    title: "Deep Custom Field Extensibility",
    tagline: "Custom Schema Support",
    description:
      "Map unique internal priority matrixes, compliance tags, release stages, and custom sprint attributes directly into WalnutAI’s requirement hierarchy.",
    icon: Sliders,
    badge: "Schema Flexibility",
    stats: "100% schema alignment",
  },
  {
    step: "05",
    title: "Granular Issue Hierarchy Preservation",
    tagline: "Epics to Sub-tasks",
    description:
      "Maintains the full structural relationship: Themes &rarr; Epics &rarr; User Stories &rarr; Tasks &rarr; Sub-tasks. Retain parent-child relationships across all project boards.",
    icon: Layers,
    badge: "Structural Tree",
    stats: "Complete issue hierarchy",
  },
  {
    step: "06",
    title: "Automated Traceability & Status Rollup",
    tagline: "Live Audit Trail",
    description:
      "Tracks test coverage, automated PR links, defect reports, and acceptance criteria verification directly inside your Jira and Azure DevOps story view.",
    icon: ShieldCheck,
    badge: "Full Traceability",
    stats: "Automated audit readiness",
  },
];

const lifecycleSteps = [
  {
    num: "1",
    phase: "Connect",
    title: "OAuth & API Auth",
    desc: "Connect Jira Cloud/Server or Azure DevOps with read-write scopes in under 2 minutes.",
    icon: LinkIcon,
  },
  {
    num: "2",
    phase: "Map",
    title: "Custom Field Mapping",
    desc: "Map epics, criteria, priorities, issue types, and custom enterprise metadata fields.",
    icon: Sliders,
  },
  {
    num: "3",
    phase: "Sync",
    title: "Initial Import & Webhooks",
    desc: "Imports active backlogs and configures real-time bidirectional webhook event listeners.",
    icon: RefreshCcw,
  },
  {
    num: "4",
    phase: "Enhance",
    title: "AI Analysis & Testing",
    desc: "WalnutAI generates gap analyses, BDD test suites, and implementation tasks automatically.",
    icon: Sparkles,
  },
  {
    num: "5",
    phase: "Feedback",
    title: "Bidirectional Writeback",
    desc: "Pushes test passes, coverage stats, and Cloud Agent PR links back into Jira tickets.",
    icon: CheckCircle2,
  },
];

const syncCapabilities = [
  {
    title: "Jira Cloud & Data Center",
    desc: "Complete native integration for both Atlassian Jira Cloud and enterprise on-premise Jira Data Center instances.",
    badge: "Atlassian",
    icon: Cloud,
    color: "text-blue-500 bg-blue-500/10 border-blue-500/20",
  },
  {
    title: "Azure DevOps Boards & Repos",
    desc: "Bi-directional work item mapping for Azure Boards (Agile, Scrum, CMMI, and custom process templates).",
    badge: "Microsoft",
    icon: LayoutTemplate,
    color: "text-sky-500 bg-sky-500/10 border-sky-500/20",
  },
  {
    title: "Bidirectional Status Synchronization",
    desc: "Transition statuses automatically when WalnutAI tests pass or when Cloud Agent pull requests merge.",
    badge: "Automation",
    icon: RefreshCcw,
    color: "text-orange-500 bg-orange-500/10 border-orange-500/20",
  },
  {
    title: "Custom Field & Metadata Mapping",
    desc: "Retain organization-specific tags, component categories, environments, and sprint estimation points.",
    badge: "Flexibility",
    icon: Sliders,
    color: "text-purple-500 bg-purple-500/10 border-purple-500/20",
  },
  {
    title: "Live Coverage Rollup in Jira",
    desc: "View automated test run results, test suites, and gap analysis scores directly inside Jira ticket widgets.",
    badge: "Visibility",
    icon: Layers,
    color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
  },
  {
    title: "Enterprise Token & Role Security",
    desc: "Operates with least-privilege token access, SOC 2 compliance standards, and end-to-end encrypted payloads.",
    badge: "Security",
    icon: ShieldCheck,
    color: "text-rose-500 bg-rose-500/10 border-rose-500/20",
  },
];

const supportedDevOps = [
  { name: "Jira Cloud", badge: "Atlassian Cloud & REST API" },
  { name: "Jira Data Center", badge: "On-Premise & Enterprise" },
  { name: "Azure DevOps", badge: "Boards, Repos & Pipelines" },
  { name: "GitHub Issues", badge: "Milestones & Projects" },
];

const faqs = [
  {
    id: "item-1",
    question: "Does WalnutAI support both Jira and Azure DevOps?",
    answer:
      "Yes. WalnutAI imports work items from both Jira (Cloud and Server / Data Center) and Azure DevOps with full field mapping. Both platforms support bidirectional sync so updates flow continuously in both directions.",
  },
  {
    id: "item-2",
    question: "Will importing stories into WalnutAI affect my Jira workflow?",
    answer:
      "No, it won't disrupt your workflow at all. Your team can continue using Jira exactly as they do today. WalnutAI simply reads from it and syncs test results, gap analyses, and AI implementation PRs back without altering your established processes.",
  },
  {
    id: "item-3",
    question: "Can I map custom Jira fields to WalnutAI?",
    answer:
      "Absolutely. We support full custom field mapping, so your specific priorities, environment tags, estimation points, and custom metadata are seamlessly transferred over to WalnutAI.",
  },
  {
    id: "item-4",
    question: "How does bidirectional sync work?",
    answer:
      "We use secure webhooks and event listeners to ensure real-time synchronization. Changes made in Jira are immediately reflected in WalnutAI, and test statuses or generated insights in WalnutAI are pushed back to the corresponding Jira ticket automatically.",
  },
  {
    id: "item-5",
    question: "Do I need to re-import stories every time there’s a change?",
    answer:
      "No manual re-importing is necessary. Once you set up the integration, WalnutAI's bidirectional sync runs automatically in the background, keeping both platforms perfectly aligned without manual double-entry.",
  },
  {
    id: "item-6",
    question: "Can WalnutAI Cloud Agent implement stories directly from Jira?",
    answer:
      "Yes! Once imported, any Jira story or Azure work item can be assigned directly to WalnutAI's Cloud Agent to write code, execute tests, and open a draft pull request automatically.",
  },
];

const SyncAnimation = () => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((s) => (s + 1) % 5);
    }, 2500);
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
        <div className="mx-auto text-xs text-zinc-400 font-mono flex items-center gap-2">
          <RefreshCcw className="w-3.5 h-3.5 text-orange-400" />
          jira-azure-sync // WAL-Sprint-14
        </div>
        <Badge
          variant="outline"
          className="text-[10px] text-emerald-400 border-emerald-500/30 bg-emerald-500/10"
        >
          ● 2-WAY SYNC
        </Badge>
      </div>

      <CardContent className="p-6 font-mono text-sm min-h-[290px] flex flex-col gap-4 text-zinc-300">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <span className="text-orange-500 font-bold">~</span> $ walnutai sync
          --provider jira --project WAL
        </motion.div>

        {step >= 1 && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3"
          >
            <Cloud className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>
              <span className="text-amber-400 font-semibold">[Connecting]</span>{" "}
              Authenticated with Jira Cloud & Azure DevOps...
            </span>
          </motion.div>
        )}

        {step >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3"
          >
            <LayoutTemplate className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
            <span>
              <span className="text-orange-400 font-semibold">[Mapping]</span>{" "}
              Preserving custom fields, epics, priorities & criteria...
            </span>
          </motion.div>
        )}

        {step >= 3 && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3"
          >
            <RefreshCcw className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
            <span>
              <span className="text-yellow-400 font-semibold">[Syncing]</span>{" "}
              Imported 142 stories & 18 epics. Webhooks active.
            </span>
          </motion.div>
        )}

        {step >= 4 && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3 text-emerald-400 bg-emerald-500/10 p-3 rounded-lg border border-emerald-500/20"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              <strong>Success!</strong> Bidirectional sync established. 0 drift
              detected.
            </span>
          </motion.div>
        )}
      </CardContent>

      <div className="px-6 py-2.5 bg-white/[0.02] border-t border-white/5 flex items-center justify-between text-xs text-zinc-500 font-mono">
        <span>Drift: 0% · Latency: 120ms</span>
        <span className="text-orange-400 font-semibold">
          Status: Synchronized
        </span>
      </div>
    </Card>
  );
};

export default function JiraAndAzurePage() {
  return (
    <div className="min-h-screen bg-transparent text-foreground overflow-hidden">
      {/* --- HERO SECTION (Viewport Fitting) --- */}
      <section className="relative min-h-[calc(100vh-4rem)] lg:min-h-[90vh] py-12 lg:py-0 px-4 sm:px-6 lg:px-8 flex items-center justify-center overflow-hidden">
        <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-600/15 rounded-full blur-[140px] -z-10 pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[120px] -z-10 pointer-events-none" />

        <div className="container mx-auto max-w-6xl relative z-10 grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-14 w-full">
          {/* Left Column */}
          <div className="flex flex-col items-start text-left max-w-2xl">
            <Badge
              variant="outline"
              className="mb-5 px-3.5 py-1 text-xs font-semibold border-orange-500/30 bg-orange-500/10 text-orange-600 dark:text-orange-400"
            >
              <LinkIcon className="w-3.5 h-3.5 mr-1.5 text-orange-500" />
              Jira & Azure DevOps Integration
            </Badge>

            <AnimatedHeading as="h1" className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-5 leading-[1.1]">
              Sync Stories Automatically. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-orange-400 to-amber-500 drop-shadow-sm">
                Your Stories Are Already There.
              </span>
            </AnimatedHeading>

            <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-8 max-w-xl leading-relaxed">
              Import user stories and work items from Jira or Azure DevOps with
              custom field mapping and bidirectional sync. No double-entry, no
              drift between tools.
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
                  className="w-full sm:w-auto h-12 px-7 text-base font-semibold border-border hover:bg-muted"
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
              Trusted by teams who refuse to manage requirements in two places
            </p>
          </div>

          {/* Right Column - Terminal */}
          <div className="w-full flex justify-center lg:justify-end">
            <SyncAnimation />
          </div>
        </div>
      </section>

      {/* --- STATS SECTION --- */}
      <section className="py-10 border-y border-border/40 bg-muted/10">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="text-center p-6 bg-card/60">
              <div className="text-4xl font-extrabold text-orange-500 mb-1">
                0
              </div>
              <CardTitle className="text-sm uppercase tracking-wider mb-1 text-foreground/80">
                Stories Re-entered
              </CardTitle>
              <CardDescription className="text-xs">
                Everything imports with complete field mapping and structural
                hierarchy.
              </CardDescription>
            </Card>

            <Card className="text-center p-6 bg-card/60">
              <div className="text-4xl font-extrabold text-foreground mb-1">
                2-way
              </div>
              <CardTitle className="text-sm uppercase tracking-wider mb-1 text-foreground/80">
                Bidirectional Sync
              </CardTitle>
              <CardDescription className="text-xs">
                Keeps status, updates, test results, and stories aligned
                automatically.
              </CardDescription>
            </Card>

            <Card className="text-center p-6 bg-card/60">
              <div className="text-4xl font-extrabold text-orange-500 mb-1">
                100%
              </div>
              <CardTitle className="text-sm uppercase tracking-wider mb-1 text-foreground/80">
                Workflow Preserved
              </CardTitle>
              <CardDescription className="text-xs">
                Jira stays your source of truth while WalnutAI adds the AI
                intelligence layer.
              </CardDescription>
            </Card>
          </div>
        </div>
      </section>

      {/* --- OVERVIEW STATEMENT --- */}
      <section className="py-16 px-4 bg-orange-500 text-center">
        <div className="container mx-auto max-w-4xl px-4">
          <Badge
            variant="outline"
            className="mb-4 text-xs font-semibold text-white"
          >
            <Flame className="w-3.5 h-3.5 mr-1" /> Unified Backlog
          </Badge>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
            Stop maintaining the same story in two different tools
          </h2>
          <p className="text-base sm:text-lg text-white leading-relaxed max-w-5xl mx-auto">
            The average engineering team already has requirements in Jira or
            Azure DevOps. Adding an AI or test management platform shouldn't
            mean re-entering everything from scratch or accepting that the two
            systems will drift apart within a week. WalnutAI imports your work
            items with full field mapping and keeps them synchronized
            bidirectionally.
          </p>
        </div>
      </section>

      {/* --- 6 KEY PILLARS (Bento Grid) --- */}
      <section className="py-16 px-4 border-t border-border/40 bg-muted/20">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge
              variant="outline"
              className="mb-3 text-xs uppercase tracking-wider text-orange-500 border-orange-500/20"
            >
              Integration Architecture
            </Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-3">
              How the <span className="text-orange-500">Sync Engine</span> Works
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              Deep, bidirectional synchronization designed for enterprise ticket
              governance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {syncPillars.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <Card
                  key={idx}
                  className="p-6 flex flex-col justify-between hover:border-orange-500/40 transition-all hover:shadow-md"
                >
                  <CardHeader className="p-0 gap-2 mb-4">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-500">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <Badge
                        variant="outline"
                        className="text-[11px] font-mono"
                      >
                        {item.badge}
                      </Badge>
                    </div>
                    <span className="text-xs font-bold text-orange-500 tracking-wider uppercase mt-1">
                      STEP {item.step} · {item.tagline}
                    </span>
                    <CardTitle className="text-lg font-bold">
                      {item.title}
                    </CardTitle>
                    <CardDescription className="text-xs sm:text-sm leading-relaxed">
                      {item.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="p-0 pt-3 border-t border-border/40 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{item.stats}</span>
                    <span className="text-orange-500 font-medium">Ready</span>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* --- DUAL SHOWCASE: Field Mapping & Real-time Webhooks --- */}
      <section className="py-16 px-4 border-t border-border/40">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Showcase 1: Custom Field Mapping */}
          <Card className="p-6 sm:p-8 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-500 mb-4">
                <LayoutTemplate className="w-5 h-5" />
              </div>
              <Badge
                variant="outline"
                className="mb-2 text-xs text-orange-500 border-orange-500/20"
              >
                Complete Field Ingestion
              </Badge>
              <CardTitle className="text-2xl font-bold mb-3">
                Import Stories With Full Field Mapping
              </CardTitle>
              <CardDescription className="text-sm leading-relaxed mb-4">
                Never settle for just a title and description. WalnutAI maps
                epics, acceptance criteria, story points, custom drop-downs, and
                reviewer assignees straight into your workspace.
              </CardDescription>
              <div className="space-y-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  Preserves Jira custom issue types and sub-task links
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  Maintains original story assignees, sprint iterations, and
                  tags
                </div>
              </div>
            </div>

            <div className="bg-zinc-950 rounded-xl p-4 border border-zinc-800 font-mono text-xs text-zinc-300">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-zinc-800 text-zinc-500 text-[11px]">
                <span>jira-connector/field-map.json</span>
                <Badge variant="secondary" className="text-[10px] py-0">
                  Mapped
                </Badge>
              </div>
              <div className="space-y-1 text-zinc-400 overflow-x-auto">
                <p>{"{"}</p>
                <p className="pl-4">
                  "jiraIssue":{" "}
                  <span className="text-emerald-300">"WAL-402"</span>,
                </p>
                <p className="pl-4">
                  "epicLink":{" "}
                  <span className="text-emerald-300">"Authentication-v2"</span>,
                </p>
                <p className="pl-4">
                  "acceptanceCriteria":{" "}
                  <span className="text-yellow-300">
                    ["Given valid JWT...", "When expired..."]
                  </span>
                  ,
                </p>
                <p className="pl-4">"customFields": {"{"}</p>
                <p className="pl-8">
                  "complianceTier":{" "}
                  <span className="text-emerald-300">"SOC2_Type_II"</span>,
                </p>
                <p className="pl-8">
                  "targetSprint":{" "}
                  <span className="text-emerald-300">"Sprint-14"</span>
                </p>
                <p className="pl-4">{"}"},</p>
                <p className="pl-4">
                  "syncStatus":{" "}
                  <span className="text-emerald-400">"CONNECTED"</span>
                </p>
                <p>{"}"}</p>
              </div>
            </div>
          </Card>

          {/* Showcase 2: Bidirectional Webhook Sync */}
          <Card className="p-6 sm:p-8 grid md:grid-cols-2 gap-8 items-center">
            <div className="order-last md:order-first bg-zinc-950 rounded-xl p-4 border border-zinc-800">
              <div className="flex items-start gap-3 mb-3">
                <RefreshCcw className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-white">
                    WAL-402: Refresh Token Controller
                  </div>
                  <p className="text-xs text-zinc-400 font-mono">
                    Synced with Jira Cloud &middot; Status: In Progress &rarr;
                    Testing
                  </p>
                </div>
              </div>
              <div className="pt-3 border-t border-zinc-800 space-y-1.5 text-xs text-zinc-300">
                <div className="flex items-center gap-2 text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" /> WalnutAI Test
                  Coverage: 14/14 automated tests passed
                </div>
                <div className="flex items-center gap-2 text-blue-400">
                  <GitBranch className="w-3.5 h-3.5" /> Linked PR #142 created
                  by WalnutAI Cloud Agent
                </div>
                <div className="flex items-center gap-2 text-zinc-400">
                  <Check className="w-3.5 h-3.5 text-emerald-400" /> Jira story
                  status updated automatically to "In Review"
                </div>
              </div>
            </div>

            <div>
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-4">
                <RefreshCcw className="w-5 h-5" />
              </div>
              <Badge
                variant="outline"
                className="mb-2 text-xs text-emerald-500 border-emerald-500/20"
              >
                Bidirectional Sync
              </Badge>
              <CardTitle className="text-2xl font-bold mb-3">
                Both Systems Stay Aligned Automatically
              </CardTitle>
              <CardDescription className="text-sm leading-relaxed mb-4">
                When you edit a story in Jira, WalnutAI reflects the updates
                immediately. When WalnutAI creates tests or opens a PR, status
                and metrics write back to Jira without manual effort.
              </CardDescription>
              <div className="space-y-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  Instant webhook feedback eliminates status meetings
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  Jira remains the executive source of truth
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* --- LIFECYCLE PIPELINE (5 Phases) --- */}
      <section className="py-20 sm:py-28 px-4 border-t border-border/40 bg-gradient-to-b from-muted/30 via-background to-muted/10 relative overflow-hidden">
        {/* Subtle ambient lighting */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-orange-500/[0.04] rounded-full blur-[140px] pointer-events-none -z-0" />

        <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge
              variant="outline"
              className="mb-3 text-xs uppercase tracking-wider text-orange-500 border-orange-500/20"
            >
              <Workflow className="w-3.5 h-3.5 mr-1" /> End-to-End Pipeline
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
              From Jira Story to Tested Code in{" "}
              <span className="text-orange-500">5 Steps</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              A transparent, deterministic integration pipeline preserving
              enterprise governance.
            </p>
          </div>

          {/* Connected Process Flow */}
          <div className="relative">
            {/* Desktop Horizontal Connecting Track */}
            <div className="hidden lg:block absolute top-[25px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-orange-500/20 via-orange-500/50 to-orange-500/20 -z-0" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
              {lifecycleSteps.map((step, idx) => {
                const StepIcon = step.icon;
                return (
                  <div
                    key={idx}
                    className="flex flex-col items-center text-center group"
                  >
                    {/* Stepper Node */}
                    <div className="relative mb-5 flex items-center justify-center">
                      <div className="w-[52px] h-[52px] rounded-2xl bg-background border-2 border-orange-500/30 group-hover:border-orange-500 shadow-md group-hover:shadow-orange-500/20 transition-all duration-300 flex items-center justify-center text-orange-500 group-hover:scale-110">
                        <StepIcon className="w-6 h-6" />
                      </div>
                      <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-orange-500 text-white font-mono text-[11px] font-bold flex items-center justify-center shadow-sm">
                        {step.num}
                      </span>
                    </div>

                    {/* Step Card */}
                    <Card className="w-full h-full p-5 bg-transparent/80 backdrop-blur-sm border-border/60 group-hover:border-orange-500/30 transition-all duration-300 group-hover:shadow-lg flex flex-col justify-between text-left">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-orange-500 font-bold block mb-1">
                          Phase {step.num} · {step.phase}
                        </span>
                        <CardTitle className="text-base font-bold mb-2 text-foreground group-hover:text-orange-500 transition-colors">
                          {step.title}
                        </CardTitle>
                        <CardDescription className="text-xs leading-relaxed text-muted-foreground">
                          {step.desc}
                        </CardDescription>
                      </div>

                      <div className="pt-3 mt-4 border-t border-border/40 flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                        <span>Step 0{step.num}/05</span>
                        <span className="text-emerald-500 font-semibold flex items-center gap-1">
                          ● 2-Way Sync
                        </span>
                      </div>
                    </Card>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* --- CAPABILITIES GRID --- */}
      <section className="py-20 sm:py-24 px-4 border-t border-border/40 bg-gradient-to-b from-blue-500/[0.03] via-background to-muted/20 relative overflow-hidden">
        {/* Subtle ambient lighting */}
        <div className="absolute top-1/3 left-10 w-96 h-96 bg-blue-500/[0.05] rounded-full blur-[140px] pointer-events-none -z-0" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-orange-500/[0.04] rounded-full blur-[130px] pointer-events-none -z-0" />

        <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge
              variant="outline"
              className="mb-3 text-xs uppercase tracking-wider text-orange-500 border-orange-500/20"
            >
              Enterprise Integration Scope
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
              Built for{" "}
              <span className="text-orange-500">
                Enterprise Backlog Topologies
              </span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              Deep, bi-directional sync architectures configured for strict
              governance and multi-project environments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {syncCapabilities.map((cap, idx) => {
              const IconComp = cap.icon;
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
                        <IconComp className="w-5 h-5" />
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

      {/* --- SUPPORTED PLATFORMS --- */}
      <section className="py-12 border-t border-border/40 bg-muted/10">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-bold">Supported Issue Trackers</h3>
              <p className="text-xs text-muted-foreground">
                Connect via OAuth or fine-grained tokens with zero
                infrastructure overhead.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full md:w-auto">
              {supportedDevOps.map((devops, idx) => (
                <Card
                  key={idx}
                  className="p-3 text-center min-w-[130px] bg-card/60"
                >
                  <p className="font-semibold text-xs text-foreground">
                    {devops.name}
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    {devops.badge}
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
            <Zap className="w-3.5 h-3.5 mr-1" /> Connect in 2 Minutes
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Ready to Ship With Confidence?
          </h2>
          <p className="text-base text-muted-foreground mb-8 max-w-xl mx-auto">
            See how WalnutAI connects requirements, code, testing, and
            deployment into one intelligent workflow.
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
              Everything you need to know about our Jira and Azure DevOps
              integrations.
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
