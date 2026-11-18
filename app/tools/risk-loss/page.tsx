"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ShieldAlert,
  Flame,
  Clock,
  DollarSign,
  TrendingDown,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Users,
  RotateCcw,
  Bug,
  AlertOctagon,
  Radar,
  Workflow,
  ExternalLink,
} from "lucide-react";

export default function RiskLossCalculatorPage() {
  // Input parameters
  const [productionIncidents, setProductionIncidents] = useState<number>(14); // P1/P2/P3 bugs reaching prod per quarter
  const [mttrHours, setMttrHours] = useState<number>(6); // Mean Time to Resolve (triage, hotfix, deploy)
  const [engineersPerIncident, setEngineersPerIncident] = useState<number>(4); // Devs, QA, SRE engaged during emergency hotfix
  const [engineerRate, setEngineerRate] = useState<number>(75); // Fully loaded hourly engineering rate ($/hr)
  const [downtimeHourlyCost, setDowntimeHourlyCost] = useState<number>(3500); // Estimated revenue loss, SLA credits, or support surge per hour
  const [customerChurnRiskCost, setCustomerChurnRiskCost] = useState<number>(15000); // Annual estimated churn risk from degraded trust/regressions

  // Preset scenarios
  const applyPreset = (
    incidents: number,
    mttr: number,
    engs: number,
    downtime: number,
    churn: number
  ) => {
    setProductionIncidents(incidents);
    setMttrHours(mttr);
    setEngineersPerIncident(engs);
    setDowntimeHourlyCost(downtime);
    setCustomerChurnRiskCost(churn);
  };

  const handleReset = () => {
    setProductionIncidents(14);
    setMttrHours(6);
    setEngineersPerIncident(4);
    setEngineerRate(75);
    setDowntimeHourlyCost(3500);
    setCustomerChurnRiskCost(15000);
  };

  // Calculations
  const results = useMemo(() => {
    const annualIncidents = productionIncidents * 4;

    // Direct Engineering Hotfix Cost per incident = MTTR * Engs * Rate
    const hotfixCostPerIncident = mttrHours * engineersPerIncident * engineerRate;
    const annualHotfixLaborCost = annualIncidents * hotfixCostPerIncident;

    // Business Impact / Downtime Cost = MTTR * Downtime Rate (assuming ~25% of incidents cause measurable degradation or support surge)
    const severeIncidents = annualIncidents * 0.3; // 30% are high impact
    const annualDowntimeAndSupportCost = severeIncidents * (mttrHours * downtimeHourlyCost);

    // Total Annual Production Defect Exposure
    const totalAnnualLoss =
      annualHotfixLaborCost + annualDowntimeAndSupportCost + customerChurnRiskCost;

    // Total Engineering Hours Lost
    const annualHoursSpentFirefighting = annualIncidents * (mttrHours * engineersPerIncident);

    // WalnutAI Early Gap Analysis Prevention Rate (~70% of requirement mismatches & regressions caught before merge)
    const preventionPct = 70;
    const avertedLosses = Math.round(totalAnnualLoss * (preventionPct / 100));
    const hoursRecovered = Math.round(annualHoursSpentFirefighting * (preventionPct / 100));

    return {
      annualIncidents,
      annualHotfixLaborCost: Math.round(annualHotfixLaborCost),
      annualDowntimeAndSupportCost: Math.round(annualDowntimeAndSupportCost),
      totalAnnualLoss: Math.round(totalAnnualLoss),
      annualHoursSpentFirefighting: Math.round(annualHoursSpentFirefighting),
      avertedLosses,
      hoursRecovered,
      preventionPct,
    };
  }, [
    productionIncidents,
    mttrHours,
    engineersPerIncident,
    engineerRate,
    downtimeHourlyCost,
    customerChurnRiskCost,
  ]);

  return (
    <div className="flex flex-col min-h-screen bg-transparent text-foreground relative selection:bg-orange-500/20 selection:text-orange-400">
      {/* Background Decorative Blur */}
      <div className="absolute top-16 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[380px] opacity-20 pointer-events-none blur-[130px] bg-gradient-to-tr from-red-500/30 via-orange-500/20 to-amber-500/20 rounded-full" />

      {/* --- HERO SECTION --- */}
      <section className="relative pt-20 pb-12 px-4 sm:px-6 lg:px-8 border-b border-border/40">
        <div className="max-w-6xl mx-auto text-center space-y-4">
          <Badge
            variant="outline"
            className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-red-500 border-red-500/30 bg-red-500/10 rounded-full"
          >
            <ShieldAlert className="h-3.5 w-3.5" />
            Release Risk &amp; Defect Estimator
          </Badge>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-foreground">
            Production Defect &amp; Release Risk <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-amber-500">
              Loss Calculator
            </span>
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed pt-1">
            Estimate financial losses, firefighting labor, and customer churn averted by detecting requirement mismatches and code-to-story gaps before code is deployed to customers.
          </p>

          {/* Quick Presets */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs">
            <span className="text-muted-foreground mr-1 font-medium">Quick Presets:</span>
            <button
              onClick={() => applyPreset(6, 4, 3, 1500, 8000)}
              className="px-3 py-1 rounded-full border border-border bg-card/60 hover:border-orange-500/40 transition-colors text-foreground font-medium"
            >
              Early Growth (6 bugs/qtr • $1.5k/hr)
            </button>
            <button
              onClick={() => applyPreset(16, 7, 5, 4500, 25000)}
              className="px-3 py-1 rounded-full border border-border bg-card/60 hover:border-orange-500/40 transition-colors text-foreground font-medium"
            >
              Mid-Market SaaS (16 bugs/qtr • $4.5k/hr)
            </button>
            <button
              onClick={() => applyPreset(32, 10, 8, 12000, 80000)}
              className="px-3 py-1 rounded-full border border-border bg-card/60 hover:border-orange-500/40 transition-colors text-foreground font-medium"
            >
              Enterprise Tier (32 bugs/qtr • $12k/hr)
            </button>
          </div>
        </div>
      </section>

      {/* --- MAIN CALCULATOR GRID --- */}
      <main className="relative py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* LEFT COLUMN: INTERACTIVE SLIDERS (7 COLS) */}
            <div className="lg:col-span-7 space-y-8">
              {/* Box 1: Production Incidents & Hotfix Dynamics */}
              <div className="rounded-2xl border border-border/80 bg-card/70 backdrop-blur-md p-6 sm:p-8 shadow-sm space-y-6">
                <div className="flex items-center justify-between pb-3 border-b border-border/60">
                  <div className="flex items-center gap-2">
                    <Flame className="h-5 w-5 text-red-500" />
                    <h2 className="text-lg font-bold text-foreground">
                      1. Defect Frequency &amp; Hotfix Effort
                    </h2>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleReset}
                    className="text-xs text-muted-foreground hover:text-foreground h-8 flex items-center gap-1"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </Button>
                </div>

                {/* Production Incidents Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <div>
                      <span className="font-semibold text-foreground block">
                        Escaped Production Defects per Quarter
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Bugs requiring patches, hotfixes, or post-deploy triage
                      </span>
                    </div>
                    <span className="font-mono text-base font-bold text-red-500 bg-red-500/10 px-2.5 py-0.5 rounded-md border border-red-500/20">
                      {productionIncidents} defects / qtr
                    </span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={50}
                    step={1}
                    value={productionIncidents}
                    onChange={(e) => setProductionIncidents(Number(e.target.value))}
                    className="w-full accent-red-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-muted-foreground">
                    <span>2 / quarter</span>
                    <span>25 / quarter</span>
                    <span>50+ / quarter</span>
                  </div>
                </div>

                {/* MTTR Slider */}
                <div className="space-y-2 pt-2 border-t border-border/40">
                  <div className="flex justify-between items-center text-sm">
                    <div>
                      <span className="font-semibold text-foreground block">
                        Mean Time to Resolve (MTTR in Hours)
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Time from detection through code fix, testing, and production deployment
                      </span>
                    </div>
                    <span className="font-mono text-base font-bold text-foreground bg-muted/60 px-2.5 py-0.5 rounded-md">
                      {mttrHours} hours
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={24}
                    step={1}
                    value={mttrHours}
                    onChange={(e) => setMttrHours(Number(e.target.value))}
                    className="w-full accent-red-500 cursor-pointer"
                  />
                </div>

                {/* Engineers Involved Slider */}
                <div className="space-y-2 pt-2 border-t border-border/40">
                  <div className="flex justify-between items-center text-sm">
                    <div>
                      <span className="font-semibold text-foreground block">
                        Engineers Mobilized per Hotfix
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Developers, QA leads, SREs involved in emergency patch
                      </span>
                    </div>
                    <span className="font-mono text-base font-bold text-foreground bg-muted/60 px-2.5 py-0.5 rounded-md">
                      {engineersPerIncident} engineers
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={12}
                    step={1}
                    value={engineersPerIncident}
                    onChange={(e) => setEngineersPerIncident(Number(e.target.value))}
                    className="w-full accent-red-500 cursor-pointer"
                  />
                </div>
              </div>

              {/* Box 2: Business & Downtime Impact */}
              <div className="rounded-2xl border border-border/80 bg-card/70 backdrop-blur-md p-6 sm:p-8 shadow-sm space-y-6">
                <div className="flex items-center gap-2 pb-3 border-b border-border/60">
                  <AlertOctagon className="h-5 w-5 text-orange-500" />
                  <h2 className="text-lg font-bold text-foreground">
                    2. Business Downtime &amp; Customer Impact
                  </h2>
                </div>

                {/* Downtime Hourly Cost */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <div>
                      <span className="font-semibold text-foreground block">
                        Hourly Downtime &amp; Support Impact Cost
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Customer ticket surges, SLA breach credits, transaction drop-off
                      </span>
                    </div>
                    <span className="font-mono text-base font-bold text-orange-500 bg-orange-500/10 px-2.5 py-0.5 rounded-md border border-orange-500/20">
                      ${downtimeHourlyCost.toLocaleString()}/hr
                    </span>
                  </div>
                  <input
                    type="range"
                    min={500}
                    max={25000}
                    step={500}
                    value={downtimeHourlyCost}
                    onChange={(e) => setDowntimeHourlyCost(Number(e.target.value))}
                    className="w-full accent-orange-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-muted-foreground">
                    <span>$500/hr</span>
                    <span>$10,000/hr</span>
                    <span>$25,000+/hr</span>
                  </div>
                </div>

                {/* Customer Churn Risk Cost */}
                <div className="space-y-2 pt-2 border-t border-border/40">
                  <div className="flex justify-between items-center text-sm">
                    <div>
                      <span className="font-semibold text-foreground block">
                        Annual Churn / Brand Risk Value
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Estimated revenue lost from dissatisfied customers switching due to bugs
                      </span>
                    </div>
                    <span className="font-mono text-base font-bold text-foreground bg-muted/60 px-2.5 py-0.5 rounded-md">
                      ${customerChurnRiskCost.toLocaleString()}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100000}
                    step={5000}
                    value={customerChurnRiskCost}
                    onChange={(e) => setCustomerChurnRiskCost(Number(e.target.value))}
                    className="w-full accent-orange-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: RISK & AVERTED LOSSES DASHBOARD (5 COLS) */}
            <div className="lg:col-span-5 sticky top-28 space-y-6">
              <div className="rounded-2xl border-2 border-red-500/40 bg-card p-6 sm:p-8 shadow-2xl relative overflow-hidden space-y-6">
                <div className="absolute top-0 right-0 w-36 h-36 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-red-500 bg-red-500/10 px-2.5 py-1 rounded-full border border-red-500/20 flex items-center gap-1">
                    <AlertOctagon className="h-3 w-3" />
                    Annual Release Risk Exposure
                  </span>
                  <span className="text-xs text-muted-foreground font-medium">
                    Incidents: <strong className="text-foreground">{results.annualIncidents} / yr</strong>
                  </span>
                </div>

                {/* Big Total Exposure */}
                <div className="space-y-1">
                  <div className="text-4xl sm:text-5xl font-black tracking-tight text-red-500 font-mono">
                    ${results.totalAnnualLoss.toLocaleString()}
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    Estimated annual loss across emergency labor, downtime, and churn
                  </p>
                </div>

                {/* Breakdown Tiles */}
                <div className="grid grid-cols-2 gap-3 text-center">
                  <div className="p-3.5 rounded-xl border border-border/60 bg-muted/30">
                    <div className="text-xl sm:text-2xl font-extrabold text-foreground font-mono">
                      ${results.annualHotfixLaborCost.toLocaleString()}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5 font-medium">
                      Emergency Labor Cost
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl border border-border/60 bg-muted/30">
                    <div className="text-xl sm:text-2xl font-extrabold text-red-400 font-mono">
                      {results.annualHoursSpentFirefighting.toLocaleString()} hrs
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5 font-medium">
                      Firefighting Hours
                    </div>
                  </div>
                </div>

                {/* Averted Losses via WalnutAI */}
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-500 flex items-center gap-1.5">
                      <Sparkles className="h-4 w-4" />
                      Averted Losses with WalnutAI
                    </span>
                    <Badge variant="outline" className="border-emerald-500/30 bg-emerald-500/20 text-emerald-500 text-xs">
                      {results.preventionPct}% Prevention
                    </Badge>
                  </div>
                  <div className="text-3xl font-black text-emerald-500 font-mono">
                    +${results.avertedLosses.toLocaleString()}/yr
                  </div>
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 leading-relaxed">
                    By catching requirement gaps, missing edge-cases, and regression breaks <strong>before merge</strong>, WalnutAI prevents ~70% of escaped defects and recovers{" "}
                    <strong>{results.hoursRecovered.toLocaleString()} engineering hours</strong>.
                  </p>
                </div>

                {/* CTA Action */}
                <div className="pt-2 space-y-2.5">
                  <a
                    href="https://calendly.com/ankita-d-simplify3x/30min"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full block"
                  >
                    <Button
                      size="lg"
                      className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm shadow-lg shadow-orange-500/25 h-12"
                    >
                      Audit Your Release Risk with WalnutAI
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </a>
                  <p className="text-center text-[11px] text-muted-foreground">
                    Get an autonomous AI gap analysis on your latest Jira stories &amp; PRs.
                  </p>
                </div>
              </div>

              {/* Related Tools Links */}
              <div className="rounded-xl border border-border/70 bg-card/40 p-4 flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Explore other calculators:</span>
                <div className="flex items-center gap-3">
                  <Link href="/tools/roi" className="font-semibold text-orange-500 hover:underline">
                    Team ROI
                  </Link>
                  <span className="text-muted-foreground">•</span>
                  <Link href="/tools/maintenance" className="font-semibold text-orange-500 hover:underline">
                    Flakiness Cost
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* --- WHY DEFECTS ESCAPE SECTION --- */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 border-t border-border/40 bg-card/20">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
              Why Defects Escape into Production
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
              Over 80% of production regressions originate not from code bugs, but from gaps between Jira requirements and actual test coverage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div className="p-5 rounded-xl border border-border/70 bg-card/60 space-y-2">
              <div className="h-8 w-8 rounded-lg bg-red-500/10 text-red-500 flex items-center justify-center font-bold text-xs">
                01
              </div>
              <h3 className="font-bold text-foreground">Requirement Drift</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Jira stories evolve during sprint refinement, but automated test scripts rarely get updated before deployment, leaving newly introduced edge cases unverified.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-border/70 bg-card/60 space-y-2">
              <div className="h-8 w-8 rounded-lg bg-orange-500/10 text-orange-500 flex items-center justify-center font-bold text-xs">
                02
              </div>
              <h3 className="font-bold text-foreground">Untested Code Paths</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Developers push logic for edge conditions that never appear in the PR description or acceptance criteria. WalnutAI scans the AST to flag missing test assertions.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-border/70 bg-card/60 space-y-2">
              <div className="h-8 w-8 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold text-xs">
                03
              </div>
              <h3 className="font-bold text-foreground">Autonomous Guardrails</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                WalnutAI runs continuous gap analysis against Jira, Figma designs, and Git commits, blocking releases automatically when requirements diverge from code implementation.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

