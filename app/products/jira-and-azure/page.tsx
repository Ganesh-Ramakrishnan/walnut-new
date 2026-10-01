"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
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
} from "lucide-react";
import { Button } from "@/components/ui/button";



const SyncAnimation = () => {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setStep((s) => (s + 1) % 5);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full max-w-3xl mx-auto mt-16 rounded-2xl overflow-hidden border border-border/50 bg-black/95 shadow-[0_0_50px_rgba(249,115,22,0.15)] relative z-10 text-left backdrop-blur-xl">
      <div className="flex items-center px-4 py-3 bg-white/5 border-b border-white/10">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <div className="mx-auto text-xs text-zinc-400 font-mono flex items-center gap-2">
          <RefreshCcw className="w-3 h-3" />
          jira-azure-sync
        </div>
      </div>
      <div className="p-6 md:p-8 font-mono text-sm sm:text-base h-[320px] flex flex-col gap-4 text-zinc-300">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <span className="text-orange-500 font-bold">~</span> $ walnutai sync
          --provider jira --project WAL
        </motion.div>
        {step >= 1 && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3"
          >
            <Cloud className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <span>
              <span className="text-amber-400">[Connecting]</span>{" "}
              Authenticating with Jira Cloud... Connected successfully.
            </span>
          </motion.div>
        )}
        {step >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3"
          >
            <LayoutTemplate className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
            <span>
              <span className="text-orange-400">[Mapping]</span> Mapping custom
              fields, epics, and acceptance criteria...
            </span>
          </motion.div>
        )}
        {step >= 3 && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3"
          >
            <RefreshCcw className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
            <span>
              <span className="text-yellow-400">[Syncing]</span> Importing 142
              active stories and 18 epics. Establishing webhook listeners...
            </span>
          </motion.div>
        )}
        {step >= 4 && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3 text-emerald-400"
          >
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
            <span>
              <strong>Success!</strong> Bidirectional sync established. 0 drift
              detected.
            </span>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default function JiraAndAzurePage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Glowing Background Orbs */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-600/20 rounded-full blur-[120px] -z-10 opacity-50 dark:opacity-30" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[100px] -z-10" />

        <div className="container mx-auto max-w-7xl relative z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Left Column - Text & CTA */}
          <div className="flex-1 text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-sm font-semibold text-orange-600 dark:text-orange-400 mb-8 backdrop-blur-sm shadow-[0_0_15px_rgba(249,115,22,0.1)]"
            >
              <LinkIcon className="w-4 h-4" />
              Jira & Azure DevOps Integration
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-8 leading-[1.1]"
            >
              Sync Stories Automatically. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-orange-400 to-amber-500 drop-shadow-sm">
                Your Stories Are Already There.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl leading-relaxed"
            >
              Import user stories and work items from Jira or Azure DevOps with
              custom field mapping and bidirectional sync. No double-entry, no
              drift between tools.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4"
            >
              <Link
                href="https://app.walnutai.ai/signup"
                passHref
                legacyBehavior
              >
                <Button
                  size="lg"
                  className="bg-orange-600 hover:bg-orange-700 text-white w-full sm:w-auto h-14 px-10 text-lg font-bold shadow-lg shadow-orange-500/25 transition-all hover:scale-105"
                >
                  Start Free Trial
                </Button>
              </Link>
              <Link
                href="https://www.walnutai.ai/pricing"
                passHref
                legacyBehavior
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto h-14 px-10 text-lg font-semibold border-border hover:bg-muted transition-all"
                >
                  View Pricing
                </Button>
              </Link>
            </motion.div>
          </div>

          {/* Right Column - Terminal */}
          <div className="flex-1 w-full lg:w-auto">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="w-full"
            >
              <SyncAnimation />
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- STATS SECTION --- */}
      <section className="py-12 relative z-10">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <p className="text-sm font-semibold text-muted-foreground tracking-widest uppercase">
              Trusted by teams who refuse to manage requirements in two places
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6 flex flex-col items-center text-center hover:border-orange-500/50 transition-colors">
              <h3 className="text-4xl font-bold tracking-tight mb-2 text-orange-500">
                0
              </h3>
              <p className="text-sm font-medium">
                Stories manually re-entered — everything imports with full field
                mapping
              </p>
            </div>
            <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6 flex flex-col items-center text-center hover:border-orange-500/50 transition-colors">
              <h3 className="text-4xl font-bold tracking-tight mb-2 text-orange-500">
                2-way
              </h3>
              <p className="text-sm font-medium">
                Bidirectional sync keeps status, updates, and new stories
                aligned automatically
              </p>
            </div>
            <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6 flex flex-col items-center text-center hover:border-orange-500/50 transition-colors">
              <h3 className="text-4xl font-bold tracking-tight mb-2 text-orange-500">
                100%
              </h3>
              <p className="text-sm font-medium">
                Of your existing Jira and Azure DevOps workflow preserved —
                WalnutAI fits in, not over
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- HOW IT WORKS / FEATURES --- */}
      <section className="py-16 md:py-24 border-y bg-muted/20">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
              Stop maintaining the same story in two different tools
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              The average engineering team already has requirements in Jira or
              Azure DevOps. Adding a test management or AI platform shouldn't
              mean re-entering everything from scratch or accepting that the two
              systems will drift apart within a week. WalnutAI imports your work
              items with full field mapping and keeps them in sync
              bidirectionally — so your Jira stays the source of truth while
              WalnutAI adds the AI intelligence layer on top.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="group relative rounded-2xl border bg-card p-8 shadow-sm transition-all hover:shadow-md hover:border-orange-500/30 overflow-hidden flex flex-col">
              <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                <Database className="w-32 h-32 text-orange-500" />
              </div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500 mb-6 font-mono font-bold text-xl">
                01
              </div>
              <h3 className="text-2xl font-bold tracking-tight mb-3">
                Import stories with full field mapping, not just titles
              </h3>
              <p className="text-muted-foreground flex-1">
                WalnutAI maps Jira and Azure DevOps fields — epics, stories,
                acceptance criteria, priority, labels, assignees, and custom
                fields — into WalnutAI’s hierarchy. The imported stories arrive
                complete, not stripped down to a title and a description.
              </p>
            </div>

            {/* Step 2 */}
            <div className="group relative rounded-2xl border bg-card p-8 shadow-sm transition-all hover:shadow-md hover:border-orange-500/30 overflow-hidden flex flex-col">
              <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                <RefreshCcw className="w-32 h-32 text-orange-500" />
              </div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500 mb-6 font-mono font-bold text-xl">
                02
              </div>
              <h3 className="text-2xl font-bold tracking-tight mb-3">
                Bidirectional sync keeps both systems aligned
              </h3>
              <p className="text-muted-foreground flex-1">
                When a story is updated in Jira, WalnutAI reflects the change.
                When test results or coverage data changes in WalnutAI, the
                linked Jira item stays current. No manual reconciliation, no
                status drift between your project management tool and your test
                intelligence platform.
              </p>
            </div>

            {/* Step 3 */}
            <div className="group relative rounded-2xl border bg-card p-8 shadow-sm transition-all hover:shadow-md hover:border-orange-500/30 overflow-hidden flex flex-col">
              <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                <Workflow className="w-32 h-32 text-orange-500" />
              </div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500 mb-6 font-mono font-bold text-xl">
                03
              </div>
              <h3 className="text-2xl font-bold tracking-tight mb-3">
                Fit into your existing workflow seamlessly
              </h3>
              <p className="text-muted-foreground flex-1">
                Teams don’t need to change how they write stories or how they
                use Jira. WalnutAI imports what’s already there and adds gap
                analysis, test generation, and traceability on top — the
                existing Jira workflow stays exactly as it is.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="bg-orange-950/20 py-24 relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-orange-500/5 to-transparent" />
        <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Ready to ship with confidence?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            See how WalnutAI connects requirements, code, testing, and
            deployment into one intelligent workflow.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="https://app.walnutai.ai/signup" passHref legacyBehavior>
              <Button
                size="lg"
                className="w-full sm:w-auto h-12 px-8 bg-orange-600 hover:bg-orange-700 text-white shadow-lg shadow-orange-500/20"
              >
                Start Free Trial
              </Button>
            </Link>
            <Link
              href="https://www.walnutai.ai/pricing"
              passHref
              legacyBehavior
            >
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto h-12 px-8 border-orange-500/30 hover:bg-orange-500/10"
              >
                View Pricing
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section className="py-24 border-t">
        <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to know about our Jira and Azure DevOps
              integrations.
            </p>
          </div>

          <div className="mx-auto mt-8 w-full max-w-2xl">
            <div className="flex flex-col gap-6">
              <div className="bg-background border border-border/50 rounded-2xl p-8 hover:shadow-lg hover:border-orange-500/20 transition-all duration-300">
                <h3 className="font-bold text-xl mb-4 text-foreground">
                  Does WalnutAI support both Jira and Azure DevOps?
                </h3>
                <p className="text-foreground/70 text-base leading-relaxed">
                  Yes. WalnutAI imports work items from both Jira (Cloud and
                  Server) and Azure DevOps with full field mapping. Both
                  platforms support bidirectional sync so updates flow in both
                  directions.
                </p>
              </div>
              <div className="bg-background border border-border/50 rounded-2xl p-8 hover:shadow-lg hover:border-orange-500/20 transition-all duration-300">
                <h3 className="font-bold text-xl mb-4 text-foreground">
                  Will importing stories into WalnutAI affect my Jira workflow?
                </h3>
                <p className="text-foreground/70 text-base leading-relaxed">
                  No, it won't disrupt your workflow at all. Your team can
                  continue using Jira exactly as they do today. WalnutAI simply
                  reads from it and syncs test results and AI-generated insights
                  back without altering your established processes.
                </p>
              </div>
              <div className="bg-background border border-border/50 rounded-2xl p-8 hover:shadow-lg hover:border-orange-500/20 transition-all duration-300">
                <h3 className="font-bold text-xl mb-4 text-foreground">
                  Can I map custom Jira fields to WalnutAI?
                </h3>
                <p className="text-foreground/70 text-base leading-relaxed">
                  Absolutely. We support full custom field mapping, so your
                  specific priorities, environment tags, and custom metadata are
                  seamlessly transferred over to WalnutAI.
                </p>
              </div>
              <div className="bg-background border border-border/50 rounded-2xl p-8 hover:shadow-lg hover:border-orange-500/20 transition-all duration-300">
                <h3 className="font-bold text-xl mb-4 text-foreground">
                  How does bidirectional sync work?
                </h3>
                <p className="text-foreground/70 text-base leading-relaxed">
                  We use secure webhooks and API polling to ensure real-time
                  synchronization. Changes made in Jira are immediately
                  reflected in WalnutAI, and test statuses or generated insights
                  in WalnutAI are pushed back to the corresponding Jira ticket
                  instantly.
                </p>
              </div>
              <div className="bg-background border border-border/50 rounded-2xl p-8 hover:shadow-lg hover:border-orange-500/20 transition-all duration-300">
                <h3 className="font-bold text-xl mb-4 text-foreground">
                  Do I need to re-import stories every time there’s a change?
                </h3>
                <p className="text-foreground/70 text-base leading-relaxed">
                  No manual re-importing is necessary. Once you set up the
                  integration, WalnutAI's bidirectional sync runs automatically
                  in the background, keeping both platforms perfectly aligned.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
