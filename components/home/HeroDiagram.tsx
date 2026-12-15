"use client";

import {
  BookOpen,
  Bug,
  ClipboardList,
  Code2,
  FileText,
  Link2,
  Mic,
  SquareCheckBig,
  type LucideIcon,
} from "lucide-react";
import { BrainMark } from "@/components/brand/Logo";

/**
 * "Connected hero" diagram from the homepage design recording:
 * eight SDLC nodes wired into the WalnutAI hub, with dots flowing
 * inward on the left (inputs) and outward on the right (outputs).
 *
 * Geometry lives in a 1000×320 SVG viewBox; nodes are HTML overlays
 * positioned in percentages of that box so they scale together.
 */

const W = 1000;
const H = 320;
const CX = 500;
const CY = 160;
const HUB_R = 66; // ring radius in viewBox units

type Node = {
  label: string;
  icon: LucideIcon;
  x: number;
  y: number;
  side: "in" | "out";
  accent?: boolean;
};

const NODES: Node[] = [
  { label: "Documentation", icon: BookOpen, x: 268, y: 38, side: "in" },
  { label: "Requirements", icon: FileText, x: 150, y: 74, side: "in" },
  { label: "Transcripts", icon: Mic, x: 122, y: 218, side: "in" },
  { label: "Stories", icon: ClipboardList, x: 252, y: 262, side: "in" },
  { label: "Code", icon: Code2, x: 732, y: 38, side: "out", accent: true },
  { label: "Testing", icon: SquareCheckBig, x: 862, y: 82, side: "out", accent: true },
  { label: "Traceability", icon: Link2, x: 878, y: 218, side: "out", accent: true },
  { label: "Debugging", icon: Bug, x: 748, y: 262, side: "out", accent: true },
];

/** Smooth S-curve between a node and the hub's ring edge. */
function wire(n: Node) {
  const toRight = n.x < CX;
  const ex = toRight ? CX - HUB_R : CX + HUB_R;
  const ey = CY + (n.y - CY) * 0.12;
  const mid = (n.x + ex) / 2;
  // inputs: node → hub ; outputs: hub → node (so dots travel the right way)
  return n.side === "in"
    ? `M ${n.x} ${n.y} C ${mid} ${n.y}, ${mid} ${ey}, ${ex} ${ey}`
    : `M ${ex} ${ey} C ${mid} ${ey}, ${mid} ${n.y}, ${n.x} ${n.y}`;
}

/** Faint tail that carries each wire off towards the page edge. */
function tail(n: Node) {
  const edge = n.x < CX ? -40 : W + 40;
  const drift = n.y < CY ? -26 : 26;
  const mid = (n.x + edge) / 2;
  return `M ${n.x} ${n.y} C ${mid} ${n.y}, ${mid} ${n.y + drift}, ${edge} ${n.y + drift}`;
}

