"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  ShieldCheck,
  FileDigit,
  ClipboardList,
  Building2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const achieveItems = [
  {
    kicker: "01",
    title: "Granular permissions across every level of your organization",
    description:
      "RBAC in WalnutAI operates at the organization, project, and role level. Admins configure access globally. Project owners control who can view, edit, or execute within their project. Viewers can access dashboards and reports without risk of accidentally modifying requirements or test cases.",
    icon: ShieldCheck,
  },
  {
    kicker: "02",
    title: "Every action permanently recorded with full context",
    description:
      "Every create, edit, delete, import, export, execution, and AI generation operation is written to an immutable audit log with the acting user’s identity, timestamp, IP address, and the before/after state of the changed item. Logs cannot be edited or deleted — not even by administrators.",
    icon: FileDigit,
  },
  {
    kicker: "03",
    title: "Compliance documentation generated on demand",
    description:
      "Audit reports for specific time periods, projects, users, or action types can be exported on demand — formatted for submission to compliance reviews, security audits, and internal governance processes. No manual log parsing, no hunting across systems for the history of a specific story or test case.",
    icon: ClipboardList,
  },
  {
    kicker: "04",
    title: "Scales across multi-tenant enterprise deployments",
    description:
      "Organizations with multiple teams, business units, or client projects operate in isolated environments with independent RBAC configurations. A tester in one project has no visibility into another project’s requirements or results unless explicitly granted access.",
    icon: Building2,
  },
];

const faqs = [
  {
    question: "What roles does WalnutAI’s RBAC support?",
    answer:
      "WalnutAI supports five default roles: Admin, Manager, Tester, Developer, and Viewer. Permissions are configured at the organization and project level, and custom role definitions are available on Enterprise plans.",
  },
  {
    question: "How long are audit logs retained?",
    answer:
      "Audit logs are retained indefinitely on Enterprise plans, ensuring compliance with strict long-term data retention policies commonly required in regulated industries like finance and healthcare.",
  },
  {
    question: "Can administrators edit or delete audit logs?",
    answer:
      "No. Audit logs in WalnutAI are strictly immutable. They cannot be edited, altered, or deleted by any user, including organization administrators, which guarantees a tamper-proof chain of custody.",
  },
  {
    question: "Can I export audit reports for compliance reviews?",
    answer:
      "Yes. You can instantly export filtered audit logs as CSV or PDF reports. These are formatted to easily satisfy regulatory compliance reviews, security audits, and internal governance processes.",
  },
  {
    question: "Does WalnutAI support multi-tenant enterprise deployments?",
    answer:
      "Yes. Large organizations can set up multi-tenant workspaces where different business units operate in completely isolated environments, each governed by its own independent RBAC policies.",
  },
];

