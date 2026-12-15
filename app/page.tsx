"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ClipboardList,
  Code2,
  FileText,
  Flag,
  PlayCircle,
  Sparkles,
  SquareCheckBig,
} from "lucide-react";
import { HeroDiagram } from "@/components/home/HeroDiagram";
import { BrainMark } from "@/components/brand/Logo";
import {
  CheckDot,
  Eyebrow,
  Heading,
  PrimaryButton,
  SecondaryButton,
  SIGNUP_URL,
} from "@/components/brand/ui";
import { cn } from "@/lib/utils";

const container = "mx-auto w-full max-w-[1160px] px-5 sm:px-8";

/* ── Content ─────────────────────────────────────────────────── */

const STATS = [
  { value: "87.8%", label: "SWE-benchmarked", accent: true },
  { value: "96%", label: "Avg requirement coverage" },
  { value: "80%", label: "Cut release risk" },
  { value: "15+ hrs", label: "Saved per sprint" },
  { value: "5 min", label: "First gap analysis" },
];

const PIPELINE = [
  { title: "Requirements", sub: "Docs, Jira, transcripts", icon: FileText },
  { title: "Stories", sub: "Epics → user stories", icon: ClipboardList },
  { title: "Code & PR", sub: "Draft PR, auto-opened", icon: Code2 },
  { title: "Tests", sub: "Positive, negative, data", icon: SquareCheckBig },
  { title: "Release", sub: "Gaps found & fixed", icon: Flag },
];

const AGENTS = [
  {
    title: "AI-Orchestrated SDLC",
    desc: "From a single prompt to a fully built, tested application.",
    highlight: "80% faster delivery",
    prompt: "Build a customer portal with SSO…",
    status: "Built & tested",
  },
  {
    title: "Story to Pull Request",
    desc: "Turn Jira or Azure user stories directly into verified pull requests.",
    highlight: "Automated reasoning",
    prompt: "Generate PR and unit tests for USER-402…",
    status: "PR #142 opened",
  },
  {
    title: "Continuous Gap Analysis",
    desc: "Detect discrepancies between your PRDs, tests, and live code.",
    highlight: "Zero regressions",
    prompt: "Check checkout flow against PCI-DSS specs…",
    status: "3 gaps flagged",
  },
  {
    title: "Requirements Engineering",
    desc: "Structure PRDs, meeting notes, and transcripts into Jira stories.",
    highlight: "Structured specs",
    prompt: "Extract acceptance criteria from call notes…",
    status: "12 stories ready",
  },
  {
    title: "AI Test Case Generation",
    desc: "Generate positive, negative, and edge-case test suites end to end.",
    highlight: "96% coverage",
    prompt: "Create Playwright tests for invoice downloads…",
    status: "48 tests passed",
  },
  {
    title: "Full Traceability",
    desc: "Live, bidirectional links from requirement to production code.",
    highlight: "Audit-ready",
    prompt: "Generate SOC2 traceability matrix…",
    status: "100% traceable",
  },
];

const OUTCOMES: [string, string, string][] = [
  ["Up to 80% fewer", " production defects", ""],
  ["15+ hours", " saved every sprint", ""],
  ["100% traceability", ", zero maintenance", ""],
  ["60% faster", " engineer ramp-up", ""],
  ["Code quality risks ", "", "seen early"],
  ["Technical debt tracked ", "", "every commit"],
];

const GAP_STEPS = [
  "Sign up free",
  "Upload a doc or connect Jira",
  "Connect GitHub (read-only)",
  "Get your gap analysis",
];

const TECH = [
  "LangChain", "Python", "TypeScript", "Tree-Sitter", "RabbitMQ", "Redis", "Node.js", "Go",
  "PostgreSQL", "MongoDB", "GraphQL", "pgvector", "Docker", "Kubernetes", "AWS", "React",
  "GitHub Actions", "Azure Pipelines",
];

type BlogPost = { slug: string; title: string; date: string };

const FALLBACK_BLOGS: BlogPost[] = [
  { slug: "test-data-management-strategy", date: "2026-11-16", title: "Test Data Management Strategy: Cost vs Security Trade-offs" },
  { slug: "cicd-best-practices-test-automation-scale", date: "2026-11-16", title: "CI/CD Best Practices for Test Automation at Scale: 100M Requests/Day" },
  { slug: "cfo-presentation-template-roi-data", date: "2026-11-16", title: "CFO Presentation Template: How to Justify Test Automation With ROI Data" },
];

