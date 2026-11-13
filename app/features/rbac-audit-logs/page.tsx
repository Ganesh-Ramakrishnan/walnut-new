"use client";

import { AnimatedHeading } from "@/components/AnimatedHeading";
import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  FileDigit,
  ClipboardList,
  Building2,
  Lock,
  UserCheck,
  CheckCircle2,
  FileCheck2,
  Search,
  Eye,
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
    title: "Granular Role-Based Access",
    description:
      "Configure permissions across organization, project, and team levels with fine-tuned Admin, Manager, Tester, Developer, and Viewer roles.",
    icon: ShieldCheck,
  },
  {
    kicker: "02",
    title: "Immutable Tamper-Proof Logs",
    description:
      "Every create, edit, execution, and AI prompt writes to an append-only audit trail with timestamps, acting user IDs, and before/after state diffs.",
    icon: FileDigit,
  },
  {
    kicker: "03",
    title: "Instant Compliance Reports",
    description:
      "Export audit documentation formatted for SOC2 Type II, ISO 27001, and HIPAA reviews in one click without manual log scraping.",
    icon: ClipboardList,
  },
  {
    kicker: "04",
    title: "Multi-Tenant Isolation",
    description:
      "Isolates separate business units, client workspaces, and repositories with independent RBAC policies and distinct encryption partitions.",
    icon: Building2,
  },
];

const faqs = [
  {
    question: "What default roles does WalnutAI include?",
    answer:
      "WalnutAI provides Admin, Manager, Tester, Developer, and Viewer roles with custom permission matrices available on Enterprise plans.",
  },
  {
    question: "How long are audit logs retained?",
    answer:
      "Audit logs are retained indefinitely on Enterprise subscriptions, adhering to regulatory long-term retention policies.",
  },
  {
    question: "Can administrators alter or purge audit logs?",
    answer:
      "No. Audit logs are strictly append-only and cryptographically immutable. Even account owners cannot delete historical entries.",
  },
  {
    question: "Are audit logs exportable for security audits?",
    answer:
      "Yes. You can export filtered logs as signed PDF or CSV packages with actor identities, IPs, and full JSON payload diffs.",
  },
];

