"use client";

import { AnimatedHeading } from "@/components/AnimatedHeading";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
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
  Sparkles,
  Workflow,
  Search,
  ExternalLink,
  Zap,
  Flame,
  LayoutGrid,
  ShieldCheck,
  Code2,
  FolderGit2,
  Share2,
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

const extractionPillars = [
  {
    step: "01",
    title: "Process Any Source Format",
    tagline: "Universal Ingestion",
    description:
      "Directly parse Word, PDF, Excel, CSV, PowerPoint, Figma, Confluence, and Jira. Handles multi-page documents, nested tables, and diagrams seamlessly.",
    icon: UploadCloud,
    badge: "10+ Native Formats",
    stats: "Zero pre-formatting required",
  },
  {
    step: "02",
    title: "Preserve Deep Business Context",
    tagline: "RAG Pipeline",
    description:
      "A proprietary multi-stage RAG engine preserves cross-document context, dependencies, user persona maps, and technical constraints without hallucination.",
    icon: BrainCircuit,
    badge: "Semantic RAG",
    stats: "100% context retention",
  },
  {
    step: "03",
    title: "Stateful Checkpointed Processing",
    tagline: "Fault Tolerance",
    description:
      "Checkpoints at every extraction phase ensure large 100+ page documents resume instantly from the exact point of interruption without reprocessing.",
    icon: RefreshCcw,
    badge: "Fault-Tolerant",
    stats: "Guaranteed resume points",
  },
  {
    step: "04",
    title: "Structured Story Synthesis",
    tagline: "Dev-Ready Format",
    description:
      "Generates clear titles, descriptions, acceptance criteria (Given/When/Then), and technical edge cases instantly ready for developer implementation.",
    icon: Layers,
    badge: "BDD / Gherkin Format",
    stats: "Standard story schema",
  },
  {
    step: "05",
    title: "Granular Human-in-the-Loop Review",
    tagline: "Full Governance",
    description:
      "Maintain complete oversight. Accept, edit, merge, or reject extracted user stories and epics prior to syncing with your official project backlog.",
    icon: CheckSquare,
    badge: "Team Review",
    stats: "Full backlog control",
  },
  {
    step: "06",
    title: "Bidirectional Tool Sync",
    tagline: "Jira, Azure & GitHub",
    description:
      "Push generated user stories, epics, and acceptance criteria straight into Jira, Azure DevOps, Linear, or GitHub Issues with custom field mapping.",
    icon: Share2,
    badge: "Live Backlog Sync",
    stats: "Instant sync to backlog",
  },
];

const lifecyclePhases = [
  {
    num: "1",
    phase: "Ingestion",
    title: "Document Ingestion",
    desc: "Parses PDFs, BRDs, PRDs, spreadsheets, and design tokens into normalized tokens.",
    icon: UploadCloud,
  },
  {
    num: "2",
    phase: "Deconstruction",
    title: "Structure Analysis",
    desc: "Identifies document hierarchy, tables, business flows, personas, and system boundaries.",
    icon: Search,
  },
  {
    num: "3",
    phase: "Reasoning",
    title: "RAG & Gap Analysis",
    desc: "Cross-checks requirements against existing architecture, flagging ambiguities and missing rules.",
    icon: BrainCircuit,
  },
  {
    num: "4",
    phase: "Generation",
    title: "Story & BDD Synthesis",
    desc: "Creates structured epics, user stories, and acceptance criteria with Gherkin scenarios.",
    icon: FileText,
  },
  {
    num: "5",
    phase: "Delivery",
    title: "Backlog Sync",
    desc: "Publishes approved stories to Jira, Azure DevOps, or WalnutAI Cloud Agent for coding.",
    icon: CheckCircle2,
  },
];

