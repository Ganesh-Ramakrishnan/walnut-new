import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  BarChart3,
  Bot,
  CircleDot,
  Code2,
  FileText,
  Layers,
  LayoutTemplate,
  Link2,
  Lock,
  PieChart,
  RefreshCw,
  ScanText,
  Share2,
  SquareCheck,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Eyebrow,
  Heading,
  HeroGlow,
  PrimaryButton,
  SecondaryButton,
  SIGNUP_URL,
  StatusPill,
} from "@/components/brand/ui";
import { BrainMark } from "@/components/brand/Logo";

export const metadata: Metadata = {
  title: "Features | WalnutAI",
  description:
    "From requirements to tested code, without the handoffs. WalnutAI connects requirements, code and tests in one AI-orchestrated loop.",
};

const CONTAINER = "mx-auto w-full max-w-[1160px] px-5 sm:px-8";

type Feature = { icon: LucideIcon; title: string; desc: string; href: string };
type Tone = "orange" | "ink" | "green";

const TONES: Record<Tone, { dot: string; label: string; tile: string }> = {
  orange: {
    dot: "bg-brand",
    label: "text-brand-ink",
    tile: "bg-brand-soft text-brand",
  },
  ink: { dot: "bg-ink", label: "text-ink", tile: "bg-muted text-ink" },
  green: {
    dot: "bg-success",
    label: "text-[#067647] dark:text-[#47CD89]",
    tile: "bg-[#ECFDF3] dark:bg-[#12B76A]/15 text-[#079455] dark:text-[#47CD89]",
  },
};

export const GROUPS: {
  id: string;
  name: string;
  desc: string;
  tone: Tone;
  items: Feature[];
}[] = [
  {
    id: "requirements",
    name: "Requirements Intelligence",
    desc: "Turn documents, designs and code into dev-ready stories.",
    tone: "orange",
    items: [
      {
        icon: FileText,
        title: "Ask WalnutAI",
        desc: "Convert documents into structured epics, features, and stories.",
        href: "/features/intelligence-hub",
      },
      {
        icon: ScanText,
        title: "Code-to-Story",
        desc: "Turn an existing codebase into structured requirements.",
        href: "/features/code-to-story",
      },
      {
        icon: RefreshCw,
        title: "Jira & Azure import",
        desc: "Sync stories both ways, without duplicate entry.",
        href: "/features/jira-azure-import",
      },
      {
        icon: LayoutTemplate,
        title: "Figma import",
        desc: "Generate stories directly from screens and user flows.",
        href: "/features/figma-import",
      },
    ],
  },
  {
    id: "code",
    name: "Code Generation",
    desc: "Agents that implement stories and open pull requests.",
    tone: "ink",
    items: [
      {
        icon: Bot,
        title: "Cloud Agent",
        desc: "Agents implement stories end to end and open draft PRs.",
        href: "/features/cloud-agent",
      },
      {
        icon: Wrench,
        title: "Auto-fix from Workboard",
        desc: "Patch reported defects and raise a pull request.",
        href: "/features/auto-fix-defects",
      },
      {
        icon: Code2,
        title: "VS Code AI extension",
        desc: "Plan and launch agents without leaving the editor.",
        href: "/features/vscode-extension",
      },
      {
        icon: Share2,
        title: "External MCP integration",
        desc: "Connect GitHub, Figma, and internal databases.",
        href: "/features/mcp-integration",
      },
    ],
  },
  {
    id: "tests",
    name: "Test Intelligence",
    desc: "Tests generated, recorded, traced and reported for you.",
    tone: "green",
    items: [
      {
        icon: SquareCheck,
        title: "AI test case generation",
        desc: "Generate API, UI, and integration tests from stories.",
        href: "/features/ai-test-case-generation",
      },
      {
        icon: CircleDot,
        title: "Smart test recording",
        desc: "Turn real interactions into structured tests.",
        href: "/features/smart-test-recording",
      },
      {
        icon: Link2,
        title: "Traceability matrix",
        desc: "Connect requirements, tests, and defects automatically.",
        href: "/features/requirement-traceability-matrix",
      },
      {
        icon: BarChart3,
        title: "Execution & reporting",
        desc: "Run suites, capture failures, report in detail.",
        href: "/features/test-execution-reporting",
      },
    ],
  },
];

const PLATFORM: Feature[] = [
  {
    icon: PieChart,
    title: "Analytics & LLM Insights",
    desc: "Testing, defects, and AI spend in one dashboard.",
    href: "/features/analytics-llm-insights",
  },
  {
    icon: Layers,
    title: "Multi-Model Config",
    desc: "OpenAI, Claude, Gemini, or local — with spend controls.",
    href: "/features/multi-model-ai",
  },
  {
    icon: Lock,
    title: "Access & Audit Logs",
    desc: "Enterprise RBAC with a long-term audit trail.",
    href: "/features/rbac-audit-logs",
  },
];

