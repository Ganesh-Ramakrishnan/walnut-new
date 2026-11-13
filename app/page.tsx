"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FeaturesSection } from "../components/FeaturesSection";
import {
  ArrowRight,
  Cpu,
  Layers,
  Database,
  Cloud,
  Code2,
  Boxes,
  Workflow,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RibbonBackground } from "@/components/RibbonBackground";

const coverageItems = [
  "Requirements",
  "Documentation",
  "Transcripts",
  "Stories",
  "Code",
  "Testing",
  "Debugging",
  "Traceability",
  "Defects",
  "Auditing",
  "Compliance",
  "Quality",
  "Architecture",
  "Complexity",
  "Technical-Debt",
  "Gap-Analysis",
  "Code-Review",
  "Onboarding",
  "Monitoring",
  "Releases",
  "Automation",
  "Collaboration",
  "Risk-Detection",
  "Coverage",
];

const achieveItems = [
  {
    kicker: "Minutes, not days",
    title: "From Meeting Notes to Working Software",
    description:
      "Upload a transcript, document, or brief and get structured requirements, assigned stories, and code already in progress.",
    image: "/homepage/one.png",
  },
  {
    kicker: "Up to 80% fewer production defects",
    title: "Catch Bugs Before They Reach Users",
    description:
      "WalnutAI finds gaps between requirements, tests, and code before the sprint ends - helping teams catch defects earlier and ship with confidence.",
    image: "/homepage/two.png",
  },
  {
    kicker: "15+ hours saved every sprint",
    title: "QA Stops Writing. QA Starts Reviewing.",
    description:
      "WalnutAI generates structured, requirement-linked test cases automatically, freeing QA teams to focus on reviewing, refining, and approving them.",
    image: "/homepage/three.png",
  },
  {
    kicker: "100% traceability, zero maintenance",
    title: "Audit-Ready in One Click",
    description:
      "Every requirement, test case, and defect stays automatically linked and traceable - so audit evidence is ready whenever you need it.",
    image: "/homepage/four.png",
  },
  {
    kicker: "Catch issues before they escalate",
    title: "See Code Quality Risks Early",
    description:
      "WalnutAI monitors 7 quality dimensions and flags architectural drift, complexity, and risks before they become incidents - giving engineering leads visibility during sprint planning.",
    image: "/homepage/five.png",
  },
  {
    kicker: "60% faster ramp-up",
    title: "New Engineers Understand the Codebase Faster",
    description:
      "With every requirement, implementation, and test connected, new engineers can understand the codebase and start contributing from day one.",
    image: "/homepage/six.png",
  },
  {
    kicker: "Every commit, always",
    title: "Track Technical Debt in Real Time",
    description:
      "WalnutAI monitors technical debt across every commit, module, and story - helping teams identify and address issues before they compound.",
    image: "/homepage/seven.png",
  },
];

