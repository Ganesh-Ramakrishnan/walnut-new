"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Brain,
  Bot,
  Radar,
  FileText,
  TestTube,
  GitMerge,
  Wrench,
  ArrowRight,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";

const features = [
  {
    title: "AI-Orchestrated SDLC",
    metric: "80%",
    metricLabel: "faster delivery",
    heading: "AI-Orchestrated SDLC",
    description:
      "From a single prompt to a fully built, tested application. AI agents handle requirements, code, and testing - autonomously.",
    link: "/features/ai-sdlc-automation",
    icon: Brain,
    className:
      "md:col-span-2 row-span-1 bg-orange-100 dark:bg-orange-500 relative overflow-hidden",
  },
  {
    title: "Autonomous Code Generation",
    metric: "10X",
    metricLabel: "faster story to PR",
    heading: "Assign a Story. Get a Pull Request.",
    description:
      "The Cloud Agent reads your codebase, understands the requirement, implements the feature across the right files, commits to a branch, and opens a draft PR.",
    link: "/features/autonomous-code-generation",
    icon: Bot,
    className: "col-span-1 row-span-1 bg-card",
  },
  {
    title: "Continuous Gap Analysis",
    metric: "3 phases",
    metricLabel: "automated run",
    heading: "Know Exactly What’s Built",
    description:
      "WalnutAI semantically compares every requirement against your actual code - telling you what's missing.",
    link: "/features/continuous-gap-analysis",
    icon: Radar,
    className: "col-span-1 row-span-1 bg-card",
  },
  {
    title: "Requirements Engineering",
    metric: "40X",
    metricLabel: "faster extraction",
    heading: "Any Document In. Dev-Ready Stories Out.",
    description:
      "Upload a BRD, Figma design, Jira export, or meeting transcript and WalnutAI extracts structured Epics, Features, and User Stories.",
    link: "/features/requirements-engineering",
    icon: FileText,
    className:
      "col-span-1 row-span-1 bg-gradient-to-t from-orange-500/5 to-transparent relative",
  },
  {
    title: "AI Test Case Generation",
    metric: "40%",
    metricLabel: "less creation time",
    heading: "Complete Test Suites",
    description:
      "WalnutAI generates step-by-step test cases - positive scenarios, negative edge cases, and test data.",
    link: "/features/ai-test-case-generation",
    icon: TestTube,
    className: "col-span-1 row-span-1 bg-card",
  },
  {
    title: "Full Requirement Traceability",
    metric: "100%",
    metricLabel: "auto-maintained",
    heading: "Always Connected",
    description:
      "A live traceability chain from source document to user story to test case to defect - automatically maintained.",
    link: "/features/full-requirements-traceability",
    icon: GitMerge,
    className: "col-span-1 row-span-1 bg-card",
  },
  {
    title: "Auto Fix Defects",
    metric: "1 click",
    metricLabel: "defect to fix PR",
    heading: "Log the Defect. The AI Fixes the Code.",
    description:
      "WalnutAI reads the full failure context directly from the workboard and raises a fix PR without the developer needing to re-explain anything.",
    link: "/features/auto-fix-defects",
    icon: Wrench,
    className:
      "md:col-span-2 row-span-1 bg-orange-100 dark:bg-orange-500 relative overflow-hidden",
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="py-24 sm:py-32 px-4 bg-white dark:bg-black border-t border-border/40 relative"
    >
      {/* Flowing Ribbon Animation Background */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none flex items-center justify-center opacity-60">
        <svg
          viewBox="0 0 1000 1000"
          className="absolute w-full h-full object-cover"
          preserveAspectRatio="none"
        >
          {Array.from({ length: 25 }).map((_, i) => {
            // Generate a smooth sweeping cubic bezier curve (ribbon) with a much shallower, straighter curve
            const startY = 700 + i * 12;
            const cp1X = 300 + i * 8;
            const cp1Y = startY - 50 + i * 2; // Flattened control point
            const cp2X = 700 - i * 5;
            const endY = 300 + i * 20;
            const cp2Y = endY + 50 - i * 2; // Flattened control point

            const d = `M -100 ${startY} C ${cp1X} ${cp1Y}, ${cp2X} ${cp2Y}, 1100 ${endY}`;

            const colors = [
              "stroke-orange-500",
              "stroke-red-500",
              "stroke-black dark:stroke-white",
              "stroke-white dark:stroke-black",
              "stroke-gray-500",
            ];
            const strokeColor = colors[i % colors.length];

            return (
              <g key={i}>
                {/* Main faint track */}
                <path
                  d={d}
                  fill="none"
                  className={`${strokeColor} opacity-20`}
                  strokeWidth="1.5"
                />
                {/* Glowing segment sliding along the track */}
                <motion.path
                  d={d}
                  fill="none"
                  className={`${strokeColor} opacity-80`}
                  strokeWidth="2.5"
                  strokeDasharray="150 2000"
                  initial={{ strokeDashoffset: 2150 }}
                  animate={{ strokeDashoffset: -150 }}
                  transition={{
                    duration: 6 + (i % 4) * 1.5,
                    repeat: Infinity,
                    ease: "linear",
                    delay: i * 0.3,
                  }}
                />
              </g>
            );
          })}
        </svg>
        {/* Subtle Glow for depth */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] rounded-full bg-orange-500/5 dark:bg-orange-500/10 blur-[150px]" />
      </div>

      <div className="container relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-8">
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 text-orange-500 text-sm font-semibold mb-6">
            <Brain className="w-4 h-4" /> Wait less. Build more.
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 tracking-tight text-black dark:text-white">
            An entire engineering team, <br className="hidden sm:block" />
            <span className="text-orange-500">orchestrated by AI</span>
          </h2>
          <p className="text-black dark:text-white text-lg sm:text-xl max-w-2xl mx-auto">
            From raw requirements to tested, deployed code-WalnutAI handles the
            heavy lifting so your team can focus on innovation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-min">
          {features.map((feature, idx) => {
            const isOrange = feature.className.includes("bg-orange");
            const hoverText = isOrange
              ? "group-hover:text-orange-700 dark:group-hover:text-white"
              : "group-hover:text-orange-500";
            const hoverBg = isOrange
              ? "group-hover:bg-orange-700/10 dark:group-hover:bg-white/20"
              : "group-hover:bg-orange-500/10";

            return (
              <Card
                key={idx}
                className={`group flex flex-col justify-between overflow-hidden border-border/60 shadow-sm hover:shadow-md hover:border-orange-500/30 transition-all duration-300 hover:-translate-y-0.5 ${feature.className}`}
              >
                <CardHeader className="relative z-10 p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className={`p-2 bg-muted/50 rounded-lg transition-colors ${hoverBg} ${hoverText}`}
                    >
                      <feature.icon className="w-4 h-4" />
                    </div>
                    {/* Decorative faint icon in top right corner for big cards */}
                    {(feature.className.includes("row-span-2") ||
                      feature.className.includes("col-span-2")) && (
                      <feature.icon className="w-24 h-24 text-orange-500/5 absolute -top-4 -right-4 -rotate-12 group-hover:rotate-0 transition-transform duration-700" />
                    )}
                  </div>

                  <div className="flex flex-col gap-1 mb-3">
                    <div className="flex items-baseline gap-2">
                      <span
                        className={`text-3xl sm:text-4xl font-black text-black dark:text-white tracking-tight transition-colors ${hoverText}`}
                      >
                        {feature.metric}
                      </span>
                      <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">
                        {feature.metricLabel}
                      </span>
                    </div>
                  </div>

                  <CardTitle
                    className={`text-base sm:text-lg font-bold mb-1 text-black dark:text-white transition-colors ${hoverText}`}
                  >
                    {feature.heading}
                  </CardTitle>
                  <CardDescription className="text-black dark:text-white text-xs sm:text-sm leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="p-5 pt-0 relative z-10 mt-auto">
                  <div>
                    <Link
                      href={feature.link}
                      className={`inline-flex items-center gap-2 text-sm font-bold text-black dark:text-white transition-colors ${hoverText}`}
                    >
                      Learn more
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