const MARQUEE = [
  "Jira & Azure import",
  "Figma import",
  "Cloud Agent",
  "Auto-fix",
  "VS Code extension",
  "MCP integration",
  "Test generation",
  "Smart recording",
  "Traceability matrix",
  "Gap analysis",
  "LLM insights",
  "Multi-model config",
];

const GAP_ROWS: { label: string; status: string; tone: "green" | "amber" | "red" }[] = [
  { label: "Payment retry", status: "Built", tone: "green" },
  { label: "Saved cards", status: "Outdated", tone: "amber" },
  { label: "Refund flow", status: "Missing", tone: "red" },
];

/** Darker pill tints so status badges sit naturally on the navy card. */
const DARK_PILL = {
  green: "bg-[#12B76A]/15 text-[#4ADE80]",
  amber: "bg-[#F79009]/15 text-[#FDB022]",
  red: "bg-[#F04438]/15 text-[#FDA29B]",
};

/* ------------------------------------------------------------------ */

function LoopDiagram() {
  const labels = [
    { text: "Requirements", dot: "bg-brand", pos: "left-1/2 top-0" },
    { text: "Code", dot: "bg-ink", pos: "left-[95%] top-[71%]" },
    { text: "Tests", dot: "bg-success", pos: "left-[5%] top-[71%]" },
  ];
  return (
    <figure className="flex flex-col items-center">
      <div className="relative h-[280px] w-[280px] sm:h-[320px] sm:w-[320px]">
        {/* dotted orbit */}
        <svg viewBox="0 0 320 320" className="absolute inset-0 h-full w-full" aria-hidden>
          <circle
            cx="160"
            cy="160"
            r="148"
            fill="none"
            stroke="#FFC9A3"
            strokeWidth="1.5"
            strokeDasharray="2 6"
            strokeLinecap="round"
          />
        </svg>
        {/* rotating orange arc */}
        <svg
          viewBox="0 0 320 320"
          className="absolute inset-0 h-full w-full animate-[spin_9s_linear_infinite] motion-reduce:animate-none"
          aria-hidden
        >
          <defs>
            <linearGradient id="loop-arc" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#FF690F" stopOpacity="0" />
              <stop offset="100%" stopColor="#FF690F" />
            </linearGradient>
          </defs>
          <circle
            cx="160"
            cy="160"
            r="148"
            fill="none"
            stroke="url(#loop-arc)"
            strokeWidth="2.5"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray="14 86"
            transform="rotate(195 160 160)"
          />
        </svg>

        {/* centre brain */}
        <div className="absolute left-1/2 top-1/2 flex h-[150px] w-[150px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[radial-gradient(circle,#FFE8D6_0%,rgba(255,232,214,0.55)_55%,rgba(255,244,236,0)_72%)]">
          <div className="flex h-[104px] w-[104px] items-center justify-center rounded-full bg-surface shadow-[0_8px_30px_rgba(255,105,15,0.18)] ring-1 ring-brand-line/60">
            <BrainMark className="h-11 w-11" />
          </div>
        </div>

        {/* orbit labels */}
        {labels.map((l) => (
          <span
            key={l.text}
            className={cn(
              "absolute inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-surface px-3 py-1.5 text-[13px] font-semibold text-ink shadow-[0_4px_14px_rgba(16,24,40,0.10)] ring-1 ring-line",
              l.pos,
            )}
          >
            <span className={cn("h-1.5 w-1.5 rounded-full", l.dot)} />
            {l.text}
          </span>
        ))}
      </div>
      <figcaption className="mt-6 text-[12px] font-medium text-subtle">
        One connected loop
      </figcaption>
    </figure>
  );
}

function Track({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {MARQUEE.map((m) => (
        <li
          key={m}
          className="flex items-center whitespace-nowrap text-[14px] font-medium text-subtle"
        >
          <span className="mx-7 h-1.5 w-1.5 rounded-full bg-brand/80" />
          {m}
        </li>
      ))}
    </ul>
  );
}

function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-line bg-surface py-5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className="flex w-max animate-marquee motion-safe-only motion-reduce:animate-none">
        <Track />
        <Track hidden />
      </div>
    </div>
  );
}