export function HeroDiagram() {
  return (
    <div className="relative mx-auto w-full max-w-[1100px]">
      {/* Desktop / tablet: full wired diagram */}
      <div className="relative hidden aspect-[1000/320] w-full md:block">
        {/* faint grid behind the hub */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_right,#EEF0F3_1px,transparent_1px),linear-gradient(to_bottom,#EEF0F3_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_45%_60%_at_50%_50%,#000_30%,transparent_100%)]"
        />

        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="absolute inset-0 h-full w-full overflow-visible"
          fill="none"
          aria-hidden
        >
          <defs>
            <radialGradient id="hub-glow">
              <stop offset="0%" stopColor="#FF690F" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#FF690F" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* horizon line */}
          <line x1="0" y1={CY} x2={W} y2={CY} stroke="#FF690F" strokeOpacity="0.14" />

          {NODES.map((n) => (
            <path key={`t-${n.label}`} d={tail(n)} stroke="#FF690F" strokeOpacity="0.16" strokeWidth="1.2" />
          ))}

          {NODES.map((n, i) => {
            const d = wire(n);
            return (
              <g key={n.label}>
                <path d={d} stroke="#FF690F" strokeOpacity="0.55" strokeWidth="1.4" />
                {/* travelling dot */}
                <circle r="3.4" fill="#FF690F" className="motion-reduce:hidden">
                  <animateMotion dur="3.2s" repeatCount="indefinite" begin={`${(i * 0.41) % 3.2}s`} path={d} />
                </circle>
              </g>
            );
          })}

          {/* hub glow + ring */}
          <circle cx={CX} cy={CY} r={HUB_R + 46} fill="url(#hub-glow)" />
          <circle cx={CX} cy={CY} r={HUB_R} fill="var(--surface)" stroke="#FF690F" strokeWidth="5" />
          <circle cx={CX} cy={CY} r={HUB_R - 9} fill="none" stroke="var(--brand-line)" strokeWidth="1" />
          {/* red "gap" segment at the top of the ring */}
          <path
            d={`M ${CX - 9} ${CY - HUB_R} A ${HUB_R} ${HUB_R} 0 0 1 ${CX + 9} ${CY - HUB_R + 0.6}`}
            stroke="#D92D20"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </svg>

        {/* hub brain */}
        <div
          className="absolute flex items-center justify-center rounded-full bg-brand-soft"
          style={{
            left: `${(CX / W) * 100}%`,
            top: `${(CY / H) * 100}%`,
            width: `${((HUB_R - 14) * 2 / W) * 100}%`,
            aspectRatio: "1",
            transform: "translate(-50%, -50%)",
          }}
        >
          <BrainMark className="h-[46%] w-[46%]" />
        </div>

        {/* "2 gaps flagged" chip */}
        <div
          className="absolute flex items-center gap-1.5 rounded-full border border-[#FECDCA] dark:border-[#F04438]/40 bg-surface px-2.5 py-1 text-[11px] font-bold text-[#B42318] dark:text-[#FDA29B] shadow-sm"
          style={{ left: `${((CX - 112) / W) * 100}%`, top: `${((CY - HUB_R - 26) / H) * 100}%` }}
        >
          <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-[#D92D20]" />
          2 gaps flagged
        </div>

        {/* hub caption */}
        <div
          className="absolute flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-surface/90 px-3 py-1 text-[12px] shadow-sm ring-1 ring-line"
          style={{ left: "50%", top: `${((CY + HUB_R + 14) / H) * 100}%` }}
        >
          <span className="font-bold text-ink">WalnutAI</span>
          <span className="h-3 w-px bg-line" />
          <span className="text-subtle">
            Gap analysis · <span className="font-bold text-[#B42318] dark:text-[#FDA29B]">96% covered</span>
          </span>
        </div>

        {NODES.map((n) => (
          <DiagramNode key={n.label} node={n} />
        ))}
      </div>

      {/* Mobile: compact hub + chips */}
      <div className="flex flex-col items-center gap-6 md:hidden">
        <div className="relative flex h-28 w-28 items-center justify-center rounded-full border-[5px] border-brand bg-surface shadow-[0_0_60px_rgba(255,105,15,0.25)]">
          <BrainMark className="h-12 w-12" />
          <span className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full border border-[#FECDCA] dark:border-[#F04438]/40 bg-surface px-2 py-0.5 text-[10px] font-bold text-[#B42318] dark:text-[#FDA29B]">
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-[#D92D20]" />2 gaps flagged
          </span>
        </div>
        <p className="text-[12px] text-subtle">
          <span className="font-bold text-ink">WalnutAI</span> · Gap analysis ·{" "}
          <span className="font-bold text-[#B42318] dark:text-[#FDA29B]">96% covered</span>
        </p>
        <div className="grid w-full grid-cols-4 gap-3">
          {NODES.map((n) => {
            const Icon = n.icon;
            return (
              <div key={n.label} className="flex flex-col items-center gap-1.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface shadow-sm">
                  <Icon className={n.accent ? "h-4 w-4 text-brand" : "h-4 w-4 text-body"} />
                </span>
                <span className="text-center text-[10px] font-semibold text-ink">{n.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function DiagramNode({ node }: { node: Node }) {
  const Icon = node.icon;
  return (
    <div
      className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
      style={{ left: `${(node.x / W) * 100}%`, top: `${(node.y / H) * 100}%` }}
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface shadow-[0_4px_12px_-4px_rgba(16,24,40,0.18)]">
        <Icon className={node.accent ? "h-[18px] w-[18px] text-brand" : "h-[18px] w-[18px] text-body"} />
      </span>
      <span className="absolute top-full mt-1.5 whitespace-nowrap text-[11.5px] font-semibold text-ink">
        {node.label}
      </span>
    </div>
  );
}