const extractionCapabilities = [
  {
    title: "Business Requirement Documents (BRDs)",
    desc: "Ingests 100+ page corporate BRDs, decomposing high-level functional scopes into granular development epics.",
    badge: "Documents",
    icon: FileText,
    color: "text-orange-500 bg-orange-500/10 border-orange-500/20",
  },
  {
    title: "Product Specs & PRDs",
    desc: "Extracts feature breakdowns, user flows, and technical dependencies from Notion, Confluence, and Docs.",
    badge: "Product",
    icon: Layers,
    color: "text-blue-500 bg-blue-500/10 border-blue-500/20",
  },
  {
    title: "Spreadsheets & Complex Matrices",
    desc: "Translates nested Excel and CSV feature matrices, pricing tiers, and calculation rules into clean logic.",
    badge: "Data",
    icon: FileSpreadsheet,
    color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
  },
  {
    title: "Figma & UI Screen Specs",
    desc: "Extracts component trees, interactive states, form validations, and error behaviors straight from design frames.",
    badge: "Design",
    icon: PenTool,
    color: "text-purple-500 bg-purple-500/10 border-purple-500/20",
  },
  {
    title: "BDD & Acceptance Criteria",
    desc: "Outputs ready-to-test Given/When/Then scenarios compatible with Cucumber, Cypress, and Jest.",
    badge: "Testing",
    icon: CheckSquare,
    color: "text-amber-500 bg-amber-500/10 border-amber-500/20",
  },
  {
    title: "Enterprise Compliance & Security",
    desc: "Runs extraction in private ephemeral sandboxes. Your documents are never retained or trained on public models.",
    badge: "Security",
    icon: ShieldCheck,
    color: "text-rose-500 bg-rose-500/10 border-rose-500/20",
  },
];

const supportedFormats = [
  { name: "PDF & Word", badge: ".pdf, .docx, .doc" },
  { name: "Sheets & CSV", badge: ".xlsx, .xls, .csv" },
  { name: "Presentations", badge: ".pptx, .key" },
  { name: "Figma & Design", badge: "Design Tokens & Frames" },
];

const faqs = [
  {
    id: "item-1",
    question: "What exactly is AI requirement extraction?",
    answer:
      "AI requirement extraction turns static documents (BRDs, PRDs, spreadsheets, slides, Figma) into highly structured development requirements, actionable user stories, and Gherkin acceptance criteria ready for immediate engineering execution.",
  },
  {
    id: "item-2",
    question: "How does WalnutAI handle exceptionally large documents?",
    answer:
      "WalnutAI uses a proprietary RAG (Retrieval-Augmented Generation) pipeline that chunks and indexes documents in semantic context. Stateful checkpointing ensures large 100+ page files are processed reliably with zero information drop.",
  },
  {
    id: "item-3",
    question: "Can I process multiple distinct documents at once?",
    answer:
      "Yes. You can upload multiple related documents (for example, a BRD, an Excel rate matrix, and a Figma link) simultaneously. WalnutAI cross-references all sources into a unified, consolidated backlog.",
  },
  {
    id: "item-4",
    question: "Can I edit the stories before they go to our backlog?",
    answer:
      "Absolutely. You have 100% control through an interactive staging review screen. You can accept, reject, edit, split, or merge extracted user stories before syncing them to Jira, Azure DevOps, or GitHub.",
  },
  {
    id: "item-5",
    question: "Are our confidential corporate documents secure?",
    answer:
      "Yes. Every extraction job runs in an isolated ephemeral sandbox. Customer data and uploaded documents are never retained, logged for external viewing, or used to train public AI models.",
  },
  {
    id: "item-6",
    question: "Does this connect directly to the WalnutAI Cloud Agent?",
    answer:
      "Yes! Extracted stories can be passed directly to WalnutAI's Cloud Agent to implement code, run tests, and open pull requests autonomously.",
  },
];

const DocumentAnimation = () => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((s) => (s + 1) % 5);
    }, 2000);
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
          <Database className="w-3.5 h-3.5 text-orange-400" />
          intelligence-pipeline // BRD-Phoenix-v2
        </div>
        <Badge
          variant="outline"
          className="text-[10px] text-emerald-400 border-emerald-500/30 bg-emerald-500/10"
        >
          ● ACTIVE
        </Badge>
      </div>

      <CardContent className="p-6 font-mono text-sm min-h-[290px] flex flex-col gap-4 text-zinc-300">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <span className="text-orange-500 font-bold">~</span> $ walnutai
          extract --source "Project_Phoenix_BRD.pdf"
        </motion.div>

        {step >= 1 && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3"
          >
            <UploadCloud className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
            <span>
              <span className="text-blue-400 font-semibold">[Ingestion]</span>{" "}
              Parsing 100-page PDF... Found 24 sections, 15 tables.
            </span>
          </motion.div>
        )}

        {step >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3"
          >
            <BrainCircuit className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
            <span>
              <span className="text-orange-400 font-semibold">[Analysis]</span>{" "}
              Applying RAG pipeline to map user journeys & security
              constraints...
            </span>
          </motion.div>
        )}

        {step >= 3 && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3"
          >
            <Layers className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
            <span>
              <span className="text-yellow-400 font-semibold">
                [Extraction]
              </span>{" "}
              Synthesizing 42 user stories with Gherkin acceptance criteria...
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
              <strong>Success!</strong> 42 stories & 8 epics staged. Synced to
              backlog.
            </span>
          </motion.div>
        )}
      </CardContent>

      <div className="px-6 py-2.5 bg-white/[0.02] border-t border-white/5 flex items-center justify-between text-xs text-zinc-500 font-mono">
        <span>Extraction: 100% · Accuracy: High</span>
        <span className="text-orange-400 font-semibold">Status: Synced</span>
      </div>
    </Card>
  );
};

