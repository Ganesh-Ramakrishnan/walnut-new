"use client";

import { AnimatedHeading } from "@/components/AnimatedHeading";
import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Database,
  RefreshCw,
  Workflow,
  GitBranch,
  Layers,
  CheckCircle2,
  FileCheck2,
  Share2,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

const achieveItems = [
  {
    kicker: "01",
    title: "Complete Field Mapping",
    description:
      "Maps epics, user stories, acceptance criteria, priority, assignees, labels, and custom organizational fields without stripping context.",
    icon: Database,
  },
  {
    kicker: "02",
    title: "Real-Time Bidirectional Sync",
    description:
      "When tickets change in Jira or Azure DevOps, WalnutAI syncs instantly. When test results change in WalnutAI, tickets update automatically.",
    icon: RefreshCw,
  },
  {
    kicker: "03",
    title: "Zero Workflow Disruption",
    description:
      "Teams continue working in their established Jira or Azure DevOps boards without learning new ticket management processes.",
    icon: Workflow,
  },
  {
    kicker: "04",
    title: "Two-Way Traceability Links",
    description:
      "Links Jira tickets to code commits, pull requests, automated test cases, and gap analysis reports in a single connected graph.",
    icon: Share2,
  },
];

const faqs = [
  {
    question: "Does WalnutAI support both Jira Cloud and Data Center / Server?",
    answer:
      "Yes. WalnutAI supports Jira Cloud, Jira Server / Data Center, and Azure DevOps (both cloud and self-hosted instances).",
  },
  {
    question: "Will importing stories alter our existing Jira workflow?",
    answer:
      "No. WalnutAI acts as a downstream intelligence layer. Your sprint planning, board columns, and workflow rules remain completely unchanged.",
  },
  {
    question: "Can we map custom Jira and Azure DevOps fields?",
    answer:
      "Yes. Custom fields such as story points, risk scores, sprint iterations, and custom team tags can be mapped during integration setup.",
  },
  {
    question: "How does bidirectional synchronization operate?",
    answer:
      "Webhooks and REST APIs trigger immediate two-way updates whenever stories, status transitions, test results, or defect links change.",
  },
];

