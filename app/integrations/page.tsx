import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { BrainMark } from "@/components/brand/Logo";
import {
  Eyebrow,
  Heading,
  HeroGlow,
  PrimaryButton,
  SecondaryButton,
  SIGNUP_URL,
} from "@/components/brand/ui";

const container = "mx-auto w-full max-w-[1160px] px-5 sm:px-8";

type Integration = {
  name: string;
  monogram: string;
  description: string;
};

const INTEGRATIONS: {
  category: string;
  description: string;
  items: Integration[];
}[] = [
  {
    category: "Source Control",
    description: "Seamlessly connect your version control tools.",
    items: [
      {
        name: "GitHub",
        monogram: "GH",
        description:
          "Connect repositories, enforce PR quality gates, and auto-generate tests on every diff.",
      },
      {
        name: "GitLab",
        monogram: "GL",
        description:
          "Sync repos, merge requests, and CI/CD pipelines. Full visibility into coverage gaps.",
      },
      {
        name: "Bitbucket",
        monogram: "BB",
        description:
          "Connect Bitbucket repositories and pull requests for AI-powered code review and test generation.",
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
        monogram: "JI",
        description:
          "Bi-directional sync of stories, epics, and sprints. Auto-generate test cases from acceptance criteria.",
      },
      {
        name: "Azure DevOps",
        monogram: "AZ",
        description:
          "Sync work items, boards, and sprints with Azure Boards for end-to-end traceability.",
      },
    ],
  },
  {
    category: "Design",
    description: "Bridge the gap between design and development.",
    items: [
      {
        name: "Figma",
        monogram: "FG",
        description:
          "Turn design files into requirements and test cases automatically. Catch UI gaps pre-dev.",
      },
    ],
  },
];

/* Spoke positions as % of the diagram box: [x, y] for mobile and ≥sm. */
const SPOKES: { name: string; m: [number, number]; d: [number, number] }[] = [
  { name: "GitHub", m: [22, 8], d: [19.7, 12] },
  { name: "GitLab", m: [78, 8], d: [80.3, 12] },
  { name: "Jira", m: [11, 50], d: [10.3, 57.7] },
  { name: "Azure DevOps", m: [83, 50], d: [89.3, 57.7] },
  { name: "Bitbucket", m: [24, 92], d: [29, 91.7] },
  { name: "Figma", m: [76, 92], d: [70.4, 91.7] },
];

const spokeStyles = `
.int-spoke { stroke-dasharray: 4 5; }
@media (prefers-reduced-motion: no-preference) {
  .int-spoke { animation: int-dash-flow 1.4s linear infinite; }
}
@keyframes int-dash-flow { to { stroke-dashoffset: -18; } }
`;

function SpokeLines({ pick, className }: { pick: "m" | "d"; className: string }) {
  return (
    <g className={className}>
      {SPOKES.map((s) => (
        <line
          key={s.name}
          className="int-spoke"
          x1={`${s[pick][0]}%`}
          y1={`${s[pick][1]}%`}
          x2="50%"
          y2="50%"
          stroke="#FDBA8C"
          strokeWidth={1.25}
          strokeLinecap="round"
        />
      ))}
    </g>
  );
}