export default function IntelligenceHubPage() {
  return (
    <div className="min-h-screen bg-transparent text-foreground overflow-hidden">
      {/* --- HERO SECTION --- */}
      <section className="relative min-h-[calc(100vh-4rem)] lg:min-h-[90vh] py-12 lg:py-0 px-4 sm:px-6 lg:px-8 flex items-center justify-center overflow-hidden">
        <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-600/15 rounded-full blur-[140px] -z-10 pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[120px] -z-10 pointer-events-none" />

        <div className="container mx-auto max-w-7xl relative z-10 grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-14 w-full">
          {/* Left Column */}
          <div className="flex flex-col items-start text-left max-w-2xl">
            <Badge
              variant="outline"
              className="mb-5 px-3.5 py-1 text-xs font-semibold border-orange-500/30 bg-orange-500/10 text-orange-600 dark:text-orange-400"
            >
              <BrainCircuit className="w-3.5 h-3.5 mr-1.5 text-orange-500" />
              WalnutAI Intelligence Hub
            </Badge>

            <AnimatedHeading as="h1" className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-5 leading-[1.1]">
              Turn Any Document Into <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-orange-400 to-amber-500 drop-shadow-sm">
                Dev-Ready Requirements.
              </span>
            </AnimatedHeading>

            <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-8 max-w-xl leading-relaxed">
              Upload Word, PDF, Excel, CSV, PowerPoint, Figma, or Jira files.
              WalnutAI extracts structured user stories, acceptance criteria,
              and technical modules in minutes.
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
              Trusted by product and engineering teams accelerating requirements
              to code
            </p>
          </div>

          {/* Right Column - Terminal */}
          <div className="w-full flex justify-center lg:justify-end">
            <DocumentAnimation />
          </div>
        </div>
      </section>

      {/* --- STATS SECTION --- */}
      <section className="py-10 border-y border-border/40 bg-muted/10">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="text-center p-6 bg-card/60">
              <div className="text-4xl font-extrabold text-orange-500 mb-1">
                40X
              </div>
              <CardTitle className="text-sm uppercase tracking-wider mb-1 text-foreground/80">
                Faster Extraction
              </CardTitle>
              <CardDescription className="text-xs">
                Than traditional manual decomposition of complex specifications.
              </CardDescription>
            </Card>

            <Card className="text-center p-6 bg-card/60">
              <div className="text-4xl font-extrabold text-foreground mb-1">
                5 min
              </div>
              <CardTitle className="text-sm uppercase tracking-wider mb-1 text-foreground/80">
                100-Page BRD Ingestion
              </CardTitle>
              <CardDescription className="text-xs">
                Complete structured story extraction with zero dropped tables.
              </CardDescription>
            </Card>

            <Card className="text-center p-6 bg-card/60">
              <div className="text-4xl font-extrabold text-orange-500 mb-1">
                10+
              </div>
              <CardTitle className="text-sm uppercase tracking-wider mb-1 text-foreground/80">
                Native Formats
              </CardTitle>
              <CardDescription className="text-xs">
                PDF, Word, Excel, CSV, PPTX, Figma, Jira, and Confluence.
              </CardDescription>
            </Card>
          </div>
        </div>
      </section>

      {/* --- OVERVIEW STATEMENT --- */}
      <section className="py-16 px-4 text-center">
        <div className="container mx-auto max-w-4xl px-4">
          <Badge
            variant="outline"
            className="mb-4 text-xs font-semibold border-orange-500/20 text-orange-500"
          >
            <Flame className="w-3.5 h-3.5 mr-1" /> Requirements to Execution
          </Badge>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
            Eliminate the weeks spent translating documents into sprint tickets
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Engineering teams lose hundreds of sprint hours manually re-reading
            80-page business requirements, transcribing tables, and authoring
            acceptance criteria. WalnutAI extracts, validates, and structures
            your backlog in minutes.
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
              Extraction Architecture
            </Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-3">
              How the <span className="text-orange-500">Intelligence Hub</span>{" "}
              Works
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              A stateful, multi-phase pipeline turning unstructured data into
              clear development tasks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {extractionPillars.map((item, idx) => {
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

      {/* --- DUAL SHOWCASE: Input Ingestion & Structured Output --- */}
      <section className="py-16 px-4 border-t border-border/40">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Showcase 1: Raw Document Ingestion */}
          <Card className="p-6 sm:p-8 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-500 mb-4">
                <FileText className="w-5 h-5" />
              </div>
              <Badge
                variant="outline"
                className="mb-2 text-xs text-orange-500 border-orange-500/20"
              >
                Universal Ingestion
              </Badge>
              <CardTitle className="text-2xl font-bold mb-3">
                Process Multi-Format Documentation
              </CardTitle>
              <CardDescription className="text-sm leading-relaxed mb-4">
                Upload raw BRDs, spreadsheets, slides, and design links
                simultaneously. The pipeline extracts text, tables, formulas,
                and visual frames into a unified semantic representation.
              </CardDescription>
              <div className="space-y-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  Preserves complex table hierarchies and formula references
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  Deconstructs multi-screen UI flows from Figma frames
                </div>
              </div>
            </div>

            <div className="bg-zinc-950 rounded-xl p-4 border border-zinc-800 font-mono text-xs text-zinc-300">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-zinc-800 text-zinc-500 text-[11px]">
                <span>pipeline/ingestion_report.json</span>
                <Badge variant="secondary" className="text-[10px] py-0">
                  Ingested
                </Badge>
              </div>
              <div className="space-y-1 text-zinc-400 overflow-x-auto">
                <p>{"{"}</p>
                <p className="pl-4">
                  "source":{" "}
                  <span className="text-emerald-300">
                    "Project_Phoenix_BRD.pdf"
                  </span>
                  ,
                </p>
                <p className="pl-4">
                  "pages": <span className="text-yellow-300">104</span>,
                </p>
                <p className="pl-4">
                  "modulesDetected": [
                  <span className="text-emerald-300">"Auth"</span>,{" "}
                  <span className="text-emerald-300">"Billing"</span>,{" "}
                  <span className="text-emerald-300">"AuditLog"</span>],
                </p>
                <p className="pl-4">
                  "tablesExtracted": <span className="text-yellow-300">15</span>
                  ,
                </p>
                <p className="pl-4">
                  "status":{" "}
                  <span className="text-emerald-400">
                    "RAG_INDEXED_SUCCESS"
                  </span>
                </p>
                <p>{"}"}</p>
              </div>
            </div>
          </Card>

          {/* Showcase 2: Structured Story Generation */}
          <Card className="p-6 sm:p-8 grid md:grid-cols-2 gap-8 items-center">
            <div className="order-last md:order-first bg-zinc-950 rounded-xl p-4 border border-zinc-800">
              <div className="flex items-start gap-3 mb-3">
                <CheckSquare className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-white">
                    US-102: User MFA Verification Flow
                  </div>
                  <p className="text-xs text-zinc-400 font-mono">
                    Epic: Authentication & Session Security · Priority: High
                  </p>
                </div>
              </div>
              <div className="pt-3 border-t border-zinc-800 space-y-1.5 text-xs text-zinc-300">
                <div className="text-zinc-400">
                  <span className="text-purple-400 font-semibold">
                    Scenario:
                  </span>{" "}
                  Invalid TOTP code retry limit
                </div>
                <div className="flex items-center gap-2 text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Given: User has MFA
                  enabled and enters incorrect token 3 times
                </div>
                <div className="flex items-center gap-2 text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Then: Session locks
                  for 15 minutes and triggers audit email
                </div>
              </div>
            </div>

            <div>
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-4">
                <CheckSquare className="w-5 h-5" />
              </div>
              <Badge
                variant="outline"
                className="mb-2 text-xs text-emerald-500 border-emerald-500/20"
              >
                Dev-Ready Stories
              </Badge>
              <CardTitle className="text-2xl font-bold mb-3">
                BDD User Stories & Acceptance Criteria
              </CardTitle>
              <CardDescription className="text-sm leading-relaxed mb-4">
                Every requirement is synthesized into standard agile stories
                with Given/When/Then scenarios ready for engineers or WalnutAI
                Cloud Agents.
              </CardDescription>
              <div className="space-y-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  Pre-configured for Jira, Azure DevOps, and GitHub Issues
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  1-click dispatch to Cloud Agent for code implementation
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
              From Raw File to Sprint Ticket in{" "}
              <span className="text-orange-500">5 Steps</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              A transparent, deterministic execution engine with full governance
              at every stage.
            </p>
          </div>

          {/* Connected Process Flow */}
          <div className="relative">
            {/* Desktop Horizontal Connecting Track */}
            <div className="hidden lg:block absolute top-[45px] left-[5%] right-[5%] h-[2px] bg-gradient-to-r from-orange-500/20 via-orange-500/50 to-orange-500/20 -z-0" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
              {lifecyclePhases.map((phase, idx) => {
                const PhaseIcon = phase.icon;
                return (
                  <div
                    key={idx}
                    className="flex flex-col items-center text-center group"
                  >
                    {/* Stepper Node */}
                    <div className="relative mb-5 flex items-center justify-center">
                      <div className="w-[52px] h-[52px] rounded-2xl bg-transparent border-2 border-orange-500/30 group-hover:border-orange-500 shadow-md group-hover:shadow-orange-500/20 transition-all duration-300 flex items-center justify-center text-orange-500 group-hover:scale-110">
                        <PhaseIcon className="w-6 h-6" />
                      </div>
                      <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-orange-500 text-white font-mono text-[11px] font-bold flex items-center justify-center shadow-sm">
                        {phase.num}
                      </span>
                    </div>

                    {/* Step Card */}
                    <Card className="w-full h-full p-5 bg-transparent/80 backdrop-blur-sm border-border/60 group-hover:border-orange-500/30 transition-all duration-300 group-hover:shadow-lg flex flex-col justify-between text-left">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-orange-500 font-bold block mb-1">
                          Phase {phase.num} · {phase.phase}
                        </span>
                        <CardTitle className="text-base font-bold mb-2 text-foreground group-hover:text-orange-500 transition-colors">
                          {phase.title}
                        </CardTitle>
                        <CardDescription className="text-xs leading-relaxed text-muted-foreground">
                          {phase.desc}
                        </CardDescription>
                      </div>

                      <div className="pt-3 mt-4 border-t border-border/40 flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                        <span>Step 0{phase.num}/05</span>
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

      {/* --- CAPABILITIES GRID --- */}
      <section className="py-20 sm:py-24 px-4 border-t border-border/40 bg-gradient-to-b from-orange-500/[0.03] via-background to-muted/20 relative overflow-hidden">
        {/* Subtle ambient lighting */}
        <div className="absolute top-1/3 left-10 w-96 h-96 bg-orange-500/[0.05] rounded-full blur-[140px] pointer-events-none -z-0" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-500/[0.04] rounded-full blur-[130px] pointer-events-none -z-0" />

        <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge
              variant="outline"
              className="mb-3 text-xs uppercase tracking-wider text-orange-500 border-orange-500/20"
            >
              Multi-Asset Synthesis
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
              What You Can <span className="text-orange-500">Extract</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              Turn any project asset into immediate developer velocity and
              executable specs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {extractionCapabilities.map((cap, idx) => {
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

      {/* --- SUPPORTED FORMATS --- */}
      <section className="py-12 border-t border-border/40 bg-muted/10">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-bold">Supported Ingestion Formats</h3>
              <p className="text-xs text-muted-foreground">
                No re-formatting required. Drop your files directly into the
                hub.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full md:w-auto">
              {supportedFormats.map((format, idx) => (
                <Card
                  key={idx}
                  className="p-3 text-center min-w-[130px] bg-card/60"
                >
                  <p className="font-semibold text-xs text-foreground">
                    {format.name}
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    {format.badge}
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
            <Zap className="w-3.5 h-3.5 mr-1" /> Accelerate Sprint Preparation
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Turn Requirements Into Software Faster
          </h2>
          <p className="text-base text-muted-foreground mb-8 max-w-xl mx-auto">
            Connect requirements, code generation, automated testing, and
            deployment into one unified workflow.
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
              Learn how WalnutAI securely turns your essential documents into
              working software.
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