function FeatureGroup({
  group,
  index,
}: {
  group: (typeof GROUPS)[number];
  index: number;
}) {
  const tone = TONES[group.tone];
  return (
    <section id={group.id} className="scroll-mt-24 py-12 sm:py-16">
      <div className={cn(CONTAINER, "grid gap-10 lg:grid-cols-[5fr_8fr] lg:gap-12")}>
        <div>
          <p
            className={cn(
              "inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em]",
              tone.label,
            )}
          >
            <span className={cn("h-1.5 w-1.5 rounded-full", tone.dot)} />
            {String(index + 1).padStart(2, "0")} · {group.items.length} features
          </p>
          <h2 className="mt-3 max-w-[14ch] text-[30px] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink sm:text-[34px]">
            {group.name}
          </h2>
          <p className="mt-4 max-w-[38ch] text-[14px] leading-relaxed text-body">
            {group.desc}
          </p>
        </div>
        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {group.items.map((it) => (
            <Link
              key={it.title}
              href={it.href}
              className="group -m-3 flex gap-4 rounded-xl p-3 transition-colors hover:bg-canvas"
            >
              <span
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                  tone.tile,
                )}
              >
                <it.icon className="h-[17px] w-[17px]" strokeWidth={1.8} />
              </span>
              <span className="min-w-0">
                <span className="block text-[15px] font-bold text-ink group-hover:text-brand-ink">
                  {it.title}
                </span>
                <span className="mt-1 block text-[13.5px] leading-relaxed text-body">
                  {it.desc}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export default function FeaturesPage() {
  return (
    <div className="w-full overflow-x-clip bg-surface">
      {/* Hero */}
      <section className="relative isolate pb-14 pt-16 sm:pt-24">
        <HeroGlow />
        <div className={cn(CONTAINER, "flex flex-col items-center text-center")}>
          <Eyebrow>Unified SDLC features</Eyebrow>
          <Heading as="h1" className="mt-5 sm:text-[60px]">
            From requirements to tested code,
            <br className="hidden sm:block" />{" "}
            <span className="text-brand">without the handoffs.</span>
          </Heading>
          <p className="mt-6 max-w-[620px] text-[16px] leading-relaxed text-body sm:text-[17px]">
            Most teams manage requirements in one tool, build in another, and test in
            a third. WalnutAI connects all three in a single AI-orchestrated loop.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <PrimaryButton href={SIGNUP_URL} size="lg">
              Start building free
            </PrimaryButton>
            <SecondaryButton href="#requirements" size="lg">
              Explore features
            </SecondaryButton>
          </div>
          <div className="mt-16 sm:mt-20">
            <LoopDiagram />
          </div>
        </div>
      </section>

      <Marquee />

      {/* Feature groups */}
      <div className="py-8 sm:py-12">
        {GROUPS.map((g, i) => (
          <FeatureGroup key={g.id} group={g} index={i} />
        ))}
      </div>

      {/* Across the platform */}
      <section className="bg-canvas py-20 sm:py-24">
        <div className={CONTAINER}>
          <div className="text-center">
            <Eyebrow>Across the platform</Eyebrow>
            <Heading className="mt-3">The layer that ties it together</Heading>
          </div>

          <div className="mt-12 grid gap-8 rounded-2xl bg-navy p-6 sm:p-8 lg:grid-cols-2 lg:items-center lg:gap-12 lg:p-10">
            <div>
              <span className="inline-flex rounded-full bg-[#FDBA74] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-brand-ink">
                Key feature
              </span>
              <h3 className="mt-3 text-[26px] font-extrabold tracking-[-0.02em] text-white">
                Gap Analysis
              </h3>
              <p className="mt-3 max-w-[46ch] text-[14.5px] leading-relaxed text-[#CBD5E1]">
                Flags missing or outdated implementations automatically — every
                requirement checked against your code and tests.
              </p>
              <Link
                href="/features/ai-gap-analysis"
                className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-bold text-brand transition-colors hover:text-[#FF8A3D]"
              >
                Run a free gap analysis <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <ul className="space-y-3">
              {GAP_ROWS.map((r) => (
                <li
                  key={r.label}
                  className="flex items-center justify-between gap-4 rounded-lg bg-navy-2 px-4 py-3.5 ring-1 ring-white/5"
                >
                  <span className="text-[13.5px] font-semibold text-white">{r.label}</span>
                  <StatusPill tone={r.tone} className={DARK_PILL[r.tone]}>
                    {r.status}
                  </StatusPill>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PLATFORM.map((p) => (
              <Link
                key={p.title}
                href={p.href}
                className="group rounded-2xl border border-line bg-surface p-6 transition-shadow hover:shadow-[0_8px_24px_rgba(16,24,40,0.08)]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-ink">
                  <p.icon className="h-[17px] w-[17px]" strokeWidth={1.8} />
                </span>
                <h3 className="mt-5 text-[16px] font-bold text-ink group-hover:text-brand-ink">
                  {p.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-body">{p.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 sm:py-28">
        <div className={cn(CONTAINER, "flex flex-col items-center text-center")}>
          <Heading>Ready to ship with confidence?</Heading>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <PrimaryButton href={SIGNUP_URL} size="lg">
              Start free trial
            </PrimaryButton>
            <SecondaryButton href="/pricing" size="lg">
              View pricing
            </SecondaryButton>
          </div>
        </div>
      </section>
    </div>
  );
}
