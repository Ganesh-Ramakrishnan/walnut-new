"use client";

import { AnimatedHeading } from "@/components/AnimatedHeading";
import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  PenTool,
  Eye,
  Zap,
  Layout,
  MousePointerClick,
  Sparkles,
  Layers,
  FileCheck2,
  CheckCircle2,
  Palette,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

const achieveItems = [
  {
    kicker: "01",
    title: "Direct Figma API Connection",
    description:
      "Connect directly to your Figma workspace and select frames or prototype flows without PDF exports or screenshot uploads.",
    icon: PenTool,
  },
  {
    kicker: "02",
    title: "Multimodal Vision AI",
    description:
      "Interprets interactive inputs, navigation paths, validation states, and edge conditions-not just static visual layouts.",
    icon: Eye,
  },
  {
    kicker: "03",
    title: "Production-Ready User Stories",
    description:
      "Synthesizes structured user stories and Given-When-Then acceptance criteria ready for instant development and test generation.",
    icon: Zap,
  },
  {
    kicker: "04",
    title: "Design System Token Alignment",
    description:
      "Extracts typography tokens, spacing variables, and component variants to preserve UI fidelity during development.",
    icon: Palette,
  },
];

const faqs = [
  {
    question: "How does Figma-to-story extraction work?",
    answer:
      "WalnutAI connects via the Figma REST API, analyzes selected frames with vision AI models, and translates visual layouts into structured user stories with acceptance criteria.",
  },
  {
    question: "Do I need to export design files first?",
    answer:
      "No. WalnutAI connects directly to Figma links. There is zero manual exporting of PDFs or PNG images required.",
  },
  {
    question: "Can WalnutAI understand interactive prototypes?",
    answer:
      "Yes. The vision model inspects prototype noodles and click triggers to deduce conditional user navigation and multi-step modal workflows.",
  },
  {
    question: "Does it support Auto Layout and design system variants?",
    answer:
      "Yes. WalnutAI parses variant properties (e.g. disabled, hover, active, error states) to generate comprehensive positive and negative test cases.",
  },
];

