"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FeaturesSection } from "../components/FeaturesSection";
import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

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
    <div className="min-h-screen flex flex-col bg-background text-foreground overflow-hidden">
      <main className="flex-1">
        {/* --- Hero Section --- */}
        <section className="relative min-h-[100dvh] pt-12 pb-8 md:pt-16 md:pb-12 lg:pt-20 lg:pb-16 px-4 flex justify-center items-center">
          {/* Background Decorative Blobs */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[400px] md:h-[600px] opacity-20 pointer-events-none blur-[100px] bg-gradient-to-tr from-orange-500/40 via-purple-500/20 to-blue-500/40 rounded-full" />

          <div className="container relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-12 items-center">
            {/* Left Column: Copy & CTAs */}
            <div className="flex flex-col items-start text-left">
              <Link
                href="/hackathon"
                className="inline-flex items-start sm:items-center gap-2 px-4 py-2 sm:py-1.5 rounded-2xl sm:rounded-full bg-black text-white text-xs sm:text-sm font-medium border border-transparent hover:bg-gray-900 transition-colors mb-6 text-left leading-relaxed sm:leading-normal max-w-full"
              >
                <span className="flex-1">
                  Hackathon 26–27 September 2026{" "}
                  <span className="inline-block sm:inline mx-1">·</span> ₹1
                  Lakh+ prize pool
                  <span className="font-semibold underline ml-1 whitespace-nowrap block mt-1 sm:mt-0 sm:inline">
                    Register now &rarr;
                  </span>
                </span>
              </Link>

              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 text-orange-500">
                AI-Powered SDLC Automation
              </h1>

              <h2 className="text-xl md:text-2xl font-semibold text-foreground/80 mb-4">
                From Requirements to Release
              </h2>
              <p className="text-lg text-foreground/60 max-w-2xl mb-6 leading-relaxed">
                WalnutAI connects your entire SDLC with AI that writes code,
                generates tests, finds gaps, and accelerates releases.
              </p>

              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 mb-8 w-full sm:w-auto">
                <Link
                  href="/signup"
                  className="inline-flex w-full sm:w-auto items-center justify-center px-8 py-4 rounded-full bg-orange-500 text-white font-semibold text-lg hover:bg-orange-600 hover:-translate-y-0.5 transition-all shadow-lg shadow-orange-500/25"
                >
                  Start Free Trial
                  <svg
                    className="w-5 h-5 ml-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    ></path>
                  </svg>
                </Link>
                <Link
                  href="https://www.youtube.com/@walnutai_ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto items-center justify-center px-8 py-4 rounded-full bg-background border border-border text-foreground font-semibold text-lg hover:bg-muted transition-colors"
                >
                  <svg
                    className="w-5 h-5 mr-2 text-foreground/70"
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
                </Link>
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
        <section className="border-y border-border/20 bg-white dark:bg-black text-foreground overflow-hidden">
          <div className="container w-full max-w-7xl mx-auto flex flex-col md:flex-row border-x border-border/10 px-4 sm:px-8">
            {/* Left Side: Copy & CTA */}
            <div className="w-full md:w-[35%] flex flex-col items-start text-left py-12 md:py-16 pr-12 md:pr-16 pl-0 border-b md:border-b-0 md:border-r border-border/10 justify-center bg-white dark:bg-black">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-medium tracking-tight leading-tight mb-8 text-black/90 dark:text-white/90">
                Covering every dimension of the software development lifecycle.
              </h2>
              <Link
                href="/platform"
                className="inline-flex items-center justify-center px-6 py-3 rounded bg-black text-white dark:bg-white dark:text-black font-semibold text-sm hover:bg-black/90 dark:hover:bg-white/90 transition-colors"
              >
                Explore platform
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>

            {/* Right Side: Grid of 8 Items (Animated) */}
            <div className="w-full md:w-[65%] bg-zinc-50 dark:bg-[#050505] p-4 sm:p-8 flex items-center">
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
        <section className="py-20 sm:py-32 px-4 border-t border-border/40">
          <div className="container w-full max-w-7xl mx-auto px-4 sm:px-8 flex flex-col items-center">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                Find Out What{" "}
                <span className="text-orange-500">You're Missing</span> In 5
                Minutes
              </h2>
              <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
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
                  <div className="w-12 h-12 rounded-full bg-orange-500/10 text-orange-500 flex items-center justify-center font-bold text-xl mb-4 border border-orange-500/20 z-10">
                    {idx + 1}
                  </div>
                  {/* Connector Line (Desktop) */}
                  {idx < 3 && (
                    <div className="hidden md:block absolute top-6 left-[60%] right-[-40%] h-[2px] bg-border z-0" />
                  )}
                  <p className="text-foreground/80 font-medium px-4">{step}</p>
                </div>
              ))}
            </div>

            <div className="bg-muted/50 border border-border/50 rounded-2xl px-6 py-5 inline-flex flex-col sm:flex-row items-center gap-3 text-center shadow-sm">
              <span className="text-orange-500 font-bold whitespace-nowrap">
                Outcome Promise :
              </span>
              <p className="text-foreground/80 text-sm sm:text-base">
                You'll discover at least 5 things you didn't know were missing.
                If not, we'll personally review your setup for free.
              </p>
            </div>
          </div>
        </section>

        {/* --- What Teams Achieve Section --- */}
        <section className="py-20 sm:py-32 px-4 bg-muted/30 border-t border-border/40">
          <div className="container w-full max-w-7xl mx-auto px-4 sm:px-8">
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
                        : "bg-transparent border-transparent hover:bg-background/50 hover:border-border/50 opacity-60 hover:opacity-100"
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
              <div className="w-full lg:w-[65%] bg-background border border-border/50 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden h-full flex flex-col justify-center">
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
        <section className="py-20 sm:py-32 px-4 border-t border-border/40 overflow-hidden">
          <div className="container w-full max-w-7xl mx-auto px-4 sm:px-8 text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Built with{" "}
              <span className="text-orange-500">Modern Technologies</span>
            </h2>
            <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
              Real outcomes from teams who stopped guessing and started knowing
              what's missing.
            </p>
          </div>

          {/* Simple simulated marquee with flex wrap */}
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 max-w-5xl mx-auto px-4 opacity-70">
            {[
              "RabbitMQ",
              "LangChain",
              "Python",
              "React",
              "PostgreSQL",
              "Docker",
              "Kubernetes",
              "AWS",
              "GraphQL",
              "Java",
              "Go",
              "JavaScript",
              "TypeScript",
              "Node.js",
              "Redis",
              "MongoDB",
            ].map((tech) => (
              <div
                key={tech}
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-muted/50 text-sm font-medium"
              >
                {tech}
              </div>
            ))}
          </div>
        </section>

        <FeaturesSection />
      </main>
    </div>
  );
}
