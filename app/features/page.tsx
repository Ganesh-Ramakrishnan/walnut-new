import { AnimatedHeading } from "@/components/AnimatedHeading";
import { Badge } from "@/components/ui/badge";
import React from "react";
import {
  FileStack,
  GitCommitHorizontal,
  RefreshCw,
  Image as ImageIcon,
  Cloud,
  Wrench,
  Code2,
  Plug,
  Search,
  ListChecks,
  Video,
  GitBranch,
  PlayCircle,
  BarChart3,
  Cpu,
  ShieldCheck,
  FileText,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  Globe,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Same phase logic as before (Define / Build / Verify / Operate, each with
// its own drafting-ink colour) but laid out as a bento mosaic - cell size is
// driven by how many features actually live in that group, not a uniform
// grid, so a 4-feature group reads as a bigger sheet than a 1-feature one.
// ---------------------------------------------------------------------------

const GRAPHITE = "#8A7E6C";
const COPPER = "#f97316"; // orange-500
const RUST = "#ea580c"; // orange-600
const BLUEPRINT = "#3b82f6"; // blue-500

function Btn({
  children,
  variant = "solid",
  className = "",
  ...props
}: {
  children: React.ReactNode;
  variant?: "solid" | "outline";
  className?: string;
  [key: string]: any;
}) {
  const base =
    "inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-[13.5px] font-medium transition-colors duration-150";
  if (variant === "solid") {
    return (
      <button
        className={`${base} bg-orange-500 text-white hover:bg-orange-600 ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
  return (
    <button
      className={`${base} border border-border text-foreground hover:bg-accent hover:text-accent-foreground ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

function Cell({
  span = "col-span-12",
  accent,
  className = "",
  children,
}: {
  span?: string;
  accent?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-border bg-card ${span} ${className}`}
    >
      {accent && (
        <span
          className="absolute inset-y-0 left-0 w-[3px]"
          style={{ backgroundColor: accent }}
        />
      )}
      <div className={accent ? "h-full pl-5 pr-6 py-6" : "h-full px-6 py-6"}>
        {children}
      </div>
    </div>
  );
}

function FeatureRow({
  icon: Icon,
  title,
  desc,
  ink,
}: {
  icon: any;
  title: string;
  desc: string;
  ink: string;
}) {
  return (
    <div className="flex gap-3 border-t border-border py-4 first:border-t-0 first:pt-1">
      <Icon
        size={16}
        strokeWidth={1.7}
        style={{ color: ink }}
        className="mt-0.5 shrink-0"
      />
      <div className="min-w-0">
        <h4 className="text-[13.5px] font-medium text-foreground">{title}</h4>
        <p className="mt-0.5 text-[12.5px] leading-relaxed text-muted-foreground">
          {desc}
        </p>
      </div>
    </div>
  );
}

function GroupHeader({
  name,
  ink,
  count,
}: {
  name: string;
  ink: string;
  count: number;
}) {
  return (
    <div className="mb-1 flex items-center justify-between">
      <h3 className="text-[15px] font-semibold tracking-tight text-foreground">
        {name}
      </h3>
      <span className="text-[11px] font-mono" style={{ color: ink }}>
        {String(count).padStart(2, "0")}
      </span>
    </div>
  );
}

function SoloFeature({
  icon: Icon,
  title,
  desc,
  ink,
  label,
}: {
  icon: any;
  title: string;
  desc: string;
  ink: string;
  label: string;
}) {
  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-center justify-between">
        <Icon size={22} strokeWidth={1.6} style={{ color: ink }} />
        <span className="text-[10.5px] font-mono" style={{ color: ink }}>
          {label}
        </span>
      </div>
      <div className="mt-6">
        <h3 className="text-[15px] font-semibold tracking-tight text-foreground">
          {title}
        </h3>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">
          {desc}
        </p>
      </div>
    </div>
  );
}

function PipelineDiagram() {
  const stops = [
    { icon: FileText, label: "Requirements" },
    { icon: Code2, label: "Code" },
    { icon: CheckCircle2, label: "Tests" },
  ];
  return (
    <div className="flex h-full flex-col justify-between">
      <p className="text-[11px] text-muted-foreground font-mono">
        FIG. 1 - one connected loop
      </p>
      <div className="flex items-center justify-between px-2">
        {stops.map((s, i) => (
          <React.Fragment key={s.label}>
            <div className="flex flex-col items-center gap-2">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-full border ${i === stops.length - 1 ? "border-orange-500" : "border-border"} bg-background`}
              >
                <s.icon
                  size={18}
                  strokeWidth={1.6}
                  className="text-foreground"
                />
              </div>
              <span className="text-[10.5px] text-muted-foreground font-mono">
                {s.label}
              </span>
            </div>
            {i < stops.length - 1 && (
              <div className="relative mx-1 h-px flex-1 overflow-hidden bg-border">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `repeating-linear-gradient(90deg, ${COPPER} 0 6px, transparent 6px 16px)`,
                    animation: "flowmove 2.4s linear infinite",
                  }}
                />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
      <style>{`
        @keyframes flowmove { from { transform: translateX(0); } to { transform: translateX(16px); } }
        @media (prefers-reduced-motion: reduce) { div[style*="flowmove"] { animation: none !important; } }
      `}</style>
    </div>
  );
}

export const GROUPS = {
  requirements: {
    name: "Requirements Intelligence",
    ink: GRAPHITE,
    items: [
      {
        icon: FileStack,
        title: "Intelligence Hub",
        desc: "Convert documents into structured epics, features, and stories.",
      },
      {
        icon: GitCommitHorizontal,
        title: "Code-to-Story",
        desc: "Turn an existing codebase into structured requirements.",
      },
      {
        icon: RefreshCw,
        title: "Jira & Azure import",
        desc: "Sync stories both ways, without duplicate entry.",
      },
      {
        icon: ImageIcon,
        title: "Figma import",
        desc: "Generate stories directly from screens and user flows.",
      },
    ],
  },
  code: {
    name: "Code Generation",
    ink: COPPER,
    items: [
      {
        icon: Cloud,
        title: "Cloud Agent",
        desc: "Agents implement stories end to end and open draft PRs.",
      },
      {
        icon: Wrench,
        title: "Auto-fix from Workboard",
        desc: "Patch reported defects and raise a pull request.",
      },
      {
        icon: Code2,
        title: "VS Code AI extension",
        desc: "Plan and launch agents without leaving the editor.",
      },
      {
        icon: Plug,
        title: "External MCP integration",
        desc: "Connect GitHub, Figma, and internal databases.",
      },
    ],
  },
  tests: {
    name: "Test Intelligence",
    ink: RUST,
    items: [
      {
        icon: ListChecks,
        title: "AI test case generation",
        desc: "Generate API, UI, and integration tests from stories.",
      },
      {
        icon: Video,
        title: "Smart test recording",
        desc: "Turn real interactions into structured tests.",
      },
      {
        icon: GitBranch,
        title: "Traceability matrix",
        desc: "Connect requirements, tests, and defects automatically.",
      },
      {
        icon: PlayCircle,
        title: "Execution & reporting",
        desc: "Run suites, capture failures, report in detail.",
      },
    ],
  },
};

export const SOLO = [
  {
    icon: Search,
    title: "Gap Analysis",
    desc: "Flags missing or outdated implementations automatically.",
    ink: GRAPHITE,
    label: "A.5",
  },
  {
    icon: BarChart3,
    title: "Analytics & LLM Insights",
    desc: "Testing, defects, and AI spend in one dashboard.",
    ink: RUST,
    label: "C.5",
  },
  {
    icon: Cpu,
    title: "Multi-Model Config",
    desc: "OpenAI, Claude, Gemini, or local - with spend controls.",
    ink: BLUEPRINT,
    label: "D.1",
  },
  {
    icon: ShieldCheck,
    title: "Access & Audit Logs",
    desc: "Enterprise RBAC with a long-term audit trail.",
    ink: BLUEPRINT,
    label: "D.2",
  },
];

export default function WalnutAIBento() {
  return (
    <div className="min-h-screen w-full bg-transparent text-foreground">
      {/* ---------------- Hero Section ---------------- */}
      <section className="mx-auto max-w-6xl px-4 sm:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col justify-center items-start">
            <Badge
              variant="outline"
              className="px-3.5 py-1.5 rounded-full border-orange-500/30 bg-orange-500/10 text-orange-500 text-xs sm:text-sm font-semibold mb-4 flex items-center gap-1.5 backdrop-blur-sm"
            >
              <Cpu className="w-3.5 h-3.5 text-orange-500" />
              Unified SDLC Features
            </Badge>
            <p className="text-xs text-muted-foreground font-mono">
              DOC. WALNUTAI-01 · REV 5
            </p>
            <AnimatedHeading as="h1" className="mt-4 text-4xl lg:text-5xl font-semibold leading-[1.1] tracking-tight">
              From requirements to tested code, without the handoffs.
            </AnimatedHeading>
            <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-muted-foreground">
              Most teams manage requirements in one tool, build in another, and
              test in a third. WalnutAI connects all three in a single
              AI-orchestrated loop.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Btn variant="solid">
                Start building free <ArrowRight size={15} />
              </Btn>
              <Btn variant="outline">Explore features</Btn>
            </div>
          </div>
          <div className="lg:col-span-5 h-full">
            <Cell className="h-full min-h-[300px]">
              <PipelineDiagram />
            </Cell>
          </div>
        </div>
      </section>

      {/* ---------------- Bento grid ---------------- */}
      <main className="mx-auto max-w-6xl px-4 sm:px-8 pb-20">
        <div
          className="grid grid-cols-12 gap-4"
          style={{ gridAutoRows: "minmax(96px, auto)" }}
        >
          {/* Requirements Intelligence (4 items → big cell) */}
          <Cell
            span="col-span-12 lg:col-span-6"
            className="lg:row-span-2"
            accent={GRAPHITE}
          >
            <GroupHeader
              name={GROUPS.requirements.name}
              ink={GROUPS.requirements.ink}
              count={4}
            />
            {GROUPS.requirements.items.map((it) => (
              <FeatureRow
                key={it.title}
                {...it}
                ink={GROUPS.requirements.ink}
              />
            ))}
          </Cell>

          {/* Code Generation (4 items → big cell) */}
          <Cell
            span="col-span-12 lg:col-span-6"
            className="lg:row-span-2"
            accent={COPPER}
          >
            <GroupHeader
              name={GROUPS.code.name}
              ink={GROUPS.code.ink}
              count={4}
            />
            {GROUPS.code.items.map((it) => (
              <FeatureRow key={it.title} {...it} ink={GROUPS.code.ink} />
            ))}
          </Cell>

          {/* Test Intelligence (4 items → big cell, spans 2 rows) */}
          <Cell
            span="col-span-12 lg:col-span-6"
            className="lg:row-span-2"
            accent={RUST}
          >
            <GroupHeader
              name={GROUPS.tests.name}
              ink={GROUPS.tests.ink}
              count={4}
            />
            {GROUPS.tests.items.map((it) => (
              <FeatureRow key={it.title} {...it} ink={GROUPS.tests.ink} />
            ))}
          </Cell>

          {/* Four solo features fill the remaining 6x2 block beside Test Intelligence */}
          {SOLO.map((s) => (
            <Cell key={s.title} span="col-span-6 lg:col-span-3" accent={s.ink}>
              <SoloFeature {...s} />
            </Cell>
          ))}

          {/* Closing CTA - full width */}
          <Cell span="col-span-12">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-[11px] text-emerald-500 font-mono">
                  APPROVED FOR BUILD
                </p>
                <h3 className="mt-2 text-[22px] font-semibold tracking-tight">
                  Ready to ship with confidence?
                </h3>
              </div>
              <div className="flex flex-wrap gap-3">
                <Btn variant="solid">
                  Start free trial <ArrowRight size={15} />
                </Btn>
                <Btn variant="outline">
                  View pricing <ArrowUpRight size={15} />
                </Btn>
              </div>
            </div>
          </Cell>
        </div>
      </main>
    </div>
  );
}
