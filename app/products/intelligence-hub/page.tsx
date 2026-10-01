"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  BrainCircuit,
  RefreshCcw,
  CheckSquare,
  ArrowRight,
  FileSpreadsheet,
  File,
  PenTool,
  FileJson,
  UploadCloud,
  CheckCircle2,
  Database,
  Layers,
} from "lucide-react";
import { Button } from "@/components/ui/button";



const DocumentAnimation = () => {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setStep((s) => (s + 1) % 5);
    }, 2000);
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
          <Database className="w-3 h-3" />
          intelligence-pipeline
        </div>
      </div>
      <div className="p-6 md:p-8 font-mono text-sm sm:text-base h-[320px] flex flex-col gap-4 text-zinc-300">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <span className="text-orange-500 font-bold">~</span> $ walnutai
          extract --source "Project_Phoenix_BRD.pdf"
        </motion.div>
        {step >= 1 && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3"
          >
            <UploadCloud className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
            <span>
              <span className="text-blue-400">[Ingestion]</span> Parsing
              100-page PDF document... Found 24 sections, 15 tables.
            </span>
          </motion.div>
        )}
        {step >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3"
          >
            <BrainCircuit className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
            <span>
              <span className="text-orange-400">[Analysis]</span> Applying RAG
              pipeline to understand context and core user journeys...
            </span>
          </motion.div>
        )}
        {step >= 3 && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3"
          >
            <Layers className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
            <span>
              <span className="text-yellow-400">[Extraction]</span> Generating
              structured requirements... Extracted 42 user stories and 8 epics.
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
              <strong>Success!</strong> Requirements synced to backlog. Ready
              for review and immediate development.
            </span>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default function IntelligenceHubPage() {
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
              <BrainCircuit className="w-4 h-4" />
              Intelligence Hub
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-8 leading-[1.1]"
            >
              Turn Any Document Into <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-orange-400 to-amber-500 drop-shadow-sm">
                Development-Ready Requirements
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl leading-relaxed"
            >
              Upload Word, PDF, Excel, CSV, PowerPoint, Figma, Jira, or Git
              files and watch WalnutAI extract beautifully structured user
              stories, detailed features, and technical modules in mere minutes.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4"
            >
              <Button
                size="lg"
                className="bg-orange-600 hover:bg-orange-700 text-white w-full sm:w-auto h-14 px-10 text-lg font-bold shadow-lg shadow-orange-500/25 transition-all hover:scale-105"
              >
                Start Free Trial
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto h-14 px-10 text-lg font-semibold border-border hover:bg-muted transition-all"
              >
                View Pricing
              </Button>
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
              <DocumentAnimation />
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- STATS SECTION --- */}
      <section className="py-12 relative z-10">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6 flex flex-col items-center text-center hover:border-orange-500/50 transition-colors">
              <h3 className="text-4xl font-bold tracking-tight mb-2 text-orange-500">
                40X
              </h3>
              <p className="text-sm font-medium">
                Faster than traditional manual extraction workflows.
              </p>
            </div>
            <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6 flex flex-col items-center text-center hover:border-orange-500/50 transition-colors">
              <h3 className="text-4xl font-bold tracking-tight mb-2 text-orange-500">
                5 min
              </h3>
              <p className="text-sm font-medium">
                To process a comprehensive 100-page BRD.
              </p>
            </div>
            <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6 flex flex-col items-center text-center hover:border-orange-500/50 transition-colors">
              <h3 className="text-4xl font-bold tracking-tight mb-2 text-orange-500">
                10+
              </h3>
              <p className="text-sm font-medium">
                Native input formats effortlessly supported.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- HOW IT WORKS --- */}
      <section className="py-16 md:py-24 border-y bg-muted/20">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground">
              A robust, stateful pipeline that intelligently turns unstructured
              data into clear, actionable development tasks.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Step 1 */}
            <div className="group relative rounded-2xl border bg-card p-8 shadow-sm transition-all hover:shadow-md hover:border-orange-500/30 overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                <FileText className="w-32 h-32 text-orange-500" />
              </div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500 mb-6 font-mono font-bold text-xl">
                01
              </div>
              <h3 className="text-2xl font-bold tracking-tight mb-3">
                Process Any Format Seamlessly
              </h3>
              <p className="text-muted-foreground">
                Extract essential requirements from documents, spreadsheets,
                complex designs, Jira tickets, Git repositories, and much more
                without breaking a sweat.
              </p>
              <div className="mt-6 flex gap-3 text-muted-foreground">
                <File className="w-5 h-5" />
                <FileSpreadsheet className="w-5 h-5" />
                <PenTool className="w-5 h-5" />
                <FileJson className="w-5 h-5" />
              </div>
            </div>

            {/* Step 2 */}
            <div className="group relative rounded-2xl border bg-card p-8 shadow-sm transition-all hover:shadow-md hover:border-orange-500/30 overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                <BrainCircuit className="w-32 h-32 text-orange-500" />
              </div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500 mb-6 font-mono font-bold text-xl">
                02
              </div>
              <h3 className="text-2xl font-bold tracking-tight mb-3">
                Preserve Deep Context
              </h3>
              <p className="text-muted-foreground">
                A highly advanced 9-phase AI pipeline uses RAG
                (Retrieval-Augmented Generation) to perfectly understand
                document structure, broad context, and specific technical
                intent.
              </p>
            </div>

            {/* Step 3 */}
            <div className="group relative rounded-2xl border bg-card p-8 shadow-sm transition-all hover:shadow-md hover:border-orange-500/30 overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                <RefreshCcw className="w-32 h-32 text-orange-500" />
              </div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500 mb-6 font-mono font-bold text-xl">
                03
              </div>
              <h3 className="text-2xl font-bold tracking-tight mb-3">
                Resume Faultlessly
              </h3>
              <p className="text-muted-foreground">
                Stateful processing guarantees checkpoints at every single
                phase, ensuring that failed jobs resume exactly where they left
                off without wasting time starting over.
              </p>
            </div>

            {/* Step 4 */}
            <div className="group relative rounded-2xl border bg-card p-8 shadow-sm transition-all hover:shadow-md hover:border-orange-500/30 overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                <CheckSquare className="w-32 h-32 text-orange-500" />
              </div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500 mb-6 font-mono font-bold text-xl">
                04
              </div>
              <h3 className="text-2xl font-bold tracking-tight mb-3">
                Review Before Saving
              </h3>
              <p className="text-muted-foreground">
                Maintain complete control. Accept, edit, reject, or fine-tune
                all extracted user stories prior to adding them to your official
                project backlog.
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
            Turn Requirements Into Software Faster
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Effortlessly connect your high-level requirements, code generation,
            automated testing, and continuous deployment into one intelligent
            and unified workflow.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="w-full sm:w-auto h-12 px-8 bg-orange-600 hover:bg-orange-700 text-white shadow-lg shadow-orange-500/20"
            >
              Start Free Trial
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto h-12 px-8 border-orange-500/30 hover:bg-orange-500/10"
            >
              View Pricing
            </Button>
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
              Learn more about how WalnutAI securely processes your essential
              documents.
            </p>
          </div>

          <div className="mx-auto mt-8 w-full max-w-2xl">
            <div className="flex flex-col gap-6">
              <div className="bg-background border border-border/50 rounded-2xl p-8 hover:shadow-lg hover:border-orange-500/20 transition-all duration-300">
                <h3 className="font-bold text-xl mb-4 text-foreground">
                  What exactly is AI requirement extraction?
                </h3>
                <p className="text-foreground/70 text-base leading-relaxed">
                  AI requirement extraction turns static documents and other
                  various project sources into highly structured technical
                  requirements, actionable user stories, and clear acceptance
                  criteria—all ready for development.
                </p>
              </div>
              <div className="bg-background border border-border/50 rounded-2xl p-8 hover:shadow-lg hover:border-orange-500/20 transition-all duration-300">
                <h3 className="font-bold text-xl mb-4 text-foreground">
                  How does WalnutAI handle exceptionally large documents?
                </h3>
                <p className="text-foreground/70 text-base leading-relaxed">
                  Its proprietary RAG-based (Retrieval-Augmented Generation)
                  pipeline processes documents in deep context and utilizes
                  intelligent checkpointed workflows to handle incredibly large
                  files reliably without dropping crucial information.
                </p>
              </div>
              <div className="bg-background border border-border/50 rounded-2xl p-8 hover:shadow-lg hover:border-orange-500/20 transition-all duration-300">
                <h3 className="font-bold text-xl mb-4 text-foreground">
                  Can I process multiple distinct documents at once?
                </h3>
                <p className="text-foreground/70 text-base leading-relaxed">
                  Absolutely. WalnutAI supports multiple source formats
                  simultaneously and can dynamically extract requirements across
                  a multitude of disparate project materials, merging them into
                  a unified plan.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
