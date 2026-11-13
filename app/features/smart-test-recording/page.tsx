"use client";

import { AnimatedHeading } from "@/components/AnimatedHeading";
import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Wand2,
  Smartphone,
  Globe,
  Database,
  Terminal,
  PlayCircle,
  CheckCircle2,
  FileCheck2,
  Video,
  Sparkles,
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
    title: "URL & Prompt to Full Suite",
    description:
      "Drop a web URL or app link, describe your scenario, and WalnutAI crawls screens and states to generate executable test cases.",
    icon: Wand2,
  },
  {
    kicker: "02",
    title: "Real-Time Mobile Device Feed",
    description:
      "Stream live iOS and Android sessions directly in the browser-every swipe, tap, and input is captured with visual evidence.",
    icon: Smartphone,
  },
  {
    kicker: "03",
    title: "Playwright & Appium Export",
    description:
      "Recorded user flows convert into clean, resilient Playwright, Cypress, or Appium automation scripts with smart element locators.",
    icon: PlayCircle,
  },
  {
    kicker: "04",
    title: "No-Code Visual Step Editor",
    description:
      "Tweak assertions, adjust input parameters, or inject boundary test datasets before committing tests to your project suite.",
    icon: Terminal,
  },
];

const faqs = [
  {
    question: "What is smart test recording?",
    answer:
      "Smart recording captures interactions with web and mobile applications (clicks, inputs, gestures) and converts them into structured, reusable test cases without manual scripting.",
  },
  {
    question: "Which platforms are supported for recording?",
    answer:
      "Web applications (all browsers), native iOS and Android apps, backend APIs, databases, and enterprise terminal mainframes.",
  },
  {
    question: "Do testers need programming experience to create tests?",
    answer:
      "No. Testers simply use the application as a normal user. WalnutAI records the session and writes both manual test instructions and automated Playwright scripts.",
  },
  {
    question: "Can recorded tests be edited after the session?",
    answer:
      "Yes. You can edit steps, add assertions, parameterize test data, or re-record specific segments in the visual editor.",
  },
];

