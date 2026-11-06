"use client";

import { AnimatedHeading } from "@/components/AnimatedHeading";
import React from "react";
import Link from "next/link";
import {
  GitMerge,
  GitCommit,
  PenTool,
  GitBranch,
  Kanban,
  Workflow,
  ArrowRight,
  Puzzle,
} from "lucide-react";
import { cn } from "@/lib/utils";

const INTEGRATIONS = [
  {
    category: "Source Control",
    description: "Seamlessly connect your version control tools.",
    items: [
      {
        name: "GitHub",
        description:
          "Connect repositories, enforce PR quality gates, and auto-generate tests on every diff.",
        icon: GitMerge,
        href: "/integrations/github",
        color: "text-foreground",
        bg: "bg-muted",
      },
      {
        name: "GitLab",
        description:
          "Sync repos, merge requests, and CI/CD pipelines. Full visibility into coverage gaps.",
        icon: GitCommit,
        href: "/integrations/gitlab",
        color: "text-orange-500",
        bg: "bg-orange-500/10",
      },
      {
        name: "Bitbucket",
        description:
          "Connect Bitbucket repositories and pull requests for AI-powered code review and test generation.",
        icon: GitBranch,
        href: "/integrations/bitbucket",
        color: "text-blue-500",
        bg: "bg-blue-500/10",
      },
    ],
  },
  {
    category: "Project Management",
    description:
      "Keep your requirements and test cases in sync with your project tracking tools.",
    items: [
      {
        name: "Jira",
        description:
          "Bi-directional sync of stories, epics, and sprints. Auto-generate test cases from acceptance criteria.",
        icon: Kanban,
        href: "/integrations/jira",
        color: "text-blue-600",
        bg: "bg-blue-600/10",
      },
      {
        name: "Azure DevOps",
        description:
          "Sync work items, boards, and sprints with Azure Boards for end-to-end traceability.",
        icon: Workflow,
        href: "/integrations/azure-devops",
        color: "text-sky-600",
        bg: "bg-sky-600/10",
      },
    ],
  },
  {
    category: "Design",
    description: "Bridge the gap between design and development.",
    items: [
      {
        name: "Figma",
        description:
          "Turn design files into requirements and test cases automatically. Catch UI gaps pre-dev.",
        icon: PenTool,
        href: "/integrations/figma",
        color: "text-purple-500",
        bg: "bg-purple-500/10",
      },
    ],
  },
];

export default function IntegrationsPage() {
  return (
    <main className="flex flex-col min-h-screen pt-24 pb-20 overflow-hidden relative">
      {/* Background decorations */}
      <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-to-b from-orange-500/10 to-transparent -z-10 pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-20 relative">
          <div className="inline-flex items-center justify-center p-3 bg-orange-500/10 text-orange-600 rounded-2xl mb-6">
            <Puzzle className="w-8 h-8" />
          </div>
          <AnimatedHeading as="h1" className="text-sm font-semibold tracking-wide text-orange-500 uppercase mb-3">
            Integrations
          </AnimatedHeading>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-foreground">
            Integrations for all your needs
          </h2>
          <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
            WalnutAI plugs directly into the tools your engineering, QA, and
            product teams already use. No setup scripts. No API keys. Just
            connect and go.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="https://app.walnutai.ai/signup"
              className="inline-flex justify-center items-center rounded-lg bg-orange-500 text-white hover:bg-orange-600 px-8 py-3.5 text-sm font-semibold transition-all shadow-md hover:shadow-lg w-full sm:w-auto"
            >
              Get started free
            </Link>
            <Link
              href="https://www.walnutai.ai/contact"
              className="inline-flex justify-center items-center rounded-lg bg-secondary text-secondary-foreground hover:bg-secondary/80 px-8 py-3.5 text-sm font-semibold transition-all border border-border w-full sm:w-auto"
            >
              Request a demo
            </Link>
          </div>
        </div>

        {/* Integration Categories */}
        <div className="flex flex-col gap-20 mb-24">
          {INTEGRATIONS.map((section, idx) => (
            <div key={idx} className="flex flex-col">
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {section.category}
                </h3>
                <p className="text-muted-foreground">{section.description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {section.items.map((item, itemIdx) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      href={item.href}
                      key={itemIdx}
                      className="group flex flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-orange-500/30"
                    >
                      <div className="flex items-center gap-4 mb-4">
                        <div className={cn("p-3 rounded-xl", item.bg)}>
                          <Icon className={cn("w-6 h-6", item.color)} />
                        </div>
                        <h4 className="text-lg font-semibold text-foreground group-hover:text-orange-500 transition-colors">
                          {item.name}
                        </h4>
                      </div>
                      <p className="text-sm text-muted-foreground flex-grow mb-6 leading-relaxed">
                        {item.description}
                      </p>
                      <div className="mt-auto flex items-center text-sm font-medium text-foreground/70 group-hover:text-orange-500 transition-colors">
                        Learn more{" "}
                        <ArrowRight className="w-4 h-4 ml-1 opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Missing Tool CTA */}
        <div className="bg-muted/40 border border-border rounded-3xl p-10 md:p-16 text-center max-w-4xl mx-auto relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay"></div>
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Don&apos;t see your tool?
            </h3>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              We&apos;re continuously expanding our integration ecosystem. Tell
              us what you need and we&apos;ll prioritize it.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="https://www.walnutai.ai/contact"
                className="inline-flex justify-center items-center rounded-lg bg-foreground text-background hover:bg-foreground/90 px-6 py-3 text-sm font-semibold transition-all w-full sm:w-auto"
              >
                Request an integration
              </Link>
              <Link
                href="https://app.walnutai.ai/"
                className="inline-flex justify-center items-center rounded-lg bg-transparent text-foreground hover:bg-muted px-6 py-3 text-sm font-medium transition-all border border-border w-full sm:w-auto"
              >
                Explore all features
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
