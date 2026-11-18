"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FeaturesSection } from "../components/FeaturesSection";
import { AnimatedHeading } from "@/components/AnimatedHeading";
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
  Calendar,
  User,
} from "lucide-react";
import Image from "next/image";
import { cdnUrl } from "@/lib/cdn";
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
  const [latestBlogs, setLatestBlogs] = useState<
    Array<{
      slug: string;
      title: string;
      excerpt: string;
      date: string;
      author: string;
      image?: string;
      category: string;
    }>
  >([]);
  const [loadingBlogs, setLoadingBlogs] = useState(true);

  useEffect(() => {
    fetch("/api/blogs?limit=3")
      .then((res) => res.json())
      .then((data) => {
        if (data?.posts) {
          setLatestBlogs(data.posts);
        }
      })
      .catch((err) => console.error("Error fetching homepage blogs:", err))
      .finally(() => setLoadingBlogs(false));
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      const totalPages = Math.ceil(coverageItems.length / 12);
      setCoveragePage((prev) => (prev + 1) % totalPages);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col bg-white dark:bg-black text-black dark:text-white overflow-hidden">
      {/* Full-width Ribbon Animation Background */}
      <RibbonBackground className="opacity-[0.12]" />

      {/* Thin Outer Border Guide Lines Throughout the Page */}
      <div className="pointer-events-none fixed inset-0 z-20 flex justify-center">
        <div className="w-full max-w-6xl h-full mx-auto px-4 sm:px-8 border-x border-neutral-200/50 dark:border-neutral-800/50" />
      </div>

      <main className="flex-1 relative z-10">
        {/* --- Hero Section --- */}
        <section className="relative min-h-[100dvh] pt-12 pb-8 md:pt-16 md:pb-12 lg:pt-20 lg:pb-16 px-4 flex justify-center items-center">
          <div className="container relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-12 items-center">
            {/* Left Column: Copy & CTAs */}
            <div className="flex flex-col items-start text-left">
              <Badge
                variant="outline"
                className="px-3.5 py-1.5 rounded-full border-orange-500/30 bg-orange-500/10 text-orange-500 text-xs sm:text-sm font-semibold mb-6 flex items-center gap-1.5 backdrop-blur-sm"
              >
                <Sparkles className="w-3.5 h-3.5 text-orange-500" />
                AI-Powered Development Platform
              </Badge>

              <AnimatedHeading
                as="h1"
                className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4 text-black dark:text-white leading-[1.1]"
              >
                AI-Powered{" "}
                <span className="text-orange-500">SDLC Automation</span>
              </AnimatedHeading>

              <h2 className="text-xl md:text-2xl font-semibold text-black dark:text-white mb-4">
                From Requirements to Release
              </h2>
              <p className="text-lg text-black dark:text-white max-w-2xl mb-6 leading-relaxed">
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
                  className="w-full sm:w-auto h-11 px-6 rounded-full bg-transparent border-border text-black dark:text-white font-semibold text-sm hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                >
                  <svg
                    className="w-4 h-4 mr-2 text-black dark:text-white"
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

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-black dark:text-white font-medium">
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
                  <div className="text-xs sm:text-sm uppercase tracking-wider text-white font-semibold mb-1">
                    SWE-BENCHMARKED
                  </div>
                  <div className="text-xs sm:text-sm text-white">
                    439 of 500 real GitHub issues resolved
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    96%
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white font-semibold">
                    Avg Requirement Coverage
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    80%
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white font-semibold">
                    Cut release risk
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    15+ hrs
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white font-semibold">
                    Saved Per Sprint
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    5 min
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white font-semibold">
                    First Gap Analysis
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- Coverage Section --- */}
        <section className="border-y border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black text-black dark:text-white overflow-hidden relative">
          <div className="container relative z-10 w-full max-w-6xl mx-auto flex flex-col md:flex-row border-x border-neutral-200 dark:border-neutral-800 px-0">
            {/* Left Side: Copy & CTA */}
            <div className="w-full md:w-[35%] flex flex-col items-start text-left py-12 md:py-16 px-6 sm:px-10 border-b md:border-b-0 md:border-r border-neutral-200 dark:border-neutral-800 justify-center">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-medium tracking-tight leading-tight mb-8 text-black dark:text-white">
                Covering every dimension of the software development lifecycle.
              </h2>
              <Link
                href="/features"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-black text-white dark:bg-white dark:text-black font-semibold text-sm hover:bg-black/90 dark:hover:bg-white/90 hover:scale-105 transition-all shadow-md"
              >
                Explore Features
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>

            {/* Right Side: Grid of 8 Items (Table-like grid layout) */}
            <div className="w-full md:w-[65%] flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={coveragePage}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-2 sm:grid-cols-4 w-full divide-x divide-y divide-neutral-200 dark:divide-neutral-800 border-b sm:border-b-0 border-neutral-200 dark:border-neutral-800"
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
                          className="aspect-[4/3] sm:aspect-square flex items-center justify-center p-4 bg-white dark:bg-black hover:bg-neutral-50 dark:hover:bg-neutral-900/60 transition-colors group cursor-pointer border-t first:border-t-0 sm:[&:nth-child(-n+4)]:border-t-0"
                        >
                          <span
                            className={`font-semibold text-xs sm:text-sm md:text-base text-center transition-all group-hover:scale-105 ${colorClass}`}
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
          <div className="container relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-8 flex flex-col items-center">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 text-white">
                Find Out What You're Missing In 5 Minutes
              </h2>
              <p className="text-white text-lg sm:text-xl max-w-2xl mx-auto font-medium">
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
              <p className="text-white font-medium text-sm sm:text-base">
                You'll discover at least 5 things you didn't know were missing.
                If not, we'll personally review your setup for free.
              </p>
            </div>
          </div>
        </section>

        {/* --- What Teams Achieve Section --- */}
        <section className="py-20 sm:py-32 px-4 bg-white dark:bg-black border-t border-border/40 relative overflow-hidden">
          <div className="container relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-8">
            <div className="mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-black dark:text-white">
                What Teams Achieve Using{" "}
                <span className="text-orange-500">WalnutAI</span>
              </h2>
              <h3 className="text-xl font-bold text-black dark:text-white mb-4">
                Outcomes teams see in their first 90 days
              </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch min-h-[600px]">
              {/* Left Side: Interactive Tab List */}
              <div className="lg:col-span-4 flex flex-col gap-3 h-full">
                {achieveItems.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveAchieveTab(idx)}
                    className={`flex-1 flex flex-col justify-center text-left p-3 sm:p-4 rounded-2xl transition-all duration-300 border-2 ${
                      activeAchieveTab === idx
                        ? "bg-white dark:bg-black border-orange-500 shadow-lg shadow-orange-500/10 scale-[1.02] z-10"
                        : "bg-white dark:bg-black backdrop-blur-sm border-neutral-200 dark:border-neutral-800 hover:border-orange-500/50"
                    }`}
                  >
                    <div className="text-orange-500 font-extrabold text-[9px] sm:text-[10px] uppercase tracking-tight mb-1">
                      {item.kicker}
                    </div>
                    <h4 className="font-bold text-xs sm:text-sm text-black dark:text-white transition-colors">
                      {item.title}
                    </h4>
                  </button>
                ))}
              </div>

              {/* Right Side: Active Content Display */}
              <div className="lg:col-span-8 bg-white dark:bg-black border border-border/50 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden h-full flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeAchieveTab}
                    initial={{ opacity: 0, y: 20, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.98 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="flex flex-col h-full justify-between"
                  >
                    <div>
                      <h3 className="text-xl sm:text-3xl font-bold mb-4 text-black dark:text-white leading-tight">
                        {achieveItems[activeAchieveTab].title}
                      </h3>
                      <p className="text-black dark:text-white text-base sm:text-lg leading-relaxed mb-6 max-w-2xl">
                        {achieveItems[activeAchieveTab].description}
                      </p>
                    </div>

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
        <section className="py-20 sm:py-32 px-4 border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black relative overflow-hidden">
          {/* Dot Matrix Grid SVG spanning entire section - reduced to 20% visibility */}
          <div className="absolute inset-0 pointer-events-none select-none overflow-hidden opacity-20">
            <svg
              className="absolute inset-0 w-full h-full text-neutral-300 dark:text-neutral-700/60"
              xmlns="http://www.w3.org/2000/svg"
              width="100%"
              height="100%"
              fill="none"
            >
              <defs>
                {/* Regular base dot pattern across full width and height */}
                <pattern
                  id="dot-grid-pattern"
                  width="28"
                  height="28"
                  patternUnits="userSpaceOnUse"
                >
                  <circle
                    cx="2"
                    cy="2"
                    r="1.2"
                    fill="currentColor"
                    opacity="0.35"
                  />
                </pattern>

                {/* Accent glowing dot pattern (strictly orange, red, gray, and white) */}
                <pattern
                  id="dot-accent-pattern"
                  width="112"
                  height="112"
                  patternUnits="userSpaceOnUse"
                >
                  <circle
                    cx="28"
                    cy="28"
                    r="1.6"
                    className="fill-orange-500/70 dark:fill-orange-400/90"
                  />
                  <circle
                    cx="84"
                    cy="56"
                    r="1.5"
                    className="fill-red-500/60 dark:fill-red-400/80"
                  />
                  <circle
                    cx="2"
                    cy="84"
                    r="1.4"
                    className="fill-gray-400/60 dark:fill-gray-400/70"
                  />
                  <circle
                    cx="56"
                    cy="2"
                    r="1.5"
                    className="fill-white/80 dark:fill-white/90"
                  />
                  <circle
                    cx="100"
                    cy="98"
                    r="1.3"
                    className="fill-orange-500/60 dark:fill-orange-400/80"
                  />
                  <circle
                    cx="44"
                    cy="72"
                    r="1.4"
                    className="fill-red-500/50 dark:fill-red-400/70"
                  />
                </pattern>

                {/* Smooth top and bottom fade mask */}
                <linearGradient id="dot-fade-mask" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="white" stopOpacity="0" />
                  <stop offset="12%" stopColor="white" stopOpacity="1" />
                  <stop offset="88%" stopColor="white" stopOpacity="1" />
                  <stop offset="100%" stopColor="white" stopOpacity="0" />
                </linearGradient>

                <mask id="section-mask">
                  <rect width="100%" height="100%" fill="url(#dot-fade-mask)" />
                </mask>
              </defs>

              {/* Full section base dot matrix */}
              <rect
                width="100%"
                height="100%"
                fill="url(#dot-grid-pattern)"
                mask="url(#section-mask)"
              />

              {/* Scattered glowing accent dots */}
              <rect
                width="100%"
                height="100%"
                fill="url(#dot-accent-pattern)"
                mask="url(#section-mask)"
              />
            </svg>
          </div>

          <div className="container relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <Badge
                variant="outline"
                className="mb-3 text-xs uppercase tracking-wider text-orange-500 border-orange-500/20"
              >
                Enterprise Infrastructure
              </Badge>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 tracking-tight text-black dark:text-white">
                Built with{" "}
                <span className="text-orange-500">Modern Technologies</span>
              </h2>
              <p className="text-black dark:text-white text-base sm:text-lg">
                Engineered from the ground up for high-throughput AI
                orchestration, deterministic code analysis, and enterprise-grade
                reliability.
              </p>
            </div>

            {/* Categorized Tech Stack Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {[
                {
                  title: "AI & Agentic Core",
                  desc: "Orchestrated multi-agent reasoning, AST syntax parsing, and semantic context retrieval.",
                  icon: Sparkles,
                  color: "text-orange-500",
                  bgGradient:
                    "from-purple-950/40 via-purple-900/20 to-black/60",
                  cardBorder: "hover:border-purple-500/50",
                  wireColor: "#a855f7",
                  stack: ["LangChain", "Python", "TypeScript", "Tree-Sitter"],
                },
                {
                  title: "Message Streaming",
                  desc: "Ultra-low-latency event delivery and resilient task scheduling across agent workers.",
                  icon: Workflow,
                  color: "text-emerald-500",
                  bgGradient:
                    "from-emerald-950/40 via-emerald-900/20 to-black/60",
                  cardBorder: "hover:border-emerald-500/50",
                  wireColor: "#10b981",
                  stack: ["RabbitMQ", "Redis", "Node.js", "Go"],
                },
                {
                  title: "Data & Vector State",
                  desc: "ACID-compliant relational mapping paired with vector indices for full traceability.",
                  icon: Database,
                  color: "text-blue-500",
                  bgGradient: "from-blue-950/40 via-blue-900/20 to-black/60",
                  cardBorder: "hover:border-blue-500/50",
                  wireColor: "#3b82f6",
                  stack: ["PostgreSQL", "MongoDB", "GraphQL", "pgvector"],
                },
                {
                  title: "Sandboxed Runtimes",
                  desc: "Isolated ephemerals, secure container sandboxes, and automated verification clusters.",
                  icon: Cloud,
                  color: "text-orange-500",
                  bgGradient: "from-amber-950/40 via-orange-950/20 to-black/60",
                  cardBorder: "hover:border-orange-500/50",
                  wireColor: "#f97316",
                  stack: ["Docker", "Kubernetes", "AWS", "React"],
                },
              ].map((cat, idx) => {
                const Icon = cat.icon;
                return (
                  <div
                    key={idx}
                    className="flex flex-col group transition-all duration-300"
                  >
                    {/* Visual Art Box with Wave Lines & Centered Logo Pill */}
                    <div
                      className={`aspect-[4/3] w-full rounded-2xl relative overflow-hidden flex items-center justify-center p-6 border border-neutral-200 dark:border-neutral-800 shadow-lg bg-neutral-50 dark:bg-black group-hover:scale-[1.02] transition-transform duration-300 ${cat.cardBorder}`}
                    >
                      {/* Gradient Backdrop */}
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${cat.bgGradient} opacity-60 dark:opacity-80`}
                      />

                      {/* SVG Flowing Curved Wave Strands */}
                      <svg
                        className="absolute inset-0 w-full h-full pointer-events-none"
                        viewBox="0 0 400 300"
                        preserveAspectRatio="none"
                        fill="none"
                      >
                        {Array.from({ length: 9 }).map((_, lineIdx) => {
                          const offset = (lineIdx - 4) * 14;
                          const d = `M -20 ${260 + offset * 1.5} C 120 ${180 + offset}, 240 ${80 - offset}, 420 ${40 - offset * 1.2}`;
                          return (
                            <path
                              key={lineIdx}
                              d={d}
                              stroke={cat.wireColor}
                              strokeWidth={lineIdx === 4 ? "2" : "1.2"}
                              strokeOpacity={0.15 + (lineIdx % 4) * 0.12}
                              strokeDasharray={
                                lineIdx % 2 === 0 ? "none" : "4 6"
                              }
                            />
                          );
                        })}
                      </svg>

                      {/* Center Floating White Rounded Icon Card (Mintlify style) */}
                      <div className="relative z-10 w-16 h-16 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 shadow-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Icon
                          className={`w-8 h-8 ${cat.color} drop-shadow-sm`}
                        />
                      </div>
                    </div>

                    {/* Card Content & Text Description */}
                    <div className="flex flex-col pt-4">
                      <h3 className="font-bold text-base mb-1.5 text-black dark:text-white">
                        {cat.title}
                      </h3>
                      <p className="text-xs text-black dark:text-white leading-relaxed mb-4">
                        {cat.desc}
                      </p>

                      {/* Tech Pills */}
                      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-neutral-200 dark:border-neutral-800">
                        {cat.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-neutral-100 dark:bg-neutral-900 text-black dark:text-white border border-neutral-200 dark:border-neutral-800"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Tech strip marquee */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-3 max-w-4xl mx-auto">
              <span className="text-xs uppercase tracking-wider text-black dark:text-white font-semibold mr-2">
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
                  className="px-3 py-1 rounded-full text-xs font-medium bg-transparent/90 border border-neutral-300 dark:border-neutral-700 text-black dark:text-white hover:text-orange-500 transition-colors shadow-2xs"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        <FeaturesSection />

        {/* --- Latest From Our Blog Section --- */}
        <section className="py-20 sm:py-28 px-4 bg-white dark:bg-black border-t border-border/40 relative overflow-hidden">
          <div className="container relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
              <div>
                <span className="text-orange-500 font-extrabold text-xs sm:text-sm uppercase tracking-wider mb-2 block">
                  Insights & Resources
                </span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black dark:text-white">
                  Latest From Our <span className="text-orange-500">Blog</span>
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-semibold text-orange-500 hover:text-orange-600 transition-colors group"
              >
                View all articles
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {loadingBlogs ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[1, 2, 3].map((n) => (
                  <div
                    key={n}
                    className="rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-neutral-100/40 dark:bg-neutral-900/40 p-6 animate-pulse flex flex-col h-96"
                  >
                    <div className="w-full h-48 bg-neutral-200 dark:bg-neutral-800 rounded-2xl mb-4" />
                    <div className="h-4 bg-neutral-200 dark:bg-neutral-800 rounded w-1/3 mb-3" />
                    <div className="h-6 bg-neutral-200 dark:bg-neutral-800 rounded w-5/6 mb-2" />
                    <div className="h-4 bg-neutral-200 dark:bg-neutral-800 rounded w-full mb-auto" />
                  </div>
                ))}
              </div>
            ) : latestBlogs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {latestBlogs.map((blog) => (
                  <Link
                    key={blog.slug}
                    href={`/blog/${blog.slug}`}
                    className="group flex flex-col bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 hover:border-orange-500/60 rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                  >
                    {/* Blog Image */}
                    <div className="relative w-full h-48 overflow-hidden bg-muted/20">
                      {blog.image ? (
                        <Image
                          src={cdnUrl(blog.image)}
                          alt={blog.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-orange-500/10 to-orange-500/5 flex items-center justify-center">
                          <span className="text-orange-500 font-bold text-lg tracking-wider">
                            WalnutAI
                          </span>
                        </div>
                      )}
                      <span className="absolute top-4 left-4 text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full bg-white/90 dark:bg-black/90 backdrop-blur-md text-orange-500 border border-orange-500/30">
                        {blog.category}
                      </span>
                    </div>

                    {/* Blog Content */}
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center gap-4 text-xs text-neutral-500 dark:text-neutral-400 mb-3">
                        <span className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5" />
                          {blog.date}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5" />
                          {blog.author}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-black dark:text-white group-hover:text-orange-500 transition-colors line-clamp-2 mb-2">
                        {blog.title}
                      </h3>

                      <p className="text-sm text-neutral-600 dark:text-neutral-400 line-clamp-3 mb-4 flex-1">
                        {blog.excerpt}
                      </p>

                      <div className="pt-4 border-t border-neutral-100 dark:border-neutral-900 flex items-center gap-1.5 text-xs font-semibold text-orange-500">
                        <span>Read article</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
        </section>
      </main>
    </div>
  );
}