export default function RBACAuditLogsPage() {
  const auditLogMockups = [
    {
      actor: "alex.dev@acme.corp",
      role: "Lead QA Engineer",
      action: "test_suite.bulk_approve",
      target: "Sprint 42 Automated Regression Suite",
      ip: "192.168.1.104",
      status: "Logged & Verified",
      statusColor: "text-emerald-500 border-emerald-500/30 bg-emerald-500/10",
      time: "2 mins ago · Cryptographic Hash Verified",
    },
    {
      actor: "sarah.pm@acme.corp",
      role: "Product Manager",
      action: "requirement.criteria_update",
      target: "US-312: Stripe Webhook Idempotency",
      ip: "10.0.4.12",
      status: "Logged & Verified",
      statusColor: "text-emerald-500 border-emerald-500/30 bg-emerald-500/10",
      time: "14 mins ago · Diff: +1 acceptance criteria",
    },
    {
      actor: "walnut-ai-agent-v1",
      role: "Autonomous Service Principal",
      action: "pr.create_branch",
      target: "walnut-ai/fix-def-219",
      ip: "VPC Internal Gateway",
      status: "Logged & Verified",
      statusColor: "text-blue-500 border-blue-500/30 bg-blue-500/10",
      time: "28 mins ago · PR #104 opened on GitHub",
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
                RBAC & Audit Logs
              </div>

              <AnimatedHeading as="h1" className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 text-foreground leading-[1.1]">
                Enterprise Access.{" "}
                <span className="text-orange-500">Immutable Audit Trails.</span>
              </AnimatedHeading>

              <p className="text-lg text-foreground/60 max-w-2xl mb-8 leading-relaxed">
                Granular role-based access control, multi-tenant workspace isolation,
                and tamper-proof audit trails designed for SOC2 and ISO compliance.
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
                    SOC 2
                  </div>
                  <div className="text-xs sm:text-sm uppercase tracking-wider text-white/80 font-semibold mb-1">
                    AUDIT COMPLIANCE READY
                  </div>
                  <div className="text-xs sm:text-sm text-white/60">
                    Immutable event tracking with zero deletion capability
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    5 Roles
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Default Granular Permissions
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    Indefinite
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Log Retention on Enterprise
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
              Enterprise Governance
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 text-white tracking-tight">
              Stop failing compliance audits from missing change logs
            </h2>
            <p className="text-white/90 text-base sm:text-lg max-w-3xl mx-auto mb-12 font-medium">
              Every requirement edit, test run, code generation prompt, and defect resolution is permanently indexed with actor identity and timestamped diffs.
            </p>

            {/* 3 Step Rapid Scan Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="p-6 rounded-2xl bg-white text-zinc-900 shadow-xl">
                <span className="text-orange-500 font-mono text-xs font-bold uppercase block mb-1">
                  Step 01
                </span>
                <h3 className="font-bold text-lg mb-2 text-zinc-900">
                  Assign Roles
                </h3>
                <p className="text-sm text-zinc-600">
                  Configure access levels across project teams with SSO & SAML support.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white text-zinc-900 shadow-xl">
                <span className="text-orange-500 font-mono text-xs font-bold uppercase block mb-1">
                  Step 02
                </span>
                <h3 className="font-bold text-lg mb-2 text-zinc-900">
                  Immutable Tracking
                </h3>
                <p className="text-sm text-zinc-600">
                  Captures all user and AI agent events with cryptographic tamper checks.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white text-zinc-900 shadow-xl">
                <span className="text-orange-500 font-mono text-xs font-bold uppercase block mb-1">
                  Step 03
                </span>
                <h3 className="font-bold text-lg mb-2 text-zinc-900">
                  Audit Export
                </h3>
                <p className="text-sm text-zinc-600">
                  Export compliance reports for SOC2, ISO 27001, and HIPAA in seconds.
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
                Audit Stream Telemetry
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
                Real-Time Immutable{" "}
                <span className="text-orange-500">Security Audit Events</span>
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground">
                Tamper-proof event logs capturing human actions and autonomous AI operations alike.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {auditLogMockups.map((log, idx) => (
                <Card
                  key={idx}
                  className="p-6 bg-background/80 backdrop-blur-sm border-border/60 hover:border-orange-500/40 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <Badge variant="outline" className={`text-xs font-mono ${log.statusColor}`}>
                        {log.status}
                      </Badge>
                      <span className="text-xs font-mono text-muted-foreground">{log.role}</span>
                    </div>
                    <span className="text-xs font-mono text-orange-500 font-semibold block mb-1">
                      {log.actor}
                    </span>
                    <h3 className="font-bold text-base mb-2 text-foreground">{log.action}</h3>
                    <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
                      Target: {log.target}
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-[11px] font-mono text-zinc-400">
                    <span className="text-emerald-400 font-semibold">// Audit Verified:</span>
                    <br />
                    {log.time}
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
                Security Architecture
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
                How <span className="text-orange-500">RBAC & Auditing</span> Operates
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground">
                Zero-trust access modeling and immutable storage at enterprise scale.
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
                            ● Enforced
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

        {/* --- SCOPE OF RBAC (ORANGE BG) --- */}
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
                Enterprise Security Dimensions
              </h2>
              <p className="text-sm sm:text-base text-white/90">
                End-to-end access governance, identity synchronization, and compliance enforcement.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  title: "Granular Role Scoping",
                  desc: "Control who can execute Cloud Agents, view test reports, or edit stories.",
                  badge: "RBAC",
                  icon: UserCheck,
                  color: "text-blue-600 bg-blue-500/10 border-blue-500/20",
                },
                {
                  title: "SAML 2.0 & Okta SSO",
                  desc: "Native integration with enterprise identity providers including Okta, Azure AD, and Google.",
                  badge: "SSO",
                  icon: Lock,
                  color: "text-emerald-600 bg-emerald-500/10 border-emerald-500/20",
                },
                {
                  title: "Append-Only Event Ledger",
                  desc: "Cryptographic hash verification ensures logs cannot be modified by any credential.",
                  badge: "Immutable",
                  icon: FileDigit,
                  color: "text-purple-600 bg-purple-500/10 border-purple-500/20",
                },
                {
                  title: "SOC 2 & ISO Compliance Export",
                  desc: "Generate auditor-ready packages covering all project actions and changes.",
                  badge: "Compliance",
                  icon: ClipboardList,
                  color: "text-amber-600 bg-amber-500/10 border-amber-500/20",
                },
                {
                  title: "Multi-Tenant Partitioning",
                  desc: "Complete data isolation between business units, subsidiaries, or external clients.",
                  badge: "Isolation",
                  icon: Building2,
                  color: "text-rose-600 bg-rose-500/10 border-rose-500/20",
                },
                {
                  title: "Before & After Payload Diffs",
                  desc: "Every edit records the exact JSON state change for instant accountability.",
                  badge: "Diff Logs",
                  icon: Eye,
                  color: "text-orange-600 bg-orange-500/10 border-orange-500/20",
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
                      <ShieldCheck className="w-5 h-5 text-emerald-500" />
                    </div>
                    <div>
                      <div className="font-bold text-base text-foreground">
                        Enterprise Chain of Custody
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Tamper-proof security audit policy active
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3 text-xs text-muted-foreground font-mono">
                    <div className="flex items-center justify-between p-2.5 rounded bg-muted/40">
                      <span>Log Integrity:</span>
                      <span className="text-emerald-500 font-bold">SHA-256 Tamper Proof</span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded bg-muted/40">
                      <span>SAML 2.0 Identity Sync:</span>
                      <span className="text-emerald-500 font-bold">Okta / Azure AD Connected</span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded bg-muted/40">
                      <span>Compliance Standard:</span>
                      <span className="text-blue-500 font-bold">SOC 2 Type II / HIPAA Ready</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-start">
                <Badge
                  variant="outline"
                  className="mb-4 text-xs uppercase tracking-wider text-orange-500 border-orange-500/20"
                >
                  Enterprise Trust
                </Badge>
                <h2 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight">
                  Security and transparency{" "}
                  <span className="text-orange-500">built for the enterprise.</span>
                </h2>
                <p className="text-base text-muted-foreground mb-6 leading-relaxed">
                  Confidently adopt autonomous AI engineering. WalnutAI pairs frontier intelligence with immutable accountability and zero-trust permission boundaries.
                </p>
                <ul className="space-y-3 text-sm">
                  {[
                    "Zero ability for users or admins to alter historical audit trails",
                    "Granular permission gates on autonomous Cloud Agent code commits",
                    "Complete IP address, timestamp, and payload diff tracing",
                    "Multi-tenant data isolation across enterprise business units",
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
                Frequently Asked <span className="text-orange-500">Questions</span>
              </h2>
              <p className="text-sm text-muted-foreground">
                Everything you need to know about WalnutAI RBAC and audit logging.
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
              Enterprise Security
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
              Enforce Enterprise Access and Auditability
            </h2>
            <p className="text-base text-muted-foreground mb-8 max-w-xl mx-auto">
              Configure SSO, define project roles, and establish tamper-proof audit trails in minutes.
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
