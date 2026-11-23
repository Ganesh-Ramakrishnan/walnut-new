"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { cdnUrl } from "@/lib/cdn";
import {
  ArrowRight,
  CheckCircle2,
  Play,
  FileText,
  FileCode,
  Mic,
  Bookmark,
  Code,
  CheckSquare,
  Bug,
  GitCommit,
  Check,
  Calendar,
  User,
} from "lucide-react";

interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  image?: string;
  category: string;
}

export default function Home() {
  const [activeFeature, setActiveFeature] = useState(0);
  const [recentBlogs, setRecentBlogs] = useState<BlogPost[]>([]);
  const [loadingBlogs, setLoadingBlogs] = useState(true);

  useEffect(() => {
    fetch("/api/blogs?limit=3")
      .then((res) => res.json())
      .then((data) => {
        if (data?.posts && Array.isArray(data.posts) && data.posts.length > 0) {
          setRecentBlogs(data.posts);
        }
      })
      .catch((err) => {
        console.error("Error fetching recent blogs:", err);
      })
      .finally(() => {
        setLoadingBlogs(false);
      });
  }, []);

  const features = [
    {
      id: "01",
      title: "AI-Orchestrated SDLC",
      desc: "From a single prompt to a fully built, tested application.",
      highlight: "80% FASTER DELIVERY",
      prompt:
        "Build a customer portal with SSO authentication and billing integration...",
      status: "Built & tested",
    },
    {
      id: "02",
      title: "Story to Pull Request",
      desc: "Turn Jira or Azure user stories directly into verified pull requests.",
      highlight: "AUTOMATED REASONING",
      prompt:
        "Generate PR and unit tests for USER-402: OAuth2 callback handling...",
      status: "PR #142 Created",
    },
    {
      id: "03",
      title: "Continuous Gap Analysis",
      desc: "Detect discrepancies between your PRDs, unit tests, and live code.",
      highlight: "ZERO REGRESSIONS",
      prompt:
        "Analyze repository checkout flow against 2026 PCI-DSS compliance specs...",
      status: "3 Gaps Flagged",
    },
    {
      id: "04",
      title: "Requirements Engineering",
      desc: "Structure messy PRDs, meeting notes, and voice transcripts into Jira stories.",
      highlight: "STRUCTURED SPECS",
      prompt:
        "Extract user personas, acceptance criteria, and test scenarios from call notes...",
      status: "12 Stories Ready",
    },
    {
      id: "06",
      title: "AI Test Case Generation",
      desc: "Generate end-to-end positive, negative, and edge case test suites.",
      highlight: "96% COVERAGE",
      prompt:
        "Create comprehensive Playwright tests covering customer invoice downloads...",
      status: "48 Tests Passed",
    },
    {
      id: "08",
      title: "Full Traceability",
      desc: "Maintain bidirectional live linking from requirement to production code.",
      highlight: "AUDIT-READY",
      prompt:
        "Generate compliance traceability matrix for SOC2 Type II controls...",
      status: "100% Traceable",
    },
  ];

  // Fallback blogs if dynamic data is empty or during offline development
  const fallbackBlogs: BlogPost[] = [
    {
      slug: "test-data-management-strategy",
      date: "Nov 10, 2026",
      title: "Test Data Management Strategy: Cost vs Security Trade-offs",
      excerpt:
        "Explore how modern engineering teams balance realistic staging data with strict compliance and privacy rules.",
      author: "Engineering Team",
      category: "Testing",
    },
    {
      slug: "cicd-best-practices-test-automation-scale",
      date: "Nov 16, 2026",
      title:
        "CI/CD Best Practices for Test Automation at Scale: 100M Requests/Day",
      excerpt:
        "Deep dive into parallelized agent execution pipelines that keep test flakiness under 0.1% across massive deployments.",
      author: "Infrastructure Lead",
      category: "DevOps",
    },
    {
      slug: "cfo-presentation-template-roi-data",
      date: "Nov 16, 2026",
      title:
        "CFO Presentation Template: How to Justify Test Automation With ROI Data",
      excerpt:
        "Concrete financial models showing sprint hour savings, defect reduction costs, and time-to-market acceleration.",
      author: "Product Strategy",
      category: "Management",
    },
  ];

  const displayedBlogs = recentBlogs.length > 0 ? recentBlogs : fallbackBlogs;

  return (
    <div className="min-h-screen bg-white dark:bg-black text-[#111A2D] dark:text-neutral-100 font-sans antialiased selection:bg-[#FFE0C9] selection:text-[#FF690F] transition-colors duration-150">
      {/* ─────────────────────────────────────────────────────────────
          1. HERO SECTION (Centered with Subtle Cream Gradient Glow)
      ───────────────────────────────────────────────────────────── */}
      <section className="relative pt-12 pb-16 md:pt-20 md:pb-24 px-4 overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-[#FFF9F2] to-white dark:from-[#0a0a0a] dark:via-[#0f0c08] dark:to-black">
        {/* Subtle background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#FFEEDB] dark:bg-[#FF690F]/10 rounded-full blur-[120px] pointer-events-none opacity-60" />

        <div className="container max-w-[1140px] mx-auto text-center relative z-10">
          {/* Pill Label */}
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFF1E7] dark:bg-orange-500/10 border border-[#FFD9C0] dark:border-orange-500/20 text-[#FF690F] text-[11px] font-bold tracking-widest uppercase mb-6">
            AI-POWERED DEVELOPMENT PLATFORM
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-[#111A2D] dark:text-white leading-[1.12] max-w-4xl mx-auto mb-2">
            AI-Powered SDLC Automation
          </h1>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#FF690F] leading-[1.15] max-w-4xl mx-auto mb-6">
            From Requirements to Release
          </h2>

          {/* Description */}
          <p className="text-base sm:text-lg text-[#667085] dark:text-neutral-400 max-w-2xl mx-auto mb-8 leading-relaxed font-normal">
            WalnutAI connects your entire SDLC with AI that writes code,
            generates tests, finds gaps, and accelerates releases.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-8">
            <Link
              href="https://app.walnutai.ai/signup"
              className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#FF690F] hover:bg-[#e05600] text-white font-semibold text-sm transition-all shadow-md hover:shadow-lg shadow-[#FF690F]/20"
            >
              Start Free Trial <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="https://www.youtube.com/@walnutai_ai"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white dark:bg-neutral-900 border border-[#E4E7EC] dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800 text-[#111A2D] dark:text-white font-semibold text-sm transition-colors shadow-xs"
            >
              <Play className="w-3.5 h-3.5 text-[#FF690F] fill-[#FF690F]" />
              Watch 2-min demo
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#667085] dark:text-neutral-400 font-medium mb-16">
            <div className="flex items-center gap-1.5">
              <Check className="w-4 h-4 text-[#12B76A] stroke-[2.5]" />
              No credit card required
            </div>
            <div className="flex items-center gap-1.5">
              <Check className="w-4 h-4 text-[#12B76A] stroke-[2.5]" />
              SOC2 Type II Certified
            </div>
            <div className="flex items-center gap-1.5">
              <Check className="w-4 h-4 text-[#12B76A] stroke-[2.5]" />
              GDPR Ready
            </div>
          </div>

          {/* ─────────────────────────────────────────────────────────────
              SDLC AUTOMATION VISUAL DIAGRAM (Hub & Connected Nodes)
          ───────────────────────────────────────────────────────────── */}
          <div className="relative w-full max-w-[1040px] mx-auto py-6">
            {/* Background Grid Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#F2F4F7_1px,transparent_1px),linear-gradient(to_bottom,#F2F4F7_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none opacity-80" />

            {/* Desktop Horizontal Connected Diagram */}
            <div className="relative min-h-[340px] hidden md:flex items-center justify-between px-4">
              {/* SVG Connecting Curved Lines */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox="0 0 1000 340"
                fill="none"
              >
                <path
                  d="M 120 70 C 260 70, 360 160, 440 170"
                  stroke="#FF690F"
                  strokeWidth="1.5"
                  strokeOpacity="0.3"
                  strokeDasharray="3 4"
                />
                <path
                  d="M 230 70 C 310 70, 380 160, 440 170"
                  stroke="#FF690F"
                  strokeWidth="1.5"
                  strokeOpacity="0.3"
                  strokeDasharray="3 4"
                />
                <path
                  d="M 120 270 C 260 270, 360 180, 440 170"
                  stroke="#FF690F"
                  strokeWidth="1.5"
                  strokeOpacity="0.3"
                  strokeDasharray="3 4"
                />
                <path
                  d="M 230 270 C 310 270, 380 180, 440 170"
                  stroke="#FF690F"
                  strokeWidth="1.5"
                  strokeOpacity="0.3"
                  strokeDasharray="3 4"
                />

                <path
                  d="M 560 170 C 640 160, 710 70, 770 70"
                  stroke="#FF690F"
                  strokeWidth="1.5"
                  strokeOpacity="0.3"
                  strokeDasharray="3 4"
                />
                <path
                  d="M 560 170 C 640 160, 740 70, 880 70"
                  stroke="#FF690F"
                  strokeWidth="1.5"
                  strokeOpacity="0.3"
                  strokeDasharray="3 4"
                />
                <path
                  d="M 560 170 C 640 180, 710 270, 770 270"
                  stroke="#FF690F"
                  strokeWidth="1.5"
                  strokeOpacity="0.3"
                  strokeDasharray="3 4"
                />
                <path
                  d="M 560 170 C 640 180, 740 270, 880 270"
                  stroke="#FF690F"
                  strokeWidth="1.5"
                  strokeOpacity="0.3"
                  strokeDasharray="3 4"
                />
              </svg>

              {/* LEFT 4 WORKFLOW NODES */}
              <div className="flex flex-col justify-between h-[250px] w-[340px] z-10">
                <div className="flex justify-between items-center">
                  <div className="flex flex-col items-center gap-1.5 ml-4">
                    <div className="w-12 h-12 rounded-full bg-white dark:bg-neutral-900 shadow-sm border border-[#E4E7EC] dark:border-neutral-800 flex items-center justify-center text-[#111A2D] dark:text-neutral-300 hover:border-[#FF690F] transition-colors">
                      <FileText className="w-5 h-5 text-[#667085] dark:text-neutral-400" />
                    </div>
                    <span className="text-[11px] font-medium text-[#475467] dark:text-neutral-300 bg-white/90 dark:bg-neutral-900/90 px-2.5 py-0.5 rounded-full border border-[#EAECF0] dark:border-neutral-800">
                      Requirements
                    </span>
                  </div>

                  <div className="flex flex-col items-center gap-1.5 mr-6">
                    <div className="w-12 h-12 rounded-full bg-white dark:bg-neutral-900 shadow-sm border border-[#E4E7EC] dark:border-neutral-800 flex items-center justify-center text-[#111A2D] dark:text-neutral-300 hover:border-[#FF690F] transition-colors">
                      <FileCode className="w-5 h-5 text-[#667085] dark:text-neutral-400" />
                    </div>
                    <span className="text-[11px] font-medium text-[#475467] dark:text-neutral-300 bg-white/90 dark:bg-neutral-900/90 px-2.5 py-0.5 rounded-full border border-[#EAECF0] dark:border-neutral-800">
                      Documentation
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <div className="flex flex-col items-center gap-1.5 ml-4">
                    <div className="w-12 h-12 rounded-full bg-white dark:bg-neutral-900 shadow-sm border border-[#E4E7EC] dark:border-neutral-800 flex items-center justify-center text-[#111A2D] dark:text-neutral-300 hover:border-[#FF690F] transition-colors">
                      <Mic className="w-5 h-5 text-[#667085] dark:text-neutral-400" />
                    </div>
                    <span className="text-[11px] font-medium text-[#475467] dark:text-neutral-300 bg-white/90 dark:bg-neutral-900/90 px-2.5 py-0.5 rounded-full border border-[#EAECF0] dark:border-neutral-800">
                      Transcripts
                    </span>
                  </div>

                  <div className="flex flex-col items-center gap-1.5 mr-6">
                    <div className="w-12 h-12 rounded-full bg-white dark:bg-neutral-900 shadow-sm border border-[#E4E7EC] dark:border-neutral-800 flex items-center justify-center text-[#111A2D] dark:text-neutral-300 hover:border-[#FF690F] transition-colors">
                      <Bookmark className="w-5 h-5 text-[#667085] dark:text-neutral-400" />
                    </div>
                    <span className="text-[11px] font-medium text-[#475467] dark:text-neutral-300 bg-white/90 dark:bg-neutral-900/90 px-2.5 py-0.5 rounded-full border border-[#EAECF0] dark:border-neutral-800">
                      Stories
                    </span>
                  </div>
                </div>
              </div>

              {/* CENTER HUB — WalnutAI */}
              <div className="relative z-20 flex flex-col items-center">
                <div className="w-28 h-28 rounded-full bg-gradient-to-b from-[#FFF2E6] to-[#FFE8D6] dark:from-[#331c0c] dark:to-[#1a0f06] p-2 shadow-[0_0_40px_rgba(255,105,15,0.25)] flex items-center justify-center">
                  <div className="w-full h-full rounded-full bg-white dark:bg-neutral-900 border-2 border-[#FFD9C0] dark:border-orange-500/30 flex items-center justify-center shadow-inner">
                    <div className="w-14 h-14 rounded-full bg-[#FFF5EC] dark:bg-orange-500/10 flex items-center justify-center text-[#FF690F]">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        className="w-8 h-8 text-[#FF690F]"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 2a4.5 4.5 0 0 0-4.5 4.5c0 1.25.5 2.38 1.3 3.2A4.5 4.5 0 0 0 6 14.5c0 1.9 1.2 3.5 2.9 4.1A4.5 4.5 0 0 0 12 22a4.5 4.5 0 0 0 3.1-3.4c1.7-.6 2.9-2.2 2.9-4.1a4.5 4.5 0 0 0-2.8-4.8c.8-.8 1.3-1.95 1.3-3.2A4.5 4.5 0 0 0 12 2z" />
                        <path d="M12 2v20" />
                        <path d="M9 7h6" />
                        <path d="M8 12h8" />
                        <path d="M9 17h6" />
                      </svg>
                    </div>
                  </div>
                </div>
                <span className="mt-2 text-xs font-bold tracking-tight text-[#111A2D] dark:text-white">
                  WalnutAI
                </span>
              </div>

              {/* RIGHT 4 WORKFLOW NODES */}
              <div className="flex flex-col justify-between h-[250px] w-[340px] z-10">
                <div className="flex justify-between items-center">
                  <div className="flex flex-col items-center gap-1.5 ml-6">
                    <div className="w-12 h-12 rounded-full bg-white dark:bg-neutral-900 shadow-sm border border-[#E4E7EC] dark:border-neutral-800 flex items-center justify-center text-[#111A2D] dark:text-neutral-300 hover:border-[#FF690F] transition-colors">
                      <Code className="w-5 h-5 text-[#667085] dark:text-neutral-400" />
                    </div>
                    <span className="text-[11px] font-medium text-[#475467] dark:text-neutral-300 bg-white/90 dark:bg-neutral-900/90 px-2.5 py-0.5 rounded-full border border-[#EAECF0] dark:border-neutral-800">
                      Code
                    </span>
                  </div>

                  <div className="flex flex-col items-center gap-1.5 mr-4">
                    <div className="w-12 h-12 rounded-full bg-white dark:bg-neutral-900 shadow-sm border border-[#E4E7EC] dark:border-neutral-800 flex items-center justify-center text-[#111A2D] dark:text-neutral-300 hover:border-[#FF690F] transition-colors">
                      <CheckSquare className="w-5 h-5 text-[#667085] dark:text-neutral-400" />
                    </div>
                    <span className="text-[11px] font-medium text-[#475467] dark:text-neutral-300 bg-white/90 dark:bg-neutral-900/90 px-2.5 py-0.5 rounded-full border border-[#EAECF0] dark:border-neutral-800">
                      Testing
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <div className="flex flex-col items-center gap-1.5 ml-6">
                    <div className="w-12 h-12 rounded-full bg-white dark:bg-neutral-900 shadow-sm border border-[#E4E7EC] dark:border-neutral-800 flex items-center justify-center text-[#111A2D] dark:text-neutral-300 hover:border-[#FF690F] transition-colors">
                      <Bug className="w-5 h-5 text-[#667085] dark:text-neutral-400" />
                    </div>
                    <span className="text-[11px] font-medium text-[#475467] dark:text-neutral-300 bg-white/90 dark:bg-neutral-900/90 px-2.5 py-0.5 rounded-full border border-[#EAECF0] dark:border-neutral-800">
                      Debugging
                    </span>
                  </div>

                  <div className="flex flex-col items-center gap-1.5 mr-4">
                    <div className="w-12 h-12 rounded-full bg-white dark:bg-neutral-900 shadow-sm border border-[#E4E7EC] dark:border-neutral-800 flex items-center justify-center text-[#111A2D] dark:text-neutral-300 hover:border-[#FF690F] transition-colors">
                      <GitCommit className="w-5 h-5 text-[#667085] dark:text-neutral-400" />
                    </div>
                    <span className="text-[11px] font-medium text-[#475467] dark:text-neutral-300 bg-white/90 dark:bg-neutral-900/90 px-2.5 py-0.5 rounded-full border border-[#EAECF0] dark:border-neutral-800">
                      Traceability
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Diagram Fallback */}
            <div className="md:hidden flex flex-col items-center py-6 gap-6">
              <div className="w-24 h-24 rounded-full bg-[#FFF2E6] dark:bg-neutral-900 border-2 border-[#FFD9C0] dark:border-orange-500/30 flex items-center justify-center text-[#FF690F]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-8 h-8 text-[#FF690F]"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 2a4.5 4.5 0 0 0-4.5 4.5c0 1.25.5 2.38 1.3 3.2A4.5 4.5 0 0 0 6 14.5c0 1.9 1.2 3.5 2.9 4.1A4.5 4.5 0 0 0 12 22a4.5 4.5 0 0 0 3.1-3.4c1.7-.6 2.9-2.2 2.9-4.1a4.5 4.5 0 0 0-2.8-4.8c.8-.8 1.3-1.95 1.3-3.2A4.5 4.5 0 0 0 12 2z" />
                </svg>
              </div>
              <div className="grid grid-cols-2 gap-3 w-full max-w-xs">
                {[
                  "Requirements",
                  "Stories",
                  "Code",
                  "Testing",
                  "Debugging",
                  "Traceability",
                ].map((n) => (
                  <span
                    key={n}
                    className="text-xs font-semibold py-1.5 px-3 bg-white dark:bg-neutral-900 border border-[#E4E7EC] dark:border-neutral-800 rounded-lg text-center text-[#475467] dark:text-neutral-300"
                  >
                    {n}
                  </span>
                ))}
              </div>
            </div>

            {/* Diagram Description Underneath */}
            <p className="text-center text-xs text-[#98A2B3] dark:text-neutral-500 mt-8">
              Covering every dimension of the software development lifecycle.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          2. PERFORMANCE METRICS SECTION (5 Horizontally Aligned Stats)
      ───────────────────────────────────────────────────────────── */}
      <section className="border-y border-[#F2F4F7] dark:border-neutral-800 bg-white dark:bg-black py-12 px-4 transition-colors">
        <div className="container max-w-[1140px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-[#F2F4F7] dark:divide-neutral-800">
            <div className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#FF690F] tracking-tight">
                87.8%
              </div>
              <div className="text-xs text-[#667085] dark:text-neutral-400 mt-1 font-medium">
                SWE-benchmarks
              </div>
            </div>
            <div className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#111A2D] dark:text-white tracking-tight">
                96%
              </div>
              <div className="text-xs text-[#667085] dark:text-neutral-400 mt-1 font-medium">
                Avg. requirement coverage
              </div>
            </div>
            <div className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#111A2D] dark:text-white tracking-tight">
                80%
              </div>
              <div className="text-xs text-[#667085] dark:text-neutral-400 mt-1 font-medium">
                Cut release risk
              </div>
            </div>
            <div className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#111A2D] dark:text-white tracking-tight">
                16+ hrs
              </div>
              <div className="text-xs text-[#667085] dark:text-neutral-400 mt-1 font-medium">
                Saved per sprint
              </div>
            </div>
            <div className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#111A2D] dark:text-white tracking-tight">
                5 min
              </div>
              <div className="text-xs text-[#667085] dark:text-neutral-400 mt-1 font-medium">
                First gap analysis
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. SDLC WORKFLOW SECTION (An entire engineering team...)
      ───────────────────────────────────────────────────────────── */}
      <section className="py-20 sm:py-28 px-4 bg-white dark:bg-black text-center transition-colors">
        <div className="container max-w-[1140px] mx-auto">
          <div className="text-xs font-bold text-[#FF690F] uppercase tracking-widest mb-3">
            WAIT LESS. BUILD MORE.
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111A2D] dark:text-white tracking-tight mb-16">
            An entire engineering team, orchestrated by AI
          </h2>

          {/* 5-Step Connected Flow */}
          <div className="relative max-w-4xl mx-auto">
            <div className="hidden md:block absolute top-7 left-12 right-12 h-[2px] bg-[#FFE0C9] dark:bg-neutral-800 z-0" />

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-8 sm:gap-4 relative z-10">
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 rounded-full bg-white dark:bg-neutral-900 border-2 border-[#FF690F] flex items-center justify-center text-[#FF690F] mb-3 shadow-xs font-bold text-lg">
                  1
                </div>
                <div className="text-sm font-bold text-[#111A2D] dark:text-white">
                  Requirements
                </div>
                <div className="text-[11px] text-[#667085] dark:text-neutral-400 mt-0.5">
                  Docs, Jira, transcripts
                </div>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-14 h-14 rounded-full bg-white dark:bg-neutral-900 border-2 border-[#FF690F] flex items-center justify-center text-[#FF690F] mb-3 shadow-xs font-bold text-lg">
                  2
                </div>
                <div className="text-sm font-bold text-[#111A2D] dark:text-white">
                  Stories
                </div>
                <div className="text-[11px] text-[#667085] dark:text-neutral-400 mt-0.5">
                  Epics + user stories
                </div>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-14 h-14 rounded-full bg-white dark:bg-neutral-900 border-2 border-[#FF690F] flex items-center justify-center text-[#FF690F] mb-3 shadow-xs font-bold text-lg">
                  3
                </div>
                <div className="text-sm font-bold text-[#111A2D] dark:text-white">
                  Code & PR
                </div>
                <div className="text-[11px] text-[#667085] dark:text-neutral-400 mt-0.5">
                  Draft PRs, auto-generated
                </div>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-14 h-14 rounded-full bg-white dark:bg-neutral-900 border-2 border-[#FF690F] flex items-center justify-center text-[#FF690F] mb-3 shadow-xs font-bold text-lg">
                  4
                </div>
                <div className="text-sm font-bold text-[#111A2D] dark:text-white">
                  Tests
                </div>
                <div className="text-[11px] text-[#667085] dark:text-neutral-400 mt-0.5">
                  Positive, negative, data
                </div>
              </div>

              <div className="flex flex-col items-center col-span-2 sm:col-span-1">
                <div className="w-14 h-14 rounded-full bg-[#FF690F] border-2 border-[#FF690F] flex items-center justify-center text-white mb-3 shadow-md font-bold text-lg">
                  5
                </div>
                <div className="text-sm font-bold text-[#111A2D] dark:text-white">
                  Release
                </div>
                <div className="text-[11px] text-[#667085] dark:text-neutral-400 mt-0.5">
                  Signs, trends & fixes
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. FEATURES SECTION (Interactive List & Mock Code Interface)
      ───────────────────────────────────────────────────────────── */}
      <section className="py-20 sm:py-28 px-4 bg-[#F8FAFC] dark:bg-[#0d0d0d] transition-colors">
        <div className="container max-w-[1140px] mx-auto">
          <div className="text-center mb-14">
            <div className="text-xs font-bold text-[#FF690F] uppercase tracking-widest mb-2">
              FEATURES
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111A2D] dark:text-white tracking-tight">
              Every step of delivery, handled by AI
            </h2>
            <p className="text-sm text-[#667085] dark:text-neutral-400 mt-2">
              Pick an agent to see what it does.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Left Column: 6 Feature Items (Equal width & full height) */}
            <div className="flex flex-col justify-between gap-2.5 h-full">
              {features.map((feat, idx) => {
                const isActive = activeFeature === idx;
                return (
                  <button
                    key={feat.id}
                    onClick={() => setActiveFeature(idx)}
                    className={`text-left p-4 rounded-xl transition-all duration-200 flex-1 flex flex-col justify-center ${
                      isActive
                        ? "bg-white dark:bg-neutral-900 border border-[#FFE0C9] dark:border-orange-500/30 shadow-sm"
                        : "bg-transparent hover:bg-white/60 dark:hover:bg-neutral-900/40 border border-transparent"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`text-xs font-bold px-2 py-0.5 rounded-md mt-0.5 ${
                          isActive
                            ? "bg-[#FFF1E7] dark:bg-orange-500/10 text-[#FF690F]"
                            : "bg-[#EAECF0] dark:bg-neutral-800 text-[#667085] dark:text-neutral-400"
                        }`}
                      >
                        {feat.id}
                      </span>
                      <div className="flex-1">
                        <div className="text-sm font-bold text-[#111A2D] dark:text-white">
                          {feat.title}
                        </div>
                        {isActive && (
                          <div className="mt-1">
                            <p className="text-xs text-[#667085] dark:text-neutral-400 leading-relaxed">
                              {feat.desc}
                            </p>
                            <span className="inline-block mt-2 text-[10px] font-extrabold text-[#FF690F] uppercase tracking-wider bg-[#FFF6EC] dark:bg-orange-500/10 px-2 py-0.5 rounded">
                              {feat.highlight}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Column: Light Peach Illustration Preview Panel (Equal width & full height) */}
            <div className="bg-[#FFF8F2] dark:bg-[#14100c] border border-[#FFE7D6] dark:border-orange-500/20 rounded-3xl p-6 sm:p-8 relative min-h-[420px] h-full flex flex-col justify-center shadow-xs">
              {/* Mock Software Window */}
              <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-[#F2F4F7] dark:border-neutral-800 shadow-xl overflow-hidden flex flex-col">
                {/* Window Header */}
                <div className="bg-[#FAFAFA] dark:bg-neutral-950 border-b border-[#F2F4F7] dark:border-neutral-800 px-4 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
                  </div>
                  <span className="text-[11px] font-semibold text-[#667085] dark:text-neutral-400">
                    {features[activeFeature].title}
                  </span>
                  <div className="w-10" />
                </div>

                {/* Window Body */}
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="bg-[#F8FAFC] dark:bg-neutral-950 border border-[#EAECF0] dark:border-neutral-800 rounded-xl p-3.5 text-xs font-mono text-[#475467] dark:text-neutral-300 leading-relaxed">
                    <span className="text-[#FF690F] font-bold">Prompt: </span>
                    {features[activeFeature].prompt}
                  </div>

                  {/* Output Preview Card */}
                  <div className="p-4 rounded-xl border border-[#FFE0C9] dark:border-orange-500/30 bg-[#FFFBF8] dark:bg-neutral-950 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-[#111A2D] dark:text-white">
                        Agent Verification
                      </div>
                      <div className="text-[11px] text-[#667085] dark:text-neutral-400 mt-0.5">
                        AST syntax analyzed &bull; 0 breaking changes detected
                      </div>
                    </div>
                    <span className="text-[11px] font-bold text-[#12B76A] bg-[#ECFDF3] dark:bg-[#12B76A]/10 border border-[#A6F4C5] dark:border-[#12B76A]/30 px-2.5 py-1 rounded-full flex items-center gap-1">
                      <Check className="w-3 h-3 stroke-[3]" />
                      {features[activeFeature].status}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/features"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF690F] hover:text-[#e05600] transition-colors"
            >
              Explore all features <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          5. RESULTS / BENEFITS SECTION (FIRST 90 DAYS)
      ───────────────────────────────────────────────────────────── */}
      <section className="py-20 sm:py-28 px-4 bg-white dark:bg-black transition-colors">
        <div className="container max-w-[1140px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <div className="text-xs font-bold text-[#FF690F] uppercase tracking-widest mb-3">
                FIRST 90 DAYS
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111A2D] dark:text-white tracking-tight mb-4">
                What teams achieve with WalnutAI
              </h2>
              <p className="text-sm text-[#667085] dark:text-neutral-400 leading-relaxed">
                From meeting notes to working software &mdash; in minutes, not
                days.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                "Up to 80% fewer production defects",
                "15+ hours saved every sprint",
                "100% traceability, zero maintenance",
                "60% faster engineer ramp-up",
                "Code quality risks seen early",
                "Technical debt tracked every commit",
              ].map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-start gap-3 p-3.5 rounded-xl border border-[#F2F4F7] dark:border-neutral-800 bg-[#FAFCFF] dark:bg-neutral-900/60"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#FF690F] shrink-0 mt-0.5" />
                  <span className="text-xs font-semibold text-[#111A2D] dark:text-neutral-200 leading-snug">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          6. GAP ANALYSIS CTA SECTION (Light Peach Container)
      ───────────────────────────────────────────────────────────── */}
      <section className="py-12 px-4 bg-white dark:bg-black transition-colors">
        <div className="container max-w-[1140px] mx-auto">
          <div className="bg-[#FFF6EC] dark:bg-[#15110d] border border-[#FFE0C9] dark:border-orange-500/20 rounded-3xl p-8 sm:p-14 text-center">
            <h2 className="text-3xl sm:text-4xl font-black text-[#111A2D] dark:text-white tracking-tight mb-3">
              Find out what you're missing in 5 minutes
            </h2>
            <p className="text-sm text-[#667085] dark:text-neutral-400 max-w-xl mx-auto mb-10">
              Upload one requirements document. Connect one repo. See the gaps.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 max-w-3xl mx-auto mb-10 text-left sm:text-center">
              {[
                { num: 1, title: "Sign up free" },
                { num: 2, title: "Upload a doc or connect Jira" },
                { num: 3, title: "Connect GitHub (read-only)" },
                { num: 4, title: "Get your gap analysis", isGreen: true },
              ].map((step) => (
                <div
                  key={step.num}
                  className="flex sm:flex-col items-center gap-3"
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs text-white ${
                      step.isGreen ? "bg-[#12B76A]" : "bg-[#FF690F]"
                    }`}
                  >
                    {step.num}
                  </div>
                  <span className="text-xs font-semibold text-[#111A2D] dark:text-neutral-200">
                    {step.title}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="https://app.walnutai.ai/signup"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#FF690F] hover:bg-[#e05600] text-white font-semibold text-sm transition-all shadow-md shadow-[#FF690F]/20 mb-4"
            >
              Run my free gap analysis <ArrowRight className="w-4 h-4" />
            </Link>

            <p className="text-xs text-[#667085] dark:text-neutral-400">
              Find at least 5 things you didn't know were missing &mdash; or
              we'll review your setup for free.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          7. ENTERPRISE TECHNOLOGY SECTION (Tags)
      ───────────────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-24 px-4 bg-white dark:bg-black text-center transition-colors">
        <div className="container max-w-[900px] mx-auto">
          <div className="text-xs font-bold text-[#FF690F] uppercase tracking-widest mb-2">
            ENTERPRISE INFRASTRUCTURE
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111A2D] dark:text-white tracking-tight mb-8">
            Built with modern technologies
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {[
              "LangChain",
              "Python",
              "TypeScript",
              "Tree-Sitter",
              "RabbitMQ",
              "Redis",
              "Node.js",
              "Go",
              "PostgreSQL",
              "MongoDB",
              "GraphQL",
              "Pydantic",
              "Docker",
              "Kubernetes",
              "AWS",
              "React",
              "GitHub Actions",
              "Azure Pipelines",
            ].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full text-xs font-medium bg-[#F8FAFC] dark:bg-neutral-900 border border-[#E4E7EC] dark:border-neutral-800 text-[#475467] dark:text-neutral-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="text-xs text-[#98A2B3] dark:text-neutral-500 font-medium tracking-wide">
            SOC2 Type II Certified &bull; GDPR Ready &bull; OAuth 2.0
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          8. FINAL CTA SECTION (From intent to release...)
      ───────────────────────────────────────────────────────────── */}
      <section className="py-20 sm:py-28 px-4 bg-white dark:bg-black text-center transition-colors border-b border-neutral-100 dark:border-neutral-900">
        <div className="container max-w-[800px] mx-auto">
          <div className="w-12 h-12 rounded-full bg-[#FFF1E7] dark:bg-orange-500/10 border border-[#FFD9C0] dark:border-orange-500/20 flex items-center justify-center text-[#FF690F] mx-auto mb-6 shadow-xs">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-6 h-6 text-[#FF690F]"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2a4.5 4.5 0 0 0-4.5 4.5c0 1.25.5 2.38 1.3 3.2A4.5 4.5 0 0 0 6 14.5c0 1.9 1.2 3.5 2.9 4.1A4.5 4.5 0 0 0 12 22a4.5 4.5 0 0 0 3.1-3.4c1.7-.6 2.9-2.2 2.9-4.1a4.5 4.5 0 0 0-2.8-4.8c.8-.8 1.3-1.95 1.3-3.2A4.5 4.5 0 0 0 12 2z" />
              <path d="M12 2v20" />
              <path d="M9 7h6" />
              <path d="M8 12h8" />
              <path d="M9 17h6" />
            </svg>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#111A2D] dark:text-white tracking-tight leading-tight mb-2">
            From intent to release.
          </h2>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#111A2D] dark:text-white tracking-tight leading-tight mb-8">
            Built fast. Miss nothing.
          </h3>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="https://app.walnutai.ai/signup"
              className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-[#FF690F] hover:bg-[#e05600] text-white font-semibold text-sm transition-all shadow-md shadow-[#FF690F]/20"
            >
              Start Free Trial
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-white dark:bg-neutral-900 border border-[#D0D5DD] dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-800 text-[#111A2D] dark:text-white font-semibold text-sm transition-colors"
            >
              Contact sales
            </Link>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          9. RECENTLY ADDED BLOGS SECTION (Positioned Directly Above Footer)
      ───────────────────────────────────────────────────────────── */}
      <section className="py-20 sm:py-24 px-4 bg-[#F8FAFC] dark:bg-[#0a0a0a] border-t border-[#F2F4F7] dark:border-neutral-800 transition-colors">
        <div className="container max-w-[1140px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <div className="text-xs font-bold text-[#FF690F] uppercase tracking-widest mb-1.5">
                INSIGHTS & RESOURCES
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111A2D] dark:text-white tracking-tight">
                Recently Added Blogs
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF690F] hover:text-[#e05600] transition-colors group self-start sm:self-auto"
            >
              View all articles{" "}
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* Cards Grid or List */}
          {loadingBlogs ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 h-64 animate-pulse flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="w-20 h-4 bg-neutral-200 dark:bg-neutral-800 rounded" />
                    <div className="w-3/4 h-6 bg-neutral-200 dark:bg-neutral-800 rounded" />
                    <div className="w-full h-12 bg-neutral-100 dark:bg-neutral-800/60 rounded" />
                  </div>
                  <div className="w-24 h-4 bg-neutral-200 dark:bg-neutral-800 rounded" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {displayedBlogs.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col justify-between bg-white dark:bg-neutral-900 border border-[#EAECF0] dark:border-neutral-800 hover:border-[#FF690F] dark:hover:border-[#FF690F] rounded-2xl p-6 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
                >
                  <div>
                    {/* Header: Category & Date */}
                    <div className="flex items-center justify-between gap-2 text-xs text-[#98A2B3] dark:text-neutral-500 mb-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#FFF1E7] dark:bg-orange-500/10 text-[#FF690F]">
                        {post.category || "Article"}
                      </span>
                      <div className="flex items-center gap-1 text-[11px]">
                        <Calendar className="w-3 h-3" />
                        {post.date}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-base font-bold text-[#111A2D] dark:text-white group-hover:text-[#FF690F] transition-colors line-clamp-2 mb-2.5 leading-snug">
                      {post.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-xs text-[#667085] dark:text-neutral-400 line-clamp-3 leading-relaxed mb-6">
                      {post.excerpt}
                    </p>
                  </div>

                  {/* Read Article Link */}
                  <div className="pt-4 border-t border-[#F2F4F7] dark:border-neutral-800 flex items-center justify-between text-xs font-semibold text-[#FF690F]">
                    <span>Read article</span>
                    <div className="w-6 h-6 rounded-full bg-[#FFF5EC] dark:bg-orange-500/10 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