export default function Home() {
  const [coveragePage, setCoveragePage] = useState(0);
  const [activeAchieveTab, setActiveAchieveTab] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      const totalPages = Math.ceil(coverageItems.length / 12);
      setCoveragePage((prev) => (prev + 1) % totalPages);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col bg-transparent text-foreground overflow-hidden">
      {/* Full-width Ribbon Animation Background */}
      <RibbonBackground className="opacity-[0.12]" />

      <main className="flex-1 relative z-10">
        {/* --- Hero Section --- */}
        <section className="relative min-h-[100dvh] pt-12 pb-8 md:pt-16 md:pb-12 lg:pt-20 lg:pb-16 px-4 flex justify-center items-center">
          {/* Background Decorative Blobs */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[400px] md:h-[600px] opacity-20 pointer-events-none blur-[100px] bg-gradient-to-tr from-orange-500/40 via-purple-500/20 to-blue-500/40 rounded-full" />

          <div className="container relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-12 items-center">
            {/* Left Column: Copy & CTAs */}
            <div className="flex flex-col items-start text-left">
              <motion.h1
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.065,
                      delayChildren: 0.15,
                    },
                  },
                }}
                className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 text-orange-500 flex flex-wrap"
              >
                {"AI-Powered SDLC Automation"
                  .split(" ")
                  .map((word, wordIndex) => (
                    <span
                      key={wordIndex}
                      className="inline-block whitespace-nowrap mr-[0.3em]"
                    >
                      {Array.from(word).map((char, charIndex) => (
                        <motion.span
                          key={charIndex}
                          className="inline-block"
                          variants={{
                            hidden: {
                              opacity: 0,
                              x: -18,
                              filter: "blur(12px)",
                            },
                            visible: {
                              opacity: 1,
                              x: 0,
                              filter: "blur(0px)",
                              transition: {
                                duration: 0.75,
                                ease: [0.16, 1, 0.3, 1],
                              },
                            },
                          }}
                        >
                          {char}
                        </motion.span>
                      ))}
                    </span>
                  ))}
              </motion.h1>

              <h2 className="text-xl md:text-2xl font-semibold text-foreground/80 mb-4">
                From Requirements to Release
              </h2>
              <p className="text-lg text-foreground/60 max-w-2xl mb-6 leading-relaxed">
                WalnutAI connects your entire SDLC with AI that writes code,
                generates tests, finds gaps, and accelerates releases.
              </p>

              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 mb-8 w-full sm:w-auto">
                <Button
                  render={<Link href="https://app.walnutai.ai/signup" />}
                  className="w-full sm:w-auto h-11 px-6 rounded-full bg-orange-500 text-white font-semibold text-sm hover:bg-orange-600 hover:-translate-y-0.5 transition-all shadow-md shadow-orange-500/20"
                >
                  Start Free Trial
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
                <Button
                  variant="outline"
                  render={
                    <Link
                      href="https://www.youtube.com/@walnutai_ai"
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                  className="w-full sm:w-auto h-11 px-6 rounded-full bg-transparent border-border text-foreground font-semibold text-sm hover:bg-muted transition-colors"
                >
                  <svg
                    className="w-4 h-4 mr-2 text-foreground/70"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                    ></path>
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    ></path>
                  </svg>
                  Watch 2-min demo
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-foreground/60 font-medium">
                <div className="flex items-center gap-1.5">
                  <svg
                    className="w-4 h-4 text-green-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                      d="M5 13l4 4L19 7"
                    ></path>
                  </svg>
                  No credit card required
                </div>
                <div className="hidden sm:block text-border">•</div>
                <div className="flex items-center gap-1.5">
                  <svg
                    className="w-4 h-4 text-green-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                      d="M5 13l4 4L19 7"
                    ></path>
                  </svg>
                  SOC2 Type II Certified
                </div>
                <div className="hidden sm:block text-border">•</div>
                <div className="flex items-center gap-1.5">
                  <svg
                    className="w-4 h-4 text-green-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                      d="M5 13l4 4L19 7"
                    ></path>
                  </svg>
                  GDPR Ready
                </div>
              </div>
            </div>

            {/* Right Column: Stats Section */}
            <div className="relative flex flex-col w-full h-full justify-center lg:pl-10 group mt-8 lg:mt-0">
              {/* Animated Gradient Glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] sm:w-[95%] aspect-square rounded-full bg-[conic-gradient(from_0deg,#7c2d12,#c2410c,#000000,#7c2d12)] animate-[spin_4s_linear_infinite] blur-[60px] pointer-events-none"></div>

              <div className="relative grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-8 w-full p-2 sm:p-8">
                <div className="col-span-2 flex flex-col items-start text-left pb-6 sm:pb-8 border-b border-border/40">
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2 sm:mb-3">
                    87.8%
                  </div>
                  <div className="text-xs sm:text-sm uppercase tracking-wider text-white/80 font-semibold mb-1">
                    SWE-BENCHMARKED
                  </div>
                  <div className="text-xs sm:text-sm text-white/60">
                    439 of 500 real GitHub issues resolved
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    96%
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Avg Requirement Coverage
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    80%
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Cut release risk
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    15+ hrs
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Saved Per Sprint
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    5 min
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    First Gap Analysis
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- Coverage Section --- */}
        <section className="border-y border-border/40 bg-gradient-to-b from-blue-500/[0.04] via-background to-blue-500/[0.02] dark:from-blue-950/20 dark:via-background dark:to-background text-foreground overflow-hidden relative">
          {/* Subtle ambient light */}
          <div className="absolute top-1/2 left-0 w-72 h-72 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none -z-0" />
          <div className="container relative z-10 w-full max-w-7xl mx-auto flex flex-col md:flex-row border-x border-border/20 px-4 sm:px-8">
            {/* Left Side: Copy & CTA */}
            <div className="w-full md:w-[35%] flex flex-col items-start text-left py-12 md:py-16 pr-12 md:pr-16 pl-0 border-b md:border-b-0 md:border-r border-border/20 justify-center">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-medium tracking-tight leading-tight mb-8 text-foreground">
                Covering every dimension of the software development lifecycle.
              </h2>
              <Link
                href="/platform"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-black text-white dark:bg-white dark:text-black font-semibold text-sm hover:bg-black/90 dark:hover:bg-white/90 hover:scale-105 transition-all shadow-md"
              >
                Explore platform
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>

            {/* Right Side: Grid of 8 Items (Animated) */}
            <div className="w-full md:w-[65%] p-4 sm:p-8 flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={coveragePage}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-2 sm:grid-cols-4 w-full gap-4"
                >
                  {coverageItems
                    .slice(coveragePage * 8, coveragePage * 8 + 8)
                    .map((item, idx) => {
                      const textColors = [
                        "text-[#0079c1]", // Blue
                        "text-[#00e396]", // Mint
                        "text-black dark:text-white", // Default
                        "text-[#8e44ad]", // Purple
                        "text-[#ff9800]", // Orange
                        "text-[#e74c3c]", // Red
                        "text-[#3498db]", // Light Blue
                        "text-[#f1c40f]", // Yellow
                        "text-[#1abc9c]", // Turquoise
                        "text-[#d35400]", // Burnt Orange
                        "text-[#9b59b6]", // Amethyst
                        "text-[#2ecc71]", // Emerald
                      ];

                      // With 12 unique colors, we can just assign them directly
                      const colorClass = textColors[idx % textColors.length];
                      return (
                        <div
                          key={idx}
                          className="aspect-[4/3] sm:aspect-square flex items-center justify-center p-4 rounded-xl border border-border/10 bg-white dark:bg-[#0d0d0d] shadow-sm hover:shadow-md hover:-translate-y-1 hover:bg-zinc-50 dark:hover:bg-[#1a1a1a] transition-all group cursor-pointer"
                        >
                          <span
                            className={`font-bold text-sm sm:text-base text-center transition-all group-hover:scale-105 ${colorClass}`}
                          >
                            {item}
                          </span>
                        </div>
                      );
                    })}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* --- Missing in 5 Minutes Section --- */}
        <section className="py-20 sm:py-28 px-4 bg-orange-500 text-white relative overflow-hidden">
          {/* Subtle ambient glows */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-400/25 rounded-full blur-[120px] pointer-events-none -z-0" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-amber-400/20 rounded-full blur-[120px] pointer-events-none -z-0" />

          <div className="container relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 flex flex-col items-center">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 text-white">
                Find Out What You're Missing In 5 Minutes
              </h2>
              <p className="text-orange-100 text-lg sm:text-xl max-w-2xl mx-auto font-medium">
                Upload one requirements document. Connect one repo. See the
                gaps.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16 w-full text-center">
              {[
                "Sign up free (no credit card required)",
                "Upload a requirements doc or connect your Jira",
                "Connect your GitHub repo (read-only access)",
                "Get your first gap analysis in 5 minutes",
              ].map((step, idx) => (
                <div key={idx} className="flex flex-col items-center relative">
                  <div className="w-14 h-14 rounded-full bg-white text-orange-600 flex items-center justify-center font-black text-2xl mb-4 shadow-lg shadow-black/10 z-10">
                    {idx + 1}
                  </div>
                  {/* Connector Line (Desktop) */}
                  {idx < 3 && (
                    <div className="hidden md:block absolute top-7 left-[60%] right-[-40%] h-[2px] bg-white/30 z-0" />
                  )}
                  <p className="text-white font-semibold text-base px-2 leading-snug">
                    {step}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/25 rounded-2xl px-6 py-5 inline-flex flex-col sm:flex-row items-center gap-3 text-center shadow-lg">
              <span className="text-white font-extrabold whitespace-nowrap bg-white/20 px-3 py-1 rounded-full text-xs uppercase tracking-wider">
                Outcome Promise :
              </span>
              <p className="text-orange-50 font-medium text-sm sm:text-base">
                You'll discover at least 5 things you didn't know were missing.
                If not, we'll personally review your setup for free.
              </p>
            </div>
          </div>
        </section>

        {/* --- What Teams Achieve Section --- */}
        <section className="py-20 sm:py-32 px-4 bg-gradient-to-b from-emerald-500/[0.04] via-muted/30 to-background border-t border-border/40 relative overflow-hidden">
          {/* Subtle ambient emerald and warm glows */}
          <div className="absolute top-1/4 right-10 w-96 h-96 bg-emerald-500/[0.07] rounded-full blur-[130px] pointer-events-none -z-0" />
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-orange-500/[0.05] rounded-full blur-[110px] pointer-events-none -z-0" />

          <div className="container relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8">
            <div className="mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                What Teams Achieve Using{" "}
                <span className="text-orange-500">WalnutAI</span>
              </h2>
              <h3 className="text-xl font-bold text-foreground/80 mb-4">
                Outcomes teams see in their first 90 days
              </h3>
            </div>

            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start min-h-[600px]">
              {/* Left Side: Interactive Tab List */}
              <div className="w-full lg:w-[35%] flex flex-col gap-3">
                {achieveItems.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveAchieveTab(idx)}
                    className={`text-left p-3 sm:p-4 rounded-2xl transition-all duration-300 border-2 ${
                      activeAchieveTab === idx
                        ? "bg-background border-orange-500 shadow-lg shadow-orange-500/10 scale-[1.02] z-10"
                        : "bg-background/50 backdrop-blur-sm border-transparent hover:bg-background/90 hover:border-border/50 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <div className="text-orange-500 font-extrabold text-[9px] sm:text-[10px] uppercase tracking-tight mb-1">
                      {item.kicker}
                    </div>
                    <h4 className="font-bold text-xs sm:text-sm text-foreground transition-colors">
                      {item.title}
                    </h4>
                  </button>
                ))}
              </div>

              {/* Right Side: Active Content Display */}
              <div className="w-full lg:w-[65%] bg-transparent/90 backdrop-blur-md border border-border/50 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden h-full flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeAchieveTab}
                    initial={{ opacity: 0, y: 20, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.98 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="flex flex-col h-full"
                  >
                    <h3 className="text-xl sm:text-3xl font-bold mb-4 text-foreground leading-tight">
                      {achieveItems[activeAchieveTab].title}
                    </h3>
                    <p className="text-foreground/70 text-base sm:text-lg leading-relaxed mb-6 max-w-2xl">
                      {achieveItems[activeAchieveTab].description}
                    </p>

                    <div className="rounded-2xl overflow-hidden border border-border/30 shadow-inner bg-muted/20 relative mt-auto group">
                      <img
                        src={achieveItems[activeAchieveTab].image}
                        alt={achieveItems[activeAchieveTab].title}
                        className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 ring-1 ring-inset ring-black/10 dark:ring-white/10 rounded-2xl pointer-events-none" />
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* --- Built with Modern Tech Section --- */}
        <section className="py-20 sm:py-32 px-4 border-t border-border/40 bg-gradient-to-b from-indigo-500/[0.04] via-muted/20 to-background relative overflow-hidden">
          {/* Subtle ambient lighting */}
          <div className="absolute top-0 right-1/4 w-[500px] h-[400px] bg-indigo-500/[0.06] rounded-full blur-[140px] pointer-events-none -z-0" />
          <div className="absolute bottom-0 left-1/4 w-[450px] h-[350px] bg-orange-500/[0.04] rounded-full blur-[130px] pointer-events-none -z-0" />

          <div className="container relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <Badge
                variant="outline"
                className="mb-3 text-xs uppercase tracking-wider text-orange-500 border-orange-500/20"
              >
                Enterprise Infrastructure
              </Badge>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 tracking-tight">
                Built with{" "}
                <span className="text-orange-500">Modern Technologies</span>
              </h2>
              <p className="text-foreground/70 text-base sm:text-lg">
                Engineered from the ground up for high-throughput AI
                orchestration, deterministic code analysis, and enterprise-grade
                reliability.
              </p>
            </div>

            {/* Categorized Tech Stack Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {/* Category 1: AI & Agentic Core */}
              <div className="rounded-2xl border border-border/60 bg-transparent/80 backdrop-blur-sm p-6 shadow-sm hover:shadow-md hover:border-orange-500/30 transition-all duration-300 flex flex-col justify-between group">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base mb-1 text-foreground">
                    AI & Agentic Core
                  </h3>
                  <p className="text-xs text-muted-foreground mb-4">
                    Orchestrated multi-agent reasoning, AST syntax parsing, and
                    semantic context retrieval.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 pt-3 border-t border-border/40">
                  {["LangChain", "Python", "TypeScript", "Tree-Sitter"].map(
                    (tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-xs font-medium bg-muted/60 text-foreground border border-border/40"
                      >
                        {tech}
                      </span>
                    ),
                  )}
                </div>
              </div>

              {/* Category 2: Async Streaming & Queueing */}
              <div className="rounded-2xl border border-border/60 bg-transparent/80 backdrop-blur-sm p-6 shadow-sm hover:shadow-md hover:border-blue-500/30 transition-all duration-300 flex flex-col justify-between group">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Workflow className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base mb-1 text-foreground">
                    Message Streaming
                  </h3>
                  <p className="text-xs text-muted-foreground mb-4">
                    Ultra-low-latency event delivery and resilient task
                    scheduling across agent workers.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 pt-3 border-t border-border/40">
                  {["RabbitMQ", "Redis", "Node.js", "Go"].map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-xs font-medium bg-muted/60 text-foreground border border-border/40"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Category 3: Data & Traceability Engine */}
              <div className="rounded-2xl border border-border/60 bg-transparent/80 backdrop-blur-sm p-6 shadow-sm hover:shadow-md hover:border-emerald-500/30 transition-all duration-300 flex flex-col justify-between group">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Database className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base mb-1 text-foreground">
                    Data & Vector State
                  </h3>
                  <p className="text-xs text-muted-foreground mb-4">
                    ACID-compliant relational mapping paired with vector indices
                    for full traceability.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 pt-3 border-t border-border/40">
                  {["PostgreSQL", "MongoDB", "GraphQL", "pgvector"].map(
                    (tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-xs font-medium bg-muted/60 text-foreground border border-border/40"
                      >
                        {tech}
                      </span>
                    ),
                  )}
                </div>
              </div>

              {/* Category 4: Cloud & Sandboxed Execution */}
              <div className="rounded-2xl border border-border/60 bg-transparent/80 backdrop-blur-sm p-6 shadow-sm hover:shadow-md hover:border-indigo-500/30 transition-all duration-300 flex flex-col justify-between group">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Cloud className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base mb-1 text-foreground">
                    Sandboxed Runtimes
                  </h3>
                  <p className="text-xs text-muted-foreground mb-4">
                    Isolated ephemerals, secure container sandboxes, and
                    automated verification clusters.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 pt-3 border-t border-border/40">
                  {["Docker", "Kubernetes", "AWS", "React"].map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-xs font-medium bg-muted/60 text-foreground border border-border/40"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Tech strip marquee */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-3 max-w-4xl mx-auto opacity-75">
              <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mr-2">
                Also supported:
              </span>
              {[
                "Java",
                "Go",
                "C#",
                "Next.js",
                "REST Webhooks",
                "OAuth 2.0",
                "GitHub Actions",
                "Azure Pipelines",
              ].map((item) => (
                <span
                  key={item}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-transparent/90 border border-border/60 text-muted-foreground hover:text-foreground transition-colors shadow-2xs"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        <FeaturesSection />
      </main>
    </div>
  );
}