export default function JiraAzureImportPage() {
  const syncItems = [
    {
      platform: "Jira Software (Cloud & Server)",
      ticket: "PROJ-1048: User Authentication MFA",
      status: "Synced & Active",
      statusColor: "text-emerald-500 border-emerald-500/30 bg-emerald-500/10",
      fields: [
        "Epic: Identity & Access Management",
        "Acceptance Criteria: 4 Given-When-Then rules mapped",
        "Story Points: 5 | Priority: High | Assignee: Synced",
      ],
      impact: "Linked to 6 Playwright tests & 1 active Cloud Agent branch",
    },
    {
      platform: "Azure DevOps Work Items",
      ticket: "WI-412: Microservice Payment Gateway Retry",
      status: "Synced & Active",
      statusColor: "text-emerald-500 border-emerald-500/30 bg-emerald-500/10",
      fields: [
        "Area Path: Backend\\Billing\\Stripe",
        "State: In Progress | Iteration: Sprint 42",
        "Custom Field 'Compliance Level': SOC2 Type II",
      ],
      impact: "Test coverage verified at 100% via automated test runs",
    },
    {
      platform: "Bidirectional Defect Sync",
      ticket: "BUG-88: Token Expired Error Handling",
      status: "Auto-Updated on PR Merge",
      statusColor: "text-blue-500 border-blue-500/30 bg-blue-500/10",
      fields: [
        "Origin: Failing Nightly Regression Run #312",
        "Automated Fix: PR #104 merged into master",
        "Status: Transitioned from In Progress to Done",
      ],
      impact: "Zero manual ticket update required by development team",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-foreground overflow-hidden">
      <main className="flex-1">
        {/* --- Hero Section --- */}
        <section className="relative min-h-[90dvh] pt-20 pb-16 px-4 flex justify-center items-center">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[400px] md:h-[600px] opacity-20 pointer-events-none blur-[100px] bg-gradient-to-tr from-orange-600/40 via-orange-500/20 to-amber-500/40 rounded-full" />

          <div className="container relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-12 items-center">
            {/* Left Column: Copy & CTAs */}
            <div className="flex flex-col items-start text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 text-orange-500 text-xs sm:text-sm font-bold tracking-wider uppercase border border-orange-500/20 mb-6">
                Jira & Azure DevOps Import
              </div>

              <AnimatedHeading as="h1" className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 text-foreground leading-[1.1]">
                Your Stories in Jira.{" "}
                <span className="text-orange-500">Supercharged by AI.</span>
              </AnimatedHeading>

              <p className="text-lg text-foreground/60 max-w-2xl mb-8 leading-relaxed">
                Import user stories with full custom field mapping and bidirectional sync.
                No double-entry, no status drift, and zero workflow disruption.
              </p>

              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 mb-8 w-full sm:w-auto">
                <Link
                  href="https://app.walnutai.ai/signup"
                  className="inline-flex w-full sm:w-auto items-center justify-center px-8 py-4 rounded-full bg-orange-500 text-white font-semibold text-lg hover:bg-orange-600 hover:-translate-y-0.5 transition-all shadow-lg shadow-orange-500/25"
                >
                  Start Free Trial
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex w-full sm:w-auto items-center justify-center px-8 py-4 rounded-full bg-background border border-border text-foreground font-semibold text-lg hover:bg-muted transition-colors"
                >
                  View Pricing
                </Link>
              </div>
            </div>

            {/* Right Column: Stats Section */}
            <div className="relative flex flex-col w-full h-full justify-center lg:pl-10 group mt-8 lg:mt-0">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] sm:w-[95%] aspect-square rounded-full bg-[conic-gradient(from_0deg,#c2410c,#f97316,#000000,#c2410c)] animate-[spin_4s_linear_infinite] blur-[60px] pointer-events-none"></div>

              <div className="relative grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-8 w-full p-2 sm:p-8 bg-black/40 backdrop-blur-3xl rounded-[32px] border border-white/10 shadow-2xl">
                <div className="col-span-2 flex flex-col items-start text-left pb-6 sm:pb-8 border-b border-white/10">
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2 sm:mb-3">
                    2-Way
                  </div>
                  <div className="text-xs sm:text-sm uppercase tracking-wider text-white/80 font-semibold mb-1">
                    BIDIRECTIONAL WORKBOARD SYNC
                  </div>
                  <div className="text-xs sm:text-sm text-white/60">
                    Changes reflect across both platforms in real time
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    0
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Duplicate entries required
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    100%
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Custom field compatibility
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- Rapid ROI / Problem vs Solution Section --- */}
        <section className="py-20 sm:py-24 px-4 bg-orange-500 text-white relative overflow-hidden">
          <div className="absolute top-0 right-1/4 w-[500px] h-[400px] bg-orange-400/25 rounded-full blur-[120px] pointer-events-none -z-0" />
          <div className="absolute bottom-0 left-1/4 w-[450px] h-[350px] bg-amber-400/20 rounded-full blur-[110px] pointer-events-none -z-0" />

          <div className="container relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-8 text-center">
            <Badge
              variant="outline"
              className="mb-4 text-xs font-semibold text-white border-white/30 bg-white/10 backdrop-blur-sm"
            >
              Zero Re-platforming
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 text-white tracking-tight">
              Keep your team in Jira while gaining AI super-powers
            </h2>
            <p className="text-white/90 text-base sm:text-lg max-w-3xl mx-auto mb-12 font-medium">
              Don't ask your organization to switch tools. WalnutAI connects directly to Jira and Azure DevOps to supercharge existing workflows with AI gap analysis, test generation, and auto-fixes.
            </p>

            {/* 3 Step Rapid Scan Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="p-6 rounded-2xl bg-white text-zinc-900 shadow-xl">
                <span className="text-orange-500 font-mono text-xs font-bold uppercase block mb-1">
                  Step 01
                </span>
                <h3 className="font-bold text-lg mb-2 text-zinc-900">
                  Authenticate OAuth
                </h3>
                <p className="text-sm text-zinc-600">
                  Connect your Jira or Azure DevOps workspace with secure, granular permissions.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white text-zinc-900 shadow-xl">
                <span className="text-orange-500 font-mono text-xs font-bold uppercase block mb-1">
                  Step 02
                </span>
                <h3 className="font-bold text-lg mb-2 text-zinc-900">
                  Map Custom Fields
                </h3>
                <p className="text-sm text-zinc-600">
                  Align epics, acceptance criteria, story points, and custom team tags.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white text-zinc-900 shadow-xl">
                <span className="text-orange-500 font-mono text-xs font-bold uppercase block mb-1">
                  Step 03
                </span>
                <h3 className="font-bold text-lg mb-2 text-zinc-900">
                  Live 2-Way Sync
                </h3>
                <p className="text-sm text-zinc-600">
                  Updates, test results, and bug status changes propagate automatically both ways.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* --- LIVE PREVIEW SHOWCASE --- */}
        <section className="py-20 sm:py-28 px-4 border-t border-border/40 bg-gradient-to-b from-blue-500/[0.03] via-background to-muted/20 relative overflow-hidden">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <Badge
                variant="outline"
                className="mb-3 text-xs uppercase tracking-wider text-orange-500 border-orange-500/20"
              >
                Workboard Synchronization Telemetry
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
                Live 2-Way Sync{" "}
                <span className="text-orange-500">Across Jira & Azure DevOps</span>
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground">
                Continuous alignment between your backlog, automated tests, and Cloud Agent pull requests.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {syncItems.map((item, idx) => (
                <Card
                  key={idx}
                  className="p-6 bg-background/80 backdrop-blur-sm border-border/60 hover:border-orange-500/40 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <Badge variant="outline" className={`text-xs font-mono ${item.statusColor}`}>
                        {item.status}
                      </Badge>
                      <span className="text-xs font-mono text-muted-foreground">{item.platform}</span>
                    </div>
                    <h3 className="font-bold text-base mb-3 text-foreground">{item.ticket}</h3>
                    <div className="space-y-1.5 mb-4">
                      {item.fields.map((field, fIdx) => (
                        <div key={fIdx} className="text-xs text-muted-foreground flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{field}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-[11px] font-mono text-zinc-400">
                    <span className="text-orange-400 font-semibold">// Live Impact:</span>
                    <br />
                    {item.impact}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* --- 4-PHASE TIMELINE --- */}
        <section className="py-20 sm:py-28 px-4 border-t border-border/40 bg-gradient-to-b from-muted/30 via-background to-muted/10 relative overflow-hidden">
          <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <Badge
                variant="outline"
                className="mb-3 text-xs uppercase tracking-wider text-orange-500 border-orange-500/20"
              >
                Sync Architecture
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
                How <span className="text-orange-500">Jira & Azure Sync</span> Works
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground">
                Preserve your single source of truth while unlocking automated AI capabilities.
              </p>
            </div>

            <div className="relative">
              <div className="hidden lg:block absolute top-[45px] left-[5%] right-[5%] h-[2px] bg-gradient-to-r from-orange-500/20 via-orange-500/50 to-orange-500/20 -z-0" />

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
                {achieveItems.map((item, idx) => {
                  const ItemIcon = item.icon;
                  return (
                    <div key={idx} className="flex flex-col items-center text-center group">
                      <div className="relative mb-5 flex items-center justify-center">
                        <div className="w-[52px] h-[52px] rounded-2xl bg-background border-2 border-orange-500/30 group-hover:border-orange-500 shadow-md group-hover:shadow-orange-500/20 transition-all duration-300 flex items-center justify-center text-orange-500 group-hover:scale-110">
                          <ItemIcon className="w-6 h-6" />
                        </div>
                        <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-orange-500 text-white font-mono text-[11px] font-bold flex items-center justify-center shadow-sm">
                          {item.kicker}
                        </span>
                      </div>

                      <Card className="w-full h-full p-5 bg-background/80 backdrop-blur-sm border-border/60 group-hover:border-orange-500/30 transition-all duration-300 group-hover:shadow-lg flex flex-col justify-between text-left">
                        <div>
                          <span className="text-[10px] font-mono uppercase tracking-wider text-orange-500 font-bold block mb-1">
                            Phase {item.kicker}
                          </span>
                          <CardTitle className="text-base font-bold mb-2 text-foreground group-hover:text-orange-500 transition-colors">
                            {item.title}
                          </CardTitle>
                          <CardDescription className="text-xs leading-relaxed text-muted-foreground">
                            {item.description}
                          </CardDescription>
                        </div>

                        <div className="pt-3 mt-4 border-t border-border/40 flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                          <span>Stage 0{item.kicker}/04</span>
                          <span className="text-emerald-500 font-semibold flex items-center gap-1">
                            ● Real-time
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

        {/* --- SCOPE OF INTEGRATION (ORANGE BG) --- */}
        <section className="py-20 sm:py-24 px-4 bg-orange-500 text-white relative overflow-hidden">
          <div className="absolute top-0 right-1/4 w-[500px] h-[400px] bg-orange-400/25 rounded-full blur-[120px] pointer-events-none -z-0" />
          <div className="absolute bottom-0 left-1/4 w-[450px] h-[350px] bg-amber-400/20 rounded-full blur-[110px] pointer-events-none -z-0" />

          <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <Badge
                variant="outline"
                className="mb-3 text-xs uppercase tracking-wider text-white border-white/30 bg-white/10 backdrop-blur-sm"
              >
                Comprehensive Coverage
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3 text-white">
                Supported Workboard Capabilities
              </h2>
              <p className="text-sm sm:text-base text-white/90">
                Complete synchronization across boards, sprint cadences, custom attributes, and test matrices.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  title: "Custom Field Inheritance",
                  desc: "Preserves story points, risk matrices, team owners, and organizational tags.",
                  badge: "Metadata",
                  icon: Database,
                  color: "text-blue-600 bg-blue-500/10 border-blue-500/20",
                },
                {
                  title: "Bidirectional Webhook Events",
                  desc: "Instant propagation when tickets or test cases transition across columns.",
                  badge: "Webhooks",
                  icon: RefreshCw,
                  color: "text-emerald-600 bg-emerald-500/10 border-emerald-500/20",
                },
                {
                  title: "Sprint & Backlog Hierarchy",
                  desc: "Maintains parent-child links across Epics, Features, User Stories, and Tasks.",
                  badge: "Hierarchy",
                  icon: Layers,
                  color: "text-purple-600 bg-purple-500/10 border-purple-500/20",
                },
                {
                  title: "Automated Ticket Closure",
                  desc: "Closes Jira bug cards automatically when Cloud Agent fix PRs merge to master.",
                  badge: "Automation",
                  icon: CheckCircle2,
                  color: "text-orange-600 bg-orange-500/10 border-orange-500/20",
                },
                {
                  title: "Azure DevOps Work Item Types",
                  desc: "Native support for User Stories, Product Backlog Items, Requirements, and Defects.",
                  badge: "Azure",
                  icon: Workflow,
                  color: "text-amber-600 bg-amber-500/10 border-amber-500/20",
                },
                {
                  title: "Requirements Traceability",
                  desc: "Generates real-time compliance matrices linking Jira cards to executed tests.",
                  badge: "Traceability",
                  icon: Share2,
                  color: "text-rose-600 bg-rose-500/10 border-rose-500/20",
                },
              ].map((cap, idx) => {
                const IconComponent = cap.icon;
                return (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl bg-white text-zinc-900 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center border ${cap.color}`}
                        >
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <span className="text-[11px] font-semibold tracking-wide uppercase px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-700">
                          {cap.badge}
                        </span>
                      </div>
                      <h3 className="font-bold text-base mb-2 text-zinc-900">
                        {cap.title}
                      </h3>
                      <p className="text-xs text-zinc-600 leading-relaxed">
                        {cap.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* --- GOVERNANCE SECTION --- */}
        <section className="py-20 sm:py-28 px-4 border-t border-border/40 bg-gradient-to-b from-muted/30 via-background to-muted/10 relative overflow-hidden">
          <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="relative">
                <div className="p-6 sm:p-8 rounded-3xl bg-background border border-border/60 shadow-xl">
                  <div className="flex items-center gap-3 pb-6 border-b border-border/40 mb-6">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                      <RefreshCw className="w-5 h-5 text-emerald-500" />
                    </div>
                    <div>
                      <div className="font-bold text-base text-foreground">
                        Workboard Sync Active
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Jira Cloud & Azure DevOps Connected
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3 text-xs text-muted-foreground font-mono">
                    <div className="flex items-center justify-between p-2.5 rounded bg-muted/40">
                      <span>Sync Latency:</span>
                      <span className="text-emerald-500 font-bold">&lt; 500ms (Webhook)</span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded bg-muted/40">
                      <span>Mapped Stories:</span>
                      <span className="text-blue-500 font-bold">240 Active Tickets</span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded bg-muted/40">
                      <span>OAuth Security:</span>
                      <span className="text-emerald-500 font-bold">Scoped Read/Write</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-start">
                <Badge
                  variant="outline"
                  className="mb-4 text-xs uppercase tracking-wider text-orange-500 border-orange-500/20"
                >
                  Workboard Governance
                </Badge>
                <h2 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight">
                  No double entry.{" "}
                  <span className="text-orange-500">Zero status drift.</span>
                </h2>
                <p className="text-base text-muted-foreground mb-6 leading-relaxed">
                  Eliminate manual reconciliation between engineering trackers and QA platforms. WalnutAI keeps Jira and Azure DevOps aligned with code realities in real time.
                </p>
                <ul className="space-y-3 text-sm">
                  {[
                    "Two-way sync ensures status changes propagate automatically",
                    "Custom field and schema inheritance with zero data loss",
                    "Triggers automated test case generation upon ticket creation",
                    "Links PR merges directly to issue status closures",
                  ].map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2.5 text-foreground/80 font-medium"
                    >
                      <FileCheck2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* --- FAQ Section --- */}
        <section className="py-20 sm:py-28 px-4 border-t border-border/40">
          <div className="container w-full max-w-3xl mx-auto px-4 sm:px-8">
            <div className="text-center mb-12">
              <Badge
                variant="outline"
                className="mb-3 text-xs uppercase tracking-wider text-orange-500 border-orange-500/20"
              >
                FAQ
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold mb-2">
                Frequently Asked <span className="text-orange-500">Questions</span>
              </h2>
              <p className="text-sm text-muted-foreground">
                Everything you need to know about WalnutAI Jira & Azure DevOps integration.
              </p>
            </div>
            <Accordion className="w-full space-y-3">
              {faqs.map((faq, idx) => (
                <AccordionItem
                  key={idx}
                  value={`item-${idx}`}
                  className="border border-border/60 rounded-xl px-5 bg-card/40"
                >
                  <AccordionTrigger className="text-left font-semibold text-base py-4 hover:no-underline hover:text-orange-500">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* --- CTA SECTION --- */}
        <section className="py-20 px-4 border-t border-border/40 text-center bg-muted/20">
          <div className="container mx-auto max-w-3xl px-4">
            <Badge
              variant="outline"
              className="mb-4 text-xs font-semibold border-orange-500/20 text-orange-500"
            >
              Unified Workboards
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
              Connect Jira & Azure DevOps in Under 5 Minutes
            </h2>
            <p className="text-base text-muted-foreground mb-8 max-w-xl mx-auto">
              Supercharge your current workboard with AI gap analysis, test generation, and automated pull requests.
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
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