export default function FigmaImportPage() {
  const previewFrames = [
    {
      frame: "Checkout / Payment Modal (v2.4)",
      story: "US-301: Stripe Payment Processing & 3D Secure",
      status: "3 Stories Generated",
      statusColor: "text-emerald-500 border-emerald-500/30 bg-emerald-500/10",
      criteria: [
        "Given the payment modal is active, display card number, expiry, and CVC inputs",
        "When 3D Secure challenge is required, launch biometric iframe overlay",
        "If card is declined, display contextual error toast without clearing form inputs",
      ],
      tokens: "Tokens: #f97316 (Primary), 16px border-radius, Inter 600",
    },
    {
      frame: "Onboarding / Role Selection Screen",
      story: "US-108: Multi-Role Team Member Invitation",
      status: "2 Stories Generated",
      statusColor: "text-emerald-500 border-emerald-500/30 bg-emerald-500/10",
      criteria: [
        "Allow admin users to toggle between Admin, Developer, and Guest roles",
        "Disable continue button until at least one valid email is entered",
        "Trigger invitation email delivery with 72-hour expiration token",
      ],
      tokens: "Components: SegmentedControl, InviteTagInput, PrimaryButton",
    },
    {
      frame: "Settings / API Key Management",
      story: "US-420: Scoped API Key Creation & Revocation",
      status: "4 Stories Generated",
      statusColor: "text-emerald-500 border-emerald-500/30 bg-emerald-500/10",
      criteria: [
        "Prompt confirmation modal before permanent key revocation",
        "Display secret key once in masked format with copy-to-clipboard action",
        "Enforce read-only permission matrix toggles on creation",
      ],
      tokens: "State Variants: Default, KeyCreatedSuccess, RevokeAlert",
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
                Figma Import
              </div>

              <AnimatedHeading as="h1" className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 text-foreground leading-[1.1]">
                Turn Figma Designs into{" "}
                <span className="text-orange-500">Living Requirements.</span>
              </AnimatedHeading>

              <p className="text-lg text-foreground/60 max-w-2xl mb-8 leading-relaxed">
                Connect directly to your Figma workspace. Vision AI translates
                UI screens, interactive flows, and design variants into
                structured user stories.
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
                    0 Uploads
                  </div>
                  <div className="text-xs sm:text-sm uppercase tracking-wider text-white/80 font-semibold mb-1">
                    DIRECT FIGMA API INTEGRATION
                  </div>
                  <div className="text-xs sm:text-sm text-white/60">
                    No PDF exporting or manual screenshot pasting
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    5 Min
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    To extract entire design flows
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    100%
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Behavior-aware criteria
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
              Design-to-Code Alignment
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 text-white tracking-tight">
              Stop guessing requirements from static Figma mockups
            </h2>
            <p className="text-white/90 text-base sm:text-lg max-w-3xl mx-auto mb-12 font-medium">
              Product managers and developers spend hours translating screens
              into Jira cards. WalnutAI parses the UI behavior and outputs
              ready-to-build acceptance criteria in seconds.
            </p>

            {/* 3 Step Rapid Scan Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="p-6 rounded-2xl bg-white text-zinc-900 shadow-xl">
                <span className="text-orange-500 font-mono text-xs font-bold uppercase block mb-1">
                  Step 01
                </span>
                <h3 className="font-bold text-lg mb-2 text-zinc-900">
                  Select Figma Frame
                </h3>
                <p className="text-sm text-zinc-600">
                  Paste any Figma URL or select frames directly inside the
                  WalnutAI workspace.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white text-zinc-900 shadow-xl">
                <span className="text-orange-500 font-mono text-xs font-bold uppercase block mb-1">
                  Step 02
                </span>
                <h3 className="font-bold text-lg mb-2 text-zinc-900">
                  Vision Synthesis
                </h3>
                <p className="text-sm text-zinc-600">
                  Multimodal vision models analyze interactive inputs, states,
                  and error handling.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white text-zinc-900 shadow-xl">
                <span className="text-orange-500 font-mono text-xs font-bold uppercase block mb-1">
                  Step 03
                </span>
                <h3 className="font-bold text-lg mb-2 text-zinc-900">
                  Sync to Workboard
                </h3>
                <p className="text-sm text-zinc-600">
                  Push structured user stories directly to Jira, Linear, or test
                  generation pipelines.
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
                Synthesized Story Telemetry
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
                Design-Derived Stories{" "}
                <span className="text-orange-500">Ready for Engineering</span>
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground">
                Automatically extracts UI state machines, input validations, and
                design system tokens.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {previewFrames.map((frame, idx) => (
                <Card
                  key={idx}
                  className="p-6 bg-background/80 backdrop-blur-sm border-border/60 hover:border-orange-500/40 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <Badge
                        variant="outline"
                        className={`text-xs font-mono ${frame.statusColor}`}
                      >
                        {frame.status}
                      </Badge>
                      <span className="text-xs font-mono text-muted-foreground">
                        Figma Frame
                      </span>
                    </div>
                    <span className="text-xs font-mono text-orange-500 font-semibold block mb-1">
                      {frame.frame}
                    </span>
                    <h3 className="font-bold text-base mb-3 text-foreground">
                      {frame.story}
                    </h3>
                    <div className="space-y-1.5 mb-4">
                      {frame.criteria.map((c, cIdx) => (
                        <div
                          key={cIdx}
                          className="text-xs text-muted-foreground flex items-start gap-2"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{c}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-[11px] font-mono text-zinc-400">
                    <span className="text-blue-400 font-semibold">
                      // Design Tokens:
                    </span>
                    <br />
                    {frame.tokens}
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
                Vision Pipeline
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
                How <span className="text-orange-500">Figma Import</span> Works
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground">
                From visual layers to developer-ready specifications in four
                autonomous steps.
              </p>
            </div>

            <div className="relative">
              <div className="hidden lg:block absolute top-[45px] left-[5%] right-[5%] h-[2px] bg-gradient-to-r from-orange-500/20 via-orange-500/50 to-orange-500/20 -z-0" />

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
                {achieveItems.map((item, idx) => {
                  const ItemIcon = item.icon;
                  return (
                    <div
                      key={idx}
                      className="flex flex-col items-center text-center group"
                    >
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
                            ● Automated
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

        {/* --- SCOPE OF DESIGN EXTRACTION (ORANGE BG) --- */}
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
                Supported Figma Extraction Dimensions
              </h2>
              <p className="text-sm sm:text-base text-white/90">
                WalnutAI understands visual components, interactive noodles, and
                design system variables.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  title: "Interactive Prototype Noodles",
                  desc: "Traces on-click and hover triggers to map multi-step onboarding and modal state flows.",
                  badge: "Interactions",
                  icon: MousePointerClick,
                  color:
                    "text-emerald-600 bg-emerald-500/10 border-emerald-500/20",
                },
                {
                  title: "Component State Variants",
                  desc: "Discovers hover, active, disabled, and error states across component sets.",
                  badge: "States",
                  icon: Layout,
                  color:
                    "text-orange-600 bg-orange-500/10 border-orange-500/20",
                },
                {
                  title: "Design System Tokens",
                  desc: "Exports hex color variables, typography styles, and spacing rules alongside stories.",
                  badge: "Tokens",
                  icon: Palette,
                  color:
                    "text-purple-600 bg-purple-500/10 border-purple-500/20",
                },
                {
                  title: "Form & Validation Rules",
                  desc: "Extracts regex constraints, required field markers, and inline error states.",
                  badge: "Forms",
                  icon: CheckCircle2,
                  color: "text-blue-600 bg-blue-500/10 border-blue-500/20",
                },
                {
                  title: "Jira & Linear Sync",
                  desc: "Direct push to project tracking workboards with attached frame thumbnail references.",
                  badge: "Workboards",
                  icon: Layers,
                  color: "text-amber-600 bg-amber-500/10 border-amber-500/20",
                },
                {
                  title: "Downstream Test Generation",
                  desc: "Instantly feeds extracted UI criteria into Playwright automation script generators.",
                  badge: "Automation",
                  icon: Sparkles,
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
                    <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center">
                      <PenTool className="w-5 h-5 text-orange-500" />
                    </div>
                    <div>
                      <div className="font-bold text-base text-foreground">
                        Figma Integration Health
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Design file synchronization active
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3 text-xs text-muted-foreground font-mono">
                    <div className="flex items-center justify-between p-2.5 rounded bg-muted/40">
                      <span>Figma Workspace Link:</span>
                      <span className="text-emerald-500 font-bold">
                        Connected (REST API)
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded bg-muted/40">
                      <span>Vision Model Accuracy:</span>
                      <span className="text-emerald-500 font-bold">
                        100% Fidelity
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded bg-muted/40">
                      <span>Downstream Readiness:</span>
                      <span className="text-blue-500 font-bold">
                        Jira / Playwright Ready
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-start">
                <Badge
                  variant="outline"
                  className="mb-4 text-xs uppercase tracking-wider text-orange-500 border-orange-500/20"
                >
                  Design Alignment
                </Badge>
                <h2 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight">
                  Bridge the gap between{" "}
                  <span className="text-orange-500">
                    designers and developers.
                  </span>
                </h2>
                <p className="text-base text-muted-foreground mb-6 leading-relaxed">
                  Eliminate misunderstandings during implementation. WalnutAI
                  ensures that user stories precisely reflect design state
                  machines, typography tokens, and interaction flows.
                </p>
                <ul className="space-y-3 text-sm">
                  {[
                    "Direct API sync without manual file exports or screenshots",
                    "Automatic Given-When-Then criteria generation for QA",
                    "Component variant and Auto Layout state extraction",
                    "Instantly linkable to Cloud Agents for autonomous UI code creation",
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
                Frequently Asked{" "}
                <span className="text-orange-500">Questions</span>
              </h2>
              <p className="text-sm text-muted-foreground">
                Everything you need to know about WalnutAI Figma import.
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
              Accelerate Delivery
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
              Turn Figma Screens into Code-Ready Stories
            </h2>
            <p className="text-base text-muted-foreground mb-8 max-w-xl mx-auto">
              Link your Figma project in seconds and generate complete user
              stories and acceptance criteria.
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