/** Wix returns titles with HTML entities (e.g. "&amp;"); decode the common ones. */
function decodeEntities(s: string) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function formatDate(d: string) {
  const date = new Date(d.length === 10 ? `${d}T00:00:00Z` : d);
  if (Number.isNaN(date.getTime())) return d;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}

/* ── Page ────────────────────────────────────────────────────── */

export default function Home() {
  const [active, setActive] = useState(0);
  const [blogs, setBlogs] = useState<BlogPost[]>(FALLBACK_BLOGS);

  useEffect(() => {
    fetch("/api/blogs?limit=3")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d?.posts) && d.posts.length > 0) setBlogs(d.posts);
      })
      .catch(() => {
        /* keep fallback list */
      });
  }, []);

  const agent = AGENTS[active];

  return (
    <main className="bg-surface text-ink">
      {/* 1 ── Hero ─────────────────────────────────────────── */}
      <section className="relative isolate overflow-hidden bg-gradient-to-b from-brand-soft via-canvas to-canvas pb-14 pt-14 sm:pt-20">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-brand-soft opacity-70 blur-[110px]"
        />
        <div className={cn(container, "text-center")}>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-line bg-brand-soft px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-ink">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            AI-Powered Development Platform
          </span>
          <h1 className="mx-auto mt-6 max-w-[900px] text-[38px] font-extrabold leading-[1.05] tracking-[-0.04em] text-ink sm:text-[56px] lg:text-[64px]">
            AI-Powered SDLC Automation
            <br />
            <span className="text-brand">From Requirements to Release</span>
          </h1>
          <p className="mx-auto mt-6 max-w-[560px] text-[16px] leading-relaxed text-body sm:text-[17px]">
            WalnutAI connects your entire SDLC with AI that writes code, generates tests, finds
            gaps, and accelerates releases.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <PrimaryButton href={SIGNUP_URL} size="lg">
              Start Free Trial <ArrowRight className="h-4 w-4" />
            </PrimaryButton>
            <SecondaryButton href="https://www.youtube.com/@walnutai_ai" size="lg">
              <PlayCircle className="h-4 w-4" /> Watch 2-min demo
            </SecondaryButton>
          </div>
          <ul className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[13px] text-body">
            {["No credit card required", "SOC2 Type II Certified", "GDPR Ready"].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-success" strokeWidth={3} />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14 px-5 sm:px-8">
          <HeroDiagram />
        </div>

        <div className={container}>
          <p className="mt-12 text-center text-[14px] font-medium text-body">
            Covering every dimension of the software development lifecycle.
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-y-8 text-center sm:grid-cols-3 lg:grid-cols-5">
            {STATS.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd
                  className={cn(
                    "text-[30px] font-extrabold tracking-[-0.03em] sm:text-[34px]",
                    s.accent ? "text-brand" : "text-ink",
                  )}
                >
                  {s.value}
                </dd>
                <dd className="mt-1 text-[13px] text-subtle">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 2 ── Pipeline ─────────────────────────────────────── */}
      <section className="py-20 sm:py-24">
        <div className={cn(container, "text-center")}>
          <Eyebrow>Wait less. Build more.</Eyebrow>
          <Heading className="mx-auto mt-3 max-w-[560px]">
            An entire engineering team, orchestrated by AI
          </Heading>

          <div className="relative mx-auto mt-14 max-w-[900px]">
            {/* rail + travelling dot (desktop) */}
            <div className="absolute left-[10%] right-[10%] top-[22px] hidden h-px bg-brand-line sm:block">
              <span className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 animate-travel rounded-full bg-brand shadow-[0_0_0_5px_rgba(255,105,15,0.18)] motion-reduce:hidden" />
            </div>
            <ol className="relative grid grid-cols-2 gap-y-8 sm:grid-cols-5">
              {PIPELINE.map((p, i) => {
                const Icon = p.icon;
                const last = i === PIPELINE.length - 1;
                return (
                  <li key={p.title} className={cn("flex flex-col items-center", last && "col-span-2 sm:col-span-1")}>
                    <span
                      className={cn(
                        "relative z-10 flex h-11 w-11 items-center justify-center rounded-full border",
                        last
                          ? "border-brand bg-brand text-white shadow-[0_6px_16px_-6px_rgba(255,105,15,0.7)]"
                          : "border-brand-line bg-surface text-brand",
                      )}
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <span className="mt-3 text-[14px] font-bold text-ink">{p.title}</span>
                    <span className="mt-1 text-[12.5px] text-subtle">{p.sub}</span>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* 3 ── Agents ───────────────────────────────────────── */}
      <section className="bg-gradient-to-b from-surface to-brand-soft/50 pb-20 sm:pb-24">
        <div className={container}>
          <div className="text-center">
            <Eyebrow>Features</Eyebrow>
            <Heading className="mt-3">Every step of delivery, handled by AI</Heading>
            <p className="mt-3 text-[16px] text-body">Pick an agent to see what it does.</p>
          </div>

          <div className="mx-auto mt-12 grid max-w-[1000px] gap-8 lg:grid-cols-2">
            <ul className="flex flex-col gap-1">
              {AGENTS.map((a, i) => {
                const isActive = i === active;
                return (
                  <li key={a.title}>
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      aria-pressed={isActive}
                      className={cn(
                        "flex w-full items-start gap-3.5 rounded-xl px-4 py-3.5 text-left transition-all",
                        isActive
                          ? "border border-line bg-surface shadow-[0_10px_28px_-14px_rgba(16,24,40,0.25)]"
                          : "border border-transparent hover:bg-surface/70",
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[11px] font-bold",
                          isActive ? "bg-brand text-white" : "bg-muted text-subtle",
                        )}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="flex flex-col">
                        <span className="text-[15px] font-bold text-ink">{a.title}</span>
                        {isActive && (
                          <>
                            <span className="mt-1 text-[13.5px] text-body">{a.desc}</span>
                            <span className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-brand-ink">
                              {a.highlight}
                            </span>
                          </>
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="relative flex min-h-[340px] items-center justify-center overflow-hidden rounded-3xl bg-brand-soft p-6 sm:p-10">
              <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-brand-line" />
              <div aria-hidden className="absolute -bottom-20 -left-12 h-56 w-56 rounded-full border border-brand-line" />
              <div key={active} className="relative w-full max-w-[340px] animate-in fade-in slide-in-from-bottom-2 rounded-2xl border border-line bg-surface p-4 shadow-[0_20px_40px_-20px_rgba(16,24,40,0.3)] duration-300">
                <div className="flex items-center gap-2">
                  <span className="flex gap-1">
                    {[0, 1, 2].map((d) => (
                      <span key={d} className="h-2 w-2 rounded-full bg-line" />
                    ))}
                  </span>
                  <span className="text-[12px] font-semibold text-subtle">{agent.title}</span>
                </div>
                <div className="mt-4 flex items-center gap-2 rounded-lg bg-canvas px-3 py-2.5 text-[13px] text-ink">
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-brand" />
                  <span className="truncate">{agent.prompt}</span>
                </div>
                <div className="mt-3 flex gap-3">
                  <span className="h-[72px] w-[100px] shrink-0 rounded-lg bg-brand-soft" />
                  <span className="flex flex-1 flex-col gap-2 pt-1">
                    <span className="h-1.5 w-full rounded bg-line" />
                    <span className="h-1.5 w-4/5 rounded bg-line" />
                    <span className="h-1.5 w-3/5 rounded bg-line" />
                  </span>
                </div>
                <span className="mt-3 inline-flex rounded-md bg-[#ECFDF3] dark:bg-[#12B76A]/15 px-2 py-1 text-[11px] font-semibold text-[#067647] dark:text-[#47CD89]">
                  {agent.status}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/features"
              className="inline-flex items-center gap-1 text-[14px] font-bold text-brand-ink hover:text-brand"
            >
              Explore all features <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4 ── First 90 days ────────────────────────────────── */}
      <section className="bg-brand-soft py-20 sm:py-24">
        <div className={cn(container, "grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]")}>
          <div>
            <Eyebrow>First 90 days</Eyebrow>
            <Heading className="mt-3">What teams achieve with WalnutAI</Heading>
            <p className="mt-4 max-w-[360px] text-[16px] leading-relaxed text-body">
              From meeting notes to working software — in minutes, not days.
            </p>
          </div>
          <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {OUTCOMES.map(([lead, rest, tailBold]) => (
              <li key={lead + rest + tailBold} className="flex items-start gap-2.5 text-[15px] text-ink">
                <CheckDot className="mt-0.5" />
                <span>
                  {rest ? <strong className="font-bold">{lead}</strong> : lead}
                  {rest}
                  {tailBold && <strong className="font-bold">{tailBold}</strong>}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5 ── Gap analysis offer ───────────────────────────── */}
      <section className="pb-20 sm:pb-24">
        <div className={container}>
          <div className="mx-auto max-w-[1000px] rounded-3xl bg-brand-soft px-6 py-12 text-center sm:px-12">
            <Heading>Find out what you&apos;re missing in 5 minutes</Heading>
            <p className="mt-3 text-[16px] text-body">
              Upload one requirements document. Connect one repo. See the gaps.
            </p>
            <ol className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-3">
              {GAP_STEPS.map((s, i) => (
                <li key={s} className="flex items-center gap-2 text-[14px] font-semibold text-ink">
                  <span
                    className={cn(
                      "flex h-6 w-6 items-center justify-center rounded-full text-[12px] font-bold text-white",
                      i === GAP_STEPS.length - 1 ? "bg-success" : "bg-brand",
                    )}
                  >
                    {i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
            <PrimaryButton href={SIGNUP_URL} size="lg" className="mt-8">
              Run my free gap analysis
            </PrimaryButton>
            <p className="mt-4 text-[13px] text-subtle">
              Find at least 5 things you didn&apos;t know were missing — or we&apos;ll review your
              setup for free.
            </p>
          </div>
        </div>
      </section>

      {/* 6 ── Tech stack ───────────────────────────────────── */}
      <section className="pb-20 sm:pb-24">
        <div className={cn(container, "text-center")}>
          <Eyebrow>Enterprise infrastructure</Eyebrow>
          <h2 className="mt-3 text-[26px] font-extrabold tracking-[-0.03em] text-ink sm:text-[30px]">
            Built with modern technologies
          </h2>
          <ul className="mx-auto mt-7 flex max-w-[760px] flex-wrap justify-center gap-2">
            {TECH.map((t) => (
              <li
                key={t}
                className="rounded-md border border-line bg-canvas px-2.5 py-1 text-[12.5px] font-semibold text-body"
              >
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[13px] text-subtle">SOC2 Type II Certified · GDPR Ready · OAuth 2.0</p>
        </div>
      </section>

      {/* 7 ── Blog ─────────────────────────────────────────── */}
      <section className="bg-canvas py-20">
        <div className={cn(container, "max-w-[900px]")}>
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-[26px] font-extrabold tracking-[-0.03em] text-ink">
              Latest from our blog
            </h2>
            <Link
              href="/blog"
              className="inline-flex shrink-0 items-center gap-1 text-[14px] font-bold text-brand-ink hover:text-brand"
            >
              View all articles <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {blogs.slice(0, 3).map((b) => (
              <li key={b.slug}>
                <Link
                  href={`/blog/${b.slug}`}
                  className="group flex items-center gap-4 py-4 sm:gap-8"
                >
                  <span className="hidden w-[92px] shrink-0 text-[12.5px] text-subtle sm:block">
                    {formatDate(b.date)}
                  </span>
                  <span className="flex-1 text-[15px] font-bold text-ink group-hover:text-brand">
                    {decodeEntities(b.title)}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-brand transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8 ── Final CTA ────────────────────────────────────── */}
      <section className="py-20 sm:py-24">
        <div className={cn(container, "text-center")}>
          <BrainMark className="mx-auto h-10 w-10" />
          <Heading className="mx-auto mt-4 max-w-[560px]">
            From intent to release.
            <br />
            Built fast. Miss nothing.
          </Heading>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <PrimaryButton href={SIGNUP_URL} size="lg">
              Start Free Trial
            </PrimaryButton>
            <Link
              href="/contact"
              className="px-3 py-2 text-[15px] font-semibold text-ink hover:text-brand"
            >
              Contact sales
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