export default function SmartTestRecordingPage() {
  const recordingMockups = [
    {
      session: "Web App E2E Session #412",
      scenario: "User Checkout with Discount Voucher",
      platform: "Chrome / Web",
      status: "Recorded & Converted",
      statusColor: "text-emerald-500 border-emerald-500/30 bg-emerald-500/10",
      stats: "7 Steps · 3 Assertions · Playwright (.spec.ts) Ready",
    },
    {
      session: "Native Mobile Session #108",
      scenario: "Biometric Login & Push Notification Prompt",
      platform: "iOS 18 (iPhone 16 Pro)",
      status: "Recorded & Converted",
      statusColor: "text-emerald-500 border-emerald-500/30 bg-emerald-500/10",
      stats: "5 Steps · Touch ID Mock · Appium Script Ready",
    },
    {
      session: "API & Data Flow Session #89",
      scenario: "OAuth Token Refresh & User Profile Query",
      platform: "REST API & Postgres",
      status: "Recorded & Converted",
      statusColor: "text-blue-500 border-blue-500/30 bg-blue-500/10",
      stats: "4 Calls · JSON Schema Assertions Passing",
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
                Smart Test Recording
              </div>

              <AnimatedHeading as="h1" className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 text-foreground leading-[1.1]">
                Drop a URL.{" "}
                <span className="text-orange-500">Walk Away with Tests.</span>
              </AnimatedHeading>

              <p className="text-lg text-foreground/60 max-w-2xl mb-8 leading-relaxed">
                Interact with your web or mobile app. WalnutAI captures every
                click, gesture, and network call-converting sessions into
                structured manual tests and automated scripts.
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
                    0 Lines
                  </div>
                  <div className="text-xs sm:text-sm uppercase tracking-wider text-white/80 font-semibold mb-1">
                    NO MANUAL CODE SCRIPTING
                  </div>
                  <div className="text-xs sm:text-sm text-white/60">
                    Just interact with your application as a standard user
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    6 Platforms
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Web, iOS, Android, API, DB, Mainframe
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    1-Click
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Playwright Script Export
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
              Zero Scripting Required
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 text-white tracking-tight">
              Stop writing fragile UI test automation locators by hand
            </h2>
            <p className="text-white/90 text-base sm:text-lg max-w-3xl mx-auto mb-12 font-medium">
              Writing test scripts line by line takes days. WalnutAI captures
              your live browser or mobile actions and generates resilient test
              cases with smart self-healing locators.
            </p>

            {/* 3 Step Rapid Scan Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="p-6 rounded-2xl bg-white text-zinc-900 shadow-xl">
                <span className="text-orange-500 font-mono text-xs font-bold uppercase block mb-1">
                  Step 01
                </span>
                <h3 className="font-bold text-lg mb-2 text-zinc-900">
                  Launch App
                </h3>
                <p className="text-sm text-zinc-600">
                  Open any web URL or start a live Android / iOS mobile
                  recording session.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white text-zinc-900 shadow-xl">
                <span className="text-orange-500 font-mono text-xs font-bold uppercase block mb-1">
                  Step 02
                </span>
                <h3 className="font-bold text-lg mb-2 text-zinc-900">
                  Perform Actions
                </h3>
                <p className="text-sm text-zinc-600">
                  Click, input values, and navigate naturally while WalnutAI
                  records in the background.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white text-zinc-900 shadow-xl">
                <span className="text-orange-500 font-mono text-xs font-bold uppercase block mb-1">
                  Step 03
                </span>
                <h3 className="font-bold text-lg mb-2 text-zinc-900">
                  Export Tests
                </h3>
                <p className="text-sm text-zinc-600">
                  Outputs Given-When-Then manual tests and production-ready
                  Playwright code.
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
                Recorded Session Telemetry
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
                Live Recorded Workflows{" "}
                <span className="text-orange-500">Converted to Automation</span>
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground">
                Automatic step structuring, screenshot capture, and resilient
                selector synthesis.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recordingMockups.map((rec, idx) => (
                <Card
                  key={idx}
                  className="p-6 bg-background/80 backdrop-blur-sm border-border/60 hover:border-orange-500/40 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <Badge
                        variant="outline"
                        className={`text-xs font-mono ${rec.statusColor}`}
                      >
                        {rec.status}
                      </Badge>
                      <span className="text-xs font-mono text-muted-foreground">
                        {rec.platform}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-orange-500 font-semibold block mb-1">
                      {rec.session}
                    </span>
                    <h3 className="font-bold text-base mb-3 text-foreground">
                      {rec.scenario}
                    </h3>
                  </div>
                  <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-[11px] font-mono text-zinc-400">
                    <span className="text-emerald-400 font-semibold">
                      // Generated Artifact:
                    </span>
                    <br />
                    {rec.stats}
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
                Recording Pipeline
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
                How <span className="text-orange-500">Smart Recording</span>{" "}
                Works
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground">
                Turning live human interactions into clean, automated test
                scripts in four steps.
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

        {/* --- SCOPE OF PLATFORMS (ORANGE BG) --- */}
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
                Supported Recording Targets
              </h2>
              <p className="text-sm sm:text-base text-white/90">
                Single test creation platform across modern web, mobile apps,
                and enterprise backends.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  title: "Modern Web Applications",
                  desc: "Supports React, Angular, Vue, and complex SPAs with dynamic shadow DOM elements.",
                  badge: "Web",
                  icon: Globe,
                  color: "text-blue-600 bg-blue-500/10 border-blue-500/20",
                },
                {
                  title: "Native Android & iOS Apps",
                  desc: "Streams real physical and virtual device screens with tap, scroll, and pinch detection.",
                  badge: "Mobile",
                  icon: Smartphone,
                  color:
                    "text-emerald-600 bg-emerald-500/10 border-emerald-500/20",
                },
                {
                  title: "REST & GraphQL APIs",
                  desc: "Captures in-flight HTTP request payloads, headers, and status code assertions.",
                  badge: "APIs",
                  icon: Terminal,
                  color:
                    "text-purple-600 bg-purple-500/10 border-purple-500/20",
                },
                {
                  title: "Database State Verification",
                  desc: "Automates SQL assertions to confirm database mutations match UI expectations.",
                  badge: "Databases",
                  icon: Database,
                  color: "text-amber-600 bg-amber-500/10 border-amber-500/20",
                },
                {
                  title: "Playwright & Appium Export",
                  desc: "Produces standard, readable TypeScript and Python scripts ready for CI pipelines.",
                  badge: "Automation",
                  icon: PlayCircle,
                  color: "text-rose-600 bg-rose-500/10 border-rose-500/20",
                },
                {
                  title: "AI Self-Healing Locators",
                  desc: "Combines data attributes, ARIA roles, and visual position to prevent brittle test failures.",
                  badge: "Resilience",
                  icon: Wand2,
                  color:
                    "text-orange-600 bg-orange-500/10 border-orange-500/20",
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
                      <Video className="w-5 h-5 text-orange-500" />
                    </div>
                    <div>
                      <div className="font-bold text-base text-foreground">
                        Test Suite Review Queue
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Session #412 ready for approval
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3 text-xs text-muted-foreground font-mono">
                    <div className="flex items-center justify-between p-2.5 rounded bg-muted/40">
                      <span>Locator Resilience:</span>
                      <span className="text-emerald-500 font-bold">
                        100% Multi-Strategy
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded bg-muted/40">
                      <span>Assertions Extracted:</span>
                      <span className="text-blue-500 font-bold">
                        7 Steps Verified
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded bg-muted/40">
                      <span>Export Compatibility:</span>
                      <span className="text-emerald-500 font-bold">
                        Playwright / Jira Ready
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
                  Test Automation
                </Badge>
                <h2 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight">
                  Anyone can create tests.{" "}
                  <span className="text-orange-500">
                    Engineers can trust them.
                  </span>
                </h2>
                <p className="text-base text-muted-foreground mb-6 leading-relaxed">
                  Bridge the gap between manual testers and automation
                  engineers. WalnutAI turns manual exploratory sessions into
                  clean, version-controlled scripts with robust locators.
                </p>
                <ul className="space-y-3 text-sm">
                  {[
                    "Zero brittle XPath selectors: combines ARIA roles, test IDs, and text",
                    "Exports directly into Playwright, Cypress, and Appium repositories",
                    "Attach failure screenshot evidence automatically to every recorded step",
                    "Enables instant re-execution in your CI/CD regression pipelines",
                  ].map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2.5 text-foreground/80 font-medium"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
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
                Everything you need to know about WalnutAI smart test recording.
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
              Rapid Test Creation
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
              Record Your First Automated Test Today
            </h2>
            <p className="text-base text-muted-foreground mb-8 max-w-xl mx-auto">
              Launch a live recording session in seconds and export complete
              Playwright suites.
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
