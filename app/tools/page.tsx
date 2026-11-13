"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Calculator,
  Clock,
  ShieldAlert,
  Zap,
  ArrowRight,
  Sparkles,
  TrendingUp,
  CheckCircle2,
  Cpu,
  Flame,
  Rocket,
  Wrench,
  Bot,
  ExternalLink,
  ChevronRight,
  BarChart3,
  Scale,
} from "lucide-react";

export default function ToolsIndexPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const calculators = [
    {
      title: "Autonomous Quality Engineering ROI Calculator",
      subtitle: "Financial Return & Team Payback Estimator",
      description:
        "Measures total return on investment (ROI %) and payback period in months by comparing WalnutAI subscription costs against hours saved across test script authoring, flakiness triage, and defect fixing.",
      href: "/tools/roi",
      badge: "Flagship Tool",
      badgeColor: "text-orange-500 bg-orange-500/10 border-orange-500/30",
      accentBorder: "hover:border-orange-500/50",
      accentGlow: "from-orange-500/20 via-amber-500/10 to-transparent",
      icon: Calculator,
      iconColor: "text-orange-500",
      iconBg: "bg-orange-500/10 border-orange-500/20",
      metricValue: "480%+",
      metricLabel: "Typical Avg ROI",
      highlights: [
        "Payback period within < 2 months",
        "Authoring & flakiness time recovered",
        "FTE capacity expansion without hiring",
      ],
      ctaText: "Calculate Team ROI",
    },
    {
      title: "Test Flakiness & Maintenance Cost Calculator",
      subtitle: "CI/CD Noise & Pipeline Drain Estimator",
      description:
        "Quantifies the annual wasted engineering spend caused by false-positive CI/CD test failures, brittle locators, and manual script re-writing that WalnutAI's self-healing engine eliminates.",
      href: "/tools/maintenance",
      badge: "Cost Reduction",
      badgeColor: "text-amber-500 bg-amber-500/10 border-amber-500/30",
      accentBorder: "hover:border-amber-500/50",
      accentGlow: "from-amber-500/20 via-yellow-500/10 to-transparent",
      icon: Clock,
      iconColor: "text-amber-500",
      iconBg: "bg-amber-500/10 border-amber-500/20",
      metricValue: "82%",
      metricLabel: "Flake Elimination",
      highlights: [
        "Direct triage & engineer idle time lost",
        "Cloud runner re-run compute waste",
        "Self-healing Playwright/Selenium repairs",
      ],
      ctaText: "Calculate Flake Cost",
    },
    {
      title: "Production Defect & Release Risk Loss Calculator",
      subtitle: "Hotfix, Outage & Churn Avoidance Estimator",
      description:
        "Estimates severe financial losses, customer SLA penalties, and emergency engineering hotfix labor averted by detecting requirement mismatches and code-to-story gaps before deployment.",
      href: "/tools/risk-loss",
      badge: "Risk Mitigation",
      badgeColor: "text-red-500 bg-red-500/10 border-red-500/30",
      accentBorder: "hover:border-red-500/50",
      accentGlow: "from-red-500/20 via-orange-500/10 to-transparent",
      icon: ShieldAlert,
      iconColor: "text-red-500",
      iconBg: "bg-red-500/10 border-red-500/20",
      metricValue: "70%",
      metricLabel: "Defect Prevention",
      highlights: [
        "MTTR & emergency war-room labor costs",
        "Revenue drop-off & SLA penalty credits",
        "Continuous AST & requirement gap alerts",
      ],
      ctaText: "Calculate Risk Loss",
    },
    {
      title: "Sprint Velocity & Time-to-Market Accelerator Calculator",
      subtitle: "Cycle Time & Feature Throughput Multiplier",
      description:
        "Calculates days shaved off every release cycle and the increase in feature ship rate achieved by automating Jira story decomposition, code generation, and test suite creation.",
      href: "/tools/time-to-market",
      badge: "Velocity Multiplier",
      badgeColor: "text-emerald-500 bg-emerald-500/10 border-emerald-500/30",
      accentBorder: "hover:border-emerald-500/50",
      accentGlow: "from-emerald-500/20 via-teal-500/10 to-transparent",
      icon: Zap,
      iconColor: "text-emerald-500",
      iconBg: "bg-emerald-500/10 border-emerald-500/20",
      metricValue: "10x",
      metricLabel: "Story-to-PR Speed",
      highlights: [
        "Feature cycle time before/after model",
        "Eliminates 'waiting on QA' bottleneck",
        "Autonomous Cloud Agent PR generation",
      ],
      ctaText: "Calculate Sprint Velocity",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-transparent text-foreground relative selection:bg-orange-500/20 selection:text-orange-400">
      {/* Background Decorative Ambient Glow */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-full max-w-6xl h-[420px] opacity-25 pointer-events-none blur-[140px] bg-gradient-to-tr from-orange-500/40 via-amber-500/25 to-orange-600/30 rounded-full" />

      {/* --- HERO SECTION --- */}
      <section className="relative pt-20 pb-16 px-4 sm:px-6 lg:px-8 border-b border-border/40">
        <div className="max-w-7xl mx-auto text-center space-y-5">
          <Badge
            variant="outline"
            className="inline-flex items-center gap-1.5 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-500 border-orange-500/30 bg-orange-500/10 rounded-full shadow-xs"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Engineering Value &amp; ROI Suite
          </Badge>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-foreground leading-[1.1]">
            Engineering Calculators <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600">
              Built for Modern SDLC
            </span>
          </h1>

          <p className="text-base sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed pt-1">
            Quantify return on investment, engineering bandwidth recovery, defect prevention, and sprint acceleration across your teams with our interactive calculators.
          </p>

          {/* Value Stats Pills */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-3 text-xs sm:text-sm">
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-card/80 border border-border/80 shadow-xs">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <span>Real-World Benchmark Telemetry</span>
            </div>
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-card/80 border border-border/80 shadow-xs">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <span>Zero Sign-up Required to Model</span>
            </div>
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-card/80 border border-border/80 shadow-xs">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <span>Instant Payback Projections</span>
            </div>
          </div>
        </div>
      </section>

      {/* --- CALCULATORS CARDS GRID --- */}
      <main className="relative py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {calculators.map((calc, idx) => {
              const Icon = calc.icon;
              return (
                <div
                  key={calc.title}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className={`group relative rounded-3xl border border-border/80 bg-card/85 backdrop-blur-xl p-8 sm:p-9 transition-all duration-300 hover:shadow-2xl flex flex-col justify-between overflow-hidden ${calc.accentBorder}`}
                >
                  {/* Subtle Card Ambient Glow */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${calc.accentGlow} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                  />

                  {/* Top Row: Icon + Badge + Big Metric */}
                  <div className="relative z-10 space-y-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`h-12 w-12 rounded-2xl ${calc.iconBg} ${calc.iconColor} flex items-center justify-center border shadow-xs transition-transform duration-300 group-hover:scale-105`}
                        >
                          <Icon className="h-6 w-6" />
                        </div>
                        <div>
                          <span
                            className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${calc.badgeColor}`}
                          >
                            {calc.badge}
                          </span>
                          <div className="text-xs text-muted-foreground mt-1 font-medium">
                            {calc.subtitle}
                          </div>
                        </div>
                      </div>

                      {/* Prominent Impact Metric */}
                      <div className="text-right">
                        <div className="text-2xl sm:text-3xl font-black tracking-tight text-foreground font-mono">
                          {calc.metricValue}
                        </div>
                        <div className="text-[11px] text-muted-foreground font-medium uppercase tracking-wide">
                          {calc.metricLabel}
                        </div>
                      </div>
                    </div>

                    {/* Title & Description */}
                    <div className="space-y-2">
                      <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground group-hover:text-orange-500 transition-colors">
                        {calc.title}
                      </h2>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {calc.description}
                      </p>
                    </div>

                    {/* Key Highlights Checklist */}
                    <div className="space-y-2 pt-2 border-t border-border/50">
                      {calc.highlights.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2 text-xs text-foreground/85 font-medium"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Action Footer */}
                  <div className="relative z-10 pt-8 mt-6 border-t border-border/50 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground font-medium flex items-center gap-1">
                      <BarChart3 className="h-3.5 w-3.5 text-orange-500" />
                      Dynamic Sliders &amp; Presets
                    </span>

                    <Link href={calc.href}>
                      <Button
                        size="sm"
                        className="bg-foreground text-background hover:bg-orange-500 hover:text-white transition-all font-semibold rounded-xl px-5 text-xs h-9 shadow-xs group-hover:translate-x-0.5"
                      >
                        {calc.ctaText}
                        <ArrowRight className="ml-1.5 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      {/* --- BOTTOM BANNER: TALK WITH AN EXPERT --- */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 border-t border-border/40">
        <div className="max-w-5xl mx-auto rounded-3xl border border-orange-500/30 bg-gradient-to-br from-card via-card to-orange-500/10 p-8 sm:p-12 shadow-xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <Badge
                variant="outline"
                className="text-xs font-semibold uppercase tracking-wider text-orange-500 border-orange-500/30 bg-orange-500/10 rounded-full"
              >
                Custom Engineering Consultation
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
                Want a custom ROI model tailored to your exact stack?
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Our solutions engineering team can analyze your current test run times, flakiness telemetry, and Jira ticket volume to build an executive business case for your leadership.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <a
                href="https://calendly.com/ankita-d-simplify3x/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full"
              >
                <Button
                  size="lg"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm shadow-md shadow-orange-500/20 h-12"
                >
                  Book a 30-min Walkthrough
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
              </a>
              <Link href="/contact" className="w-full">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full border-border hover:bg-muted font-medium text-xs sm:text-sm h-12"
                >
                  Contact Sales Team
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