export default function RBACAuditLogsPage() {
  const [activeAchieveTab, setActiveAchieveTab] = useState(0);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground overflow-hidden">
      <main className="flex-1">
        {/* --- Hero Section --- */}
        <section className="relative min-h-[90dvh] pt-20 pb-16 px-4 flex justify-center items-center">
          {/* Background Decorative Blobs */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[400px] md:h-[600px] opacity-20 pointer-events-none blur-[100px] bg-gradient-to-tr from-orange-600/40 via-orange-500/20 to-amber-500/40 rounded-full" />

          <div className="container relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-12 items-center">
            {/* Left Column: Copy & CTAs */}
            <div className="flex flex-col items-start text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 text-orange-500 text-xs sm:text-sm font-bold tracking-wider uppercase border border-orange-500/20 mb-6">
                RBAC & Audit Logs
              </div>

              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 text-foreground leading-[1.1]">
                Enterprise-Grade Access Control{" "}
                <span className="text-orange-500">and an Audit Trail That Never Lies.</span>
              </h1>

              <p className="text-lg text-foreground/60 max-w-2xl mb-8 leading-relaxed">
                Granular role-based access control across organizations, projects, and roles. Immutable audit logs with retention — every action on every story and test permanently recorded.
              </p>

              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 mb-8 w-full sm:w-auto">
                <Link
                  href="/signup"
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
              {/* Animated Gradient Glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] sm:w-[95%] aspect-square rounded-full bg-[conic-gradient(from_0deg,#c2410c,#f97316,#000000,#c2410c)] animate-[spin_4s_linear_infinite] blur-[60px] pointer-events-none"></div>

              <div className="relative grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-8 w-full p-2 sm:p-8 bg-black/40 backdrop-blur-3xl rounded-[32px] border border-white/10 shadow-2xl">
                <div className="col-span-2 flex flex-col items-start text-left pb-6 sm:pb-8 border-b border-white/10">
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2 sm:mb-3">
                    5 roles
                  </div>
                  <div className="text-xs sm:text-sm uppercase tracking-wider text-white/80 font-semibold mb-1">
                    GRANULAR TEAM STRUCTURE
                  </div>
                  <div className="text-xs sm:text-sm text-white/60">
                    Admin, Manager, Tester, Developer, Viewer
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    0
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Unauthorized actions possible
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    100%
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Immutable audit logging
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- Missing in 5 Minutes / Comparison Section --- */}
        <section className="py-20 sm:py-32 px-4 border-t border-border/40">
          <div className="container w-full max-w-7xl mx-auto px-4 sm:px-8 flex flex-col items-center">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                Regulated industries don't get to say{" "}
                <span className="text-orange-500">
                  "we're not sure who changed that."
                </span>
              </h2>
              <p className="text-foreground/60 text-lg max-w-3xl mx-auto">
                In regulated industries — healthcare, finance, government — the
                question "who changed this requirement and when?" is not
                optional. It's an audit requirement. WalnutAI's immutable audit
                logs record every action across every story, test case,
                execution, and defect — with user identity, timestamp, and the
                exact change made — and retain them. When the auditor asks, the
                answer is ready instantly.
              </p>
            </div>
          </div>
        </section>

        {/* --- What Teams Achieve Section (Features Tab) --- */}
        <section className="py-20 sm:py-32 px-4 bg-muted/30 border-t border-border/40">
          <div className="container w-full max-w-7xl mx-auto px-4 sm:px-8">
            <div className="mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                How <span className="text-orange-500">Security & RBAC</span> works
              </h2>
              <h3 className="text-xl font-bold text-foreground/80 mb-4">
                Full accountability. Zero unauthorized actions.
              </h3>
            </div>

            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start min-h-[500px]">
              {/* Left Side: Interactive Tab List */}
              <div className="w-full lg:w-[35%] flex flex-col gap-3">
                {achieveItems.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveAchieveTab(idx)}
                    className={`text-left p-4 sm:p-5 rounded-2xl transition-all duration-300 border-2 ${
                      activeAchieveTab === idx
                        ? "bg-background border-orange-500 shadow-lg shadow-orange-500/10 scale-[1.02] z-10"
                        : "bg-transparent border-transparent hover:bg-background/50 hover:border-border/50 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <div className="text-orange-500 font-extrabold text-[10px] sm:text-xs uppercase tracking-tight mb-2">
                      {item.kicker}
                    </div>
                    <h4 className="font-bold text-sm sm:text-base text-foreground transition-colors">
                      {item.title}
                    </h4>
                  </button>
                ))}
              </div>

              {/* Right Side: Active Content Display */}
              <div className="w-full lg:w-[65%] bg-background border border-border/50 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden h-full flex flex-col justify-center min-h-[400px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeAchieveTab}
                    initial={{ opacity: 0, y: 20, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.98 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="flex flex-col h-full"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-orange-500/10 flex items-center justify-center mb-6">
                      {React.createElement(
                        achieveItems[activeAchieveTab].icon,
                        {
                          className: "w-8 h-8 text-orange-500",
                          strokeWidth: 2,
                        },
                      )}
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold mb-4 text-foreground leading-tight">
                      {achieveItems[activeAchieveTab].title}
                    </h3>
                    <p className="text-foreground/70 text-lg sm:text-xl leading-relaxed max-w-2xl">
                      {achieveItems[activeAchieveTab].description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* --- FAQ Section --- */}
        <section className="py-20 sm:py-32 px-4 border-t border-border/40">
          <div className="container w-full max-w-3xl mx-auto px-4 sm:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                Frequently Asked{" "}
                <span className="text-orange-500">Questions</span>
              </h2>
            </div>
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <details
                  key={idx}
                  className="group bg-muted/30 border border-border/50 rounded-2xl overflow-hidden open:bg-muted/50 transition-colors"
                >
                  <summary className="flex cursor-pointer items-center justify-between font-bold text-lg p-6 list-none hover:text-orange-500 transition-colors">
                    {faq.question}
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-background group-hover:bg-orange-500/10 transition-colors shadow-sm">
                      <ChevronDown className="h-5 w-5 transition-transform duration-300 group-open:rotate-180 text-muted-foreground group-hover:text-orange-500" />
                    </div>
                  </summary>
                  <p className="text-foreground/70 text-base leading-relaxed p-6 pt-0 animate-in slide-in-from-top-2 fade-in duration-300">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