function HubDiagram() {
  return (
    <div
      className="relative mx-auto mt-14 h-[260px] w-full max-w-[680px] sm:mt-16 sm:h-[300px]"
      role="img"
      aria-label="WalnutAI connects to GitHub, GitLab, Jira, Azure DevOps, Bitbucket and Figma"
    >
      <style>{spokeStyles}</style>
      <svg className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
        <SpokeLines pick="m" className="sm:hidden" />
        <SpokeLines pick="d" className="hidden sm:inline" />
      </svg>

      {/* Hub */}
      <div className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-surface shadow-[0_0_0_1px_#FFE6D5,0_0_48px_8px_rgba(255,105,15,0.16)] sm:h-32 sm:w-32">
        <div className="flex h-[76px] w-[76px] items-center justify-center rounded-full border border-brand-line bg-surface sm:h-[104px] sm:w-[104px]">
          <BrainMark className="h-8 w-8 sm:h-11 sm:w-11" />
        </div>
      </div>

      {/* Pills */}
      {SPOKES.map((s) => (
        <span
          key={s.name}
          aria-hidden
          style={
            {
              "--xm": `${s.m[0]}%`,
              "--ym": `${s.m[1]}%`,
              "--xd": `${s.d[0]}%`,
              "--yd": `${s.d[1]}%`,
            } as CSSProperties
          }
          className="absolute left-[var(--xm)] top-[var(--ym)] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-line bg-surface px-2.5 py-1.5 text-[11px] font-semibold text-ink shadow-[0_2px_8px_rgba(16,24,40,0.06)] sm:left-[var(--xd)] sm:top-[var(--yd)] sm:px-4 sm:py-2 sm:text-[13px]"
        >
          {s.name}
        </span>
      ))}
    </div>
  );
}

function IntegrationCard({ item, wide }: { item: Integration; wide: boolean }) {
  return (
    <div
      className={cn(
        "flex gap-4 rounded-2xl border border-line bg-surface p-5 transition-shadow hover:shadow-[0_4px_16px_rgba(16,24,40,0.06)]",
        wide && "sm:col-span-2",
      )}
    >
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line bg-canvas text-[13px] font-bold text-ink">
        {item.monogram}
      </span>
      <div className="min-w-0">
        <h4 className="text-[16px] font-bold text-ink">{item.name}</h4>
        <p className="mt-1 text-[13.5px] leading-[1.6] text-body">
          {item.description}
        </p>
      </div>
    </div>
  );
}

export default function IntegrationsPage() {
  return (
    <main className="bg-surface text-ink">
      {/* ── Hero + hub diagram ─────────────────────────────────── */}
      <section className="relative isolate overflow-hidden bg-canvas pb-16 pt-12 sm:pb-20 sm:pt-16">
        <HeroGlow />
        <div className={cn(container, "text-center")}>
          <Eyebrow>Integrations</Eyebrow>
          <Heading as="h1" className="mx-auto mt-4 max-w-[900px] sm:text-[60px]">
            Integrations for all your needs
          </Heading>
          <p className="mx-auto mt-5 max-w-[600px] text-[16px] leading-relaxed text-body">
            WalnutAI plugs into the tools your engineering, QA and product teams
            already use. No setup scripts. No API keys. Just connect and go.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <PrimaryButton href={SIGNUP_URL} size="lg">
              Get started free
            </PrimaryButton>
            <SecondaryButton href="/contact" size="lg">
              Request a demo
            </SecondaryButton>
          </div>

          <HubDiagram />
        </div>
      </section>

      {/* ── Categories ─────────────────────────────────────────── */}
      <section className="pt-10 sm:pt-12">
        <div className={container}>
          {INTEGRATIONS.map((section) => (
            <div
              key={section.category}
              className="grid gap-6 border-t border-line py-10 lg:grid-cols-[1fr_2fr] lg:gap-8"
            >
              <div>
                <h3 className="text-[20px] font-bold tracking-[-0.01em] text-ink">
                  {section.category}
                </h3>
                <p className="mt-1.5 max-w-[340px] text-[14px] leading-relaxed text-body">
                  {section.description}
                </p>
              </div>
              <div className="grid gap-3.5 sm:grid-cols-2">
                {section.items.map((item) => (
                  <IntegrationCard
                    key={item.name}
                    item={item}
                    wide={section.items.length === 1}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Request CTA ────────────────────────────────────────── */}
      <section className="pb-20 pt-14 sm:pb-24 sm:pt-20">
        <div className={container}>
          <div className="flex flex-col gap-6 rounded-3xl bg-brand-soft px-6 py-8 sm:px-10 sm:py-10 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-[24px] font-extrabold tracking-[-0.02em] text-ink sm:text-[26px]">
                Don&apos;t see your tool?
              </h2>
              <p className="mt-2 max-w-[500px] text-[14.5px] leading-relaxed text-body">
                We&apos;re continuously expanding our integration ecosystem. Tell
                us what you need and we&apos;ll prioritize it.
              </p>
            </div>
            <PrimaryButton href="/contact" size="lg" className="shrink-0 self-start md:self-auto">
              Request an integration
            </PrimaryButton>
          </div>
        </div>
      </section>
    </main>
  );
}
